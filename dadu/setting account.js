// settings/account.js - Account Settings

const AccountSettings = {
    render(settings) {
        return `
            <div class="settings-section">
                <h2>Account Settings</h2>
                <p class="section-desc">Manage your account information and preferences</p>

                <div class="settings-group">
                    <h3>Profile Information</h3>
                    
                    <div class="profile-header">
                        <div class="profile-avatar">
                            <img src="https://via.placeholder.com/100" alt="Profile">
                            <button class="btn btn-icon" onclick="AccountSettings.changeAvatar()">
                                <i class="fas fa-camera"></i>
                            </button>
                        </div>
                        <div class="profile-info">
                            <h4>${settings.displayName || 'User Name'}</h4>
                            <p>Member since ${new Date().toLocaleDateString()}</p>
                        </div>
                    </div>

                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Display Name</label>
                            <p class="setting-desc">Your public display name</p>
                        </div>
                        <div class="setting-control">
                            <input type="text" class="form-control" id="displayName" 
                                   value="${settings.displayName || ''}" 
                                   placeholder="Enter your name"
                                   onchange="AccountSettings.update('displayName', this.value)">
                        </div>
                    </div>

                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Email Address</label>
                            <p class="setting-desc">Your primary email</p>
                        </div>
                        <div class="setting-control">
                            <div class="email-display">
                                <span>${settings.email}</span>
                                <span class="badge success">Verified</span>
                                <button class="btn btn-link" onclick="AccountSettings.changeEmail()">Change</button>
                            </div>
                        </div>
                    </div>

                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Phone Number</label>
                            <p class="setting-desc">For SMS notifications and verification</p>
                        </div>
                        <div class="setting-control">
                            <div class="phone-display">
                                <span>${settings.phone || 'Not set'}</span>
                                <button class="btn btn-link" onclick="AccountSettings.changePhone()">
                                    ${settings.phone ? 'Update' : 'Add'}
                                </button>
                            </div>
                        </div>
                    </div>

                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Username</label>
                            <p class="setting-desc">Your unique @username</p>
                        </div>
                        <div class="setting-control">
                            <div class="username-display">
                                <span>@${settings.username || 'username'}</span>
                                <button class="btn btn-link" onclick="AccountSettings.changeUsername()">Change</button>
                            </div>
                        </div>
                    </div>

                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Bio</label>
                            <p class="setting-desc">Tell others about yourself</p>
                        </div>
                        <div class="setting-control">
                            <textarea class="form-control" id="bio" rows="3" 
                                      placeholder="Write a short bio..."
                                      onchange="AccountSettings.update('bio', this.value)">${settings.bio || ''}</textarea>
                        </div>
                    </div>
                </div>

                <div class="settings-group">
                    <h3>Password & Security</h3>
                    
                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Password</label>
                            <p class="setting-desc">Last changed 30 days ago</p>
                        </div>
                        <div class="setting-control">
                            <button class="btn btn-secondary" onclick="AccountSettings.changePassword()">
                                Change Password
                            </button>
                        </div>
                    </div>

                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Two-Factor Authentication</label>
                            <p class="setting-desc">Add an extra layer of security</p>
                        </div>
                        <div class="setting-control">
                            <label class="switch">
                                <input type="checkbox" id="twoFactor" ${settings.twoFactor ? 'checked' : ''} 
                                       onchange="AccountSettings.toggleTwoFactor(this.checked)">
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>

                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Session Timeout</label>
                            <p class="setting-desc">Automatically log out after inactivity</p>
                        </div>
                        <div class="setting-control">
                            <select class="form-control" id="sessionTimeout" onchange="AccountSettings.update('sessionTimeout', this.value)">
                                <option value="15" ${settings.sessionTimeout === 15 ? 'selected' : ''}>15 minutes</option>
                                <option value="30" ${settings.sessionTimeout === 30 ? 'selected' : ''}>30 minutes</option>
                                <option value="60" ${settings.sessionTimeout === 60 ? 'selected' : ''}>1 hour</option>
                                <option value="120" ${settings.sessionTimeout === 120 ? 'selected' : ''}>2 hours</option>
                                <option value="0" ${settings.sessionTimeout === 0 ? 'selected' : ''}>Never</option>
                            </select>
                        </div>
                    </div>

                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Login Alerts</label>
                            <p class="setting-desc">Get notified of new logins to your account</p>
                        </div>
                        <div class="setting-control">
                            <label class="switch">
                                <input type="checkbox" id="loginAlerts" ${settings.loginAlerts ? 'checked' : ''} 
                                       onchange="AccountSettings.update('loginAlerts', this.checked)">
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>
                </div>

                <div class="settings-group">
                    <h3>Connected Devices</h3>
                    
                    <div class="devices-list">
                        ${this.renderDevices(settings.devices)}
                    </div>

                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Manage Devices</label>
                            <p class="setting-desc">Review and manage connected devices</p>
                        </div>
                        <div class="setting-control">
                            <button class="btn btn-secondary" onclick="AccountSettings.manageDevices()">
                                Manage Devices
                            </button>
                        </div>
                    </div>
                </div>

                <div class="settings-group">
                    <h3>Account Management</h3>
                    
                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Download Your Data</label>
                            <p class="setting-desc">Export all your account data</p>
                        </div>
                        <div class="setting-control">
                            <button class="btn btn-secondary" onclick="AccountSettings.downloadData()">
                                <i class="fas fa-download"></i>
                                Request Data Export
                            </button>
                        </div>
                    </div>

                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Deactivate Account</label>
                            <p class="setting-desc">Temporarily disable your account</p>
                        </div>
                        <div class="setting-control">
                            <button class="btn btn-warning" onclick="AccountSettings.deactivateAccount()">
                                Deactivate Account
                            </button>
                        </div>
                    </div>

                    <div class="setting-item">
                        <div class="setting-info">
                            <label>Delete Account</label>
                            <p class="setting-desc">Permanently delete your account and all data</p>
                        </div>
                        <div class="setting-control">
                            <button class="btn btn-danger" onclick="AccountSettings.deleteAccount()">
                                Delete Account
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    renderDevices(devices) {
        const defaultDevices = [
            { name: 'iPhone 13', location: 'New York, USA', lastActive: 'Now', current: true },
            { name: 'MacBook Pro', location: 'New York, USA', lastActive: '2 hours ago' },
            { name: 'iPad Pro', location: 'New York, USA', lastActive: 'Yesterday' }
        ];

        return defaultDevices.map(device => `
            <div class="device-item ${device.current ? 'current' : ''}">
                <div class="device-icon">
                    <i class="fas fa-${this.getDeviceIcon(device.name)}"></i>
                </div>
                <div class="device-info">
                    <h4>${device.name} ${device.current ? '<span class="badge success">Current</span>' : ''}</h4>
                    <p>${device.location} · Last active: ${device.lastActive}</p>
                </div>
                ${!device.current ? '<button class="btn btn-link text-danger" onclick="AccountSettings.removeDevice()">Remove</button>' : ''}
            </div>
        `).join('');
    },

    getDeviceIcon(deviceName) {
        if (deviceName.includes('iPhone')) return 'mobile-alt';
        if (deviceName.includes('iPad')) return 'tablet-alt';
        if (deviceName.includes('Mac')) return 'laptop';
        return 'desktop';
    },

    init() {
        // Initialize any event listeners
    },

    update(key, value) {
        window.settingsPage.settings.account[key] = value;
        Toast.show(`Account setting updated: ${key}`, 'success');
    },

    changeAvatar() {
        Toast.show('Opening avatar selector...', 'info');
    },

    changeEmail() {
        Toast.show('Email change requested', 'info');
    },

    changePhone() {
        Toast.show('Phone number update requested', 'info');
    },

    changeUsername() {
        Toast.show('Username change requested', 'info');
    },

    changePassword() {
        Toast.show('Password change requested', 'info');
    },

    toggleTwoFactor(enabled) {
        this.update('twoFactor', enabled);
        Toast.show(`Two-factor authentication ${enabled ? 'enabled' : 'disabled'}`, 'success');
    },

    manageDevices() {
        Toast.show('Opening device manager...', 'info');
    },

    downloadData() {
        Toast.show('Preparing your data for download...', 'info');
    },

    deactivateAccount() {
        if (confirm('Are you sure you want to deactivate your account?')) {
            Toast.show('Account deactivated', 'success');
        }
    },

    deleteAccount() {
        if (confirm('Are you absolutely sure? This action cannot be undone!')) {
            Toast.show('Account deletion requested', 'warning');
        }
    },

    removeDevice() {
        if (confirm('Remove this device?')) {
            Toast.show('Device removed', 'success');
        }
    }
};

window.AccountSettings = AccountSettings;