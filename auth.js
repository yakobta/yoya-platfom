// app.js - Main Application Controller

class YoYaApp {
    constructor() {
        this.currentPage = 'dashboard';
        this.pages = {
            dashboard: DashboardPage,
            voice: VoiceStudioPage,
            avatar: AvatarStudioPage,
            messages: MessagesPage,
            calls: CallsPage,
            studio: ContentStudioPage,
            accessibility: AccessibilityPage,
            settings: SettingsPage,
            profile: ProfilePage
        };
        
        this.init();
    }
    
    async init() {
        // Show loading screen
        await this.showLoading();
        
        // Check authentication
        if (!Session.isAuthenticated()) {
            this.showLogin();
            return;
        }
        
        // Initialize components
        this.initSidebar();
        this.initNavigation();
        this.initAccessibility();
        
        // Load initial page
        await this.loadPage('dashboard');
        
        // Hide loading screen
        this.hideLoading();
    }
    
    async showLoading() {
        const loadingScreen = document.getElementById('loadingScreen');
        const progressFill = document.getElementById('loadingProgress');
        const loadingText = document.getElementById('loadingText');
        
        let progress = 0;
        const steps = [
            'Initializing platform...',
            'Loading AI models...',
            'Connecting to voice service...',
            'Preparing your avatar...',
            'Almost ready...'
        ];
        
        return new Promise(resolve => {
            const interval = setInterval(() => {
                progress += 2;
                progressFill.style.width = `${progress}%`;
                
                const stepIndex = Math.floor((progress / 100) * steps.length);
                if (steps[stepIndex]) {
                    loadingText.textContent = steps[stepIndex];
                }
                
                if (progress >= 100) {
                    clearInterval(interval);
                    setTimeout(resolve, 500);
                }
            }, 50);
        });
    }
    
    hideLoading() {
        const loadingScreen = document.getElementById('loadingScreen');
        const mainContent = document.getElementById('mainContent');
        
        loadingScreen.style.opacity = '0';
        setTimeout(() => {
            loadingScreen.style.display = 'none';
            mainContent.style.display = 'flex';
        }, 500);
    }
    
    initSidebar() {
        const sidebar = document.getElementById('sidebar');
        const toggleBtn = document.getElementById('sidebarToggle');
        
        // Check saved state
        const isCollapsed = localStorage.getItem('sidebar_collapsed') === 'true';
        if (isCollapsed) {
            sidebar.classList.add('collapsed');
        }
        
        toggleBtn.addEventListener('click', () => {
            sidebar.classList.toggle('collapsed');
            localStorage.setItem('sidebar_collapsed', sidebar.classList.contains('collapsed'));
        });
    }
    
    initNavigation() {
        const navItems = document.querySelectorAll('.nav-item');
        
        navItems.forEach(item => {
            if (item.classList.contains('logout')) return;
            
            item.addEventListener('click', async (e) => {
                e.preventDefault();
                
                const page = item.dataset.page;
                if (page && page !== this.currentPage) {
                    await this.loadPage(page);
                }
            });
        });
        
        // Logout handler
        document.getElementById('logoutBtn').addEventListener('click', (e) => {
            e.preventDefault();
            this.logout();
        });
    }
    
    async loadPage(pageName) {
        // Update active nav item
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
            if (item.dataset.page === pageName) {
                item.classList.add('active');
            }
        });
        
        // Load page content
        const contentArea = document.getElementById('contentArea');
        const PageClass = this.pages[pageName];
        
        if (PageClass) {
            const page = new PageClass();
            contentArea.innerHTML = await page.render();
            await page.afterRender();
            this.currentPage = pageName;
        }
    }
    
    initAccessibility() {
        // Listen for accessibility changes
        document.addEventListener('accessibilityChanged', (e) => {
            Accessibility.updateSettings(e.detail);
        });
    }
    
    showLogin() {
        // Redirect to login page
        window.location.href = '/login.html';
    }
    
    logout() {
        Session.clearSession();
        Toast.show('Logged out successfully', 'success');
        setTimeout(() => {
            window.location.href = '/login.html';
        }, 1500);
    }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.app = new YoYaApp();
});