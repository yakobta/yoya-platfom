// config.js - Application Configuration

const CONFIG = {
    // API Endpoints
    API_BASE_URL: 'https://api.yoya.com/v1',
    API_TIMEOUT: 30000, // 30 seconds
    
    // Features
    FEATURES: {
        VOICE_CLONING: true,
        AVATAR_GENERATION: true,
        REAL_TIME_CALLS: true,
        ACCESSIBILITY: true,
        CONTENT_STUDIO: true
    },
    
    // Voice Cloning Settings
    VOICE: {
        MAX_SAMPLE_DURATION: 30, // seconds
        MIN_SAMPLES: 3,
        MAX_SAMPLES: 10,
        SUPPORTED_FORMATS: ['audio/mp3', 'audio/wav', 'audio/m4a'],
        MAX_FILE_SIZE: 50 * 1024 * 1024 // 50MB
    },
    
    // Avatar Settings
    AVATAR: {
        SUPPORTED_FORMATS: ['image/jpeg', 'image/png'],
        MAX_FILE_SIZE: 10 * 1024 * 1024, // 10MB
        MAX_PHOTOS: 10
    },
    
    // Accessibility Profiles
    ACCESSIBILITY: {
        IMPAIRMENT_LEVELS: ['none', 'mild', 'moderate', 'severe'],
        PREFERRED_FORMATS: ['text', 'audio', 'video', 'braille', 'sign_language']
    },
    
    // Real-time Communication
    WEBRTC: {
        ICE_SERVERS: [
            { urls: 'stun:stun.l.google.com:19302' },
            { urls: 'stun:stun1.l.google.com:19302' }
        ],
        MAX_BITRATE: 5000000 // 5 Mbps
    },
    
    // AI Services
    AI: {
        VOICE_PROVIDER: 'elevenlabs',
        AVATAR_PROVIDER: 'heygen',
        TTS_MODEL: 'eleven_monolingual_v1',
        EMOTIONS: ['neutral', 'happy', 'sad', 'angry', 'excited']
    },
    
    // Subscription Tiers
    SUBSCRIPTIONS: {
        FREE: {
            name: 'Free',
            price: 0,
            features: ['Basic voice', '50 messages/month', 'Standard quality']
        },
        PRO: {
            name: 'Pro',
            price: 9.99,
            features: ['HD voice', 'Unlimited messages', 'Video calls', 'Advanced emotions']
        },
        CREATOR: {
            name: 'Creator',
            price: 29.99,
            features: ['Content studio', '4K video', 'Music creation', 'Priority processing']
        }
    }
};

// User Session Management
class SessionManager {
    constructor() {
        this.token = localStorage.getItem('yoya_token');
        this.user = JSON.parse(localStorage.getItem('yoya_user') || 'null');
        this.listeners = [];
    }
    
    setSession(token, user) {
        this.token = token;
        this.user = user;
        localStorage.setItem('yoya_token', token);
        localStorage.setItem('yoya_user', JSON.stringify(user));
        this.notifyListeners();
    }
    
    clearSession() {
        this.token = null;
        this.user = null;
        localStorage.removeItem('yoya_token');
        localStorage.removeItem('yoya_user');
        this.notifyListeners();
    }
    
    isAuthenticated() {
        return !!this.token;
    }
    
    addListener(callback) {
        this.listeners.push(callback);
    }
    
    notifyListeners() {
        this.listeners.forEach(callback => callback(this.user));
    }
}

// Accessibility Manager
class AccessibilityManager {
    constructor() {
        this.settings = JSON.parse(localStorage.getItem('accessibility') || '{}');
        this.init();
    }
    
    init() {
        // Apply saved settings
        if (this.settings.highContrast) {
            document.body.classList.add('high-contrast');
        }
        if (this.settings.largeText) {
            document.body.classList.add('large-text');
        }
        if (this.settings.reducedMotion) {
            document.body.classList.add('reduced-motion');
        }
    }
    
    updateSettings(newSettings) {
        this.settings = { ...this.settings, ...newSettings };
        localStorage.setItem('accessibility', JSON.stringify(this.settings));
        this.init();
    }
    
    getPreferredFormat(recipientProfile) {
        // Logic to determine best format based on recipient's impairments
        if (recipientProfile.visualImpairment > 2) {
            return 'audio';
        }
        if (recipientProfile.hearingImpairment > 2) {
            return 'text';
        }
        return 'video';
    }
}

// Toast Notification System
class ToastManager {
    constructor() {
        this.container = document.createElement('div');
        this.container.className = 'toast-container';
        document.body.appendChild(this.container);
    }
    
    show(message, type = 'info', duration = 3000) {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        
        let icon = 'info-circle';
        if (type === 'success') icon = 'check-circle';
        if (type === 'error') icon = 'exclamation-circle';
        if (type === 'warning') icon = 'exclamation-triangle';
        
        toast.innerHTML = `
            <i class="fas fa-${icon}"></i>
            <span>${message}</span>
        `;
        
        this.container.appendChild(toast);
        
        setTimeout(() => {
            toast.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => toast.remove(), 300);
        }, duration);
    }
}

// Initialize global instances
const Session = new SessionManager();
const Accessibility = new AccessibilityManager();
const Toast = new ToastManager();

// Export for use in other files
window.Session = Session;
window.Accessibility = Accessibility;
window.Toast = Toast;
window.CONFIG = CONFIG;