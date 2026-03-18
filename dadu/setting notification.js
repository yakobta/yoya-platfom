// settings/notifications.js - Notification Settings

const NotificationSettings = {
    render(settings) {
        return `
            <div class="settings-section">
                <h2>Notification Settings</h2>
                <p class="section-desc">Customize how and when you receive notifications</p>

                <div class="settings-group">
                    <h3>Email Notifications</h3>
                    
                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Messages</label>
                            <p class="setting-desc">Get email notifications for new messages</p>
                        </div>
                        <div class="setting-control">
                            <label class="switch">
                                <input type="checkbox" id="emailMessages" ${settings.email.messages ? 'checked' : ''} 
                                       onchange="NotificationSettings.updateEmail('messages', this.checked)">
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>

                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Calls</label>
                            <p class="setting-desc">Get email notifications for missed calls</p>
                        </div>
                        <div class="setting-control">
                            <label class="switch">
                                <input type="checkbox" id="emailCalls" ${settings.email.calls ? 'checked' : ''} 
                                       onchange="NotificationSettings.updateEmail('calls', this.checked)">
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>

                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Mentions</label>
                            <p class="setting-desc">Get email when someone mentions you</p>
                        </div>
                        <div class="setting-control">
                            <label class="switch">
                                <input type="checkbox" id="emailMentions" ${settings.email.mentions ? 'checked' : ''} 
                                       onchange="NotificationSettings.updateEmail('mentions', this.checked)">
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>

                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Updates</label>
                            <p class="setting-desc">Product updates and feature announcements</p>
                        </div>
                        <div class="setting-control">
                            <label class="switch">
                                <input type="checkbox" id="emailUpdates" ${settings.email.updates ? 'checked' : ''} 
                                       onchange="NotificationSettings.updateEmail('updates', this.checked)">
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>

                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Marketing</label>
                            <p class="setting-desc">Promotional emails and offers</p>
                        </div>
                        <div class="setting-control">
                            <label class="switch">
                                <input type="checkbox" id="emailMarketing" ${settings.email.marketing ? 'checked' : ''} 
                                       onchange="NotificationSettings.updateEmail('marketing', this.checked)">
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>
                </div>

                <div class="settings-group">
                    <h3>Push Notifications</h3>
                    
                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Messages</label>
                            <p class="setting-desc">Push notifications for new messages</p>
                        </div>
                        <div class="setting-control">
                            <label class="switch">
                                <input type="checkbox" id="pushMessages" ${settings.push.messages ? 'checked' : ''} 
                                       onchange="NotificationSettings.updatePush('messages', this.checked)">
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>

                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Calls</label>
                            <p class="setting-desc">Push notifications for incoming calls</p>
                        </div>
                        <div class="setting-control">
                            <label class="switch">
                                <input type="checkbox" id="pushCalls" ${settings.push.calls ? 'checked' : ''} 
                                       onchange="NotificationSettings.updatePush('calls', this.checked)">
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>

                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Mentions</label>
                            <p class="setting-desc">Push when someone mentions you</p>
                        </div>
                        <div class="setting-control">
                            <label class="switch">
                                <input type="checkbox" id="pushMentions" ${settings.push.mentions ? 'checked' : ''} 
                                       onchange="NotificationSettings.updatePush('mentions', this.checked)">
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>

                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Sound</label>
                            <p class="setting-desc">Play sound for push notifications</p>
                        </div>
                        <div class="setting-control">
                            <label class="switch">
                                <input type="checkbox" id="pushSound" ${settings.push.sound ? 'checked' : ''} 
                                       onchange="NotificationSettings.updatePush('sound', this.checked)">
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>

                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Vibration</label>
                            <p class="setting-desc">Vibrate for push notifications</p>
                        </div>
                        <div class="setting-control">
                            <label class="switch">
                                <input type="checkbox" id="pushVibration" ${settings.push.vibration ? 'checked' : ''} 
                                       onchange="NotificationSettings.updatePush('vibration', this.checked)">
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>
                </div>

                <div class="settings-group">
                    <h3>SMS Notifications</h3>
                    
                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Emergency Alerts</label>
                            <p class="setting-desc">Critical emergency notifications via SMS</p>
                        </div>
                        <div class="setting-control">
                            <label class="switch">
                                <input type="checkbox" id="smsEmergency" ${settings.sms.emergency ? 'checked' : ''} 
                                       onchange="NotificationSettings.updateSMS('emergency', this.checked)">
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>

                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Verification Codes</label>
                            <p class="setting-desc">Two-factor authentication codes via SMS</p>
                        </div>
                        <div class="setting-control">
                            <label class="switch">
                                <input type="checkbox" id="smsVerification" ${settings.sms.verification ? 'checked' : ''} 
                                       onchange="NotificationSettings.updateSMS('verification', this.checked)">
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>

                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Promotions</label>
                            <p class="setting-desc">Promotional offers via SMS</p>
                        </div>
                        <div class="setting-control">
                            <label class="switch">
                                <input type="checkbox" id="smsPromotions" ${settings.sms.promotions ? 'checked' : ''} 
                                       onchange="NotificationSettings.updateSMS('promotions', this.checked)">
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>
                </div>

                <div class="settings-group">
                    <h3>Quiet Hours</h3>
                    
                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Enable Quiet Hours</label>
                            <p class="setting-desc">Mute notifications during specific hours</p>
                        </div>
                        <div class="setting-control">
                            <label class="switch">
                                <input type="checkbox" id="quietEnabled" ${settings.quiet.enabled ? 'checked' : ''} 
                                       onchange="NotificationSettings.toggleQuietHours(this.checked)">
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>

                    <div class="quiet-hours-controls" id="quietControls" style="${!settings.quiet.enabled ? 'display: none;' : ''}">
                        <div class="setting-item">
                            <div class="setting-info">
                                <label>Start Time</label>
                            </div>
                            <div class="setting-control">
                                <input type="time" class="form-control" id="quietStart" 
                                       value="${settings.quiet.start}" 
                                       onchange="NotificationSettings.updateQuiet('start', this.value)">
                            </div>
                        </div>

                        <div class="setting-item">
                            <div class="setting-info">
                                <label>End Time</label>
                            </div>
                            <div class="setting-control">
                                <input type="time" class="form-control" id="quietEnd" 
                                       value="${settings.quiet.end}" 
                                       onchange="NotificationSettings.updateQuiet('end', this.value)">
                            </div>
                        </div>

                        <div class="setting-item">
                            <div class="setting-info">
                                <label>Exceptions</label>
                                <p class="setting-desc">Allow notifications from specific contacts</p>
                            </div>
                            <div class="setting-control">
                                <button class="btn btn-secondary" onclick="NotificationSettings.manageExceptions()">
                                    Manage Exceptions
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="settings-group">
                    <h3>Notification Preview</h3>
                    
                    <div class="notification-preview">
                        <div class="preview-notification">
                            <div class="preview-icon">
                                <i class="fas fa-comment"></i>
                            </div>
                            <div class="preview-content">
                                <h4>Sarah Johnson</h4>
                                <p>Hey! How are you doing today?</p>
                                <span class="preview-time">Just now</span>
                            </div>
                        </div>
                    </div>

                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Show Preview</label>
                            <p class="setting-desc">Show message preview in notifications</p>
                        </div>
                        <div class="setting-control">
                            <label class="switch">
                                <input type="checkbox" id="showPreview" onchange="NotificationSettings.update('showPreview', this.checked)">
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    init() {
        // Initialize any event listeners
    },

    updateEmail(key, value) {
        window.settingsPage.settings.notifications.email[key] = value;
        Toast.show(`Email notification setting updated: ${key}`, 'success');
    },

    updatePush(key, value) {
        window.settingsPage.settings.notifications.push[key] = value;
        Toast.show(`Push notification setting updated: ${key}`, 'success');
    },

    updateSMS(key, value) {
        window.settingsPage.settings.notifications.sms[key] = value;
        Toast.show(`SMS notification setting updated: ${key}`, 'success');
    },

    toggleQuietHours(enabled) {
        window.settingsPage.settings.notifications.quiet.enabled = enabled;
        document.getElementById('quietControls').style.display = enabled ? 'block' : 'none';
        Toast.show(`Quiet hours ${enabled ? 'enabled' : 'disabled'}`, 'success');
    },

    updateQuiet(key, value) {
        window.settingsPage.settings.notifications.quiet[key] = value;
        Toast.show(`Quiet hours ${key} updated`, 'success');
    },

    manageExceptions() {
        Toast.show('Opening quiet hours exceptions...', 'info');
    }
};

window.NotificationSettings = NotificationSettings;