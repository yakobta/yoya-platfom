// accessibility.js - Accessibility Page

class AccessibilityPage {
    constructor() {
        this.settings = Accessibility.settings;
    }
    
    async render() {
        return `
            <div class="content-header fade-in">
                <h1>Accessibility Settings</h1>
                <div class="header-actions">
                    <button class="btn btn-primary" onclick="window.accessibilityPage.testSettings()">
                        <i class="fas fa-play"></i>
                        Test Settings
                    </button>
                </div>
            </div>

            <div class="accessibility-panel fade-in">
                <!-- Visual Impairment -->
                <div class="accessibility-section">
                    <h3>Visual Impairment</h3>
                    <div class="impairment-slider">
                        <label>
                            Severity Level
                            <span id="visualLevel">${this.settings.visualLevel || 0}/5</span>
                        </label>
                        <input type="range" id="visualSlider" 
                               min="0" max="5" step="1" 
                               value="${this.settings.visualLevel || 0}"
                               onchange="window.accessibilityPage.updateVisualLevel(this.value)">
                    </div>
                    
                    <div class="accessibility-toggle">
                        <span>
                            <i class="fas fa-sun"></i>
                            High Contrast Mode
                        </span>
                        <label class="switch">
                            <input type="checkbox" id="highContrast" 
                                   ${this.settings.highContrast ? 'checked' : ''}
                                   onchange="window.accessibilityPage.toggleHighContrast()">
                            <span class="slider"></span>
                        </label>
                    </div>
                    
                    <div class="accessibility-toggle">
                        <span>
                            <i class="fas fa-text-height"></i>
                            Large Text
                        </span>
                        <label class="switch">
                            <input type="checkbox" id="largeText" 
                                   ${this.settings.largeText ? 'checked' : ''}
                                   onchange="window.accessibilityPage.toggleLargeText()">
                            <span class="slider"></span>
                        </label>
                    </div>
                    
                    <div class="accessibility-toggle">
                        <span>
                            <i class="fas fa-paint-bucket"></i>
                            Color Blind Mode
                        </span>
                        <select class="form-control" id="colorBlindMode" 
                                onchange="window.accessibilityPage.setColorBlindMode(this.value)">
                            <option value="none">None</option>
                            <option value="protanopia" ${this.settings.colorBlindMode === 'protanopia' ? 'selected' : ''}>Protanopia</option>
                            <option value="deuteranopia" ${this.settings.colorBlindMode === 'deuteranopia' ? 'selected' : ''}>Deuteranopia</option>
                            <option value="tritanopia" ${this.settings.colorBlindMode === 'tritanopia' ? 'selected' : ''}>Tritanopia</option>
                        </select>
                    </div>
                </div>

                <!-- Hearing Impairment -->
                <div class="accessibility-section">
                    <h3>Hearing Impairment</h3>
                    <div class="impairment-slider">
                        <label>
                            Severity Level
                            <span id="hearingLevel">${this.settings.hearingLevel || 0}/5</span>
                        </label>
                        <input type="range" id="hearingSlider" 
                               min="0" max="5" step="1" 
                               value="${this.settings.hearingLevel || 0}"
                               onchange="window.accessibilityPage.updateHearingLevel(this.value)">
                    </div>
                    
                    <div class="accessibility-toggle">
                        <span>
                            <i class="fas fa-closed-captioning"></i>
                            Live Captions
                        </span>
                        <label class="switch">
                            <input type="checkbox" id="liveCaptions" 
                                   ${this.settings.liveCaptions ? 'checked' : ''}
                                   onchange="window.accessibilityPage.toggleLiveCaptions()">
                            <span class="slider"></span>
                        </label>
                    </div>
                    
                    <div class="accessibility-toggle">
                        <span>
                            <i class="fas fa-sign-language"></i>
                            Sign Language Avatar
                        </span>
                        <label class="switch">
                            <input type="checkbox" id="signLanguage" 
                                   ${this.settings.signLanguage ? 'checked' : ''}
                                   onchange="window.accessibilityPage.toggleSignLanguage()">
                            <span class="slider"></span>
                        </label>
                    </div>
                    
                    <div class="form-group">
                        <label>Preferred Format</label>
                        <select class="form-control" id="preferredFormat"
                                onchange="window.accessibilityPage.setPreferredFormat(this.value)">
                            <option value="auto" ${this.settings.preferredFormat === 'auto' ? 'selected' : ''}>Auto-detect</option>
                            <option value="text" ${this.settings.preferredFormat === 'text' ? 'selected' : ''}>Text</option>
                            <option value="sign" ${this.settings.preferredFormat === 'sign' ? 'selected' : ''}>Sign Language</option>
                            <option value="captions" ${this.settings.preferredFormat === 'captions' ? 'selected' : ''}>Video with Captions</option>
                        </select>
                    </div>
                </div>

                <!-- Cognitive Accessibility -->
                <div class="accessibility-section">
                    <h3>Cognitive Accessibility</h3>
                    <div class="impairment-slider">
                        <label>
                            Support Level
                            <span id="cognitiveLevel">${this.settings.cognitiveLevel || 0}/5</span>
                        </label>
                        <input type="range" id="cognitiveSlider" 
                               min="0" max="5" step="1" 
                               value="${this.settings.cognitiveLevel || 0}"
                               onchange="window.accessibilityPage.updateCognitiveLevel(this.value)">
                    </div>
                    
                    <div class="accessibility-toggle">
                        <span>
                            <i class="fas fa-book"></i>
                            Simplified Language
                        </span>
                        <label class="switch">
                            <input type="checkbox" id="simplifiedLanguage" 
                                   ${this.settings.simplifiedLanguage ? 'checked' : ''}
                                   onchange="window.accessibilityPage.toggleSimplifiedLanguage()">
                            <span class="slider"></span>
                        </label>
                    </div>
                    
                    <div class="accessibility-toggle">
                        <span>
                            <i class="fas fa-images"></i>
                            Visual Aids
                        </span>
                        <label class="switch">
                            <input type="checkbox" id="visualAids" 
                                   ${this.settings.visualAids ? 'checked' : ''}
                                   onchange="window.accessibilityPage.toggleVisualAids()">
                            <span class="slider"></span>
                        </label>
                    </div>
                    
                    <div class="accessibility-toggle">
                        <span>
                            <i class="fas fa-clock"></i>
                            Extra Processing Time
                        </span>
                        <label class="switch">
                            <input type="checkbox" id="extraTime" 
                                   ${this.settings.extraTime ? 'checked' : ''}
                                   onchange="window.accessibilityPage.toggleExtraTime()">
                            <span class="slider"></span>
                        </label>
                    </div>
                </div>

                <!-- Motor Accessibility -->
                <div class="accessibility-section">
                    <h3>Motor Accessibility</h3>
                    
                    <div class="accessibility-toggle">
                        <span>
                            <i class="fas fa-keyboard"></i>
                            Voice Commands
                        </span>
                        <label class="switch">
                            <input type="checkbox" id="voiceCommands" 
                                   ${this.settings.voiceCommands ? 'checked' : ''}
                                   onchange="window.accessibilityPage.toggleVoiceCommands()">
                            <span class="slider"></span>
                        </label>
                    </div>
                    
                    <div class="accessibility-toggle">
                        <span>
                            <i class="fas fa-mouse-pointer"></i>
                            Large Click Targets
                        </span>
                        <label class="switch">
                            <input type="checkbox" id="largeTargets" 
                                   ${this.settings.largeTargets ? 'checked' : ''}
                                   onchange="window.accessibilityPage.toggleLargeTargets()">
                            <span class="slider"></span>
                        </label>
                    </div>
                    
                    <div class="form-group">
                        <label>Input Method</label>
                        <select class="form-control" id="inputMethod"
                                onchange="window.accessibilityPage.setInputMethod(this.value)">
                            <option value="touch" ${this.settings.inputMethod === 'touch' ? 'selected' : ''}>Touch</option>
                            <option value="voice" ${this.settings.inputMethod === 'voice' ? 'selected' : ''}>Voice</option>
                            <option value="keyboard" ${this.settings.inputMethod === 'keyboard' ? 'selected' : ''}>Keyboard</option>
                            <option value="switch" ${this.settings.inputMethod === 'switch' ? 'selected' : ''}>Switch Device</option>
                        </select>
                    </div>
                </div>

                <!-- Emergency Settings -->
                <div class="accessibility-section">
                    <h3>Emergency Settings</h3>
                    
                    <div class="accessibility-toggle">
                        <span>
                            <i class="fas fa-exclamation-triangle"></i>
                            Auto-detect Emergencies
                        </span>
                        <label class="switch">
                            <input type="checkbox" id="autoEmergency" 
                                   ${this.settings.autoEmergency ? 'checked' : ''}
                                   onchange="window.accessibilityPage.toggleAutoEmergency()">
                            <span class="slider"></span>
                        </label>
                    </div>
                    
                    <div class="form-group">
                        <label>Emergency Contact</label>
                        <input type="text" class="form-control" id="emergencyContact" 
                               value="${this.settings.emergencyContact || ''}"
                               placeholder="Phone number or email">
                    </div>
                    
                    <div class="form-group">
                        <label>Emergency Message</label>
                        <textarea class="form-control" id="emergencyMessage" 
                                  rows="3"
                                  placeholder="Message to send in emergency">${this.settings.emergencyMessage || ''}</textarea>
                    </div>
                </div>

                <!-- Save Button -->
                <div class="form-group">
                    <button class="btn btn-primary" onclick="window.accessibilityPage.saveSettings()">
                        <i class="fas fa-save"></i>
                        Save Accessibility Settings
                    </button>
                </div>
            </div>
        `;
    }
    
    afterRender() {
        window.accessibilityPage = this;
        this.applySettings();
    }
    
    updateVisualLevel(value) {
        document.getElementById('visualLevel').textContent = `${value}/5`;
        this.settings.visualLevel = parseInt(value);
        this.applySettings();
    }
    
    updateHearingLevel(value) {
        document.getElementById('hearingLevel').textContent = `${value}/5`;
        this.settings.hearingLevel = parseInt(value);
        this.applySettings();
    }
    
    updateCognitiveLevel(value) {
        document.getElementById('cognitiveLevel').textContent = `${value}/5`;
        this.settings.cognitiveLevel = parseInt(value);
        this.applySettings();
    }
    
    toggleHighContrast() {
        this.settings.highContrast = document.getElementById('highContrast').checked;
        this.applySettings();
    }
    
    toggleLargeText() {
        this.settings.largeText = document.getElementById('largeText').checked;
        this.applySettings();
    }
    
    toggleLiveCaptions() {
        this.settings.liveCaptions = document.getElementById('liveCaptions').checked;
        this.applySettings();
    }
    
    toggleSignLanguage() {
        this.settings.signLanguage = document.getElementById('signLanguage').checked;
        this.applySettings();
    }
    
    toggleSimplifiedLanguage() {
        this.settings.simplifiedLanguage = document.getElementById('simplifiedLanguage').checked;
        this.applySettings();
    }
    
    toggleVisualAids() {
        this.settings.visualAids = document.getElementById('visualAids').checked;
        this.applySettings();
    }
    
    toggleExtraTime() {
        this.settings.extraTime = document.getElementById('extraTime').checked;
        this.applySettings();
    }
    
    toggleVoiceCommands() {
        this.settings.voiceCommands = document.getElementById('voiceCommands').checked;
        this.applySettings();
    }
    
    toggleLargeTargets() {
        this.settings.largeTargets = document.getElementById('largeTargets').checked;
        this.applySettings();
    }
    
    toggleAutoEmergency() {
        this.settings.autoEmergency = document.getElementById('autoEmergency').checked;
        this.applySettings();
    }
    
    setColorBlindMode(value) {
        this.settings.colorBlindMode = value;
        this.applySettings();
    }
    
    setPreferredFormat(value) {
        this.settings.preferredFormat = value;
        this.applySettings();
    }
    
    setInputMethod(value) {
        this.settings.inputMethod = value;
        this.applySettings();
    }
    
    applySettings() {
        // Apply visual settings
        if (this.settings.highContrast) {
            document.body.classList.add('high-contrast');
        } else {
            document.body.classList.remove('high-contrast');
        }
        
        if (this.settings.largeText) {
            document.body.classList.add('large-text');
        } else {
            document.body.classList.remove('large-text');
        }
        
        // Apply color blind mode
        document.body.classList.remove('protanopia', 'deuteranopia', 'tritanopia');
        if (this.settings.colorBlindMode && this.settings.colorBlindMode !== 'none') {
            document.body.classList.add(this.settings.colorBlindMode);
        }
        
        // Dispatch event for other components
        document.dispatchEvent(new CustomEvent('accessibilityChanged', {
            detail: this.settings
        }));
    }
    
    saveSettings() {
        // Save to local storage
        localStorage.setItem('accessibility', JSON.stringify(this.settings));
        
        // Update global manager
        Accessibility.updateSettings(this.settings);
        
        Toast.show('Accessibility settings saved', 'success');
    }
    
    testSettings() {
        Toast.show('Testing accessibility settings...', 'info');
        
        // Show a sample message in different formats
        const modal = document.createElement('div');
        modal.className = 'modal active';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h2>Accessibility Test</h2>
                    <button class="modal-close" onclick="this.closest('.modal').remove()">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="modal-body">
                    <p>This is a test message to preview your accessibility settings.</p>
                    ${this.settings.liveCaptions ? `
                        <div class="captions-preview">
                            <i class="fas fa-closed-captioning"></i>
                            <span>Live captions would appear here</span>
                        </div>
                    ` : ''}
                    ${this.settings.signLanguage ? `
                        <div class="sign-preview">
                            <i class="fas fa-sign-language"></i>
                            <span>Sign language avatar would appear here</span>
                        </div>
                    ` : ''}
                    ${this.settings.simplifiedLanguage ? `
                        <div class="simplified-preview">
                            <h4>Simplified Version:</h4>
                            <p>This is a test. Your settings work.</p>
                        </div>
                    ` : ''}
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
    }
}