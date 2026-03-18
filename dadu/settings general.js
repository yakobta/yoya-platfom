// settings/general.js - General Settings

const GeneralSettings = {
    render(settings) {
        return `
            <div class="settings-section">
                <h2>General Settings</h2>
                <p class="section-desc">Manage your basic preferences and app behavior</p>

                <div class="settings-group">
                    <h3>Appearance</h3>
                    
                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Theme</label>
                            <p class="setting-desc">Choose your preferred theme</p>
                        </div>
                        <div class="setting-control">
                            <select class="form-control" id="theme" onchange="GeneralSettings.update('theme', this.value)">
                                <option value="light" ${settings.theme === 'light' ? 'selected' : ''}>Light</option>
                                <option value="dark" ${settings.theme === 'dark' ? 'selected' : ''}>Dark</option>
                                <option value="system" ${settings.theme === 'system' ? 'selected' : ''}>System Default</option>
                            </select>
                        </div>
                    </div>

                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Primary Color</label>
                            <p class="setting-desc">Customize the app's accent color</p>
                        </div>
                        <div class="setting-control">
                            <input type="color" id="primaryColor" value="#6366f1" onchange="GeneralSettings.update('primaryColor', this.value)">
                        </div>
                    </div>

                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Animations</label>
                            <p class="setting-desc">Enable/disable UI animations</p>
                        </div>
                        <div class="setting-control">
                            <label class="switch">
                                <input type="checkbox" id="animations" ${settings.animations ? 'checked' : ''} onchange="GeneralSettings.update('animations', this.checked)">
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>

                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Sound Effects</label>
                            <p class="setting-desc">Play sounds for actions and notifications</p>
                        </div>
                        <div class="setting-control">
                            <label class="switch">
                                <input type="checkbox" id="soundEffects" ${settings.soundEffects ? 'checked' : ''} onchange="GeneralSettings.update('soundEffects', this.checked)">
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>
                </div>

                <div class="settings-group">
                    <h3>Language & Region</h3>
                    
                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Language</label>
                            <p class="setting-desc">Select your preferred language</p>
                        </div>
                        <div class="setting-control">
                            <select class="form-control" id="language" onchange="GeneralSettings.update('language', this.value)">
                                <option value="en-US" ${settings.language === 'en-US' ? 'selected' : ''}>English (US)</option>
                                <option value="en-GB" ${settings.language === 'en-GB' ? 'selected' : ''}>English (UK)</option>
                                <option value="es" ${settings.language === 'es' ? 'selected' : ''}>Español</option>
                                <option value="fr" ${settings.language === 'fr' ? 'selected' : ''}>Français</option>
                                <option value="de" ${settings.language === 'de' ? 'selected' : ''}>Deutsch</option>
                                <option value="it" ${settings.language === 'it' ? 'selected' : ''}>Italiano</option>
                                <option value="pt" ${settings.language === 'pt' ? 'selected' : ''}>Português</option>
                                <option value="ru" ${settings.language === 'ru' ? 'selected' : ''}>Русский</option>
                                <option value="zh" ${settings.language === 'zh' ? 'selected' : ''}>中文</option>
                                <option value="ja" ${settings.language === 'ja' ? 'selected' : ''}>日本語</option>
                                <option value="ko" ${settings.language === 'ko' ? 'selected' : ''}>한국어</option>
                            </select>
                        </div>
                    </div>

                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Timezone</label>
                            <p class="setting-desc">Set your local timezone</p>
                        </div>
                        <div class="setting-control">
                            <select class="form-control" id="timezone" onchange="GeneralSettings.update('timezone', this.value)">
                                ${this.renderTimezones(settings.timezone)}
                            </select>
                        </div>
                    </div>

                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Date Format</label>
                            <p class="setting-desc">Choose how dates are displayed</p>
                        </div>
                        <div class="setting-control">
                            <select class="form-control" id="dateFormat" onchange="GeneralSettings.update('dateFormat', this.value)">
                                <option value="MM/DD/YYYY" ${settings.dateFormat === 'MM/DD/YYYY' ? 'selected' : ''}>MM/DD/YYYY</option>
                                <option value="DD/MM/YYYY" ${settings.dateFormat === 'DD/MM/YYYY' ? 'selected' : ''}>DD/MM/YYYY</option>
                                <option value="YYYY-MM-DD" ${settings.dateFormat === 'YYYY-MM-DD' ? 'selected' : ''}>YYYY-MM-DD</option>
                            </select>
                        </div>
                    </div>

                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Time Format</label>
                            <p class="setting-desc">Choose 12-hour or 24-hour format</p>
                        </div>
                        <div class="setting-control">
                            <select class="form-control" id="timeFormat" onchange="GeneralSettings.update('timeFormat', this.value)">
                                <option value="12h" ${settings.timeFormat === '12h' ? 'selected' : ''}>12-hour</option>
                                <option value="24h" ${settings.timeFormat === '24h' ? 'selected' : ''}>24-hour</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div class="settings-group">
                    <h3>Startup & Exit</h3>
                    
                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Launch on System Start</label>
                            <p class="setting-desc">Automatically start YoYa when your computer boots</p>
                        </div>
                        <div class="setting-control">
                            <label class="switch">
                                <input type="checkbox" id="launchOnStart" onchange="GeneralSettings.update('launchOnStart', this.checked)">
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>

                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Default Page</label>
                            <p class="setting-desc">Choose which page opens first</p>
                        </div>
                        <div class="setting-control">
                            <select class="form-control" id="defaultPage" onchange="GeneralSettings.update('defaultPage', this.value)">
                                <option value="dashboard">Dashboard</option>
                                <option value="messages">Messages</option>
                                <option value="calls">Calls</option>
                                <option value="voice">Voice Studio</option>
                                <option value="avatar">Avatar Studio</option>
                            </select>
                        </div>
                    </div>

                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Minimize to Tray</label>
                            <p class="setting-desc">Minimize app to system tray instead of closing</p>
                        </div>
                        <div class="setting-control">
                            <label class="switch">
                                <input type="checkbox" id="minimizeToTray" onchange="GeneralSettings.update('minimizeToTray', this.checked)">
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>
                </div>

                <div class="settings-group">
                    <h3>Telemetry</h3>
                    
                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Share Anonymous Usage Data</label>
                            <p class="setting-desc">Help us improve YoYa by sharing anonymous usage statistics</p>
                        </div>
                        <div class="setting-control">
                            <label class="switch">
                                <input type="checkbox" id="telemetry" ${settings.telemetry ? 'checked' : ''} onchange="GeneralSettings.update('telemetry', this.checked)">
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>

                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Crash Reports</label>
                            <p class="setting-desc">Automatically send crash reports to help fix issues</p>
                        </div>
                        <div class="setting-control">
                            <label class="switch">
                                <input type="checkbox" id="crashReports" onchange="GeneralSettings.update('crashReports', this.checked)">
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    renderTimezones(selected) {
        const timezones = [
            'UTC', 'America/New_York', 'America/Chicago', 'America/Denver', 
            'America/Los_Angeles', 'Europe/London', 'Europe/Paris', 'Europe/Berlin',
            'Asia/Tokyo', 'Asia/Shanghai', 'Asia/Singapore', 'Australia/Sydney'
        ];
        
        return timezones.map(tz => 
            `<option value="${tz}" ${selected === tz ? 'selected' : ''}>${tz}</option>`
        ).join('');
    },

    init() {
        // Initialize any event listeners
    },

    update(key, value) {
        window.settingsPage.settings.general[key] = value;
        this.applySetting(key, value);
        Toast.show(`General setting updated: ${key}`, 'success');
    },

    applySetting(key, value) {
        switch(key) {
            case 'theme':
                document.body.className = value === 'dark' ? 'dark-theme' : 
                                         value === 'light' ? 'light-theme' : '';
                break;
            case 'animations':
                document.body.classList.toggle('reduced-motion', !value);
                break;
            case 'primaryColor':
                document.documentElement.style.setProperty('--primary', value);
                break;
        }
    }
};

window.GeneralSettings = GeneralSettings;