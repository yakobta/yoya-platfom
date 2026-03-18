// messages.js - Messages Page

class MessagesPage {
    constructor() {
        this.selectedConversation = null;
        this.conversations = this.loadConversations();
        this.messages = this.loadMessages();
    }
    
    loadConversations() {
        return [
            {
                id: 1,
                name: 'Sarah Johnson',
                avatar: 'SJ',
                lastMessage: 'Thanks for the voice message!',
                timestamp: '5m ago',
                unread: true,
                online: true,
                accessibility: 'hearing'
            },
            {
                id: 2,
                name: 'Mike Chen',
                avatar: 'MC',
                lastMessage: 'Can we schedule a call?',
                timestamp: '1h ago',
                unread: false,
                online: true,
                accessibility: 'visual'
            },
            {
                id: 3,
                name: 'Emma Wilson',
                avatar: 'EW',
                lastMessage: 'Your avatar looks amazing!',
                timestamp: '3h ago',
                unread: false,
                online: false,
                accessibility: 'none'
            },
            {
                id: 4,
                name: 'John Davis',
                avatar: 'JD',
                lastMessage: 'The video call was great',
                timestamp: '1d ago',
                unread: false,
                online: false,
                accessibility: 'cognitive'
            }
        ];
    }
    
    loadMessages() {
        return {
            1: [
                { id: 1, sender: 'them', text: 'Hey, how are you?', time: '10:30 AM' },
                { id: 2, sender: 'me', text: 'I\'m good, thanks! Just testing the voice clone', time: '10:31 AM' },
                { id: 3, sender: 'them', text: 'That\'s awesome! Can you send me a voice message?', time: '10:32 AM' },
                { id: 4, sender: 'me', text: 'Sure thing! Here it is:', time: '10:33 AM', type: 'voice' }
            ],
            2: [
                { id: 1, sender: 'them', text: 'Hi! Are you free for a call?', time: '9:15 AM' },
                { id: 2, sender: 'me', text: 'Sure, what time works for you?', time: '9:16 AM' }
            ]
        };
    }
    
    async render() {
        return `
            <div class="content-header fade-in">
                <h1>Messages</h1>
                <div class="header-actions">
                    <button class="btn btn-primary" onclick="app.showNewMessageModal()">
                        <i class="fas fa-plus"></i>
                        New Message
                    </button>
                </div>
            </div>

            <div class="messages-container fade-in">
                <!-- Conversations List -->
                <div class="conversations-list">
                    ${this.renderConversations()}
                </div>
                
                <!-- Chat Area -->
                <div class="chat-area" id="chatArea">
                    ${this.selectedConversation ? 
                        this.renderChat() : 
                        this.renderEmptyState()
                    }
                </div>
            </div>

            <!-- Format Selector Modal -->
            <div class="modal" id="formatModal">
                <div class="modal-content">
                    <div class="modal-header">
                        <h2>Choose Message Format</h2>
                        <button class="modal-close" onclick="this.closest('.modal').classList.remove('active')">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                    <div class="modal-body">
                        ${this.renderFormatOptions()}
                    </div>
                </div>
            </div>
        `;
    }
    
    renderConversations() {
        return this.conversations.map(conv => `
            <div class="conversation-item ${conv.unread ? 'unread' : ''} ${this.selectedConversation?.id === conv.id ? 'active' : ''}" 
                 onclick="window.messagesPage.selectConversation(${conv.id})">
                <div class="conversation-avatar">
                    ${conv.avatar}
                </div>
                <div class="conversation-info">
                    <h4>${conv.name}</h4>
                    <p>${conv.lastMessage}</p>
                </div>
                <div class="conversation-meta">
                    <div class="conversation-time">${conv.timestamp}</div>
                    ${conv.online ? '<span class="online-dot"></span>' : ''}
                    ${conv.unread ? '<span class="unread-badge"></span>' : ''}
                </div>
            </div>
        `).join('');
    }
    
    renderChat() {
        const conv = this.selectedConversation;
        const messages = this.messages[conv.id] || [];
        
        return `
            <div class="chat-header">
                <div class="chat-header-info">
                    <h3>${conv.name}</h3>
                    <p>
                        <span class="online-status ${conv.online ? 'online' : 'offline'}"></span>
                        ${conv.online ? 'Online' : 'Offline'}
                    </p>
                </div>
                <div class="chat-header-actions">
                    <button class="btn btn-icon" onclick="app.startCall(${conv.id})">
                        <i class="fas fa-phone"></i>
                    </button>
                    <button class="btn btn-icon" onclick="app.startVideoCall(${conv.id})">
                        <i class="fas fa-video"></i>
                    </button>
                    <button class="btn btn-icon" onclick="app.showAccessibilityOptions(${conv.id})">
                        <i class="fas fa-universal-access"></i>
                    </button>
                </div>
            </div>
            
            <div class="messages-list" id="messagesList">
                ${messages.map(msg => this.renderMessage(msg)).join('')}
            </div>
            
            <div class="chat-input">
                <div class="format-selector">
                    <button class="format-option active" data-format="auto" onclick="window.messagesPage.setFormat('auto')">
                        <i class="fas fa-magic"></i>
                        Auto
                    </button>
                    <button class="format-option" data-format="text" onclick="window.messagesPage.setFormat('text')">
                        <i class="fas fa-font"></i>
                    </button>
                    <button class="format-option" data-format="voice" onclick="window.messagesPage.setFormat('voice')">
                        <i class="fas fa-microphone"></i>
                    </button>
                    <button class="format-option" data-format="video" onclick="window.messagesPage.setFormat('video')">
                        <i class="fas fa-video"></i>
                    </button>
                </div>
                <input type="text" placeholder="Type your message..." id="messageInput">
                <button class="btn btn-primary" onclick="window.messagesPage.sendMessage()">
                    <i class="fas fa-paper-plane"></i>
                </button>
            </div>
        `;
    }
    
    renderEmptyState() {
        return `
            <div class="empty-state">
                <i class="fas fa-comments"></i>
                <h3>Select a conversation</h3>
                <p>Choose a contact to start messaging</p>
            </div>
        `;
    }
    
    renderMessage(msg) {
        const isMe = msg.sender === 'me';
        
        if (msg.type === 'voice') {
            return `
                <div class="message ${isMe ? 'sent' : 'received'}">
                    <div class="message-avatar">
                        ${isMe ? 'Me' : this.selectedConversation?.avatar}
                    </div>
                    <div class="message-content">
                        <div class="message-bubble voice-message">
                            <i class="fas fa-play-circle"></i>
                            <span>Voice message</span>
                            <span class="voice-duration">0:15</span>
                        </div>
                        <div class="message-time">${msg.time}</div>
                    </div>
                </div>
            `;
        }
        
        return `
            <div class="message ${isMe ? 'sent' : 'received'}">
                <div class="message-avatar">
                    ${isMe ? 'Me' : this.selectedConversation?.avatar}
                </div>
                <div class="message-content">
                    <div class="message-bubble">
                        ${msg.text}
                    </div>
                    <div class="message-time">${msg.time}</div>
                </div>
            </div>
        `;
    }
    
    renderFormatOptions() {
        const formats = [
            { id: 'auto', name: 'Auto-detect', icon: 'magic', description: 'AI chooses best format' },
            { id: 'text', name: 'Text', icon: 'font', description: 'Plain text message' },
            { id: 'voice', name: 'Voice Clone', icon: 'microphone', description: 'Your cloned voice' },
            { id: 'video', name: 'Video Avatar', icon: 'video', description: 'Talking avatar video' },
            { id: 'sign', name: 'Sign Language', icon: 'hands', description: 'Avatar signing' },
            { id: 'simplified', name: 'Simplified', icon: 'book-open', description: 'Easy to understand' }
        ];
        
        return formats.map(format => `
            <div class="format-card" onclick="window.messagesPage.selectFormat('${format.id}')">
                <i class="fas fa-${format.icon}"></i>
                <div class="format-info">
                    <h4>${format.name}</h4>
                    <p>${format.description}</p>
                </div>
            </div>
        `).join('');
    }
    
    async afterRender() {
        window.messagesPage = this;
        this.scrollToBottom();
    }
    
    selectConversation(conversationId) {
        this.selectedConversation = this.conversations.find(c => c.id === conversationId);
        
        // Mark as read
        if (this.selectedConversation) {
            this.selectedConversation.unread = false;
        }
        
        // Re-render chat area
        document.getElementById('chatArea').innerHTML = this.renderChat();
        this.scrollToBottom();
    }
    
    sendMessage() {
        const input = document.getElementById('messageInput');
        const text = input.value.trim();
        
        if (!text || !this.selectedConversation) return;
        
        // Add message to list
        const newMessage = {
            id: Date.now(),
            sender: 'me',
            text: text,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        
        if (!this.messages[this.selectedConversation.id]) {
            this.messages[this.selectedConversation.id] = [];
        }
        
        this.messages[this.selectedConversation.id].push(newMessage);
        
        // Update UI
        const messagesList = document.getElementById('messagesList');
        messagesList.innerHTML += this.renderMessage(newMessage);
        
        // Clear input
        input.value = '';
        
        // Scroll to bottom
        this.scrollToBottom();
        
        // Update conversation preview
        this.selectedConversation.lastMessage = text;
        this.selectedConversation.timestamp = 'Just now';
        document.querySelector('.conversations-list').innerHTML = this.renderConversations();
        
        // Show sending animation
        Toast.show('Message sent', 'success');
    }
    
    setFormat(format) {
        document.querySelectorAll('.format-option').forEach(opt => {
            opt.classList.remove('active');
        });
        
        document.querySelector(`[data-format="${format}"]`).classList.add('active');
        
        Toast.show(`Format set to ${format}`, 'info');
    }
    
    selectFormat(formatId) {
        this.setFormat(formatId);
        document.getElementById('formatModal').classList.remove('active');
    }
    
    scrollToBottom() {
        const messagesList = document.getElementById('messagesList');
        if (messagesList) {
            messagesList.scrollTop = messagesList.scrollHeight;
        }
    }
}