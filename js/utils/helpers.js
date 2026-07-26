/* ==========================================
   ZEEMARKET V1.0.0 - Helper Functions
   ========================================== */

// Generate unique ID
function generateId() {
    return 'zm_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

// Format date
function formatDate(date) {
    const d = new Date(date);
    const now = new Date();
    const diff = now - d;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    
    if (minutes < 1) return 'À l\'instant';
    if (minutes < 60) return `il y a ${minutes}min`;
    if (hours < 24) return `il y a ${hours}h`;
    if (days < 7) return `il y a ${days}j`;
    return d.toLocaleDateString('fr-FR');
}

// Format currency
function formatCurrency(amount, currencyCode) {
    const currency = currencyCode || 'XOF';
    return new Intl.NumberFormat('fr-FR', {
        style: 'currency',
        currency: currency,
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(amount);
}

// Show toast notification
function showToast(type, title, message, duration = 4000) {
    const container = document.getElementById('toast-container');
    const icons = {
        success: 'fa-check-circle',
        error: 'fa-times-circle',
        warning: 'fa-exclamation-triangle',
        info: 'fa-info-circle'
    };
    
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
        <i class="fas ${icons[type] || icons.info} toast-icon"></i>
        <div class="toast-content">
            <h4>${title}</h4>
            <p>${message}</p>
        </div>
        <button class="toast-close" onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        toast.style.transition = 'all 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, duration);
}

// Show modal
function showModal(title, content, footer = '') {
    const container = document.getElementById('modal-container');
    container.innerHTML = `
        <div class="modal-overlay" onclick="if(event.target===this)closeModal()">
            <div class="modal-content">
                <div class="modal-header">
                    <h2>${title}</h2>
                    <button class="modal-close" onclick="closeModal()">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="modal-body">${content}</div>
                ${footer ? `<div class="modal-footer">${footer}</div>` : ''}
            </div>
        </div>
    `;
}

// Close modal
function closeModal() {
    document.getElementById('modal-container').innerHTML = '';
}

// Toggle password visibility
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const icon = input.parentElement.querySelector('.toggle-pwd i');
    if (input.type === 'password') {
        input.type = 'text';
        icon.className = 'fas fa-eye-slash';
    } else {
        input.type = 'password';
        icon.className = 'fas fa-eye';
    }
}

// Generate avatar placeholder
function generateAvatar(name, size = 40) {
    const initials = name.split(' ').map(n => n[0]).join('').toUpperCase().substr(0, 2);
    const colors = ['#FF6B00', '#1877F2', '#2ECC71', '#E74C3C', '#9B59B6', '#F39C12'];
    const color = colors[Math.abs(hashCode(name)) % colors.length];
    
    const canvas = document.createElement('canvas');
    canvas.width = size * 2;
    canvas.height = size * 2;
    const ctx = canvas.getContext('2d');
    
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(size, size, size, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.fillStyle = 'white';
    ctx.font = `bold ${size * 0.8}px Inter, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(initials, size, size);
    
    return canvas.toDataURL();
}

function hashCode(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }
    return hash;
}

// Debounce
function debounce(func, wait) {
    let timeout;
    return function(...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, args), wait);
    };
}

// Format phone number (iPhone style)
function formatPhoneNumber(number) {
    const cleaned = number.replace(/\D/g, '');
    if (cleaned.length <= 3) return cleaned;
    if (cleaned.length <= 6) return `${cleaned.slice(0, 3)} ${cleaned.slice(3)}`;
    if (cleaned.length <= 10) return `${cleaned.slice(0, 3)} ${cleaned.slice(3, 6)} ${cleaned.slice(6)}`;
    return `${cleaned.slice(0, 3)} ${cleaned.slice(3, 6)} ${cleaned.slice(6, 10)}`;
}

// Simulate loading
function simulateLoading(duration = 1500) {
    return new Promise(resolve => setTimeout(resolve, duration));
}

// Random image placeholder
function getPlaceholderImage(width, height, text) {
    return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><rect fill="%23ddd" width="${width}" height="${height}"/><text fill="%23999" font-family="Arial" font-size="14" x="50%" y="50%" text-anchor="middle" dy=".3em">${text || ''}</text></svg>`)}`;
}

// Product placeholder
function getProductImage(seed) {
    const colors = ['#FF6B00', '#1877F2', '#2ECC71', '#E74C3C', '#9B59B6'];
    const color = colors[seed % colors.length];
    return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400"><rect fill="${encodeURIComponent(color)}" width="400" height="400" rx="8"/><text fill="white" font-family="Arial" font-size="48" x="50%" y="50%" text-anchor="middle" dy=".3em">📦</text></svg>`)}`;
}

// Generate random products
const SAMPLE_PRODUCTS = [
    { name: "iPhone 15 Pro Max 256Go", category: "Électronique", price: 750000, reservePrice: 600000 },
    { name: "Samsung Galaxy S24 Ultra", category: "Électronique", price: 680000, reservePrice: 550000 },
    { name: "MacBook Pro M3 14 pouces", category: "Informatique", price: 1200000, reservePrice: 1000000 },
    { name: "Nike Air Max 90", category: "Mode", price: 85000, reservePrice: 65000 },
    { name: "PS5 Console + 2 manettes", category: "Gaming", price: 450000, reservePrice: 380000 },
    { name: "Robe traditionnelle wax", category: "Mode", price: 35000, reservePrice: 25000 },
    { name: "Réfrigérateur Samsung 400L", category: "Maison", price: 380000, reservePrice: 320000 },
    { name: "TV Samsung 55\" 4K Smart", category: "Électronique", price: 320000, reservePrice: 270000 },
    { name: "Canapé d'angle en cuir", category: "Maison", price: 250000, reservePrice: 200000 },
    { name: "iPad Air M2 256Go", category: "Électronique", price: 550000, reservePrice: 450000 },
    { name: "Montre Apple Watch Series 9", category: "Accessoires", price: 280000, reservePrice: 230000 },
    { name: "Chaussures Adidas Ultraboost", category: "Mode", price: 95000, reservePrice: 75000 },
    { name: "Cafetière Nespresso Vertuo", category: "Maison", price: 65000, reservePrice: 50000 },
    { name: "AirPods Pro 2ème gen", category: "Électronique", price: 180000, reservePrice: 150000 },
    { name: "Sac à main Louis Vuitton", category: "Luxe", price: 850000, reservePrice: 700000 }
];

const CATEGORIES = [
    { icon: "📱", name: "Électronique" },
    { icon: "💻", name: "Informatique" },
    { icon: "👗", name: "Mode" },
    { icon: "🏠", name: "Maison" },
    { icon: "🎮", name: "Gaming" },
    { icon: "⌚", name: "Accessoires" },
    { icon: "💄", name: "Beauté" },
    { icon: "🏋️", name: "Sport" },
    { icon: "📚", name: "Livres" },
    { icon: "🧸", name: "Enfants" },
    { icon: "🍎", name: "Alimentation" },
    { icon: "🚗", name: "Auto-Moto" },
    { icon: "💎", name: "Luxe" },
    { icon: "🐾", name: "Animaux" }
];

// Exchange rates (simplified)
const EXCHANGE_RATES = {
    'XOF': 1, 'EUR': 0.0015, 'USD': 0.0016, 'GBP': 0.0013, 'CFA': 1,
    'NGN': 2.5, 'GHS': 0.02, 'KES': 0.25, 'ZAR': 0.03, 'MAD': 0.017
};
