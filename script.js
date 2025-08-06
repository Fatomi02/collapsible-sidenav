// Get DOM elements
const sidebarToggle = document.getElementById('sidebar-toggle');
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');
const body = document.body;

// State management
let isOpen = false;

// Toggle sidebar function
const toggleSidebar = () => {
    isOpen = !isOpen;
    
    if (isOpen) {
        sidebar.classList.add('open');
        overlay.classList.add('active');
        body.classList.add('sidebar-open');
    } else {
        sidebar.classList.remove('open');
        overlay.classList.remove('active');
        body.classList.remove('sidebar-open');
    }
}

// Close sidebar function
const closeSidebar = () => {
    if (isOpen) {
        isOpen = false;
        sidebar.classList.remove('open');
        overlay.classList.remove('active');
        body.classList.remove('sidebar-open');
    }
}

// Event listeners
sidebarToggle.addEventListener('click', toggleSidebar);
overlay.addEventListener('click', closeSidebar);

// Close sidebar when clicking outside on mobile
document.addEventListener('click', (event) => {
    const isClickInsideSidebar = sidebar.contains(event.target);
    const isClickOnToggle = sidebarToggle.contains(event.target);
    
    if (isOpen && !isClickInsideSidebar && !isClickOnToggle) {
        closeSidebar();
    }
});

// Handle navigation link clicks
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const href = this.getAttribute('href');
        console.log(`Navigating to ${href}`);
        
        navLinks.forEach(l => l.classList.remove('active'));
        
        this.classList.add('active');
        
        if (window.innerWidth <= 768) {
            closeSidebar();
        }
    });
});

// Handle window resize
window.addEventListener('resize', function() {
    if (window.innerWidth > 768 && isOpen) {
        overlay.classList.remove('active');
    } else if (window.innerWidth <= 768 && isOpen) {
        overlay.classList.add('active');
    }
});

// Keyboard accessibility
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen) {
        closeSidebar();
    }
    
    if ((event.ctrlKey || event.metaKey) && event.key === 'b') {
        event.preventDefault();
        toggleSidebar();
    }
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

document.addEventListener('DOMContentLoaded', () => {
    
    sidebar.classList.remove('open');
    overlay.classList.remove('active');
    body.classList.remove('sidebar-open');
    isOpen = false;
});