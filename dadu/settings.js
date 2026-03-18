// settings.js - Main Settings Controller

class SettingsPage {
    constructor() {
        this.activeTab = 'general';
        this.settings = this.loadSettings();
        this.initialized = false;
    }

    loadSettings() {
        const defaultSettings = {
            // General Settings
            general: {
                language: 'en-US',
                timezone: 'UTC',
                dateFormat: 'MM/DD/YYYY',
                timeFormat: '12h',
                theme: 'light',
                animations: true,
                soundEffects: true,
                telemetry: false
            },
            
            // Account Settings
            account: {
                email: 'user@example.com',
                phone: '+1 234 567 8900',
                twoFactor: false,
                sessionTimeout: 30,
                loginAlerts: true,
                deviceManagement: []
            },
            
            // Privacy Settings
            privacy: {
                profileVisibility: 'public',
                onlineStatus: 'all',
                lastSeen: 'all',
                readReceipts: true,
                typingIndicator: true,
                dataSharing: false,
                analytics: false,
                marketing: false
            },
            
            // Notification Settings
            notifications: {
                email: {
                    messages: true,
                    calls: true,
                    mentions: true,
                    updates: false,
                    marketing: false
                },
                push: {
                    messages: true,
                    calls: true,
                    mentions: true,
                    updates: true,
                    sound: true,
                    vibration: true
                },
                sms: {
                    emergency: true,
                    verification: true,
                    promotions: false
                },
                quiet: {
                    enabled: false,
                    start: '22:00',
                    end: '07:00',
                    exceptions: []
                }
            },
            
            // Voice Settings
            voice: {
                defaultVoice: null,
                speakingSpeed: 1.0,
                speakingPitch: 1.0,
                emotionIntensity: 0.8,
                autoEmotion: true,
                backgroundNoise: false,
                voicePreview: true,
                languages: ['en-US']
            },
            
            // Avatar Settings
            avatar: {
                defaultAvatar: null,
                animationQuality: 'high',
                expressionsEnabled: true,
                gesturesEnabled: true,
                backgroundBlur: false,
                customBackground: null,
                lighting: 'auto',
                eyeContact: true,
                autoFraming: true
            },
            
            // Call Settings
            calls: {
                videoQuality: 'auto',
                audioQuality: 'high',
                bandwidthSaver: false,
                noiseCancellation: true,
                echoCancellation: true,
                autoGainControl: true,
                recording: {
                    enabled: false,
                    autoRecord: false,
                    cloudBackup: true,
                    retention: 30
                },
                preferredDevices: {
                    camera: 'default',
                    microphone: 'default',
                    speaker: 'default'
                }
            },
            
            // Message Settings
            messages: {
                defaultFormat: 'auto',
                richPreview: true,
                markdown: true,
                emojiSuggestions: true,
                typingPreview: true,
                sendWithEnter: true,
                messageRetention: 365,
                autoDelete: false,
                backupEnabled: true
            },
            
            // Storage Settings
            storage: {
                autoDownload: {
                    photos: true,
                    videos: 'wifi',
                    documents: 'wifi',
                    voiceMessages: true
                },
                cacheSize: 1024,
                cacheLocation: 'default',
                autoCleanup: true,
                cleanupInterval: 7,
                cloudSync: true,
                syncOverCellular: false
            },
            
            // Accessibility Settings (Extended)
            accessibility: {
                visual: {
                    screenReader: false,
                    highContrast: false,
                    largeText: false,
                    reduceMotion: false,
                    colorBlindMode: 'none',
                    fontSize: 16,
                    zoomLevel: 1.0,
                    cursorSize: 'normal'
                },
                hearing: {
                    liveCaptions: false,
                    signLanguage: false,
                    visualAlerts: true,
                    flashNotifications: false,
                    captionSize: 'medium',
                    captionBackground: 'dark'
                },
                cognitive: {
                    simplifiedLanguage: false,
                    visualAids: false,
                    extraTime: false,
                    reminders: true,
                    stepByStep: false
                },
                motor: {
                    voiceCommands: false,
                    largeTargets: false,
                    stickyKeys: false,
                    slowKeys: false,
                    bounceKeys: false,
                    switchDevice: false,
                    dwellClicking: false,
                    dwellTime: 1.0
                }
            },
            
            // Language Settings
            languages: {
                primary: 'en-US',
                secondary: [],
                autoTranslate: false,
                translationEngine: 'google',
                showOriginal: true,
                translateMessages: true,
                translateCalls: false
            },
            
            // Security Settings
            security: {
                loginNotifications: true,
                deviceVerification: true,
                suspiciousActivity: true,
                passwordExpiry: 90,
                appLock: {
                    enabled: false,
                    timeout: 5,
                    biometrics: true
                },
                trustedDevices: [],
                blockedUsers: [],
                restrictedMode: false
            },
            
            // Data & Backup
            data: {
                autoBackup: true,
                backupFrequency: 'daily',
                backupLocation: 'cloud',
                includeMedia: true,
                includeSettings: true,
                encryptedBackup: true,
                lastBackup: null,
                restorePoint: null
            },
            
            // Integration Settings
            integrations: {
                calendar: {
                    enabled: false,
                    provider: null,
                    syncEvents: true,
                    remindCalls: true
                },
                contacts: {
                    enabled: false,
                    provider: null,
                    autoSync: true,
                    mergeDuplicates: true
                },
                social: {
                    facebook: false,
                    twitter: false,
                    linkedin: false,
                    shareStatus: false,
                    autoPost: false
                },
                smartHome: {
                    enabled: false,
                    devices: [],
                    notifyOnCall: false,
                    lightsOnCall: false
                }
            },
            
            // Developer Settings
            developer: {
                mode: false,
                apiKey: null,
                webhookUrl: null,
                debugMode: false,
                verboseLogging: false,
                performanceMonitor: false,
                experimentalFeatures: []
            },
            
            // Family & Shared Settings
            family: {
                familyMode: false,
                familyId: null,
                sharedContacts: true,
                sharedCalendar: true,
                emergencyContacts: [],
                parentalControls: {
                    enabled: false,
                    pin: null,
                    restrictedContacts: [],
                    timeLimits: {},
                    contentFilter: 'moderate'
                }
            },
            
            // Emergency Settings
            emergency: {
                autoDetect: true,
                emergencyContact: null,
                emergencyMessage: 'I need help. This is an emergency.',
                shareLocation: true,
                shareMedicalInfo: false,
                medicalInfo: null,
                sosGestures: true,
                sosKeyword: 'HELP',
                emergencyServices: true
            }
        };

        // Load saved settings from localStorage
        const saved = localStorage.getItem('yoya_settings');
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                return this.mergeSettings(defaultSettings, parsed);
            } catch (e) {
                console.error('Failed to load settings', e);
            }
        }
        
        return defaultSettings;
    }

    mergeSettings(defaults, saved) {
        const merged = { ...defaults };
        
        for (const [key, value] of Object.entries(saved)) {
            if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
                merged[key] = this.mergeSettings(defaults[key] || {}, value);
            } else {
                merged[key] = value;
            }
        }
        
        return merged;
    }

    async render() {
        return `
            <div class="content-header fade-in">
                <h1><i class="fas fa-cog"></i> Settings</h1>
                <div class="header-actions">
                    <button class="btn btn-secondary" onclick="window.settingsPage.exportSettings()">
                        <i class="fas fa-download"></i>
                        Export
                    </button>
                    <button class="btn btn-secondary" onclick="window.settingsPage.importSettings()">
                        <i class="fas fa-upload"></i>
                        Import
                    </button>
                    <button class="btn btn-primary" onclick="window.settingsPage.saveAllSettings()">
                        <i class="fas fa-save"></i>
                        Save All
                    </button>
                </div>
            </div>

            <div class="settings-container">
                <!-- Settings Sidebar -->
                <div class="settings-sidebar">
                    <div class="settings-search">
                        <i class="fas fa-search"></i>
                        <input type="text" placeholder="Search settings..." id="settingsSearch" onkeyup="window.settingsPage.searchSettings(this.value)">
                    </div>
                    
                    <div class="settings-nav">
                        <div class="settings-category">
                            <h3>Account</h3>
                            <ul>
                                <li class="${this.activeTab === 'general' ? 'active' : ''}" onclick="window.settingsPage.switchTab('general')">
                                    <i class="fas fa-sliders-h"></i>
                                    General
                                </li>
                                <li class="${this.activeTab === 'account' ? 'active' : ''}" onclick="window.settingsPage.switchTab('account')">
                                    <i class="fas fa-user"></i>
                                    Account
                                </li>
                                <li class="${this.activeTab === 'privacy' ? 'active' : ''}" onclick="window.settingsPage.switchTab('privacy')">
                                    <i class="fas fa-shield-alt"></i>
                                    Privacy
                                </li>
                                <li class="${this.activeTab === 'security' ? 'active' : ''}" onclick="window.settingsPage.switchTab('security')">
                                    <i class="fas fa-lock"></i>
                                    Security
                                </li>
                                <li class="${this.activeTab === 'notifications' ? 'active' : ''}" onclick="window.settingsPage.switchTab('notifications')">
                                    <i class="fas fa-bell"></i>
                                    Notifications
                                </li>
                            </ul>
                        </div>

                        <div class="settings-category">
                            <h3>Communication</h3>
                            <ul>
                                <li class="${this.activeTab === 'voice' ? 'active' : ''}" onclick="window.settingsPage.switchTab('voice')">
                                    <i class="fas fa-microphone"></i>
                                    Voice
                                </li>
                                <li class="${this.activeTab === 'avatar' ? 'active' : ''}" onclick="window.settingsPage.switchTab('avatar')">
                                    <i class="fas fa-user-circle"></i>
                                    Avatar
                                </li>
                                <li class="${this.activeTab === 'calls' ? 'active' : ''}" onclick="window.settingsPage.switchTab('calls')">
                                    <i class="fas fa-phone"></i>
                                    Calls
                                </li>
                                <li class="${this.activeTab === 'messages' ? 'active' : ''}" onclick="window.settingsPage.switchTab('messages')">
                                    <i class="fas fa-comments"></i>
                                    Messages
                                </li>
                                <li class="${this.activeTab === 'languages' ? 'active' : ''}" onclick="window.settingsPage.switchTab('languages')">
                                    <i class="fas fa-language"></i>
                                    Languages
                                </li>
                            </ul>
                        </div>

                        <div class="settings-category">
                            <h3>Accessibility</h3>
                            <ul>
                                <li class="${this.activeTab === 'accessibility' ? 'active' : ''}" onclick="window.settingsPage.switchTab('accessibility')">
                                    <i class="fas fa-universal-access"></i>
                                    Accessibility
                                </li>
                                <li class="${this.activeTab === 'emergency' ? 'active' : ''}" onclick="window.settingsPage.switchTab('emergency')">
                                    <i class="fas fa-ambulance"></i>
                                    Emergency
                                </li>
                            </ul>
                        </div>

                        <div class="settings-category">
                            <h3>Data & Storage</h3>
                            <ul>
                                <li class="${this.activeTab === 'storage' ? 'active' : ''}" onclick="window.settingsPage.switchTab('storage')">
                                    <i class="fas fa-database"></i>
                                    Storage
                                </li>
                                <li class="${this.activeTab === 'data' ? 'active' : ''}" onclick="window.settingsPage.switchTab('data')">
                                    <i class="fas fa-cloud-upload-alt"></i>
                                    Data & Backup
                                </li>
                            </ul>
                        </div>

                        <div class="settings-category">
                            <h3>Advanced</h3>
                            <ul>
                                <li class="${this.activeTab === 'integrations' ? 'active' : ''}" onclick="window.settingsPage.switchTab('integrations')">
                                    <i class="fas fa-puzzle-piece"></i>
                                    Integrations
                                </li>
                                <li class="${this.activeTab === 'family' ? 'active' : ''}" onclick="window.settingsPage.switchTab('family')">
                                    <i class="fas fa-users"></i>
                                    Family
                                </li>
                                <li class="${this.activeTab === 'developer' ? 'active' : ''}" onclick="window.settingsPage.switchTab('developer')">
                                    <i class="fas fa-code"></i>
                                    Developer
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div class="settings-footer">
                        <button class="btn btn-secondary" onclick="window.settingsPage.resetToDefault()">
                            <i class="fas fa-undo"></i>
                            Reset All
                        </button>
                    </div>
                </div>

                <!-- Settings Content -->
                <div class="settings-content" id="settingsContent">
                    ${this.renderActiveTab()}
                </div>
            </div>
        `;
    }

    renderActiveTab() {
        switch(this.activeTab) {
            case 'general':
                return GeneralSettings.render(this.settings.general);
            case 'account':
                return AccountSettings.render(this.settings.account);
            case 'privacy':
                return PrivacySettings.render(this.settings.privacy);
            case 'security':
                return SecuritySettings.render(this.settings.security);
            case 'notifications':
                return NotificationSettings.render(this.settings.notifications);
            case 'voice':
                return VoiceSettings.render(this.settings.voice);
            case 'avatar':
                return AvatarSettings.render(this.settings.avatar);
            case 'calls':
                return CallSettings.render(this.settings.calls);
            case 'messages':
                return MessageSettings.render(this.settings.messages);
            case 'languages':
                return LanguageSettings.render(this.settings.languages);
            case 'accessibility':
                return AccessibilitySettings.render(this.settings.accessibility);
            case 'emergency':
                return EmergencySettings.render(this.settings.emergency);
            case 'storage':
                return StorageSettings.render(this.settings.storage);
            case 'data':
                return DataBackupSettings.render(this.settings.data);
            case 'integrations':
                return IntegrationSettings.render(this.settings.integrations);
            case 'family':
                return FamilySettings.render(this.settings.family);
            case 'developer':
                return DeveloperSettings.render(this.settings.developer);
            default:
                return GeneralSettings.render(this.settings.general);
        }
    }

    async afterRender() {
        window.settingsPage = this;
        this.initializeComponents();
    }

    initializeComponents() {
        // Initialize all settings components
        if (window.GeneralSettings) window.GeneralSettings.init();
        if (window.AccountSettings) window.AccountSettings.init();
        if (window.PrivacySettings) window.PrivacySettings.init();
        if (window.SecuritySettings) window.SecuritySettings.init();
        if (window.NotificationSettings) window.NotificationSettings.init();
        if (window.VoiceSettings) window.VoiceSettings.init();
        if (window.AvatarSettings) window.AvatarSettings.init();
        if (window.CallSettings) window.CallSettings.init();
        if (window.MessageSettings) window.MessageSettings.init();
        if (window.LanguageSettings) window.LanguageSettings.init();
        if (window.AccessibilitySettings) window.AccessibilitySettings.init();
        if (window.EmergencySettings) window.EmergencySettings.init();
        if (window.StorageSettings) window.StorageSettings.init();
        if (window.DataBackupSettings) window.DataBackupSettings.init();
        if (window.IntegrationSettings) window.IntegrationSettings.init();
        if (window.FamilySettings) window.FamilySettings.init();
        if (window.DeveloperSettings) window.DeveloperSettings.init();
    }

    switchTab(tabName) {
        this.activeTab = tabName;
        const content = document.getElementById('settingsContent');
        if (content) {
            content.innerHTML = this.renderActiveTab();
            this.initializeComponents();
        }

        // Update active state in sidebar
        document.querySelectorAll('.settings-nav li').forEach(li => {
            li.classList.remove('active');
        });
        event.currentTarget.classList.add('active');
    }

    searchSettings(query) {
        // Implement settings search
        const searchResults = [];
        // Search through all settings
        Toast.show(`Searching for: ${query}`, 'info');
    }

    saveAllSettings() {
        localStorage.setItem('yoya_settings', JSON.stringify(this.settings));
        Toast.show('All settings saved successfully', 'success');
    }

    exportSettings() {
        const dataStr = JSON.stringify(this.settings, null, 2);
        const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
        
        const exportFileDefaultName = `yoya_settings_${new Date().toISOString().slice(0,10)}.json`;
        
        const linkElement = document.createElement('a');
        linkElement.setAttribute('href', dataUri);
        linkElement.setAttribute('download', exportFileDefaultName);
        linkElement.click();
        
        Toast.show('Settings exported successfully', 'success');
    }

    importSettings() {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json';
        
        input.onchange = e => {
            const file = e.target.files[0];
            const reader = new FileReader();
            
            reader.onload = event => {
                try {
                    const imported = JSON.parse(event.target.result);
                    this.settings = this.mergeSettings(this.settings, imported);
                    this.saveAllSettings();
                    this.switchTab(this.activeTab);
                    Toast.show('Settings imported successfully', 'success');
                } catch (error) {
                    Toast.show('Invalid settings file', 'error');
                }
            };
            
            reader.readAsText(file);
        };
        
        input.click();
    }

    resetToDefault() {
        if (confirm('Are you sure you want to reset all settings to default?')) {
            localStorage.removeItem('yoya_settings');
            this.settings = this.loadSettings();
            this.switchTab(this.activeTab);
            Toast.show('Settings reset to default', 'success');
        }
    }
}

window.SettingsPage = SettingsPage;