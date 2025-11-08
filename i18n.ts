import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      "common": {
        "ratelAI": "Ratel AI",
        "cancel": "Cancel",
        "close": "Close",
        "generating": "Generating...",
        "loading": "Loading...",
        "submit": "Submit",
        "save": "Save",
        "delete": "Delete",
        "confirm": "Confirm",
        "error": "Error",
      },
      "landing": {
        "title": "Ratel AI",
        "subtitle": "Your culturally-aware AI companion for Africa. Helping you learn, earn, and grow.",
        "startChatting": "Let's Dive In",
        "footer": "Empowering the next generation of African innovators."
      },
      "sidebar": {
        "newChat": "New Chat",
        "history": "History",
        "search": "Search history...",
        "noHistory": "No chats yet.",
        "level": "Level {{level}}",
        "hustleStudio": "Hustle",
        "learnStudio": "Learn",
        "marketSquare": "Market",
        "mobileWorkers": "Workers",
        "communityStudio": "Community",
        "imageStudio": "Image",
        "audioStudio": "Audio",
        "settings": "Settings",
        "logout": "Logout",
        "deleteChatTitle": "Delete Chat",
        "deleteChatMessage": "Are you sure you want to permanently delete this chat session?",
      },
      "chatWindow": {
        "welcomeTitle": "Ratel AI",
        "welcomeSubtitle": "Your friendly AI companion for Africa.",
        "chatTone": "Tone",
        "tones": {
          "normal": "Normal", "formal": "Formal", "funny": "Funny", "pidgin": "Pidgin"
        },
        "examples": {
          "hustle_title": "Make Money with AI", "hustle_desc": "Discover tools and strategies",
          "history_title": "Learn African History", "history_desc": "Explore the rich history",
          "finance_title": "Get Financial Advice", "finance_desc": "Tips for saving and investing",
          "story_title": "Tell a Story", "story_desc": "About Anansi the Spider"
        },
        "prompts": {
          "hustle": "How can I make money using AI tools?",
          "history": "Teach me about the history of the Mali Empire.",
          "finance": "Give me some financial advice for a young professional living in Nigeria.",
          "story": "Tell me a short story about Anansi the Spider"
        }
      },
      "chatInput": {
        "placeholder": "Ask Ratel anything...",
        "listening": "Listening...",
        "sendMessage": "Send message",
        "attachImage": "Attach image",
        "removeImage": "Remove image",
        "startRecording": "Start voice input",
        "stopRecording": "Stop voice input",
        "noSpeechError": "Didn't catch that. Try again?",
      },
       "authModal": {
        "emailLabel": "Email Address", "emailPlaceholder": "you@example.com",
        "nicknameLabel": "What should we call you?", "nicknamePlaceholder": "e.g., Oga John",
        "passwordLabel": "Password", "confirmPasswordLabel": "Confirm Password",
        "loginButton": "Log In", "signupButton": "Create Account",
        "error": {
            "emailRequired": "Please enter a valid email address.",
            "nicknameRequired": "Please enter a nickname.",
            "passwordRequired": "Password must be at least 6 characters.",
            "passwordsDoNotMatch": "Passwords do not match."
        }
      },
      "contact": {
        "title": "Contact Us",
        "getInTouch": "Get in Touch",
        "intro": "Have questions, feedback, or need support? We're here to help. You can reach our support team directly via email or use the form below to send us a message.",
        "supportEmail": "Support Email:", "supportEmailAddress": "support@ratelai.com",
        "formTitle": "Send us a Message",
        "nameLabel": "Your Name", "namePlaceholder": "John Doe",
        "emailLabel": "Your Email", "emailPlaceholder": "you@example.com",
        "messageLabel": "Your Message", "messagePlaceholder": "Hello, I have a question about...",
        "sendMessage": "Send Message", "sending": "Sending...",
        "submitSuccess": "Message sent successfully! We'll get back to you soon.",
        "submitError": "Failed to send message. Please try again or email us directly."
      },
      "audioStudio": {
        "title": "Audio Studio",
        "textLabel": "Text to Convert",
        "textPlaceholder": "Enter text here to generate audio...",
        "voiceLabel": "Select a Voice",
        "generateButton": "Generate Audio",
        "generatingFeedback": "Generating audio, this may take a moment...",
        "generationFailed": "Audio generation failed: {{error}}",
        "unknownError": "An unknown error occurred.",
        "playbackFailed": "Playback failed: {{error}}",
        "previewFailed": "Failed to generate voice preview.",
        "generatedAudio": "Generated Audio",
        "play": "Play",
        "stop": "Stop",
        "download": "Download",
        "delete": "Delete",
        "previewVoice": "Preview {{voiceName}}",
        "previewText": "Hello, this is a preview of my voice."
      },
      "settings": {
        "title": "Settings",
        "language": {
            "title": "Language & Region",
            "label": "Select your preferred language",
            "en": "English (International)", "ng": "Pidgin (Nigeria)", "sw": "Kiswahili", "fr": "Français", "am": "አማርኛ (Amharic)"
        },
        "customInstructions": {
            "title": "Custom Instructions",
            "nicknameLabel": "How should Ratel call you?", "nicknamePlaceholder": "e.g., Oga John, CodeMaster",
            "aboutYouLabel": "What should Ratel know about you for better responses?", "aboutYouPlaceholder": "e.g., I'm a student in Accra studying marketing...",
            "expectationsLabel": "How would you like Ratel to respond?", "expectationsPlaceholder": "e.g., Be direct and use simple language..."
        },
        "appearance": {
            "title": "Appearance",
            "galleryLabel": "Choose a background from the gallery",
            "uploadButton": "Upload Your Own", "removeButton": "Remove Background"
        },
        "logout": "Log Out"
      },
      "tasks": {
        "noTasks": "You have no tasks here."
      },
      "community": {
        "fromTelegram": "from Telegram",
        "postPlaceholder": "What's on your mind, {{name}}?",
        "uploadImage": "Upload Image",
        "postButton": "Post",
        "likedByYou": "Liked",
        "like": "Like",
        "comment": "Comment",
        "commentPlaceholder": "Add a comment...",
        "leaderboardTitle": "Leaderboard",
        "weeklyRanking": "Ranking based on weekly activity",
        "points": "pts",
        "rewardsTitle": "Rewards",
        "telegramTitle": "Connect Telegram",
        "myWalletTitle": "My Wallet",
        "redeemTitle": "Redeem",
        "adminTitle": "Admin",
        "feedTitle": "Feed",
        "telegramDescription": "Connect your Telegram account to receive notifications about your community points and redemption status.",
        "connectedStatus": "Connected as @{{username}}",
        "disconnectButton": "Disconnect",
        "telegramUsernameLabel": "Your Telegram Username",
        "telegramUsernamePlaceholder": "e.g., your_username (without the @)",
        "connectButton": "Connect Account",
        "walletTitle": "My Wallet",
        "yourRatelCoins": "Your Available Ratel Coins",
        "cashValue": "Estimated Cash Value",
        "redeemNow": "Redeem Now",
        "activitySummary": "Activity Summary",
        "earnedToday": "Earned Today",
        "totalEarned": "Total Earned",
        "totalRedeemed": "Total Redeemed",
        "redeemRewardsTitle": "Redeem Your Rewards",
        "yourBalance": "Your Current Balance",
        "amountToRedeem": "Amount of Points to Redeem",
        "paymentMethod": "How would you like to receive your payment?",
        "airtime": "Airtime Top-up",
        "bankTransfer": "Bank Transfer",
        "phoneNumber": "Your Phone Number",
        "bankDetails": "Your Bank Details (Acc No, Bank Name)",
        "submitRequest": "Submit Redemption Request",
        "requestSubmitted": "Request Submitted!",
        "requestSubmittedDesc": "Your redemption request has been received. Our team will review it and process your payment within 24-48 hours.",
        "redeemMinimum": "Minimum {{min}} points to redeem.",
        "notEnoughCoins": "Not enough coins",
        "adminPanel": {
            "title": "Community Admin Panel",
            "redemptionRequests": "Redemption Requests",
            "userManagement": "User Management",
            "mobileWorkers": "Mobile Workers",
            "settings": "Settings",
            "noPendingRequests": "No pending redemption requests.",
            "approve": "Approve",
            "reject": "Reject",
            "adjustBalance": "Adjust",
            "totalUsers": "Total Users",
            "totalPoints": "Total Points in Circulation",
            "conversionRate": "Conversion Rate (1 Point = X NGN)",
            "update": "Update",
            "telegramNotifications": "Telegram Notifications",
            "enableTeleNotifications": "Enable Bot Notifications",
            "enableTeleNotificationsDesc": "Send automated messages to users about points and redemptions.",
            "triggerWeeklyPost": "Manually Trigger Weekly Top Users Post"
        }
      },
       "studios": {
        "image": { "title": "Image Studio" },
        "audio": { "title": "Audio Studio" },
        "hustle": { "title": "Hustle Studio" },
        "learn": { "title": "Learn Studio" },
        "market": { "title": "Market Square" },
        "workers": { "title": "Mobile Workers" },
        "examples": { "title": "Prompt Examples" },
        "profile": { "title": "My Profile" }
      }
    }
  },
  fr: {
    translation: {
        "sidebar": {
            "newChat": "Nouveau Tchat", "hustleStudio": "Studio Hustle", "learnStudio": "Studio Apprendre",
            "marketSquare": "Marché", "communityStudio": "Communauté", "settings": "Paramètres"
        },
        "chatInput": { "placeholder": "Demandez n'importe quoi à Ratel..." },
        "settings": {
            "title": "Paramètres",
            "language": {
                "title": "Langue & Région", "label": "Choisissez votre langue",
                "en": "English", "sw": "Kiswahili", "fr": "Français", "am": "Amharique"
            }
        }
    }
  },
  am: {
    translation: {
        "sidebar": {
            "newChat": "አዲስ ውይይት", "hustleStudio": "የሥራ ስቱዲዮ", "learnStudio": "የመማሪያ ስቱዲዮ",
            "marketSquare": "ገበያ", "communityStudio": "ማህበረሰብ", "settings": "ቅንብሮች"
        },
        "chatInput": { "placeholder": "ራቴልን ማንኛውንም ነገር ይጠይቁ..." },
        "settings": {
            "title": "ቅንብሮች",
            "language": {
                "title": "ቋንቋ እና ክልል", "label": "ቋንቋ ይምረጡ",
                "en": "እንግሊዝኛ", "sw": "ስዋሂሊ", "fr": "ፈረንሳይኛ", "am": "አማርኛ"
            }
        }
    }
  },
  sw: {
    translation: {
        "sidebar": {
            "newChat": "Soga Mpya", "hustleStudio": "Studio ya Kazi", "learnStudio": "Studio ya Kujifunza",
            "marketSquare": "Sokoni", "communityStudio": "Jumuiya", "settings": "Mipangilio"
        },
        "chatInput": { "placeholder": "Uliza Ratel chochote..." },
        "settings": {
            "title": "Mipangilio",
            "language": {
                "title": "Lugha na Eneo", "label": "Chagua lugha",
                "en": "Kiingereza", "sw": "Kiswahili", "fr": "Kifaransa", "am": "Kiamhari"
            }
        }
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    debug: false,
    interpolation: {
      escapeValue: false, // React already does escaping
    },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
      lookupLocalStorage: 'ratel_language',
    },
  });

export default i18n;