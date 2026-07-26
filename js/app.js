/* ==========================================
   ZEEMARKET V1.0.0 - Main Application
   ========================================== */

// Application initialization
document.addEventListener('DOMContentLoaded', () => {
    console.log('%c🛒 ZEEMARKET V1.0.0', 'color: #FF6B00; font-size: 24px; font-weight: bold;');
    console.log('%cPlateforme E-commerce Sociale', 'color: #1877F2; font-size: 14px;');
    
    // Initialize storage with sample data
    Storage.initDefaults();
    
    // Load saved theme
    const savedTheme = Storage.get('theme', 'light');
    document.documentElement.setAttribute('data-theme', savedTheme);
    const themeIcon = document.getElementById('theme-icon');
    if (themeIcon) {
        themeIcon.className = savedTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }
    
    // Check authentication
    setTimeout(() => {
        const loadingScreen = document.getElementById('loading-screen');
        if (loadingScreen) {
            loadingScreen.classList.add('hidden');
        }
        
        if (checkAuth()) {
            showApp();
        } else {
            document.getElementById('auth-container').style.display = 'block';
            populateCountrySelect('reg-country');
        }
    }, 1800);
    
    // Update time display
    setInterval(updateTime, 60000);
    
    // Simulate real-time notifications
    setInterval(simulateRealtimeActivity, 30000);
});

// Update time displays
function updateTime() {
    const timeEls = document.querySelectorAll('.phone-status-bar span:first-child');
    timeEls.forEach(el => {
        el.textContent = new Date().toLocaleTimeString('fr-FR', {hour:'2-digit', minute:'2-digit'});
    });
}

// Simulate real-time activity
function simulateRealtimeActivity() {
    if (!currentUser) return;
    
    // Random notification (10% chance)
    if (Math.random() < 0.1) {
        const types = ['message', 'negotiation', 'delivery'];
        const messages = [
            { type: 'message', title: 'Nouveau message', message: 'Vous avez reçu un nouveau message' },
            { type: 'negotiation', title: 'Offre reçue', message: 'Un acheteur a fait une offre sur votre produit' },
            { type: 'delivery', title: 'Livraison mise à jour', message: 'Le statut de votre livraison a changé' }
        ];
        const randomMsg = messages[Math.floor(Math.random() * messages.length)];
        
        addNotification(currentUser.id, randomMsg.type, randomMsg.title, randomMsg.message);
        showToast('info', randomMsg.title, randomMsg.message);
    }
}

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (!currentUser) return;
    
    // Ctrl/Cmd + K = Search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        document.getElementById('global-search')?.focus();
    }
    
    // Escape = Close modals
    if (e.key === 'Escape') {
        closeModal();
        document.getElementById('profile-dropdown')?.classList.remove('show');
    }
});

// Global search
document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('global-search');
    if (searchInput) {
        searchInput.addEventListener('input', debounce((e) => {
            const query = e.target.value.toLowerCase().trim();
            if (query.length < 2) return;
            
            const products = Storage.get('products', []);
            const results = products.filter(p => 
                p.name.toLowerCase().includes(query) || 
                p.category.toLowerCase().includes(query) ||
                p.description.toLowerCase().includes(query)
            );
            
            if (results.length > 0) {
                showToast('info', `${results.length} résultat(s)`, `"${query}" trouvé dans ${results.length} produit(s)`);
            }
        }, 500));
    }
});

// Service Worker registration (PWA ready)
if ('serviceWorker' in navigator) {
    // Ready for SW registration
}

// Handle back/forward browser navigation
window.addEventListener('popstate', (e) => {
    if (e.state?.page) {
        navigateTo(e.state.page, e.state.data);
    }
});

// Export for global access
window.ZEEMARKET = {
    version: '1.0.0',
    name: 'ZEEMARKET',
    getCurrentUser: () => currentUser,
    navigateTo,
    showToast,
    showModal,
    Storage
};

console.log('%c✅ ZEEMARKET V1.0.0 chargé avec succès!', 'color: #2ECC71; font-size: 14px; font-weight: bold;');
