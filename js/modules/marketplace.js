/* ==========================================
   ZEEMARKET V1.0.0 - Marketplace Module
   ========================================== */

function renderMarketplace() {
    const products = Storage.get('products', []);
    const users = Storage.get('users', []);
    
    return `
        <div>
            <div class="marketplace-header">
                <h1>🛒 Marketplace ZEEMARKET</h1>
                <div class="marketplace-categories">
                    <button class="category-chip active" onclick="filterCategory(this, 'all')">
                        <span>🔥</span> Tous
                    </button>
                    ${CATEGORIES.map(cat => `
                        <button class="category-chip" onclick="filterCategory(this, '${cat.name}')">
                            <span>${cat.icon}</span> ${cat.name}
                        </button>
                    `).join('')}
                </div>
            </div>
            
            <div class="products-grid" id="products-grid">
                ${renderProductCards(products, users)}
            </div>
        </div>
    `;
}

function renderProductCards(products, users) {
    return products.map((product, i) => {
        const seller = users.find(u => u.id === product.sellerId);
        return `
            <div class="product-card" onclick="navigateTo('product-detail', '${product.id}')" data-category="${product.category}">
                <div class="product-card-image">
                    <img src="${product.images[0] || getProductImage(i)}" alt="${product.name}">
                    ${product.negotiable ? '<span class="product-card-badge badge badge-premium"><i class="fas fa-handshake"></i> Négociable</span>' : ''}
                </div>
                <div class="product-card-body">
                    <h3>${product.name}</h3>
                    <div class="product-card-price">${formatCurrency(product.price)}</div>
                    <div class="product-card-seller">
                        <img src="${seller?.avatar || generateAvatar(seller?.name || 'V')}">
                        <span>${seller?.name || 'Vendeur'} · ${seller?.subscription === 'gold' ? '👑' : seller?.subscription === 'premium' ? '⭐' : ''}</span>
                    </div>
                </div>
                <div class="product-card-footer">
                    <span class="nego-badge">
                        <i class="fas fa-handshake"></i> ${product.negotiable ? 'Négociable' : 'Prix fixe'}
                    </span>
                    <span style="font-size:12px;color:var(--text-secondary);">
                        <i class="fas fa-eye"></i> ${product.views || 0}
                    </span>
                </div>
            </div>
        `;
    }).join('');
}

function initMarketplace() {
    // Marketplace initialized
}

function filterCategory(btn, category) {
    document.querySelectorAll('.category-chip').forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
    
    const cards = document.querySelectorAll('.product-card');
    cards.forEach(card => {
        if (category === 'all' || card.dataset.category === category) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}
