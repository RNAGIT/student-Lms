/**
 * @fileoverview Mobile Menu JavaScript for SCU Student Management System
 * @author RNAGIT
 * @version 1.0.0
 * @description Mobile navigation menu functionality with touch gestures
 * @purpose Provide mobile-friendly navigation with hamburger menu and swipe gestures
 * @features Touch gestures, smooth animations, accessibility support
 */

// Mobile Menu Controller Class
class MobileMenuController {
    constructor() {
        this.sidebar = document.getElementById('sidebar');
        this.mobileMenuBtn = document.getElementById('mobile-menu-btn');
        this.closeSidebarBtn = document.getElementById('close-sidebar');
        this.mobileOverlay = document.getElementById('mobile-overlay');
        this.isOpen = false;
        
        this.init();
    }
    
    /**
     * Initialize mobile menu functionality
     * @purpose Set up event listeners and touch gesture support
     */
    init() {
        // Add event listeners
        this.mobileMenuBtn?.addEventListener('click', () => this.toggleSidebar());
        this.closeSidebarBtn?.addEventListener('click', () => this.closeSidebar());
        this.mobileOverlay?.addEventListener('click', () => this.closeSidebar());
        
        // Keyboard navigation support
        document.addEventListener('keydown', (e) => this.handleKeyboard(e));
        
        // Touch gesture support
        this.initTouchGestures();
        
        // Handle window resize
        window.addEventListener('resize', () => this.handleResize());
        
        // Handle page visibility change (mobile browser behavior)
        document.addEventListener('visibilitychange', () => this.handleVisibilityChange());
        
        console.log('Mobile menu controller initialized');
    }
    
    /**
     * Toggle sidebar open/closed state
     * @purpose Open or close the mobile sidebar menu
     */
    toggleSidebar() {
        if (this.isOpen) {
            this.closeSidebar();
        } else {
            this.openSidebar();
        }
    }
    
    /**
     * Open the mobile sidebar
     * @purpose Show the sidebar with smooth animation
     */
    openSidebar() {
        if (!this.sidebar) return;
        
        this.sidebar.classList.add('open');
        this.mobileOverlay?.classList.add('active');
        this.isOpen = true;
        
        // Prevent body scroll when sidebar is open
        document.body.style.overflow = 'hidden';
        
        // Focus management for accessibility
        this.closeSidebarBtn?.focus();
        
        // Announce to screen readers
        this.announceToScreenReader('Navigation menu opened');
        
        console.log('Sidebar opened');
    }
    
    /**
     * Close the mobile sidebar
     * @purpose Hide the sidebar with smooth animation
     */
    closeSidebar() {
        if (!this.sidebar) return;
        
        this.sidebar.classList.remove('open');
        this.mobileOverlay?.classList.remove('active');
        this.isOpen = false;
        
        // Restore body scroll
        document.body.style.overflow = '';
        
        // Return focus to menu button
        this.mobileMenuBtn?.focus();
        
        // Announce to screen readers
        this.announceToScreenReader('Navigation menu closed');
        
        console.log('Sidebar closed');
    }
    
    /**
     * Handle keyboard navigation
     * @param {KeyboardEvent} e - Keyboard event
     * @purpose Support keyboard navigation and ESC key to close menu
     */
    handleKeyboard(e) {
        // Close sidebar with Escape key
        if (e.key === 'Escape' && this.isOpen) {
            this.closeSidebar();
            e.preventDefault();
        }
        
        // Handle Tab navigation when sidebar is open
        if (this.isOpen && e.key === 'Tab') {
            this.handleTabNavigation(e);
        }
    }
    
    /**
     * Handle Tab navigation within sidebar
     * @param {KeyboardEvent} e - Keyboard event
     * @purpose Trap focus within sidebar when open
     */
    handleTabNavigation(e) {
        const focusableElements = this.sidebar?.querySelectorAll(
            'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        
        if (!focusableElements || focusableElements.length === 0) return;
        
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        
        if (e.shiftKey) {
            // Shift + Tab (backwards)
            if (document.activeElement === firstElement) {
                lastElement.focus();
                e.preventDefault();
            }
        } else {
            // Tab (forwards)
            if (document.activeElement === lastElement) {
                firstElement.focus();
                e.preventDefault();
            }
        }
    }
    
    /**
     * Initialize touch gesture support
     * @purpose Add swipe gestures for mobile navigation
     */
    initTouchGestures() {
        let startX = 0;
        let startY = 0;
        let endX = 0;
        let endY = 0;
        
        // Touch start
        document.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
        }, { passive: true });
        
        // Touch end
        document.addEventListener('touchend', (e) => {
            endX = e.changedTouches[0].clientX;
            endY = e.changedTouches[0].clientY;
            
            this.handleSwipeGesture(startX, startY, endX, endY);
        }, { passive: true });
    }
    
    /**
     * Handle swipe gesture detection
     * @param {number} startX - Touch start X coordinate
     * @param {number} startY - Touch start Y coordinate
     * @param {number} endX - Touch end X coordinate
     * @param {number} endY - Touch end Y coordinate
     * @purpose Detect swipe gestures to open/close sidebar
     */
    handleSwipeGesture(startX, startY, endX, endY) {
        const deltaX = endX - startX;
        const deltaY = endY - startY;
        const minSwipeDistance = 50;
        
        // Check if it's a horizontal swipe
        if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > minSwipeDistance) {
            // Only handle swipes from the left edge of the screen
            if (startX < 50) {
                if (deltaX > 0 && !this.isOpen) {
                    // Swipe right to open
                    this.openSidebar();
                } else if (deltaX < 0 && this.isOpen) {
                    // Swipe left to close
                    this.closeSidebar();
                }
            }
        }
    }
    
    /**
     * Handle window resize events
     * @purpose Close mobile menu when screen size changes to desktop
     */
    handleResize() {
        // Close mobile menu if window is resized to desktop size
        if (window.innerWidth > 768 && this.isOpen) {
            this.closeSidebar();
        }
    }
    
    /**
     * Handle page visibility changes
     * @purpose Close mobile menu when page becomes hidden (mobile browser behavior)
     */
    handleVisibilityChange() {
        if (document.hidden && this.isOpen) {
            this.closeSidebar();
        }
    }
    
    /**
     * Announce changes to screen readers
     * @param {string} message - Message to announce
     * @purpose Provide accessibility feedback for screen reader users
     */
    announceToScreenReader(message) {
        const announcement = document.createElement('div');
        announcement.setAttribute('aria-live', 'polite');
        announcement.setAttribute('aria-atomic', 'true');
        announcement.style.position = 'absolute';
        announcement.style.left = '-10000px';
        announcement.style.width = '1px';
        announcement.style.height = '1px';
        announcement.style.overflow = 'hidden';
        
        announcement.textContent = message;
        document.body.appendChild(announcement);
        
        // Remove announcement after screen reader has processed it
        setTimeout(() => {
            document.body.removeChild(announcement);
        }, 1000);
    }
    
    /**
     * Get current menu state
     * @returns {boolean} Whether the sidebar is currently open
     * @purpose Allow other components to check menu state
     */
    isMenuOpen() {
        return this.isOpen;
    }
    
    /**
     * Force close menu (for external use)
     * @purpose Allow external components to force close the menu
     */
    forceClose() {
        this.closeSidebar();
    }
}

// Navigation Link Handler Class
class NavigationHandler {
    constructor() {
        this.init();
    }
    
    /**
     * Initialize navigation functionality
     * @purpose Handle navigation link clicks and active states
     */
    init() {
        // Handle navigation link clicks
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => this.handleNavClick(e));
        });
        
        // Set active navigation item based on current page
        this.setActiveNavigation();
        
        console.log('Navigation handler initialized');
    }
    
    /**
     * Handle navigation link clicks
     * @param {Event} e - Click event
     * @purpose Handle navigation with smooth transitions
     */
    handleNavClick(e) {
        const link = e.currentTarget;
        const href = link.getAttribute('href');
        
        // Don't handle external links
        if (href && href.startsWith('http')) {
            return;
        }
        
        // Add loading state
        link.classList.add('loading');
        
        // Close mobile menu if open
        if (window.mobileMenu && window.mobileMenu.isMenuOpen()) {
            window.mobileMenu.closeSidebar();
        }
        
        // Add smooth transition effect
        setTimeout(() => {
            if (href && href !== '#') {
                window.location.href = href;
            }
        }, 150);
    }
    
    /**
     * Set active navigation item
     * @purpose Highlight the current page in navigation
     */
    setActiveNavigation() {
        const currentPath = window.location.pathname;
        const currentPage = currentPath.split('/').pop() || 'HomePage.html';
        
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href === currentPage || (currentPage === '' && href === 'HomePage.html')) {
                link.classList.add('active');
                link.setAttribute('aria-current', 'page');
            } else {
                link.classList.remove('active');
                link.removeAttribute('aria-current');
            }
        });
    }
}

// Utility Functions
class MobileUtils {
    /**
     * Check if device is mobile
     * @returns {boolean} Whether the device is mobile
     * @purpose Detect mobile devices for conditional behavior
     */
    static isMobile() {
        return window.innerWidth <= 768 || /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    }
    
    /**
     * Check if device supports touch
     * @returns {boolean} Whether the device supports touch
     * @purpose Detect touch capability for gesture support
     */
    static isTouchDevice() {
        return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    }
    
    /**
     * Get device orientation
     * @returns {string} Current device orientation
     * @purpose Handle orientation-specific behaviors
     */
    static getOrientation() {
        return window.innerHeight > window.innerWidth ? 'portrait' : 'landscape';
    }
    
    /**
     * Debounce function for performance optimization
     * @param {Function} func - Function to debounce
     * @param {number} wait - Wait time in milliseconds
     * @returns {Function} Debounced function
     * @purpose Optimize performance for frequent events
     */
    static debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
}

// Initialize mobile menu when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize mobile menu controller
    window.mobileMenu = new MobileMenuController();
    
    // Initialize navigation handler
    window.navigationHandler = new NavigationHandler();
    
    // Add mobile-specific classes to body
    if (MobileUtils.isMobile()) {
        document.body.classList.add('mobile-device');
    }
    
    if (MobileUtils.isTouchDevice()) {
        document.body.classList.add('touch-device');
    }
    
    // Handle orientation changes
    const handleOrientationChange = MobileUtils.debounce(() => {
        const orientation = MobileUtils.getOrientation();
        document.body.classList.remove('portrait', 'landscape');
        document.body.classList.add(orientation);
        
        // Close mobile menu on orientation change
        if (window.mobileMenu && window.mobileMenu.isMenuOpen()) {
            window.mobileMenu.closeSidebar();
        }
    }, 300);
    
    window.addEventListener('orientationchange', handleOrientationChange);
    window.addEventListener('resize', handleOrientationChange);
    
    console.log('Mobile menu system fully initialized');
});

// Export for external use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { MobileMenuController, NavigationHandler, MobileUtils };
}
