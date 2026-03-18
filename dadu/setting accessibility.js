// settings/accessibility.js - Accessibility Settings (Extended)

const AccessibilitySettings = {
    render(settings) {
        return `
            <div class="settings-section">
                <h2>Accessibility Settings</h2>
                <p class="section-desc">Customize your experience for your specific needs</p>

                <div class="accessibility-quick-actions">
                    <button class="btn btn-primary" onclick="AccessibilitySettings.runWizard()">
                        <i class="fas fa-magic"></i>
                        Run Accessibility Wizard
                    </button>
                    <button class="btn btn-secondary" onclick="AccessibilitySettings.resetAccessibility()">
                        <i class="fas fa-undo"></i>
                        Reset to Default
                    </button>
                </div>

                <!-- Visual Impairment Settings -->
                <div class="settings-group">
                    <h3><i class="fas fa-eye"></i> Visual Assistance</h3>
                    
                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Screen Reader</label>
                            <p class="setting-desc">Enable screen reader compatibility</p>
                        </div>
                        <div class="setting-control">
                            <label class="switch">
                                <input type="checkbox" id="screenReader" ${settings.visual.screenReader ? 'checked' : ''} 
                                       onchange="AccessibilitySettings.updateVisual('screenReader', this.checked)">
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>

                    <div class="setting-item">
                        <div class="setting-info">
                            <label>High Contrast</label>
                            <p class="setting-desc">Increase contrast for better visibility</p>
                        </div>
                        <div class="setting-control">
                            <label class="switch">
                                <input type="checkbox" id="highContrast" ${settings.visual.highContrast ? 'checked' : ''} 
                                       onchange="AccessibilitySettings.updateVisual('highContrast', this.checked)">
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>

                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Large Text</label>
                            <p class="setting-desc">Increase text size throughout the app</p>
                        </div>
                        <div class="setting-control">
                            <label class="switch">
                                <input type="checkbox" id="largeText" ${settings.visual.largeText ? 'checked' : ''} 
                                       onchange="AccessibilitySettings.updateVisual('largeText', this.checked)">
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>

                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Reduce Motion</label>
                            <p class="setting-desc">Minimize animations and motion effects</p>
                        </div>
                        <div class="setting-control">
                            <label class="switch">
                                <input type="checkbox" id="reduceMotion" ${settings.visual.reduceMotion ? 'checked' : ''} 
                                       onchange="AccessibilitySettings.updateVisual('reduceMotion', this.checked)">
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>

                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Color Blind Mode</label>
                            <p class="setting-desc">Adjust colors for color blindness</p>
                        </div>
                        <div class="setting-control">
                            <select class="form-control" id="colorBlindMode" onchange="AccessibilitySettings.updateVisual('colorBlindMode', this.value)">
                                <option value="none" ${settings.visual.colorBlindMode === 'none' ? 'selected' : ''}>None</option>
                                <option value="protanopia" ${settings.visual.colorBlindMode === 'protanopia' ? 'selected' : ''}>Protanopia (red-blind)</option>
                                <option value="deuteranopia" ${settings.visual.colorBlindMode === 'deuteranopia' ? 'selected' : ''}>Deuteranopia (green-blind)</option>
                                <option value="tritanopia" ${settings.visual.colorBlindMode === 'tritanopia' ? 'selected' : ''}>Tritanopia (blue-blind)</option>
                            </select>
                        </div>
                    </div>

                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Font Size</label>
                            <p class="setting-desc">Adjust text size (pixels)</p>
                        </div>
                        <div class="setting-control">
                            <div class="range-with-value">
                                <input type="range" id="fontSize" min="12" max="32" value="${settings.visual.fontSize}" 
                                       onchange="AccessibilitySettings.updateVisual('fontSize', this.value)">
                                <span class="range-value">${settings.visual.fontSize}px</span>
                            </div>
                        </div>
                    </div>

                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Zoom Level</label>
                            <p class="setting-desc">Magnify the entire interface</p>
                        </div>
                        <div class="setting-control">
                            <div class="range-with-value">
                                <input type="range" id="zoomLevel" min="0.5" max="2" step="0.1" value="${settings.visual.zoomLevel}" 
                                       onchange="AccessibilitySettings.updateVisual('zoomLevel', this.value)">
                                <span class="range-value">${Math.round(settings.visual.zoomLevel * 100)}%</span>
                            </div>
                        </div>
                    </div>

                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Cursor Size</label>
                            <p class="setting-desc">Adjust pointer/cursor size</p>
                        </div>
                        <div class="setting-control">
                            <select class="form-control" id="cursorSize" onchange="AccessibilitySettings.updateVisual('cursorSize', this.value)">
                                <option value="small" ${settings.visual.cursorSize === 'small' ? 'selected' : ''}>Small</option>
                                <option value="normal" ${settings.visual.cursorSize === 'normal' ? 'selected' : ''}>Normal</option>
                                <option value="large" ${settings.visual.cursorSize === 'large' ? 'selected' : ''}>Large</option>
                                <option value="xlarge" ${settings.visual.cursorSize === 'xlarge' ? 'selected' : ''}>Extra Large</option>
                            </select>
                        </div>
                    </div>

                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Focus Indicator</label>
                            <p class="setting-desc">Highlight focused elements</p>
                        </div>
                        <div class="setting-control">
                            <label class="switch">
                                <input type="checkbox" id="focusIndicator" onchange="AccessibilitySettings.updateVisual('focusIndicator', this.checked)">
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>
                </div>

                <!-- Hearing Impairment Settings -->
                <div class="settings-group">
                    <h3><i class="fas fa-deaf"></i> Hearing Assistance</h3>
                    
                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Live Captions</label>
                            <p class="setting-desc">Real-time captions for all audio</p>
                        </div>
                        <div class="setting-control">
                            <label class="switch">
                                <input type="checkbox" id="liveCaptions" ${settings.hearing.liveCaptions ? 'checked' : ''} 
                                       onchange="AccessibilitySettings.updateHearing('liveCaptions', this.checked)">
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>

                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Sign Language Avatar</label>
                            <p class="setting-desc">Display sign language interpreter avatar</p>
                        </div>
                        <div class="setting-control">
                            <label class="switch">
                                <input type="checkbox" id="signLanguage" ${settings.hearing.signLanguage ? 'checked' : ''} 
                                       onchange="AccessibilitySettings.updateHearing('signLanguage', this.checked)">
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>

                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Visual Alerts</label>
                            <p class="setting-desc">Flash screen for notifications</p>
                        </div>
                        <div class="setting-control">
                            <label class="switch">
                                <input type="checkbox" id="visualAlerts" ${settings.hearing.visualAlerts ? 'checked' : ''} 
                                       onchange="AccessibilitySettings.updateHearing('visualAlerts', this.checked)">
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>

                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Caption Size</label>
                            <p class="setting-desc">Size of caption text</p>
                        </div>
                        <div class="setting-control">
                            <select class="form-control" id="captionSize" onchange="AccessibilitySettings.updateHearing('captionSize', this.value)">
                                <option value="small" ${settings.hearing.captionSize === 'small' ? 'selected' : ''}>Small</option>
                                <option value="medium" ${settings.hearing.captionSize === 'medium' ? 'selected' : ''}>Medium</option>
                                <option value="large" ${settings.hearing.captionSize === 'large' ? 'selected' : ''}>Large</option>
                            </select>
                        </div>
                    </div>

                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Caption Background</label>
                            <p class="setting-desc">Background style for captions</p>
                        </div>
                        <div class="setting-control">
                            <select class="form-control" id="captionBackground" onchange="AccessibilitySettings.updateHearing('captionBackground', this.value)">
                                <option value="dark" ${settings.hearing.captionBackground === 'dark' ? 'selected' : ''}>Dark</option>
                                <option value="light" ${settings.hearing.captionBackground === 'light' ? 'selected' : ''}>Light</option>
                                <option value="transparent" ${settings.hearing.captionBackground === 'transparent' ? 'selected' : ''}>Transparent</option>
                            </select>
                        </div>
                    </div>

                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Mono Audio</label>
                            <p class="setting-desc">Combine audio channels for single-ear listening</p>
                        </div>
                        <div class="setting-control">
                            <label class="switch">
                                <input type="checkbox" id="monoAudio" onchange="AccessibilitySettings.updateHearing('monoAudio', this.checked)">
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>
                </div>

                <!-- Cognitive Accessibility -->
                <div class="settings-group">
                    <h3><i class="fas fa-brain"></i> Cognitive Assistance</h3>
                    
                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Simplified Language</label>
                            <p class="setting-desc">Use plain, easy-to-understand language</p>
                        </div>
                        <div class="setting-control">
                            <label class="switch">
                                <input type="checkbox" id="simplifiedLanguage" ${settings.cognitive.simplifiedLanguage ? 'checked' : ''} 
                                       onchange="AccessibilitySettings.updateCognitive('simplifiedLanguage', this.checked)">
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>

                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Visual Aids</label>
                            <p class="setting-desc">Add icons and images to text</p>
                        </div>
                        <div class="setting-control">
                            <label class="switch">
                                <input type="checkbox" id="visualAids" ${settings.cognitive.visualAids ? 'checked' : ''} 
                                       onchange="AccessibilitySettings.updateCognitive('visualAids', this.checked)">
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>

                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Extra Processing Time</label>
                            <p class="setting-desc">Allow more time for tasks and responses</p>
                        </div>
                        <div class="setting-control">
                            <label class="switch">
                                <input type="checkbox" id="extraTime" ${settings.cognitive.extraTime ? 'checked' : ''} 
                                       onchange="AccessibilitySettings.updateCognitive('extraTime', this.checked)">
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>

                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Reminders</label>
                            <p class="setting-desc">Get gentle reminders for tasks</p>
                        </div>
                        <div class="setting-control">
                            <label class="switch">
                                <input type="checkbox" id="reminders" ${settings.cognitive.reminders ? 'checked' : ''} 
                                       onchange="AccessibilitySettings.updateCognitive('reminders', this.checked)">
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>

                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Step-by-Step Guide</label>
                            <p class="setting-desc">Break down complex tasks into steps</p>
                        </div>
                        <div class="setting-control">
                            <label class="switch">
                                <input type="checkbox" id="stepByStep" ${settings.cognitive.stepByStep ? 'checked' : ''} 
                                       onchange="AccessibilitySettings.updateCognitive('stepByStep', this.checked)">
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>

                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Distraction-Free Mode</label>
                            <p class="setting-desc">Hide non-essential elements</p>
                        </div>
                        <div class="setting-control">
                            <label class="switch">
                                <input type="checkbox" id="distractionFree" onchange="AccessibilitySettings.updateCognitive('distractionFree', this.checked)">
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>
                </div>

                <!-- Motor Accessibility -->
                <div class="settings-group">
                    <h3><i class="fas fa-hand-paper"></i> Motor Assistance</h3>
                    
                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Voice Commands</label>
                            <p class="setting-desc">Control the app with your voice</p>
                        </div>
                        <div class="setting-control">
                            <label class="switch">
                                <input type="checkbox" id="voiceCommands" ${settings.motor.voiceCommands ? 'checked' : ''} 
                                       onchange="AccessibilitySettings.updateMotor('voiceCommands', this.checked)">
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>

                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Large Click Targets</label>
                            <p class="setting-desc">Increase size of tappable areas</p>
                        </div>
                        <div class="setting-control">
                            <label class="switch">
                                <input type="checkbox" id="largeTargets" ${settings.motor.largeTargets ? 'checked' : ''} 
                                       onchange="AccessibilitySettings.updateMotor('largeTargets', this.checked)">
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>

                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Sticky Keys</label>
                            <p class="setting-desc">Press one key at a time for shortcuts</p>
                        </div>
                        <div class="setting-control">
                            <label class="switch">
                                <input type="checkbox" id="stickyKeys" ${settings.motor.stickyKeys ? 'checked' : ''} 
                                       onchange="AccessibilitySettings.updateMotor('stickyKeys', this.checked)">
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>

                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Slow Keys</label>
                            <p class="setting-desc">Delay between pressing and registering keys</p>
                        </div>
                        <div class="setting-control">
                            <label class="switch">
                                <input type="checkbox" id="slowKeys" ${settings.motor.slowKeys ? 'checked' : ''} 
                                       onchange="AccessibilitySettings.updateMotor('slowKeys', this.checked)">
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>

                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Bounce Keys</label>
                            <p class="setting-desc">Ignore accidental double-presses</p>
                        </div>
                        <div class="setting-control">
                            <label class="switch">
                                <input type="checkbox" id="bounceKeys" ${settings.motor.bounceKeys ? 'checked' : ''} 
                                       onchange="AccessibilitySettings.updateMotor('bounceKeys', this.checked)">
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>

                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Switch Device</label>
                            <p class="setting-desc">Use external switch device for control</p>
                        </div>
                        <div class="setting-control">
                            <label class="switch">
                                <input type="checkbox" id="switchDevice" ${settings.motor.switchDevice ? 'checked' : ''} 
                                       onchange="AccessibilitySettings.updateMotor('switchDevice', this.checked)">
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>

                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Dwell Clicking</label>
                            <p class="setting-desc">Click by hovering over items</p>
                        </div>
                        <div class="setting-control">
                            <label class="switch">
                                <input type="checkbox" id="dwellClicking" ${settings.motor.dwellClicking ? 'checked' : ''} 
                                       onchange="AccessibilitySettings.updateMotor('dwellClicking', this.checked)">
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>

                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Dwell Time</label>
                            <p class="setting-desc">How long to hover before clicking</p>
                        </div>
                        <div class="setting-control">
                            <div class="range-with-value">
                                <input type="range" id="dwellTime" min="0.5" max="3" step="0.1" value="${settings.motor.dwellTime}" 
                                       onchange="AccessibilitySettings.updateMotor('dwellTime', this.value)">
                                <span class="range-value">${settings.motor.dwellTime}s</span>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Preview & Test Area -->
                <div class="settings-group">
                    <h3>Preview & Test</h3>
                    
                    <div class="accessibility-preview">
                        <div class="preview-box">
                            <h4>Sample Text</h4>
                            <p id="accessibilityPreviewText">This is how your content will appear with current settings.</p>
                            <button class="btn btn-primary" onclick="AccessibilitySettings.testSettings()">
                                Test Current Settings
                            </button>
                        </div>
                    </div>
                </div>

                <!-- Save Button -->
                <div class="settings-group">
                    <button class="btn btn-primary" onclick="AccessibilitySettings.saveSettings()">
                        <i class="fas fa-save"></i>
                        Apply Accessibility Settings
                    </button>
                </div>
            </div>
        `;
    },

    init() {
        this.applyAllSettings();
    },

    updateVisual(key, value) {
        window.settingsPage.settings.accessibility.visual[key] = value;
        this.applyVisualSetting(key, value);
        Toast.show(`Visual setting updated: ${key}`, 'success');
    },

    updateHearing(key, value) {
        window.settingsPage.settings.accessibility.hearing[key] = value;
        this.applyHearingSetting(key, value);
        Toast.show(`Hearing setting updated: ${key}`, 'success');
    },

    updateCognitive(key, value) {
        window.settingsPage.settings.accessibility.cognitive[key] = value;
        this.applyCognitiveSetting(key, value);
        Toast.show(`Cognitive setting updated: ${key}`, 'success');
    },

    updateMotor(key, value) {
        window.settingsPage.settings.accessibility.motor[key] = value;
        this.applyMotorSetting(key, value);
        Toast.show(`Motor setting updated: ${key}`, 'success');
    },

    applyVisualSetting(key, value) {
        switch(key) {
            case 'highContrast':
                document.body.classList.toggle('high-contrast', value);
                break;
            case 'largeText':
                document.body.classList.toggle('large-text', value);
                break;
            case 'reduceMotion':
                document.body.classList.toggle('reduced-motion', value);
                break;
            case 'colorBlindMode':
                document.body.classList.remove('protanopia', 'deuteranopia', 'tritanopia');
                if (value !== 'none') {
                    document.body.classList.add(value);
                }
                break;
            case 'fontSize':
                document.documentElement.style.fontSize = value + 'px';
                break;
            case 'zoomLevel':
                document.body.style.zoom = value;
                break;
            case 'cursorSize':
                document.body.style.cursor = value === 'large' ? 'url(cursor-large.png), auto' : 
                                           value === 'xlarge' ? 'url(cursor-xlarge.png), auto' : 'auto';
                break;
        }
    },

    applyHearingSetting(key, value) {
        // Apply hearing-related settings
        if (key === 'liveCaptions') {
            // Enable/disable live captions
            document.dispatchEvent(new CustomEvent('liveCaptionsChanged', { detail: { enabled: value } }));
        }
    },

    applyCognitiveSetting(key, value) {
        // Apply cognitive-related settings
    },

    applyMotorSetting(key, value) {
        // Apply motor-related settings
    },

    applyAllSettings() {
        const visual = window.settingsPage.settings.accessibility.visual;
        this.applyVisualSetting('highContrast', visual.highContrast);
        this.applyVisualSetting('largeText', visual.largeText);
        this.applyVisualSetting('reduceMotion', visual.reduceMotion);
        this.applyVisualSetting('colorBlindMode', visual.colorBlindMode);
        this.applyVisualSetting('fontSize', visual.fontSize);
        this.applyVisualSetting('zoomLevel', visual.zoomLevel);
        this.applyVisualSetting('cursorSize', visual.cursorSize);
    },

    runWizard() {
        Toast.show('Starting accessibility wizard...', 'info');
        // Open accessibility wizard modal
    },

    resetAccessibility() {
        if (confirm('Reset all accessibility settings to default?')) {
            const defaults = {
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
            };
            
            window.settingsPage.settings.accessibility = defaults;
            this.applyAllSettings();
            window.settingsPage.switchTab('accessibility');
            Toast.show('Accessibility settings reset', 'success');
        }
    },

    testSettings() {
        const previewText = document.getElementById('accessibilityPreviewText');
        if (previewText) {
            previewText.style.fontSize = window.settingsPage.settings.accessibility.visual.fontSize + 'px';
            Toast.show('Testing accessibility settings', 'info');
        }
    },

    saveSettings() {
        window.settingsPage.saveAllSettings();
        Toast.show('Accessibility settings applied', 'success');
    }
};

window.AccessibilitySettings = AccessibilitySettings;