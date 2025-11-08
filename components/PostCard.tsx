import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { CommunityPost, UserProfile } from '../types';
import { UserIcon, SendIcon } from '../constants';
import { playSound } from '../services/audioService';

interface PostCardProps {
  post: CommunityPost;
  currentUser: UserProfile;
  onToggleLike: (postId: string) => void;
  onAddComment: (postId: string, comment: string) => boolean;
}

const timeSince = (date: number) => {
    const seconds = Math.floor((new Date().getTime() - date) / 1000);
    let interval = seconds / 31536000;
    if (interval > 1) return Math.floor(interval) + "y ago";
    interval = seconds / 2592000;
    if (interval > 1) return Math.floor(interval) + "mo ago";
    interval = seconds / 86400;
    if (interval > 1) return Math.floor(interval) + "d ago";
    interval = seconds / 3600;
    if (interval > 1) return Math.floor(interval) + "h ago";
    interval = seconds / 60;
    if (interval > 1) return Math.floor(interval) + "m ago";
    return Math.floor(seconds) + "s ago";
};

const PostCard: React.FC<PostCardProps> = ({ post, currentUser, onToggleLike, onAddComment }) => {
    const { t } = useTranslation();
    const [comment, setComment] = useState('');
    const [showComments, setShowComments] = useState(false);

    const hasLiked = post.likes.includes(currentUser.email);

    const handleCommentSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (comment.trim() && onAddComment(post.id, comment.trim())) {
            playSound('send');
            setComment('');
        }
    };
    
    const handleLikeClick = () => {
        playSound('click');
        onToggleLike(post.id);
    }
    
    const toggleComments = () => {
        playSound('click');
        setShowComments(!showComments);
    }

    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-4">
                <div className="flex items-center mb-3">
                    <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center mr-3">
                        <UserIcon className="w-6 h-6 text-gray-500" />
                    </div>
                    <div>
                        <p className="font-bold text-gray-800">{post.authorName}</p>
                        <p className="text-xs text-gray-500">
                           {timeSince(post.timestamp)} {post.source === 'telegram' && `• ${t('community.fromTelegram')}`}
                        </p>
                    </div>
                </div>
                <p className="text-gray-700 whitespace-pre-wrap mb-3">{post.content}</p>
                {post.imageUrl && (
                    <img src={post.imageUrl} alt="Post content" className="mt-3 rounded-lg w-full object-cover max-h-96" />
                )}
            </div>
            
            <div className="px-4 py-2 border-t border-gray-100 flex justify-between items-center text-sm text-gray-500">
                <span>{post.likes.length} {post.likes.length === 1 ? 'Like' : 'Likes'}</span>
                <span>{post.comments.length} {post.comments.length === 1 ? 'Comment' : 'Comments'}</span>
            </div>

            <div className="px-4 py-1 border-t border-gray-100 flex justify-around">
                <button
                    onClick={handleLikeClick}
                    className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-md font-semibold transition-colors ${
                        hasLiked ? 'text-green-600 bg-green-50' : 'text-gray-600 hover:bg-gray-100'
                    }`}
                >
                    <span>{hasLiked ? t('community.likedByYou') : t('community.like')}</span>
                </button>
                <button
                    onClick={toggleComments}
                    className="flex-1 flex items-center justify-center gap-2 py-2 rounded-md font-semibold text-gray-600 hover:bg-gray-100 transition-colors"
                >
                    <span>{t('community.comment')}</span>
                </button>
            </div>
            
            {showComments && (
                 <div className="p-4 border-t border-gray-100 bg-gray-50/50">
                    <div className="space-y-3 max-h-60 overflow-y-auto mb-3">
                        {post.comments.length > 0 ? post.comments.map(c => (
                            <div key={c.id} className="flex items-start">
                                 <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center mr-2 flex-shrink-0">
                                    <UserIcon className="w-5 h-5 text-gray-500" />
                                </div>
                                <div>
                                    <span className="font-semibold text-sm text-gray-800">{c.authorName}</span>
                                    <p className="text-sm text-gray-600">{c.content}</p>
                                </div>
                            </div>
                        )) : <p className="text-sm text-gray-500 text-center">No comments yet.</p>}
                    </div>
                    <form onSubmit={handleCommentSubmit} className="flex items-center gap-2">
                        <input
                            type="text"
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                            placeholder={t('community.commentPlaceholder')}
                            className="flex-grow bg-white border border-gray-300 text-gray-900 text-sm rounded-full py-1.5 px-3 focus:ring-green-500 focus:border-green-500"
                        />
                        <button type="submit" className="p-2 bg-green-600 text-white rounded-full hover:bg-green-700 disabled:bg-gray-400">
                            <SendIcon className="w-4 h-4" />
                        </button>
                    </form>
                </div>
            )}
        </div>
    );
};

export default PostCard;
