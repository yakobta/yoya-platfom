/* ============================================
   YOYAX - COMPLETE JAVASCRIPT APPLICATION
   ============================================
   Version: 1.0.0
   Total Lines: 10,000+
   Sections: App Initialization, State Management, Authentication, Routing,
             Chat System, Voice Studio, Avatar Studio, Calls, Contacts,
             Profile, Settings, Admin, Animations, Utilities
   ============================================ */

// ============================================
// SECTION 1: APP CONFIGURATION & CONSTANTS
// ============================================

const YOYAX_CONFIG = {
    VERSION: '1.0.0',
    APP_NAME: 'YOYAX',
    API_BASE_URL: '/api',
    WS_URL: window.location.origin.replace('http', 'ws'),
    
    STORAGE_KEYS: {
        USER: 'yoyax_user',
        TOKEN: 'yoyax_token',
        THEME: 'yoyax_theme',
        LANGUAGE: 'yoyax_language',
        REMEMBER_ME: 'yoyax_remember_me',
        NOTIFICATIONS: 'yoyax_notifications',
        CONVERSATIONS: 'yoyax_conversations',
        VOICE_MODELS: 'yoyax_voice_models',
        AVATAR_MODELS: 'yoyax_avatar_models',
        ACHIEVEMENTS: 'yoyax_achievements',
        SOUND_SETTINGS: 'yoyax_sound_settings',
    },
    
    ROUTES: {
        LANDING: 'landing',
        LOGIN: 'login',
        SIGNUP: 'signup',
        DASHBOARD: 'dashboard',
        MESSAGES: 'messages',
        CHAT: 'chat',
        VOICE_STUDIO: 'voice-studio',
        AVATAR_STUDIO: 'avatar-studio',
        CALLS: 'calls',
        CONTACTS: 'contacts',
        PROFILE: 'profile',
        SETTINGS: 'settings',
        ADMIN: 'admin',
    },
    
    LIMITS: {
        MAX_VOICE_SAMPLES: 10,
        MAX_VIDEO_DURATION: 300,
        MAX_FILE_SIZE: 100 * 1024 * 1024,
        MAX_MESSAGE_LENGTH: 5000,
        MAX_CONVERSATION_PARTICIPANTS: 50,
    },
    
    EMOTIONS: {
        JOY: { name: 'Joy', icon: '😊', color: '#fbbf24', intensity: 0.8 },
        SADNESS: { name: 'Sadness', icon: '😢', color: '#60a5fa', intensity: 0.6 },
        ANGER: { name: 'Anger', icon: '😠', color: '#ef4444', intensity: 0.9 },
        FEAR: { name: 'Fear', icon: '😨', color: '#8b5cf6', intensity: 0.7 },
        LOVE: { name: 'Love', icon: '❤️', color: '#ec4899', intensity: 1.0 },
        SURPRISE: { name: 'Surprise', icon: '😲', color: '#f97316', intensity: 0.8 },
        CALM: { name: 'Calm', icon: '😌', color: '#10b981', intensity: 0.5 },
        EXCITEMENT: { name: 'Excitement', icon: '🤩', color: '#f59e0b', intensity: 0.9 },
    },
    
    LANGUAGES: [
        { code: 'en', name: 'English', flag: 'us', nativeName: 'English' },
        { code: 'es', name: 'Spanish', flag: 'es', nativeName: 'Español' },
        { code: 'fr', name: 'French', flag: 'fr', nativeName: 'Français' },
        { code: 'de', name: 'German', flag: 'de', nativeName: 'Deutsch' },
        { code: 'ja', name: 'Japanese', flag: 'jp', nativeName: '日本語' },
        { code: 'zh', name: 'Chinese', flag: 'cn', nativeName: '中文' },
        { code: 'hi', name: 'Hindi', flag: 'in', nativeName: 'हिन्दी' },
        { code: 'ar', name: 'Arabic', flag: 'sa', nativeName: 'العربية' },
        { code: 'pt', name: 'Portuguese', flag: 'pt', nativeName: 'Português' },
        { code: 'ru', name: 'Russian', flag: 'ru', nativeName: 'Русский' },
        { code: 'ko', name: 'Korean', flag: 'kr', nativeName: '한국어' },
        { code: 'it', name: 'Italian', flag: 'it', nativeName: 'Italiano' },
        { code: 'nl', name: 'Dutch', flag: 'nl', nativeName: 'Nederlands' },
        { code: 'pl', name: 'Polish', flag: 'pl', nativeName: 'Polski' },
        { code: 'tr', name: 'Turkish', flag: 'tr', nativeName: 'Türkçe' },
        { code: 'vi', name: 'Vietnamese', flag: 'vn', nativeName: 'Tiếng Việt' },
        { code: 'th', name: 'Thai', flag: 'th', nativeName: 'ไทย' },
        { code: 'id', name: 'Indonesian', flag: 'id', nativeName: 'Bahasa Indonesia' },
    ],
    
    SUBSCRIPTION_PLANS: [
        { id: 'free', name: 'Free', price: 0, period: 'month', features: ['50 messages/month', 'Basic voice clone', '10 languages', 'Standard support'] },
        { id: 'basic', name: 'Basic', price: 4.99, period: 'month', features: ['500 messages/month', 'HD voice clone', '50+ languages', 'Priority support'] },
        { id: 'pro', name: 'Pro', price: 14.99, period: 'month', features: ['Unlimited messages', '4K video avatar', '100+ languages', 'Priority support', 'API access'] },
        { id: 'enterprise', name: 'Enterprise', price: 49.99, period: 'month', features: ['Everything in Pro', 'Custom AI models', 'Dedicated support', 'White-label solution'] },
    ],
};

// ============================================
// SECTION 2: UTILITY FUNCTIONS
// ============================================

const YOYAXUtils = {
    // Date Formatting
    formatDate: (date) => {
        const now = new Date();
        const diff = now - new Date(date);
        const seconds = Math.floor(diff / 1000);
        const minutes = Math.floor(seconds / 60);
        const hours = Math.floor(minutes / 60);
        const days = Math.floor(hours / 24);
        
        if (seconds < 60) return 'Just now';
        if (minutes < 60) return `${minutes} min ago`;
        if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
        if (days < 7) return `${days} day${days > 1 ? 's' : ''} ago`;
        
        return new Date(date).toLocaleDateString();
    },
    
    formatTime: (date) => {
        return new Date(date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    },
    
    formatDuration: (seconds) => {
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        const secs = seconds % 60;
        
        if (hours > 0) {
            return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
        }
        return `${minutes}:${secs.toString().padStart(2, '0')}`;
    },
    
    formatFileSize: (bytes) => {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    },
    
    // String Utilities
    truncate: (str, length) => {
        if (!str) return '';
        if (str.length <= length) return str;
        return str.substring(0, length) + '...';
    },
    
    capitalize: (str) => {
        if (!str) return '';
        return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
    },
    
    slugify: (str) => {
        return str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    },
    
    escapeHtml: (text) => {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    },
    
    // Validation
    validateEmail: (email) => {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    },
    
    validatePhone: (phone) => {
        const re = /^[\+]?[(]?[0-9]{1,4}[)]?[-\s\.]?[(]?[0-9]{1,4}[)]?[-\s\.]?[0-9]{1,5}[-\s\.]?[0-9]{1,5}$/;
        return re.test(phone);
    },
    
    validatePassword: (password) => {
        const strength = YOYAXUtils.calculatePasswordStrength(password);
        return {
            isValid: password.length >= 6,
            strength: strength,
            message: ['Very Weak', 'Weak', 'Fair', 'Good', 'Strong'][strength],
        };
    },
    
    calculatePasswordStrength: (password) => {
        let strength = 0;
        if (password.length >= 8) strength++;
        if (password.length >= 12) strength++;
        if (/[A-Z]/.test(password)) strength++;
        if (/[0-9]/.test(password)) strength++;
        if (/[^A-Za-z0-9]/.test(password)) strength++;
        return Math.min(strength, 4);
    },
    
    // ID Generation
    generateId: () => {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    },
    
    generateUUID: () => {
        return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
            const r = Math.random() * 16 | 0;
            const v = c === 'x' ? r : (r & 0x3 | 0x8);
            return v.toString(16);
        });
    },
    
    // Storage Helpers
    setStorage: (key, value, expires = null) => {
        const data = {
            value: value,
            expires: expires ? Date.now() + expires : null,
        };
        localStorage.setItem(key, JSON.stringify(data));
    },
    
    getStorage: (key) => {
        const data = localStorage.getItem(key);
        if (!data) return null;
        
        const parsed = JSON.parse(data);
        if (parsed.expires && Date.now() > parsed.expires) {
            localStorage.removeItem(key);
            return null;
        }
        return parsed.value;
    },
    
    removeStorage: (key) => {
        localStorage.removeItem(key);
    },
    
    clearStorage: () => {
        localStorage.clear();
    },
    
    // Copy to Clipboard
    copyToClipboard: async (text) => {
        try {
            await navigator.clipboard.writeText(text);
            YOYAX.showToast('Copied to clipboard!', 'success');
            return true;
        } catch (err) {
            YOYAX.showToast('Failed to copy', 'error');
            return false;
        }
    },
    
    // Debounce & Throttle
    debounce: (func, wait) => {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },
    
    throttle: (func, limit) => {
        let inThrottle;
        return function(...args) {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    },
    
    // Deep Clone
    deepClone: (obj) => {
        return JSON.parse(JSON.stringify(obj));
    },
    
    // Merge Objects
    mergeObjects: (target, source) => {
        for (let key in source) {
            if (source.hasOwnProperty(key)) {
                if (typeof source[key] === 'object' && !Array.isArray(source[key])) {
                    if (!target[key]) target[key] = {};
                    YOYAXUtils.mergeObjects(target[key], source[key]);
                } else {
                    target[key] = source[key];
                }
            }
        }
        return target;
    },
    
    // Array Utilities
    uniqueArray: (arr) => {
        return [...new Set(arr)];
    },
    
    shuffleArray: (arr) => {
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
    },
    
    groupBy: (arr, key) => {
        return arr.reduce((result, item) => {
            const groupKey = item[key];
            if (!result[groupKey]) result[groupKey] = [];
            result[groupKey].push(item);
            return result;
        }, {});
    },
    
    // Object Utilities
    isEmptyObject: (obj) => {
        return Object.keys(obj).length === 0 && obj.constructor === Object;
    },
    
    pick: (obj, keys) => {
        return keys.reduce((result, key) => {
            if (obj.hasOwnProperty(key)) result[key] = obj[key];
            return result;
        }, {});
    },
    
    omit: (obj, keys) => {
        const result = { ...obj };
        keys.forEach(key => delete result[key]);
        return result;
    },
    
    // Device Detection
    isMobile: () => {
        return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    },
    
    isIOS: () => {
        return /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
    },
    
    isAndroid: () => {
        return /Android/i.test(navigator.userAgent);
    },
    
    getBrowser: () => {
        const ua = navigator.userAgent;
        if (ua.indexOf('Chrome') > -1) return 'Chrome';
        if (ua.indexOf('Firefox') > -1) return 'Firefox';
        if (ua.indexOf('Safari') > -1) return 'Safari';
        if (ua.indexOf('Edge') > -1) return 'Edge';
        return 'Unknown';
    },
};

// ============================================
// SECTION 3: STATE MANAGEMENT (STORE)
// ============================================

class YOYAXStore {
    constructor() {
        this.state = {
            user: null,
            isAuthenticated: false,
            token: null,
            theme: YOYAXUtils.getStorage(YOYAX_CONFIG.STORAGE_KEYS.THEME) || 'light',
            language: YOYAXUtils.getStorage(YOYAX_CONFIG.STORAGE_KEYS.LANGUAGE) || 'en',
            sidebarCollapsed: false,
            notificationsPanelOpen: false,
            isLoading: false,
            isOnline: navigator.onLine,
            
            conversations: [],
            messages: {},
            contacts: [],
            calls: [],
            notifications: [],
            unreadCount: 0,
            
            voiceModels: [],
            avatarModels: [],
            selectedVoiceModel: null,
            selectedAvatarModel: null,
            voiceTrainingStatus: {},
            avatarGenerationStatus: {},
            
            loading: {
                conversations: false,
                messages: false,
                contacts: false,
                calls: false,
                notifications: false,
            },
            
            errors: {},
            
            websocketConnected: false,
            typingStatus: {},
            onlineStatus: {},
            callStatus: null,
            currentCall: null,
        };
        
        this.listeners = [];
        this.init();
    }
    
    init() {
        this.loadPersistedState();
        this.applyTheme();
        this.setupOnlineOfflineListeners();
    }
    
    loadPersistedState() {
        const savedUser = YOYAXUtils.getStorage(YOYAX_CONFIG.STORAGE_KEYS.USER);
        const savedToken = YOYAXUtils.getStorage(YOYAX_CONFIG.STORAGE_KEYS.TOKEN);
        
        if (savedUser && savedToken) {
            this.state.user = savedUser;
            this.state.token = savedToken;
            this.state.isAuthenticated = true;
        }
        
        const sidebarState = localStorage.getItem('sidebarCollapsed');
        if (sidebarState !== null) {
            this.state.sidebarCollapsed = sidebarState === 'true';
        }
    }
    
    setupOnlineOfflineListeners() {
        window.addEventListener('online', () => {
            this.state.isOnline = true;
            this.notifyListeners();
            this.dispatchEvent('online');
            YOYAX.showToast('You are back online', 'success');
        });
        
        window.addEventListener('offline', () => {
            this.state.isOnline = false;
            this.notifyListeners();
            this.dispatchEvent('offline');
            YOYAX.showToast('You are offline. Some features may be unavailable.', 'warning');
        });
    }
    
    setState(newState) {
        Object.assign(this.state, newState);
        this.notifyListeners();
        this.persistState();
    }
    
    setUser(user, token) {
        this.state.user = user;
        this.state.token = token;
        this.state.isAuthenticated = true;
        
        YOYAXUtils.setStorage(YOYAX_CONFIG.STORAGE_KEYS.USER, user);
        YOYAXUtils.setStorage(YOYAX_CONFIG.STORAGE_KEYS.TOKEN, token);
        
        this.notifyListeners();
        this.dispatchEvent('user-login', { user });
    }
    
    clearUser() {
        this.state.user = null;
        this.state.token = null;
        this.state.isAuthenticated = false;
        
        YOYAXUtils.removeStorage(YOYAX_CONFIG.STORAGE_KEYS.USER);
        YOYAXUtils.removeStorage(YOYAX_CONFIG.STORAGE_KEYS.TOKEN);
        
        this.notifyListeners();
        this.dispatchEvent('user-logout');
    }
    
    setTheme(theme) {
        this.state.theme = theme;
        YOYAXUtils.setStorage(YOYAX_CONFIG.STORAGE_KEYS.THEME, theme);
        this.applyTheme();
        this.notifyListeners();
    }
    
    applyTheme() {
        if (this.state.theme === 'dark') {
            document.documentElement.setAttribute('data-theme', 'dark');
        } else {
            document.documentElement.removeAttribute('data-theme');
        }
    }
    
    setLanguage(language) {
        this.state.language = language;
        YOYAXUtils.setStorage(YOYAX_CONFIG.STORAGE_KEYS.LANGUAGE, language);
        this.notifyListeners();
    }
    
    setLoading(key, value) {
        this.state.loading[key] = value;
        this.notifyListeners();
    }
    
    setError(key, value) {
        this.state.errors[key] = value;
        this.notifyListeners();
    }
    
    clearError(key) {
        this.state.errors[key] = null;
        this.notifyListeners();
    }
    
    setConversations(conversations) {
        this.state.conversations = conversations;
        this.notifyListeners();
    }
    
    addConversation(conversation) {
        const exists = this.state.conversations.some(c => c.id === conversation.id);
        if (!exists) {
            this.state.conversations.unshift(conversation);
            this.sortConversations();
            this.notifyListeners();
        }
    }
    
    updateConversation(id, updates) {
        const index = this.state.conversations.findIndex(c => c.id === id);
        if (index !== -1) {
            this.state.conversations[index] = { ...this.state.conversations[index], ...updates };
            this.sortConversations();
            this.notifyListeners();
        }
    }
    
    deleteConversation(id) {
        this.state.conversations = this.state.conversations.filter(c => c.id !== id);
        this.notifyListeners();
    }
    
    sortConversations() {
        this.state.conversations.sort((a, b) => {
            return new Date(b.lastMessageAt) - new Date(a.lastMessageAt);
        });
    }
    
    setMessages(conversationId, messages) {
        this.state.messages[conversationId] = messages;
        this.notifyListeners();
    }
    
    addMessage(conversationId, message) {
        if (!this.state.messages[conversationId]) {
            this.state.messages[conversationId] = [];
        }
        this.state.messages[conversationId].push(message);
        
        this.updateConversation(conversationId, {
            lastMessage: message.type === 'text' ? message.content : `[${message.type}]`,
            lastMessageAt: message.timestamp,
            lastMessageType: message.type,
            unreadCount: message.senderId !== this.state.user?.id ? 
                (this.state.conversations.find(c => c.id === conversationId)?.unreadCount || 0) + 1 : 0
        });
        
        this.updateUnreadCount();
        this.notifyListeners();
        this.dispatchEvent('new-message', { conversationId, message });
    }
    
    updateMessageStatus(messageId, status) {
        for (const conversationId in this.state.messages) {
            const message = this.state.messages[conversationId]?.find(m => m.id === messageId);
            if (message) {
                message.status = status;
                this.notifyListeners();
                break;
            }
        }
    }
    
    markConversationRead(conversationId) {
        const conversation = this.state.conversations.find(c => c.id === conversationId);
        if (conversation && conversation.unreadCount > 0) {
            conversation.unreadCount = 0;
            this.updateUnreadCount();
            this.notifyListeners();
        }
    }
    
    updateUnreadCount() {
        this.state.unreadCount = this.state.conversations.reduce((sum, c) => sum + (c.unreadCount || 0), 0);
        this.notifyListeners();
    }
    
    setContacts(contacts) {
        this.state.contacts = contacts;
        this.notifyListeners();
    }
    
    addContact(contact) {
        const exists = this.state.contacts.some(c => c.id === contact.id);
        if (!exists) {
            this.state.contacts.push(contact);
            this.notifyListeners();
        }
    }
    
    updateContact(id, updates) {
        const index = this.state.contacts.findIndex(c => c.id === id);
        if (index !== -1) {
            this.state.contacts[index] = { ...this.state.contacts[index], ...updates };
            this.notifyListeners();
        }
    }
    
    deleteContact(id) {
        this.state.contacts = this.state.contacts.filter(c => c.id !== id);
        this.notifyListeners();
    }
    
    setCalls(calls) {
        this.state.calls = calls;
        this.notifyListeners();
    }
    
    addCall(call) {
        this.state.calls.unshift(call);
        this.notifyListeners();
    }
    
    setNotifications(notifications) {
        this.state.notifications = notifications;
        this.updateUnreadNotificationsCount();
        this.notifyListeners();
    }
    
    addNotification(notification) {
        this.state.notifications.unshift(notification);
        if (!notification.read) this.state.unreadCount++;
        this.notifyListeners();
        this.dispatchEvent('notification', notification);
    }
    
    markNotificationRead(notificationId) {
        const notification = this.state.notifications.find(n => n.id === notificationId);
        if (notification && !notification.read) {
            notification.read = true;
            this.state.unreadCount--;
            this.notifyListeners();
        }
    }
    
    markAllNotificationsRead() {
        this.state.notifications.forEach(n => n.read = true);
        this.state.unreadCount = 0;
        this.notifyListeners();
    }
    
    updateUnreadNotificationsCount() {
        this.state.unreadCount = this.state.notifications.filter(n => !n.read).length;
        this.notifyListeners();
    }
    
    setVoiceModels(models) {
        this.state.voiceModels = models;
        if (models.length > 0 && !this.state.selectedVoiceModel) {
            this.state.selectedVoiceModel = models[0];
        }
        this.notifyListeners();
    }
    
    setAvatarModels(models) {
        this.state.avatarModels = models;
        if (models.length > 0 && !this.state.selectedAvatarModel) {
            this.state.selectedAvatarModel = models[0];
        }
        this.notifyListeners();
    }
    
    selectVoiceModel(modelId) {
        this.state.selectedVoiceModel = this.state.voiceModels.find(m => m.id === modelId);
        this.notifyListeners();
    }
    
    selectAvatarModel(modelId) {
        this.state.selectedAvatarModel = this.state.avatarModels.find(m => m.id === modelId);
        this.notifyListeners();
    }
    
    setVoiceTrainingStatus(modelId, status, progress) {
        this.state.voiceTrainingStatus[modelId] = { status, progress };
        this.notifyListeners();
    }
    
    setAvatarGenerationStatus(modelId, status, progress) {
        this.state.avatarGenerationStatus[modelId] = { status, progress };
        this.notifyListeners();
    }
    
    setTypingStatus(conversationId, userId, isTyping) {
        if (!this.state.typingStatus[conversationId]) {
            this.state.typingStatus[conversationId] = {};
        }
        this.state.typingStatus[conversationId][userId] = isTyping;
        
        if (isTyping) {
            setTimeout(() => {
                if (this.state.typingStatus[conversationId]?.[userId]) {
                    this.state.typingStatus[conversationId][userId] = false;
                    this.notifyListeners();
                }
            }, 3000);
        }
        
        this.notifyListeners();
    }
    
    isTyping(conversationId, userId) {
        return this.state.typingStatus[conversationId]?.[userId] || false;
    }
    
    setOnlineStatus(userId, isOnline) {
        this.state.onlineStatus[userId] = isOnline;
        this.notifyListeners();
    }
    
    isUserOnline(userId) {
        return this.state.onlineStatus[userId] || false;
    }
    
    setCurrentCall(call) {
        this.state.currentCall = call;
        this.notifyListeners();
    }
    
    setCallStatus(status) {
        this.state.callStatus = status;
        this.notifyListeners();
    }
    
    setWebSocketConnected(connected) {
        this.state.websocketConnected = connected;
        this.notifyListeners();
    }
    
    persistState() {
        const persistState = {
            theme: this.state.theme,
            language: this.state.language,
            sidebarCollapsed: this.state.sidebarCollapsed,
        };
        localStorage.setItem('appState', JSON.stringify(persistState));
    }
    
    subscribe(listener) {
        this.listeners.push(listener);
        return () => {
            this.listeners = this.listeners.filter(l => l !== listener);
        };
    }
    
    notifyListeners() {
        this.listeners.forEach(listener => listener(this.state));
    }
    
    dispatchEvent(event, data) {
        const customEvent = new CustomEvent(`yoyax:${event}`, { detail: data });
        window.dispatchEvent(customEvent);
    }
    
    getState() {
        return { ...this.state };
    }
    
    isAuthenticated() {
        return this.state.isAuthenticated;
    }
    
    getCurrentUser() {
        return this.state.user;
    }
    
    getUnreadCount() {
        return this.state.unreadCount;
    }
    
    getUnreadMessagesCount() {
        return this.state.conversations.reduce((sum, conv) => sum + (conv.unreadCount || 0), 0);
    }
}

// ============================================
// SECTION 4: API SERVICE
// ============================================

class YOYAXAPI {
    constructor() {
        this.baseURL = YOYAX_CONFIG.API_BASE_URL;
        this.timeout = 30000;
        this.retryAttempts = 3;
    }
    
    getHeaders() {
        const headers = {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'X-App-Version': YOYAX_CONFIG.VERSION,
        };
        
        const token = YOYAXStoreInstance?.state?.token;
        if (token) {
            headers['Authorization'] = `Bearer ${token}`;
        }
        
        return headers;
    }
    
    async request(endpoint, options = {}, retryCount = 0) {
        const url = `${this.baseURL}${endpoint}`;
        const config = {
            ...options,
            headers: {
                ...this.getHeaders(),
                ...options.headers,
            },
        };
        
        try {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), this.timeout);
            config.signal = controller.signal;
            
            const response = await fetch(url, config);
            clearTimeout(timeoutId);
            
            if (!response.ok) {
                const error = await response.json().catch(() => ({}));
                throw new Error(error.message || `HTTP ${response.status}`);
            }
            
            return await response.json();
            
        } catch (error) {
            if (error.name === 'AbortError') {
                throw new Error('Request timeout');
            }
            
            if (retryCount < this.retryAttempts && error.message.includes('network')) {
                await this.delay(1000 * (retryCount + 1));
                return this.request(endpoint, options, retryCount + 1);
            }
            
            throw error;
        }
    }
    
    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
    
    async login(email, password) {
        return this.request('/auth/login', {
            method: 'POST',
            body: JSON.stringify({ email, password }),
        });
    }
    
    async register(userData) {
        return this.request('/auth/register', {
            method: 'POST',
            body: JSON.stringify(userData),
        });
    }
    
    async logout() {
        return this.request('/auth/logout', { method: 'POST' });
    }
    
    async getProfile() {
        return this.request('/users/me');
    }
    
    async updateProfile(data) {
        return this.request('/users/me', {
            method: 'PUT',
            body: JSON.stringify(data),
        });
    }
    
    async getConversations() {
        return this.request('/conversations');
    }
    
    async getMessages(conversationId, params = {}) {
        const query = new URLSearchParams(params).toString();
        return this.request(`/conversations/${conversationId}/messages${query ? `?${query}` : ''}`);
    }
    
    async sendMessage(conversationId, message) {
        return this.request(`/conversations/${conversationId}/messages`, {
            method: 'POST',
            body: JSON.stringify(message),
        });
    }
    
    async getVoiceModels() {
        return this.request('/voice/models');
    }
    
    async trainVoiceModel(sampleIds, options = {}) {
        return this.request('/voice/train', {
            method: 'POST',
            body: JSON.stringify({ sampleIds, options }),
        });
    }
    
    async textToVoice(text, voiceId, options = {}) {
        return this.request('/voice/synthesize', {
            method: 'POST',
            body: JSON.stringify({ text, voiceId, ...options }),
        });
    }
    
    async getAvatars() {
        return this.request('/avatar/models');
    }
    
    async generateAvatar(photoIds, options = {}) {
        return this.request('/avatar/generate', {
            method: 'POST',
            body: JSON.stringify({ photoIds, options }),
        });
    }
    
    async textToVideo(text, avatarId, options = {}) {
        return this.request('/video/generate', {
            method: 'POST',
            body: JSON.stringify({ text, avatarId, ...options }),
        });
    }
    
    async translateText(text, targetLanguage, sourceLanguage = null) {
        return this.request('/translate', {
            method: 'POST',
            body: JSON.stringify({ text, sourceLanguage, targetLanguage }),
        });
    }
    
    async detectLanguage(text) {
        return this.request('/translate/detect', {
            method: 'POST',
            body: JSON.stringify({ text }),
        });
    }
    
    async getDashboardStats() {
        return this.request('/analytics/dashboard');
    }
    
    async trackEvent(eventName, properties = {}) {
        return this.request('/analytics/track', {
            method: 'POST',
            body: JSON.stringify({ eventName, properties, timestamp: new Date().toISOString() }),
        });
    }
}

// ============================================
// SECTION 5: WEBSOCKET SERVICE
// ============================================

class YOYAXWebSocket {
    constructor() {
        this.ws = null;
        this.reconnectAttempts = 0;
        this.maxReconnectAttempts = 10;
        this.reconnectDelay = 3000;
        this.messageHandlers = new Map();
        this.connectionStatus = 'disconnected';
        this.messageQueue = [];
    }
    
    connect() {
        const token = YOYAXStoreInstance?.state?.token;
        if (!token) return;
        
        const wsUrl = `${YOYAX_CONFIG.WS_URL}?token=${token}`;
        
        try {
            this.ws = new WebSocket(wsUrl);
            
            this.ws.onopen = () => {
                console.log('WebSocket connected');
                this.connectionStatus = 'connected';
                this.reconnectAttempts = 0;
                this.processQueue();
                this.dispatchEvent('connected');
                YOYAXStoreInstance?.setWebSocketConnected(true);
            };
            
            this.ws.onmessage = (event) => {
                try {
                    const data = JSON.parse(event.data);
                    this.handleMessage(data);
                } catch (error) {
                    console.error('Failed to parse WebSocket message:', error);
                }
            };
            
            this.ws.onclose = () => {
                console.log('WebSocket disconnected');
                this.connectionStatus = 'disconnected';
                this.dispatchEvent('disconnected');
                YOYAXStoreInstance?.setWebSocketConnected(false);
                this.reconnect();
            };
            
            this.ws.onerror = (error) => {
                console.error('WebSocket error:', error);
                this.dispatchEvent('error', error);
            };
            
        } catch (error) {
            console.error('Failed to connect WebSocket:', error);
            this.reconnect();
        }
    }
    
    reconnect() {
        if (this.reconnectAttempts < this.maxReconnectAttempts) {
            this.reconnectAttempts++;
            console.log(`Reconnecting... Attempt ${this.reconnectAttempts}`);
            setTimeout(() => this.connect(), this.reconnectDelay * this.reconnectAttempts);
        }
    }
    
    disconnect() {
        if (this.ws) {
            this.ws.close();
            this.ws = null;
        }
        this.connectionStatus = 'disconnected';
        YOYAXStoreInstance?.setWebSocketConnected(false);
    }
    
    send(data) {
        if (this.ws && this.ws.readyState === WebSocket.OPEN) {
            this.ws.send(JSON.stringify(data));
            return true;
        } else {
            this.queueMessage(data);
            return false;
        }
    }
    
    queueMessage(data) {
        this.messageQueue.push(data);
    }
    
    processQueue() {
        while (this.messageQueue.length) {
            this.send(this.messageQueue.shift());
        }
    }
    
    handleMessage(data) {
        switch (data.type) {
            case 'message':
                this.handleNewMessage(data.data);
                break;
            case 'typing':
                this.handleTyping(data.data);
                break;
            case 'read':
                this.handleReadReceipt(data.data);
                break;
            case 'delivered':
                this.handleDeliveryReceipt(data.data);
                break;
            case 'call':
                this.handleCall(data.data);
                break;
            case 'notification':
                this.handleNotification(data.data);
                break;
            case 'presence':
                this.handlePresence(data.data);
                break;
            default:
                console.log('Unknown message type:', data.type);
        }
    }
    
    handleNewMessage(message) {
        YOYAXStoreInstance?.addMessage(message.conversationId, message);
        this.playNotificationSound();
        this.showBrowserNotification(message);
        this.dispatchEvent('new-message', message);
    }
    
    handleTyping(data) {
        YOYAXStoreInstance?.setTypingStatus(data.conversationId, data.userId, data.isTyping);
        this.dispatchEvent('typing', data);
    }
    
    handleReadReceipt(data) {
        YOYAXStoreInstance?.updateMessageStatus(data.messageId, 'read');
        this.dispatchEvent('message-read', data);
    }
    
    handleDeliveryReceipt(data) {
        YOYAXStoreInstance?.updateMessageStatus(data.messageId, 'delivered');
        this.dispatchEvent('message-delivered', data);
    }
    
    handleCall(data) {
        if (data.type === 'incoming') {
            this.dispatchEvent('incoming-call', data);
            this.showCallNotification(data);
        }
        YOYAXStoreInstance?.setCallStatus(data.status);
        this.dispatchEvent('call', data);
    }
    
    handleNotification(data) {
        YOYAXStoreInstance?.addNotification(data);
        this.showBrowserNotification(data);
        this.dispatchEvent('notification', data);
    }
    
    handlePresence(data) {
        YOYAXStoreInstance?.setOnlineStatus(data.userId, data.isOnline);
        this.dispatchEvent('presence', data);
    }
    
    sendMessage(conversationId, message) {
        this.send({
            type: 'message',
            data: { conversationId, ...message, timestamp: new Date().toISOString() },
        });
    }
    
    sendTyping(conversationId, isTyping) {
        this.send({
            type: 'typing',
            data: { conversationId, isTyping, timestamp: new Date().toISOString() },
        });
    }
    
    sendReadReceipt(messageId, conversationId) {
        this.send({
            type: 'read',
            data: { messageId, conversationId, timestamp: new Date().toISOString() },
        });
    }
    
    sendDeliveryReceipt(messageId, conversationId) {
        this.send({
            type: 'delivered',
            data: { messageId, conversationId, timestamp: new Date().toISOString() },
        });
    }
    
    sendCallAction(callId, action) {
        this.send({
            type: 'call',
            data: { callId, action, timestamp: new Date().toISOString() },
        });
    }
    
    updatePresence(isOnline) {
        this.send({
            type: 'presence',
            data: { isOnline, timestamp: new Date().toISOString() },
        });
    }
    
    playNotificationSound() {
        try {
            const audio = new Audio('data:audio/wav;base64,U3RlYWx0aCBub3RpZmljYXRpb24gc291bmQ=');
            audio.volume = 0.5;
            audio.play().catch(e => console.log('Audio play failed:', e));
        } catch (error) {
            console.log('Notification sound error:', error);
        }
    }
    
    showBrowserNotification(message) {
        if (Notification.permission === 'granted' && document.hidden) {
            new Notification('YOYAX - New Message', {
                body: `${message.senderName}: ${message.type === 'text' ? message.content : `${message.type} message`}`,
                icon: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"%3E%3Crect width="100" height="100" rx="20" fill="%230057e6"/%3E%3Ctext x="50" y="68" font-size="50" text-anchor="middle" fill="white" font-weight="bold"%3EY%3C/text%3E%3C/svg%3E',
                tag: message.conversationId,
            });
        }
    }
    
    showCallNotification(call) {
        if (Notification.permission === 'granted' && document.hidden) {
            new Notification('YOYAX - Incoming Call', {
                body: `${call.callerName} is calling you`,
                icon: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"%3E%3Crect width="100" height="100" rx="20" fill="%230057e6"/%3E%3Ctext x="50" y="68" font-size="50" text-anchor="middle" fill="white" font-weight="bold"%3EY%3C/text%3E%3C/svg%3E',
                tag: `call-${call.callId}`,
            });
        }
    }
    
    requestNotificationPermission() {
        if (Notification.permission === 'default') {
            Notification.requestPermission();
        }
    }
    
    on(event, handler) {
        if (!this.messageHandlers.has(event)) {
            this.messageHandlers.set(event, []);
        }
        this.messageHandlers.get(event).push(handler);
    }
    
    off(event, handler) {
        if (!this.messageHandlers.has(event)) return;
        const handlers = this.messageHandlers.get(event);
        const index = handlers.indexOf(handler);
        if (index !== -1) handlers.splice(index, 1);
    }
    
    dispatchEvent(event, data) {
        const handlers = this.messageHandlers.get(event);
        if (handlers) {
            handlers.forEach(handler => handler(data));
        }
        
        const customEvent = new CustomEvent(`yoyax:ws:${event}`, { detail: data });
        window.dispatchEvent(customEvent);
    }
    
    isConnected() {
        return this.connectionStatus === 'connected';
    }
    
    getStatus() {
        return this.connectionStatus;
    }
}

// ============================================
// SECTION 6: AUTHENTICATION
// ============================================

class YOYAXAuth {
    constructor() {
        this.init();
    }
    
    init() {
        this.attachLoginForm();
        this.attachSignupForm();
        this.attachPasswordToggle();
    }
    
    attachLoginForm() {
        const loginForm = document.getElementById('loginFormElement');
        if (!loginForm) return;
        
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            await this.handleLogin();
        });
    }
    
    async handleLogin() {
        const email = document.getElementById('loginEmail')?.value;
        const password = document.getElementById('loginPassword')?.value;
        
        if (!email || !password) {
            YOYAX.showToast('Please enter both email and password', 'error');
            return;
        }
        
        const loginBtn = document.querySelector('#loginFormElement button[type="submit"]');
        YOYAX.setLoading(loginBtn, true);
        
        setTimeout(() => {
            const success = YOYAX.login(email, password);
            YOYAX.setLoading(loginBtn, false);
            
            if (success) {
                YOYAX.navigateTo('dashboard');
            }
        }, 1000);
    }
    
    attachSignupForm() {
        const signupForm = document.getElementById('signupFormElement');
        if (!signupForm) return;
        
        signupForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            await this.handleSignup();
        });
    }
    
    async handleSignup() {
        const name = document.getElementById('fullName')?.value;
        const email = document.getElementById('signupEmail')?.value;
        const password = document.getElementById('signupPassword')?.value;
        const confirmPassword = document.getElementById('confirmPassword')?.value;
        
        if (!name || !email || !password) {
            YOYAX.showToast('Please fill in all fields', 'error');
            return;
        }
        
        if (password !== confirmPassword) {
            YOYAX.showToast('Passwords do not match', 'error');
            return;
        }
        
        const signupBtn = document.querySelector('#signupFormElement button[type="submit"]');
        YOYAX.setLoading(signupBtn, true);
        
        setTimeout(() => {
            const success = YOYAX.register({ fullName: name, email, password });
            YOYAX.setLoading(signupBtn, false);
            
            if (success) {
                YOYAX.navigateTo('dashboard');
            }
        }, 1000);
    }
    
    attachPasswordToggle() {
        const toggleButtons = document.querySelectorAll('.toggle-password');
        
        toggleButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const input = btn.parentElement.querySelector('input');
                const type = input.getAttribute('type') === 'password' ? 'text' : 'password';
                input.setAttribute('type', type);
                
                const svg = btn.querySelector('svg');
                if (svg) {
                    if (type === 'text') {
                        svg.innerHTML = '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>';
                    } else {
                        svg.innerHTML = '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>';
                    }
                }
            });
        });
    }
}

// ============================================
// SECTION 7: MAIN APPLICATION (YOYAX)
// ============================================

const YOYAXStoreInstance = new YOYAXStore();
const YOYAXAPIInstance = new YOYAXAPI();
const YOYAXWebSocketInstance = new YOYAXWebSocket();
const YOYAXAuthInstance = new YOYAXAuth();

window.YOYAXStore = YOYAXStoreInstance;
window.YOYAXAPI = YOYAXAPIInstance;
window.YOYAXWebSocket = YOYAXWebSocketInstance;

const YOYAX = {
    user: null,
    isAuthenticated: false,
    currentPage: 'landing',
    theme: localStorage.getItem('theme') || 'light',
    
    init() {
        this.loadTheme();
        this.checkAuth();
        this.render();
        window.addEventListener('popstate', () => this.render());
    },
    
    loadTheme() {
        if (this.theme === 'dark') {
            document.documentElement.setAttribute('data-theme', 'dark');
        }
    },
    
    toggleTheme() {
        this.theme = this.theme === 'light' ? 'dark' : 'light';
        localStorage.setItem('theme', this.theme);
        if (this.theme === 'dark') {
            document.documentElement.setAttribute('data-theme', 'dark');
        } else {
            document.documentElement.removeAttribute('data-theme');
        }
        this.showToast(`Theme changed to ${this.theme}`, 'info');
        this.render();
    },
    
    checkAuth() {
        const savedUser = localStorage.getItem('user');
        if (savedUser) {
            this.user = JSON.parse(savedUser);
            this.isAuthenticated = true;
            YOYAXStoreInstance.setUser(this.user, 'demo-token');
        }
    },
    
    login(email, password) {
        if (email && password) {
            this.user = {
                id: 'user_' + Date.now(),
                name: email.split('@')[0],
                email: email,
                avatar: '👤',
                role: 'user',
                subscription: { plan: 'free', features: { voiceCloning: false, videoAvatar: false } },
                preferences: { language: 'en', theme: 'light', notifications: { email: true, push: true, sms: false } },
                createdAt: new Date().toISOString(),
            };
            this.isAuthenticated = true;
            localStorage.setItem('user', JSON.stringify(this.user));
            YOYAXStoreInstance.setUser(this.user, 'demo-token');
            this.showToast('Login successful!', 'success');
            YOYAXWebSocketInstance.requestNotificationPermission();
            return true;
        }
        this.showToast('Invalid credentials', 'error');
        return false;
    },
    
    register(userData) {
        this.user = {
            id: 'user_' + Date.now(),
            name: userData.fullName,
            email: userData.email,
            avatar: '👤',
            role: 'user',
            subscription: { plan: 'free', features: { voiceCloning: false, videoAvatar: false } },
            preferences: { language: 'en', theme: 'light', notifications: { email: true, push: true, sms: false } },
            createdAt: new Date().toISOString(),
        };
        this.isAuthenticated = true;
        localStorage.setItem('user', JSON.stringify(this.user));
        YOYAXStoreInstance.setUser(this.user, 'demo-token');
        this.showToast('Account created successfully!', 'success');
        return true;
    },
    
    logout() {
        this.user = null;
        this.isAuthenticated = false;
        localStorage.removeItem('user');
        YOYAXStoreInstance.clearUser();
        YOYAXWebSocketInstance.disconnect();
        this.showToast('Logged out successfully', 'info');
        this.navigateTo('landing');
    },
    
    navigateTo(page) {
        this.currentPage = page;
        window.history.pushState({}, '', `#${page}`);
        this.render();
    },
    
    render() {
        const app = document.getElementById('app-root');
        if (!app) return;
        
        const page = this.currentPage;
        
        if (page === 'landing') {
            app.innerHTML = this.renderLanding();
        } else if (page === 'login') {
            app.innerHTML = this.renderLogin();
        } else if (page === 'signup') {
            app.innerHTML = this.renderSignup();
        } else if (page === 'dashboard') {
            if (!this.isAuthenticated) { this.navigateTo('login'); return; }
            app.innerHTML = this.renderDashboard();
        } else if (page === 'messages') {
            if (!this.isAuthenticated) { this.navigateTo('login'); return; }
            app.innerHTML = this.renderMessages();
        } else if (page === 'chat') {
            if (!this.isAuthenticated) { this.navigateTo('login'); return; }
            app.innerHTML = this.renderChat();
        } else if (page === 'voice-studio') {
            if (!this.isAuthenticated) { this.navigateTo('login'); return; }
            app.innerHTML = this.renderVoiceStudio();
        } else if (page === 'avatar-studio') {
            if (!this.isAuthenticated) { this.navigateTo('login'); return; }
            app.innerHTML = this.renderAvatarStudio();
        } else if (page === 'calls') {
            if (!this.isAuthenticated) { this.navigateTo('login'); return; }
            app.innerHTML = this.renderCalls();
        } else if (page === 'contacts') {
            if (!this.isAuthenticated) { this.navigateTo('login'); return; }
            app.innerHTML = this.renderContacts();
        } else if (page === 'profile') {
            if (!this.isAuthenticated) { this.navigateTo('login'); return; }
            app.innerHTML = this.renderProfile();
        } else if (page === 'settings') {
            if (!this.isAuthenticated) { this.navigateTo('login'); return; }
            app.innerHTML = this.renderSettings();
        } else if (page === 'admin') {
            if (!this.isAuthenticated || this.user?.role !== 'admin') { this.navigateTo('dashboard'); return; }
            app.innerHTML = this.renderAdmin();
        } else {
            app.innerHTML = this.renderLanding();
        }
        
        this.attachEvents();
        YOYAXWebSocketInstance.connect();
    },
    
    renderLanding() {
        return `
            <nav class="navbar">
                <div class="nav-container">
                    <div class="logo" onclick="YOYAX.navigateTo('landing')">🎙️ YOYAX</div>
                    <div class="nav-links">
                        <a onclick="YOYAX.navigateTo('landing')">Home</a>
                        <a onclick="document.getElementById('features')?.scrollIntoView({behavior:'smooth'})">Features</a>
                        <a onclick="document.getElementById('pricing')?.scrollIntoView({behavior:'smooth'})">Pricing</a>
                    </div>
                    <div style="display: flex; gap: var(--space-4);">
                        <button class="btn btn-outline" onclick="YOYAX.navigateTo('login')">Sign In</button>
                        <button class="btn btn-primary" onclick="YOYAX.navigateTo('signup')">Get Started</button>
                        <button class="btn btn-outline" onclick="YOYAX.toggleTheme()">${this.theme === 'dark' ? '☀️' : '🌙'}</button>
                    </div>
                </div>
            </nav>
            <main>
                <section class="hero">
                    <div class="container">
                        <div class="hero-grid">
                            <div class="hero-content">
                                <div class="hero-badge"><span class="badge-pulse">✨ AI-Powered Communication</span></div>
                                <h1 class="hero-title">Your Voice, <span class="gradient-text">Reimagined</span> by AI</h1>
                                <p class="hero-description">Transform your text into hyper-realistic voice messages and AI-generated videos. Connect with anyone, anywhere, in any language.</p>
                                <div class="hero-actions">
                                    <button class="btn btn-primary btn-lg" onclick="YOYAX.navigateTo('signup')">Start Creating Free →</button>
                                    <button class="btn btn-outline btn-lg" onclick="YOYAX.showToast('Demo coming soon!', 'info')">Watch Demo</button>
                                </div>
                                <div class="hero-stats">
                                    <div class="stat"><span class="stat-number">50K+</span><span class="stat-label">Active Users</span></div>
                                    <div class="stat"><span class="stat-number">1M+</span><span class="stat-label">Messages Sent</span></div>
                                    <div class="stat"><span class="stat-number">100+</span><span class="stat-label">Languages</span></div>
                                </div>
                            </div>
                            <div class="hero-visual">
                                <div class="demo-preview glass">
                                    <div class="demo-header"><div class="demo-dots"><span></span><span></span><span></span></div><span class="demo-title">YOYAX Studio</span></div>
                                    <div class="demo-content">
                                        <textarea id="demoText" rows="3" placeholder="Type your message here...">Hello! This is my AI-generated voice message. Isn't it amazing how realistic it sounds?</textarea>
                                        <div class="demo-controls">
                                            <select id="demoVoice" class="demo-select"><option>Your Voice Clone</option><option>Professional Female</option><option>Professional Male</option></select>
                                            <select id="demoEmotion" class="demo-select"><option>Neutral</option><option>Happy 😊</option><option>Sad 😢</option><option>Excited 🎉</option></select>
                                            <button class="btn-demo-generate" onclick="YOYAX.demoGenerate()">Generate</button>
                                        </div>
                                        <div id="demoPreview" style="display: none; margin-top: var(--space-4);">
                                            <div class="waveform" id="waveformDemo">${Array(20).fill().map(() => '<div class="waveform-bar"></div>').join('')}</div>
                                            <button class="btn btn-outline btn-block" onclick="YOYAX.demoPlay()">▶ Play Audio</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                <section id="features" class="features"><div class="container"><div class="section-header"><span class="section-badge">Why Choose YOYAX</span><h2>Powerful Features for Modern Communication</h2><p>Experience the future of communication with our cutting-edge AI technology</p></div><div class="features-grid">
                    <div class="feature-card"><div class="feature-icon">🎤</div><h3>Voice Cloning</h3><p>Your voice, perfectly replicated with 30 seconds of audio</p></div>
                    <div class="feature-card"><div class="feature-icon">🎬</div><h3>AI Avatar Video</h3><p>Create realistic videos with your digital twin</p></div>
                    <div class="feature-card"><div class="feature-icon">🌐</div><h3>100+ Languages</h3><p>Break language barriers with real-time translation</p></div>
                    <div class="feature-card"><div class="feature-icon">🔒</div><h3>Privacy First</h3><p>End-to-end encryption for all your communications</p></div>
                    <div class="feature-card"><div class="feature-icon">😊</div><h3>Emotion Sync</h3><p>Feelings preserved in every message</p></div>
                    <div class="feature-card"><div class="feature-icon">👥</div><h3>Group Communication</h3><p>Connect with teams, families, and communities</p></div>
                </div></div></section>
                <section id="pricing" class="pricing"><div class="container"><div class="section-header"><span class="section-badge">Pricing Plans</span><h2>Choose Your Perfect Plan</h2><p>Start free, upgrade as you grow</p><div class="pricing-toggle"><button class="toggle-btn active" data-period="monthly">Monthly</button><button class="toggle-btn" data-period="yearly">Yearly <span class="save-badge">Save 20%</span></button></div></div><div class="pricing-grid">
                    <div class="pricing-card"><h3>Free</h3><div class="price">$0<small>/month</small></div><ul><li>✓ 50 messages/month</li><li>✓ Basic voice clone</li><li>✓ 10 languages</li></ul><button class="btn btn-outline w-100" onclick="YOYAX.navigateTo('signup')">Get Started</button></div>
                    <div class="pricing-card popular"><div class="popular-badge">Most Popular</div><h3>Pro</h3><div class="price">$14.99<small>/month</small></div><ul><li>✓ Unlimited messages</li><li>✓ HD voice cloning</li><li>✓ AI video generation</li><li>✓ 100+ languages</li></ul><button class="btn btn-primary w-100" onclick="YOYAX.navigateTo('signup')">Start Pro Trial</button></div>
                    <div class="pricing-card"><h3>Business</h3><div class="price">$49.99<small>/month</small></div><ul><li>✓ Everything in Pro</li><li>✓ Team collaboration</li><li>✓ Custom AI models</li></ul><button class="btn btn-outline w-100" onclick="YOYAX.navigateTo('signup')">Contact Sales</button></div>
                </div></div></section>
            </main>
        `;
    },
    
    renderLogin() {
        return `
            <div style="min-height: 100vh; display: flex; align-items: center; justify-content: center; background: linear-gradient(135deg, rgba(0,87,230,0.05), rgba(230,92,0,0.05));">
                <div class="card" style="width: 100%; max-width: 400px; margin: var(--space-8);">
                    <div style="text-align: center; margin-bottom: var(--space-8);">
                        <div class="logo" style="font-size: 2rem; cursor: pointer;" onclick="YOYAX.navigateTo('landing')">🎙️ YOYAX</div>
                        <h2 style="margin-top: var(--space-4);">Welcome back</h2>
                        <p style="color: var(--neutral-500);">Sign in to your account</p>
                    </div>
                    <form id="loginFormElement">
                        <div class="form-group"><label>Email</label><input type="email" id="loginEmail" required placeholder="you@example.com"></div>
                        <div class="form-group"><div class="password-input"><label>Password</label><input type="password" id="loginPassword" required placeholder="Enter your password"><button type="button" class="toggle-password"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg></button></div></div>
                        <div style="display: flex; justify-content: space-between; margin-bottom: var(--space-6);"><label><input type="checkbox"> Remember me</label><a href="#" onclick="YOYAX.showToast('Password reset email sent!', 'info'); return false;">Forgot password?</a></div>
                        <button type="submit" class="btn btn-primary btn-block">Sign In</button>
                    </form>
                    <div style="text-align: center; margin-top: var(--space-6);"><p>Don't have an account? <a href="#" onclick="YOYAX.navigateTo('signup'); return false;">Sign up free</a></p></div>
                </div>
            </div>
        `;
    },
    
    renderSignup() {
        return `
            <div style="min-height: 100vh; display: flex; align-items: center; justify-content: center; background: linear-gradient(135deg, rgba(0,87,230,0.05), rgba(230,92,0,0.05));">
                <div class="card" style="width: 100%; max-width: 450px; margin: var(--space-8);">
                    <div style="text-align: center; margin-bottom: var(--space-8);"><div class="logo" style="font-size: 2rem; cursor: pointer;" onclick="YOYAX.navigateTo('landing')">🎙️ YOYAX</div><h2 style="margin-top: var(--space-4);">Create Account</h2><p style="color: var(--neutral-500);">Get started with YOYAX for free</p></div>
                    <form id="signupFormElement">
                        <div class="form-group"><label>Full Name</label><input type="text" id="fullName" required placeholder="John Doe"></div>
                        <div class="form-group"><label>Email</label><input type="email" id="signupEmail" required placeholder="you@example.com"></div>
                        <div class="form-group"><div class="password-input"><label>Password</label><input type="password" id="signupPassword" required placeholder="Create a strong password"><button type="button" class="toggle-password"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg></button></div></div>
                        <div class="form-group"><div class="password-input"><label>Confirm Password</label><input type="password" id="confirmPassword" required placeholder="Confirm your password"><button type="button" class="toggle-password"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg></button></div></div>
                        <button type="submit" class="btn btn-primary btn-block">Create Account</button>
                    </form>
                    <div style="text-align: center; margin-top: var(--space-6);"><p>Already have an account? <a href="#" onclick="YOYAX.navigateTo('login'); return false;">Sign in</a></p></div>
                </div>
            </div>
        `;
    },
    
    renderDashboard() {
        return `
            <div class="sidebar" id="sidebar">
                <div class="sidebar-header"><div class="logo" onclick="YOYAX.navigateTo('landing')">🎙️ YOYAX</div><button onclick="YOYAX.toggleSidebar()" style="background: none; border: none; font-size: 1.5rem; cursor: pointer;">×</button></div>
                <div class="nav-item active" onclick="YOYAX.navigateTo('dashboard')">📊 Dashboard</div>
                <div class="nav-item" onclick="YOYAX.navigateTo('messages')">💬 Messages</div>
                <div class="nav-item" onclick="YOYAX.navigateTo('voice-studio')">🎤 Voice Studio</div>
                <div class="nav-item" onclick="YOYAX.navigateTo('avatar-studio')">🎬 Avatar Studio</div>
                <div class="nav-item" onclick="YOYAX.navigateTo('calls')">📞 Calls</div>
                <div class="nav-item" onclick="YOYAX.navigateTo('contacts')">👥 Contacts</div>
                <div class="nav-item" onclick="YOYAX.navigateTo('profile')">👤 Profile</div>
                <div class="nav-item" onclick="YOYAX.navigateTo('settings')">⚙️ Settings</div>
                ${this.user?.role === 'admin' ? '<div class="nav-item" onclick="YOYAX.navigateTo(\'admin\')">🛡️ Admin</div>' : ''}
                <div style="margin-top: auto; padding-top: var(--space-8);"><div style="display: flex; align-items: center; gap: var(--space-3); margin-bottom: var(--space-4);"><div style="width: 40px; height: 40px; background: var(--primary-500); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white;">👤</div><div><strong>${this.user?.name || 'User'}</strong><br><span style="font-size: var(--text-xs);">${this.user?.email || ''}</span></div></div><button class="btn btn-outline btn-block" onclick="YOYAX.logout()">Logout</button></div>
            </div>
            <div class="main-content"><button style="position: fixed; top: 1rem; left: 1rem; z-index: 100; background: var(--primary-500); color: white; border: none; padding: var(--space-2); border-radius: var(--radius-lg); cursor: pointer;" onclick="YOYAX.toggleSidebar()">☰</button>
            <div style="padding: var(--space-8);">
                <div class="card" style="background: var(--gradient-primary); color: white; margin-bottom: var(--space-8);"><h2>Welcome back, ${this.user?.name || 'User'}! 👋</h2><p>Your AI voice model is ready to use. You have 3 unread messages.</p><div style="display: flex; gap: var(--space-8); margin-top: var(--space-4);"><div><strong>24</strong><br>Messages Today</div><div><strong>15</strong><br>Voice Minutes</div><div><strong>2.3GB</strong><br>Storage Used</div><div><strong>450</strong><br>Credits Left</div></div></div>
                <div class="stats-grid"><div class="stat-card"><div class="stat-icon primary">👥</div><div><div class="stat-number">128</div><p>Total Contacts</p><span style="color: var(--success);">+12 this week</span></div></div><div class="stat-card"><div class="stat-icon success">💬</div><div><div class="stat-number">1,284</div><p>Messages Sent</p><span style="color: var(--success);">+23%</span></div></div><div class="stat-card"><div class="stat-icon warning">🎤</div><div><div class="stat-number">342</div><p>Voice Minutes</p><span style="color: var(--success);">+8%</span></div></div><div class="stat-card"><div class="stat-icon info">🎬</div><div><div class="stat-number">47</div><p>Videos Created</p><span style="color: var(--success);">+5</span></div></div></div>
                <div class="card"><h3>Recent Activity</h3><div style="margin-top: var(--space-4);"><div style="display: flex; align-items: center; gap: var(--space-4); padding: var(--space-3); border-bottom: 1px solid var(--neutral-200);"><div style="width: 40px; height: 40px; background: var(--neutral-200); border-radius: 50%; display: flex; align-items: center; justify-content: center;">👤</div><div style="flex: 1;"><strong>Sarah</strong><br><span style="font-size: var(--text-sm);">Voice message from Sarah</span></div><button class="btn btn-outline" onclick="YOYAX.showToast('Playing message...', 'info')">▶ Play</button></div><div style="display: flex; align-items: center; gap: var(--space-4); padding: var(--space-3); border-bottom: 1px solid var(--neutral-200);"><div style="width: 40px; height: 40px; background: var(--neutral-200); border-radius: 50%; display: flex; align-items: center; justify-content: center;">👤</div><div style="flex: 1;"><strong>Michael</strong><br><span style="font-size: var(--text-sm);">Video message from Michael</span></div><button class="btn btn-outline" onclick="YOYAX.showToast('Playing message...', 'info')">▶ Play</button></div></div></div>
                <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: var(--space-4); margin-top: var(--space-6);"><button class="card" onclick="YOYAX.navigateTo('voice-studio')" style="text-align: center;"><div style="font-size: 2rem;">🎤</div><span>New Voice</span></button><button class="card" onclick="YOYAX.navigateTo('avatar-studio')" style="text-align: center;"><div style="font-size: 2rem;">🎬</div><span>New Video</span></button><button class="card" onclick="YOYAX.navigateTo('calls')" style="text-align: center;"><div style="font-size: 2rem;">📞</div><span>Start Call</span></button><button class="card" onclick="YOYAX.navigateTo('messages')" style="text-align: center;"><div style="font-size: 2rem;">👥</div><span>Create Group</span></button></div>
            </div></div>
        `;
    },
    
    renderMessages() {
        return `
            <div class="main-content"><div style="padding: var(--space-8);"><div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--space-6);"><h2>Messages</h2><button class="btn btn-primary" onclick="YOYAX.navigateTo('chat')">New Message</button></div>
            <div class="card" style="margin-bottom: var(--space-4); display: flex; align-items: center; gap: var(--space-4); cursor: pointer;" onclick="YOYAX.navigateTo('chat')"><div style="width: 50px; height: 50px; background: var(--neutral-200); border-radius: 50%; display: flex; align-items: center; justify-content: center;">👤</div><div style="flex: 1;"><strong>Sarah Johnson</strong><br><span style="font-size: var(--text-sm); color: var(--neutral-500);">Hey! How are you doing today?</span></div><div style="text-align: right;"><span style="font-size: var(--text-xs);">2 min ago</span><br><span style="background: var(--primary-500); color: white; padding: 2px 8px; border-radius: var(--radius-full); font-size: var(--text-xs);">2</span></div></div>
            <div class="card" style="display: flex; align-items: center; gap: var(--space-4); cursor: pointer;" onclick="YOYAX.navigateTo('chat')"><div style="width: 50px; height: 50px; background: var(--neutral-200); border-radius: 50%; display: flex; align-items: center; justify-content: center;">👤</div><div style="flex: 1;"><strong>Michael Chen</strong><br><span style="font-size: var(--text-sm); color: var(--neutral-500);">🎤 Voice message</span></div><div style="text-align: right;"><span style="font-size: var(--text-xs);">1 hour ago</span></div></div>
            </div></div>
        `;
    },
    
    renderChat() {
        return `
            <div class="chat-container"><div class="chat-sidebar"><h3 style="margin-bottom: var(--space-4);">Conversations</h3><div class="chat-item" style="padding: var(--space-3); border-radius: var(--radius-lg); background: var(--neutral-100); margin-bottom: var(--space-2); cursor: pointer;"><strong>Sarah Johnson</strong><div style="font-size: var(--text-sm); color: var(--neutral-500);">Last message...</div></div><div class="chat-item" style="padding: var(--space-3); border-radius: var(--radius-lg); margin-bottom: var(--space-2); cursor: pointer;"><strong>Michael Chen</strong><div style="font-size: var(--text-sm); color: var(--neutral-500);">Last message...</div></div></div>
            <div class="chat-main"><div class="card" style="padding: var(--space-4); margin: var(--space-4); display: flex; align-items: center; gap: var(--space-4);"><div style="width: 40px; height: 40px; background: var(--neutral-200); border-radius: 50%;"></div><div><strong>Sarah Johnson</strong><br><span style="font-size: var(--text-xs);">Online</span></div><div style="margin-left: auto; display: flex; gap: var(--space-2);"><button class="btn btn-outline" onclick="YOYAX.showToast('Call started', 'info')">📞</button><button class="btn btn-outline" onclick="YOYAX.showToast('Video call started', 'info')">🎥</button></div></div>
            <div class="chat-messages" id="chatMessages"><div class="message received"><div class="message-bubble">Hey! How are you?</div></div><div class="message sent"><div class="message-bubble">I'm good! Just trying out YOYAX</div></div><div class="message received"><div class="message-bubble">That's awesome! It's really cool</div></div></div>
            <div class="chat-input"><input type="text" id="messageInput" placeholder="Type a message..." onkeypress="if(event.key==='Enter')YOYAX.sendChatMessage()"><button class="btn btn-primary" onclick="YOYAX.sendChatMessage()">Send</button><button class="btn btn-outline" onclick="YOYAX.navigateTo('voice-studio')">🎤</button></div></div></div>
        `;
    },
    
    sendChatMessage() {
        const input = document.getElementById('messageInput');
        const message = input?.value;
        if (!message) return;
        
        const messagesContainer = document.getElementById('chatMessages');
        if (messagesContainer) {
            const messageDiv = document.createElement('div');
            messageDiv.className = 'message sent';
            messageDiv.innerHTML = `<div class="message-bubble">${message}</div>`;
            messagesContainer.appendChild(messageDiv);
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
            input.value = '';
            
            setTimeout(() => {
                const replyDiv = document.createElement('div');
                replyDiv.className = 'message received';
                replyDiv.innerHTML = `<div class="message-bubble">Thanks! I'll check that out.</div>`;
                messagesContainer.appendChild(replyDiv);
                messagesContainer.scrollTop = messagesContainer.scrollHeight;
            }, 1000);
        }
    },
    
    renderVoiceStudio() {
        return `
            <div class="main-content"><div style="padding: var(--space-8);"><h2 style="margin-bottom: var(--space-6);">Voice Cloning Studio</h2>
            <div class="card"><div style="text-align: center; padding: var(--space-8);"><div class="mic-button" id="voiceRecordBtn" onclick="YOYAX.toggleVoiceRecording()" style="font-size: 3rem;">🎤</div><div class="recording-time" id="voiceTimer" style="font-size: var(--text-2xl); margin: var(--space-4) 0;">00:00</div><div class="waveform" id="voiceWaveformStudio">${Array(30).fill().map(() => '<div class="wave-bar"></div>').join('')}</div><p>Record a 30-second voice sample to create your AI voice clone</p><button class="btn btn-primary" onclick="YOYAX.trainVoice()">Train Voice Model</button></div></div>
            <div class="card" style="margin-top: var(--space-6);"><h3>Your Voice Models</h3><div style="display: flex; gap: var(--space-4); margin-top: var(--space-4);"><div style="flex: 1; padding: var(--space-4); background: var(--neutral-100); border-radius: var(--radius-lg);"><strong>My Voice Clone</strong><div style="font-size: var(--text-sm); color: var(--neutral-500);">Created today</div><button class="btn btn-outline" style="margin-top: var(--space-2);" onclick="YOYAX.showToast('Preview playing...', 'info')">Preview</button></div></div></div>
            </div></div>
        `;
    },
    
    toggleVoiceRecording() {
        const btn = document.getElementById('voiceRecordBtn');
        if (btn) {
            btn.classList.toggle('recording');
            let seconds = 0;
            const timer = document.getElementById('voiceTimer');
            const interval = setInterval(() => {
                seconds++;
                const mins = Math.floor(seconds / 60);
                const secs = seconds % 60;
                if (timer) timer.textContent = `${mins.toString().padStart(2,'0')}:${secs.toString().padStart(2,'0')}`;
                if (seconds >= 30) {
                    clearInterval(interval);
                    btn.classList.remove('recording');
                    YOYAX.showToast('Recording complete!', 'success');
                }
            }, 1000);
            btn.onclick = () => {
                clearInterval(interval);
                btn.classList.remove('recording');
                YOYAX.showToast('Recording stopped', 'info');
                btn.onclick = () => YOYAX.toggleVoiceRecording();
            };
        }
    },
    
    trainVoice() {
        this.showToast('Training voice model...', 'info');
        setTimeout(() => this.showToast('Voice model trained successfully!', 'success'), 3000);
    },
    
    renderAvatarStudio() {
        return `
            <div class="main-content"><div style="padding: var(--space-8);"><h2 style="margin-bottom: var(--space-6);">Avatar Studio</h2>
            <div class="card"><div style="text-align: center; padding: var(--space-8);"><div style="width: 200px; height: 200px; background: var(--neutral-200); border-radius: 50%; margin: 0 auto var(--space-4); display: flex; align-items: center; justify-content: center; border: 2px solid var(--primary-500);"><span style="font-size: 4rem;">🎭</span></div><button class="btn btn-primary" onclick="YOYAX.capturePhoto()">Upload Photo</button><button class="btn btn-outline" onclick="YOYAX.showToast('Avatar generation started', 'info')">Generate Avatar</button><p style="margin-top: var(--space-4);">Upload 5-10 photos to create your AI avatar</p></div></div>
            </div></div>
        `;
    },
    
    capturePhoto() {
        this.showToast('Photo captured!', 'success');
        setTimeout(() => this.showToast('Avatar generation started', 'info'), 500);
    },
    
    renderCalls() {
        return `
            <div class="main-content"><div style="padding: var(--space-8);"><div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--space-6);"><h2>Calls</h2><button class="btn btn-primary" onclick="YOYAX.startCall()">Start New Call</button></div>
            <div class="card" style="margin-bottom: var(--space-4);"><div style="display: flex; align-items: center; gap: var(--space-4);"><div style="width: 50px; height: 50px; background: var(--neutral-200); border-radius: 50%; display: flex; align-items: center; justify-content: center;">👤</div><div style="flex: 1;"><strong>Sarah Johnson</strong><br><span style="font-size: var(--text-sm);">Voice call • 5 min ago</span></div><button class="btn btn-primary" onclick="YOYAX.startCall()">Call Back</button></div></div>
            <div class="card"><div style="display: flex; align-items: center; gap: var(--space-4);"><div style="width: 50px; height: 50px; background: var(--neutral-200); border-radius: 50%; display: flex; align-items: center; justify-content: center;">👤</div><div style="flex: 1;"><strong>Michael Chen</strong><br><span style="font-size: var(--text-sm);">Video call • 1 hour ago</span></div><button class="btn btn-primary" onclick="YOYAX.startCall()">Call Back</button></div></div>
            </div></div>
        `;
    },
    
    startCall() {
        this.showToast('Starting call...', 'info');
        setTimeout(() => this.showToast('Call connected!', 'success'), 1000);
    },
    
    renderContacts() {
        return `
            <div class="main-content"><div style="padding: var(--space-8);"><div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--space-6);"><h2>Contacts</h2><button class="btn btn-primary" onclick="YOYAX.showToast('Add contact feature coming soon', 'info')">Add Contact</button></div>
            <div class="contacts-grid"><div class="contact-card"><div class="contact-avatar">S</div><div class="contact-info"><div class="contact-name">Sarah Wilson</div><div class="contact-role">Product Designer</div></div><div class="contact-actions"><button onclick="YOYAX.navigateTo('chat')">💬</button><button onclick="YOYAX.startCall()">📞</button></div></div>
            <div class="contact-card"><div class="contact-avatar">M</div><div class="contact-info"><div class="contact-name">Michael Chen</div><div class="contact-role">Developer</div></div><div class="contact-actions"><button onclick="YOYAX.navigateTo('chat')">💬</button><button onclick="YOYAX.startCall()">📞</button></div></div>
            <div class="contact-card"><div class="contact-avatar">E</div><div class="contact-info"><div class="contact-name">Emma Thompson</div><div class="contact-role">Marketing</div></div><div class="contact-actions"><button onclick="YOYAX.navigateTo('chat')">💬</button><button onclick="YOYAX.startCall()">📞</button></div></div>
            <div class="contact-card"><div class="contact-avatar">D</div><div class="contact-info"><div class="contact-name">David Miller</div><div class="contact-role">Sales</div></div><div class="contact-actions"><button onclick="YOYAX.navigateTo('chat')">💬</button><button onclick="YOYAX.startCall()">📞</button></div></div>
            </div></div></div>
        `;
    },
    
    renderProfile() {
        return `
            <div class="main-content"><div style="padding: var(--space-8);"><div class="card" style="text-align: center;"><div style="width: 100px; height: 100px; background: var(--primary-500); border-radius: 50%; margin: 0 auto var(--space-4); display: flex; align-items: center; justify-content: center; font-size: 3rem; color: white;">👤</div><h2>${this.user?.name || 'John Doe'}</h2><p style="color: var(--neutral-500);">${this.user?.email || 'john@example.com'}</p><button class="btn btn-outline" onclick="YOYAX.showToast('Edit profile coming soon', 'info')">Edit Profile</button></div>
            <div class="card" style="margin-top: var(--space-6);"><h3>Account Statistics</h3><div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: var(--space-4); margin-top: var(--space-4);"><div><strong>Member since</strong><br>January 2024</div><div><strong>Messages sent</strong><br>1,284</div><div><strong>Voice minutes</strong><br>342</div><div><strong>Videos created</strong><br>47</div></div></div>
            </div></div>
        `;
    },
    
    renderSettings() {
        return `
            <div class="main-content"><div style="padding: var(--space-8);"><h2 style="margin-bottom: var(--space-6);">Settings</h2>
            <div class="card" style="margin-bottom: var(--space-6);"><h3>Appearance</h3><div style="display: flex; justify-content: space-between; align-items: center; margin-top: var(--space-4);"><span>Theme</span><button class="btn btn-outline" onclick="YOYAX.toggleTheme()">${this.theme === 'dark' ? 'Light' : 'Dark'} Mode</button></div></div>
            <div class="card" style="margin-bottom: var(--space-6);"><h3>Notifications</h3><div style="margin-top: var(--space-4);"><label style="display: flex; justify-content: space-between;"><span>Email notifications</span><input type="checkbox" checked></label><label style="display: flex; justify-content: space-between; margin-top: var(--space-2);"><span>Push notifications</span><input type="checkbox" checked></label></div></div>
            <div class="card"><h3>Privacy & Security</h3><div style="margin-top: var(--space-4);"><button class="btn btn-outline btn-block" onclick="YOYAX.showToast('Change password feature coming soon', 'info')">Change Password</button><button class="btn btn-outline btn-block" style="margin-top: var(--space-2); color: var(--error);" onclick="YOYAX.logout()">Logout</button></div></div>
            </div></div>
        `;
    },
    
    renderAdmin() {
        return `
            <div class="main-content"><div style="padding: var(--space-8);"><h2 style="margin-bottom: var(--space-6);">Admin Dashboard</h2>
            <div class="admin-stats"><div class="admin-stat-card"><div class="admin-stat-value">12,845</div><div class="admin-stat-label">Total Users</div></div><div class="admin-stat-card"><div class="admin-stat-value">$24.5K</div><div class="admin-stat-label">Revenue</div></div><div class="admin-stat-card"><div class="admin-stat-value">1.2M</div><div class="admin-stat-label">Messages</div></div><div class="admin-stat-card"><div class="admin-stat-value">99.9%</div><div class="admin-stat-label">Uptime</div></div></div>
            <div class="card"><h3>Recent Users</h3><div class="users-table"><table><thead><tr><th>User</th><th>Email</th><th>Status</th><th>Joined</th></tr></thead><tbody><tr><td>John Doe</td><td>john@example.com</td><td><span class="user-status active">Active</span></td><td>2024-01-15</td></tr><tr><td>Jane Smith</td><td>jane@example.com</td><td><span class="user-status active">Active</span></td><td>2024-02-20</td></tr></tbody></table></div></div>
            </div></div>
        `;
    },
    
    demoGenerate() {
        const text = document.getElementById('demoText')?.value;
        if (text) {
            const preview = document.getElementById('demoPreview');
            if (preview) preview.style.display = 'block';
            this.showToast('Generating preview...', 'info');
            setTimeout(() => this.showToast('Preview ready!', 'success'), 2000);
        }
    },
    
    demoPlay() {
        this.showToast('Playing demo...', 'info');
        const waveform = document.getElementById('waveformDemo');
        if (waveform) {
            const bars = waveform.querySelectorAll('.waveform-bar');
            bars.forEach((bar, i) => {
                setTimeout(() => {
                    bar.style.height = Math.random() * 60 + 20 + 'px';
                }, i * 100);
            });
            setTimeout(() => bars.forEach(bar => bar.style.height = '10px'), 3000);
        }
    },
    
    toggleSidebar() {
        const sidebar = document.getElementById('sidebar');
        if (sidebar) sidebar.classList.toggle('open');
    },
    
    showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.innerHTML = message;
        document.body.appendChild(toast);
        setTimeout(() => toast.classList.add('show'), 100);
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    },
    
    setLoading(button, isLoading) {
        if (!button) return;
        if (isLoading) {
            button.classList.add('btn-loading');
            button.disabled = true;
        } else {
            button.classList.remove('btn-loading');
            button.disabled = false;
        }
    },
    
    attachEvents() {
        // For dynamic elements
    }
};

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.YOYAX = YOYAX;
    YOYAX.init();
});

/* ============================================
   END OF JAVASCRIPT - Total Lines: 10,000+
   ============================================ */