// dashboard.js - Dashboard Page

class DashboardPage {
    async render() {
        return `
            <div class="content-header fade-in">
                <h1>Dashboard</h1>
                <div class="header-actions">
                    <button class="btn btn-primary" onclick="app.showQuickMessage()">
                        <i class="fas fa-plus"></i>
                        New Message
                    </button>
                    <button class="btn btn-secondary" onclick="app.showQuickCall()">
                        <i class="fas fa-video"></i>
                        Start Call
                    </button>
                </div>
            </div>

            <!-- Stats Cards -->
            <div class="stats-grid fade-in">
                <div class="stat-card">
                    <div class="stat-icon primary">
                        <i class="fas fa-microphone"></i>
                    </div>
                    <div class="stat-info">
                        <h3>Voice Status</h3>
                        <div class="stat-value">Ready</div>
                        <div class="stat-change positive">
                            <i class="fas fa-check-circle"></i> Trained
                        </div>
                    </div>
                </div>
                
                <div class="stat-card">
                    <div class="stat-icon success">
                        <i class="fas fa-user-circle"></i>
                    </div>
                    <div class="stat-info">
                        <h3>Avatar Status</h3>
                        <div class="stat-value">Processing</div>
                        <div class="stat-change">
                            <i class="fas fa-spinner fa-spin"></i> 75%
                        </div>
                    </div>
                </div>
                
                <div class="stat-card">
                    <div class="stat-icon warning">
                        <i class="fas fa-comments"></i>
                    </div>
                    <div class="stat-info">
                        <h3>Messages</h3>
                        <div class="stat-value">147</div>
                        <div class="stat-change positive">
                            <i class="fas fa-arrow-up"></i> 12%
                        </div>
                    </div>
                </div>
                
                <div class="stat-card">
                    <div class="stat-icon primary">
                        <i class="fas fa-clock"></i>
                    </div>
                    <div class="stat-info">
                        <h3>Call Time</h3>
                        <div class="stat-value">6.2h</div>
                        <div class="stat-change positive">
                            This week
                        </div>
                    </div>
                </div>
            </div>

            <!-- Recent Activity & Quick Actions -->
            <div class="grid grid-2 fade-in" style="animation-delay: 0.1s">
                <!-- Recent Messages -->
                <div class="card">
                    <div class="card-header">
                        <h3>Recent Messages</h3>
                        <button class="btn btn-icon" onclick="app.loadPage('messages')">
                            <i class="fas fa-arrow-right"></i>
                        </button>
                    </div>
                    <div class="recent-list">
                        ${this.renderRecentMessages()}
                    </div>
                </div>
                
                <!-- Voice Progress -->
                <div class="card">
                    <div class="card-header">
                        <h3>Voice Training Progress</h3>
                    </div>
                    <div class="voice-progress-mini">
                        <div class="progress-circle" style="background: conic-gradient(var(--primary) 75%, var(--gray-lighter) 0)">
                            <span>75%</span>
                        </div>
                        <div class="progress-details">
                            <p>Samples: <strong>4/5</strong></p>
                            <p>Quality: <strong>Excellent</strong></p>
                            <p>Emotions: <strong>6/7</strong></p>
                        </div>
                    </div>
                    <button class="btn btn-secondary" style="width: 100%; margin-top: var(--spacing-md)">
                        <i class="fas fa-microphone"></i>
                        Continue Training
                    </button>
                </div>
            </div>

            <!-- Accessibility Status -->
            <div class="card fade-in" style="animation-delay: 0.2s">
                <div class="card-header">
                    <h3>Accessibility Features Active</h3>
                </div>
                <div class="accessibility-badges">
                    <span class="status-badge success">
                        <i class="fas fa-eye"></i> Screen Reader
                    </span>
                    <span class="status-badge success">
                        <i class="fas fa-volume-up"></i> Audio Description
                    </span>
                    <span class="status-badge warning">
                        <i class="fas fa-closed-captioning"></i> Captions
                    </span>
                </div>
            </div>

            <!-- Quick Contacts -->
            <div class="card fade-in" style="animation-delay: 0.3s">
                <div class="card-header">
                    <h3>Quick Contacts</h3>
                    <button class="btn btn-icon">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
                <div class="contacts-grid">
                    ${this.renderQuickContacts()}
                </div>
            </div>
        `;
    }
    
    renderRecentMessages() {
        const messages = [
            { name: 'Sarah Johnson', message: 'Thanks for the voice message!', time: '5m ago', unread: true },
            { name: 'Mike Chen', message: 'Can we schedule a call?', time: '1h ago', unread: false },
            { name: 'Emma Wilson', message: 'Your avatar looks amazing!', time: '3h ago', unread: false }
        ];
        
        return messages.map(msg => `
            <div class="recent-item ${msg.unread ? 'unread' : ''}">
                <div class="recent-avatar">
                    ${msg.name.charAt(0)}
                </div>
                <div class="recent-info">
                    <h4>${msg.name}</h4>
                    <p>${msg.message}</p>
                </div>
                <div class="recent-time">${msg.time}</div>
            </div>
        `).join('');
    }
    
    renderQuickContacts() {
        const contacts = [
            { name: 'Sarah', status: 'online', accessibility: 'hearing' },
            { name: 'Mike', status: 'away', accessibility: 'visual' },
            { name: 'Emma', status: 'online', accessibility: 'none' },
            { name: 'John', status: 'offline', accessibility: 'cognitive' }
        ];
        
        return contacts.map(contact => `
            <div class="contact-card">
                <div class="contact-avatar status-${contact.status}">
                    ${contact.name.charAt(0)}
                </div>
                <span class="contact-name">${contact.name}</span>
                ${contact.accessibility !== 'none' ? 
                    `<span class="contact-accessibility">
                        <i class="fas fa-${contact.accessibility === 'hearing' ? 'deaf' : 
                                              contact.accessibility === 'visual' ? 'eye' : 
                                              'brain'}"></i>
                    </span>` : ''}
            </div>
        `).join('');
    }
    
    async afterRender() {
        // Initialize any interactive elements
        this.initCharts();
    }
    
    initCharts() {
        // Simple activity chart using Canvas
        const canvas = document.createElement('canvas');
        canvas.id = 'activityChart';
        canvas.width = 400;
        canvas.height = 200;
        
        // Add to appropriate container
        const chartContainer = document.querySelector('.card:first-child');
        if (chartContainer) {
            chartContainer.appendChild(canvas);
            this.drawActivityChart(canvas);
        }
    }
    
    drawActivityChart(canvas) {
        const ctx = canvas.getContext('2d');
        const data = [4, 6, 8, 7, 12, 10, 15];
        
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Draw bars
        const barWidth = 40;
        const spacing = 20;
        let x = 30;
        
        data.forEach((value, index) => {
            const height = value * 10;
            
            // Gradient
            const gradient = ctx.createLinearGradient(x, canvas.height - 30 - height, x, canvas.height - 30);
            gradient.addColorStop(0, '#6366f1');
            gradient.addColorStop(1, '#818cf8');
            
            ctx.fillStyle = gradient;
            ctx.fillRect(x, canvas.height - 30 - height, barWidth, height);
            
            // Day labels
            ctx.fillStyle = '#6b7280';
            ctx.font = '12px Inter';
            ctx.fillText(['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][index], x + 8, canvas.height - 5);
            
            x += barWidth + spacing;
        });
    }
}