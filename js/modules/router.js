/* ==========================================
   ZEEMARKET V1.0.0 - Router Module
   ========================================== */

let currentPage = 'feed';

function navigateTo(page, data = null) {
    currentPage = page;
    
    // Update active states
    document.querySelectorAll('.nav-tab').forEach(tab => {
        tab.classList.toggle('active', tab.dataset.page === page);
    });
    document.querySelectorAll('.sidebar-link').forEach(link => {
        link.classList.toggle('active', link.dataset.page === page);
    });
    
    // Close sidebar on mobile
    document.getElementById('left-sidebar').classList.remove('open');
    document.getElementById('profile-dropdown').classList.remove('show');
    
    // Load page
    const mainContent = document.getElementById('main-content');
    
    switch(page) {
        case 'feed':
            mainContent.innerHTML = renderFeed();
            initFeed();
            break;
        case 'marketplace':
            mainContent.innerHTML = renderMarketplace();
            initMarketplace();
            break;
        case 'product-detail':
            mainContent.innerHTML = renderProductDetail(data);
            initProductDetail(data);
            break;
        case 'negotiations':
            mainContent.innerHTML = renderNegotiations();
            initNegotiations();
            break;
        case 'delivery':
            mainContent.innerHTML = renderDelivery();
            initDelivery();
            break;
        case 'zmessenger':
            mainContent.innerHTML = renderZMessenger();
            initZMessenger();
            break;
        case 'ai-agent':
            mainContent.innerHTML = renderAIAgent();
            initAIAgent();
            break;
        case 'virtual-card':
            mainContent.innerHTML = renderVirtualCard();
            initVirtualCard();
            break;
        case 'phone':
            mainContent.innerHTML = renderPhone();
            initPhone();
            break;
        case 'subscriptions':
            mainContent.innerHTML = renderSubscriptions();
            break;
        case 'notifications':
            mainContent.innerHTML = renderNotifications();
            break;
        case 'profile':
            mainContent.innerHTML = renderProfile(data || currentUser.id);
            break;
        case 'my-products':
            mainContent.innerHTML = renderMyProducts();
            break;
        case 'orders':
            mainContent.innerHTML = renderOrders();
            break;
        case 'delivery-persons':
            mainContent.innerHTML = renderDeliveryPersons();
            break;
        case 'settings':
            mainContent.innerHTML = renderSettings();
            break;
        case 'admin':
            mainContent.innerHTML = renderAdmin();
            initAdmin();
            break;
        default:
            mainContent.innerHTML = renderFeed();
    }
    
    // Scroll to top
    mainContent.scrollTop = 0;
    window.scrollTo(0, 0);
}

function toggleSidebar() {
    document.getElementById('left-sidebar').classList.toggle('open');
}

function toggleProfileMenu() {
    document.getElementById('profile-dropdown').classList.toggle('show');
}

function toggleTheme() {
    const html = document.documentElement;
    const current = html.getAttribute('data-theme');
    const newTheme = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', newTheme);
    Storage.set('theme', newTheme);
    
    const icon = document.getElementById('theme-icon');
    icon.className = newTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
}

// Close dropdown on outside click
document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-profile') && !e.target.closest('.profile-dropdown')) {
        document.getElementById('profile-dropdown')?.classList.remove('show');
    }
});
