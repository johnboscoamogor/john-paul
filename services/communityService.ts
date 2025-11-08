import { UserProfile, CommunityPost, RedemptionRequest, LeaderboardEntry, CommunityAdminSettings, Comment } from '../types';

// Constants for point system
export const POINTS_FOR_POST = 10;
export const POINTS_FOR_COMMENT = 2;
export const POINTS_FOR_LIKE = 1;

// --- Mock Database using localStorage ---

const DB_KEY = 'ratel_community_data';

interface CommunityDB {
    posts: CommunityPost[];
    users: Record<string, { name: string; points: number; totalRedeemed: number; telegramUsername?: string }>;
    requests: RedemptionRequest[];
    settings: {
        conversionRate: number;
        adminSettings: CommunityAdminSettings;
    };
}

const getDb = (): CommunityDB => {
    try {
        const data = localStorage.getItem(DB_KEY);
        if (data) return JSON.parse(data);
    } catch (e) { console.error("Failed to read community data", e); }
    // Default structure
    return {
        posts: [],
        users: {},
        requests: [],
        settings: { conversionRate: 1, adminSettings: { enableTelegramNotifications: true } }
    };
};

const saveDb = (db: CommunityDB) => {
    try {
        localStorage.setItem(DB_KEY, JSON.stringify(db));
    } catch (e) { console.error("Failed to save community data", e); }
};

const ensureUserInDb = (user: UserProfile) => {
    const db = getDb();
    if (!db.users[user.email]) {
        db.users[user.email] = {
            name: user.name,
            points: user.communityPoints || 0,
            totalRedeemed: user.totalRedeemed || 0,
            telegramUsername: user.telegramUsername
        };
        saveDb(db);
    }
};

// --- Service Implementation ---

const fetchPosts = (): CommunityPost[] => {
    const db = getDb();
    return db.posts.sort((a, b) => b.timestamp - a.timestamp);
};

const updatePoints = (user: UserProfile, pointsToAdd: number): number => {
    const db = getDb();
    ensureUserInDb(user);
    const dbUser = db.users[user.email];
    dbUser.points += pointsToAdd;
    saveDb(db);
    return dbUser.points;
};

const addPost = (content: string, imageUrl: string | undefined, author: UserProfile): CommunityPost => {
    const db = getDb();
    const newPost: CommunityPost = {
        id: crypto.randomUUID(),
        authorName: author.name,
        authorId: author.email,
        content,
        imageUrl,
        likes: [],
        comments: [],
        timestamp: Date.now(),
        source: 'ratel'
    };
    db.posts.unshift(newPost);
    updatePoints(author, POINTS_FOR_POST);
    saveDb(db);
    return newPost;
};

const toggleLike = (postId: string, currentUser: UserProfile): CommunityPost | undefined => {
    const db = getDb();
    const post = db.posts.find(p => p.id === postId);
    if (!post) return undefined;

    const likeIndex = post.likes.indexOf(currentUser.email);
    if (likeIndex > -1) {
        post.likes.splice(likeIndex, 1);
        updatePoints(currentUser, -POINTS_FOR_LIKE); // Remove point if unliking
    } else {
        post.likes.push(currentUser.email);
        updatePoints(currentUser, POINTS_FOR_LIKE);
    }
    
    saveDb(db);
    return post;
};

const addComment = (postId: string, content: string, author: UserProfile): CommunityPost | undefined => {
    const db = getDb();
    const post = db.posts.find(p => p.id === postId);
    if (!post) return undefined;

    const newComment: Comment = {
        id: crypto.randomUUID(),
        authorName: author.name,
        authorId: author.email,
        content,
        timestamp: Date.now()
    };
    post.comments.push(newComment);
    updatePoints(author, POINTS_FOR_COMMENT);
    saveDb(db);
    return post;
};

const getLeaderboard = (): LeaderboardEntry[] => {
    const db = getDb();
    return Object.entries(db.users)
        .map(([email, data]) => ({ email, name: data.name, points: data.points }))
        .sort((a, b) => b.points - a.points)
        .slice(0, 10);
};

const getUserPoints = (user: UserProfile): number => {
    const db = getDb();
    return db.users[user.email]?.points || 0;
};

const linkTelegramAccount = (user: UserProfile, username: string): UserProfile => {
    const db = getDb();
    ensureUserInDb(user);
    db.users[user.email].telegramUsername = username;
    saveDb(db);
    return { ...user, telegramUsername: username };
};

const unlinkTelegramAccount = (user: UserProfile): UserProfile => {
    const db = getDb();
    if (db.users[user.email]) {
        delete db.users[user.email].telegramUsername;
        saveDb(db);
    }
    const { telegramUsername, ...rest } = user;
    return rest;
};

const submitRedemptionRequest = (user: UserProfile, amountPoints: number, method: 'airtime' | 'bank', details: string) => {
    const db = getDb();
    const conversionRate = db.settings.conversionRate;
    
    if (db.users[user.email].points < amountPoints) {
        return { success: false, profile: user };
    }
    
    db.users[user.email].points -= amountPoints;

    const newRequest: RedemptionRequest = {
        id: crypto.randomUUID(),
        userId: user.email,
        userName: user.name,
        telegramUsername: db.users[user.email].telegramUsername,
        amountPoints,
        amountCash: amountPoints * conversionRate,
        method,
        details,
        status: 'pending',
        timestamp: Date.now()
    };
    db.requests.unshift(newRequest);
    saveDb(db);
    
    const updatedProfile: UserProfile = { ...user, communityPoints: db.users[user.email].points };
    return { success: true, profile: updatedProfile };
};

// --- Admin Functions ---

const getRedemptionRequests = (): RedemptionRequest[] => getDb().requests;

const processRedemptionRequest = (requestId: string, status: 'approved' | 'rejected'): boolean => {
    const db = getDb();
    const request = db.requests.find(r => r.id === requestId);
    if (!request || request.status !== 'pending') return false;
    
    request.status = status;
    
    if (status === 'approved') {
        const user = db.users[request.userId];
        if (user) {
            user.totalRedeemed = (user.totalRedeemed || 0) + request.amountPoints;
        }
    } else if (status === 'rejected') {
        // Refund points on rejection
        const user = db.users[request.userId];
        if (user) {
            user.points += request.amountPoints;
        }
    }
    
    saveDb(db);
    return true;
};

const getAllUsersWithPoints = (): Record<string, { name: string; points: number }> => {
    const db = getDb();
    const result: Record<string, { name: string; points: number }> = {};
    for (const email in db.users) {
        result[email] = { name: db.users[email].name, points: db.users[email].points };
    }
    return result;
};

const adjustUserPoints = (userId: string, newPoints: number) => {
    const db = getDb();
    if (db.users[userId]) {
        db.users[userId].points = newPoints;
        saveDb(db);
    }
};

const getConversionRate = (): number => getDb().settings.conversionRate;

const setConversionRate = (rate: number) => {
    const db = getDb();
    db.settings.conversionRate = rate;
    saveDb(db);
};

const getAdminSettings = (): CommunityAdminSettings => getDb().settings.adminSettings;

const saveAdminSettings = (settings: CommunityAdminSettings) => {
    const db = getDb();
    db.settings.adminSettings = settings;
    saveDb(db);
};

const triggerWeeklyTopUsersPost = () => {
    const leaderboard = getLeaderboard().slice(0, 3);
    if (leaderboard.length === 0) {
        alert("Not enough active users to generate a weekly post.");
        return;
    }
    
    const content = `🏆 Weekly Community Champions! 🏆\n\nA big shoutout to our most active members this week:\n${leaderboard.map((user, i) => `${i+1}. ${user.name} - ${user.points} points!`).join('\n')}\n\nKeep up the great work! ✨`;
    
    const db = getDb();
    const adminPost: CommunityPost = {
        id: crypto.randomUUID(),
        authorName: "Ratel AI Admin",
        authorId: "admin@ratel.ai",
        content,
        likes: [],
        comments: [],
        timestamp: Date.now(),
        source: 'ratel'
    };
    db.posts.unshift(adminPost);
    saveDb(db);
    alert("Weekly top users post has been created on the feed.");
};

export const communityService = {
    fetchPosts, updatePoints, addPost, toggleLike, addComment, getLeaderboard, getUserPoints,
    linkTelegramAccount, unlinkTelegramAccount, submitRedemptionRequest,
    getRedemptionRequests, processRedemptionRequest, getAllUsersWithPoints, adjustUserPoints,
    getConversionRate, setConversionRate, getAdminSettings, saveAdminSettings, triggerWeeklyTopUsersPost,
    POINTS_FOR_POST, POINTS_FOR_COMMENT, POINTS_FOR_LIKE
};
