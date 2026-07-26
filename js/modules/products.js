/* ==========================================
   ZEEMARKET V1.0.0 - Product Detail Module
   ========================================== */

function renderProductDetail(productId) {
    const products = Storage.get('products', []);
    const product = products.find(p => p.id === productId);
    if (!product) return '<div class="empty-state"><i class="fas fa-box"></i><h3>Produit non trouvé</h3></div>';
    
    const users = Storage.get('users', []);
    const seller = users.find(u => u.id === product.sellerId);
    const isOwner = product.sellerId === currentUser.id;
    
    return `
        <div class="product-detail animate-fadeIn">
            <div class="product-detail-grid">
                <div class="product-gallery">
                    <div class="gallery-main" id="gallery-main">
                        <img src="${product.images[0] || getProductImage(0)}" alt="${product.name}" id="main-image">
                    </div>
                    <div class="gallery-thumbs">
                        ${product.images.map((img, i) => `
                            <div class="gallery-thumb ${i === 0 ? 'active' : ''}" onclick="changeGalleryImage('${img}', this)">
                                <img src="${img}" alt="">
                            </div>
                        `).join('')}
                        ${product.videos && product.videos.length > 0 ? product.videos.map((vid, i) => `
                            <div class="gallery-thumb" onclick="playVideo('${vid}', this)">
                                <video src="${vid}" muted></video>
                                <span class="video-indicator"><i class="fas fa-play-circle"></i></span>
                            </div>
                        `).join('') : ''}
                        <div class="gallery-thumb" onclick="showToast('info','Ajouter','Ajouter photo/vidéo')">
                            <div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;background:var(--input-bg);">
                                <i class="fas fa-plus" style="color:var(--text-secondary)"></i>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="product-info-section">
                    <div class="product-title-section">
                        <h1>${product.name}</h1>
                        <p style="color:var(--text-secondary);font-size:13px;margin-top:4px;">
                            <i class="fas fa-eye"></i> ${product.views || 0} vues · 
                            <i class="fas fa-heart"></i> ${product.likes || 0} j'aime · 
                            Catégorie: ${product.category}
                        </p>
                    </div>
                    
                    <div class="product-price-section">
                        <span class="product-main-price">${formatCurrency(product.price)}</span>
                        ${product.negotiable ? `
                            <span class="product-negotiable-tag">
                                <i class="fas fa-handshake"></i> Prix négociable
                            </span>
                        ` : '<span class="badge badge-info">Prix fixe</span>'}
                    </div>
                    
                    <div class="card" style="border-left:4px solid var(--success);">
                        <div class="card-body" style="padding:12px 16px;">
                            <div style="display:flex;align-items:center;gap:8px;">
                                <i class="fas fa-box" style="color:var(--success);"></i>
                                <span style="font-size:14px;">Stock: <strong>${product.stock}</strong> disponible${product.stock > 1 ? 's' : ''}</span>
                            </div>
                        </div>
                    </div>
                    
                    ${seller ? `
                        <div class="seller-card" onclick="navigateTo('profile', '${seller.id}')" style="cursor:pointer;">
                            <img src="${seller.avatar || generateAvatar(seller.name)}" alt="">
                            <div class="flex-1">
                                <h4>${seller.name} ${seller.subscription === 'gold' ? '<span class="badge badge-gold">GOLD</span>' : seller.subscription === 'premium' ? '<span class="badge badge-premium">PRO</span>' : ''}</h4>
                                <p>Vendeur vérifié · ${getCountryByCode(seller.country).flag} ${getCountryByCode(seller.country).name}</p>
                            </div>
                            <i class="fas fa-chevron-right" style="color:var(--text-tertiary)"></i>
                        </div>
                    ` : ''}
                    
                    <div class="product-actions-section">
                        ${!isOwner ? `
                            <button class="btn btn-primary btn-lg" onclick="buyProduct('${product.id}')">
                                <i class="fas fa-shopping-cart"></i> Acheter
                            </button>
                            ${product.negotiable ? `
                                <button class="btn btn-outline btn-lg" onclick="startNegotiation('${product.id}', '${product.sellerId}')">
                                    <i class="fas fa-handshake"></i> Négocier
                                </button>
                            ` : ''}
                        ` : `
                            <button class="btn btn-secondary btn-lg" onclick="showToast('info','Modifier','Édition produit disponible')">
                                <i class="fas fa-edit"></i> Modifier
                            </button>
                        `}
                    </div>
                    
                    <div>
                        <h3 style="font-size:16px;font-weight:700;margin-bottom:8px;">Partager</h3>
                        <div class="share-buttons">
                            <button class="share-btn facebook" onclick="shareProduct('facebook','${product.id}')"><i class="fab fa-facebook-f"></i></button>
                            <button class="share-btn twitter" onclick="shareProduct('twitter','${product.id}')"><i class="fab fa-twitter"></i></button>
                            <button class="share-btn whatsapp" onclick="shareProduct('whatsapp','${product.id}')"><i class="fab fa-whatsapp"></i></button>
                            <button class="share-btn copy" onclick="copyProductLink('${product.id}')"><i class="fas fa-link"></i></button>
                        </div>
                    </div>
                </div>
            </div>
            
            <!-- Description -->
            <div class="card mt-2">
                <div class="card-header">
                    <h3>📋 Description</h3>
                </div>
                <div class="card-body">
                    <p style="line-height:1.8;">${product.description}</p>
                </div>
            </div>
            
            <!-- Similar Products -->
            <div class="mt-2">
                <h3 style="font-size:18px;font-weight:700;margin-bottom:16px;">Produits similaires</h3>
                <div class="products-grid">
                    ${products.filter(p => p.id !== product.id && p.category === product.category).slice(0, 4).map((p, i) => {
                        const s = users.find(u => u.id === p.sellerId);
                        return `
                            <div class="product-card" onclick="navigateTo('product-detail', '${p.id}')">
                                <div class="product-card-image">
                                    <img src="${p.images[0] || getProductImage(i+10)}" alt="${p.name}">
                                </div>
                                <div class="product-card-body">
                                    <h3>${p.name}</h3>
                                    <div class="product-card-price">${formatCurrency(p.price)}</div>
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
        </div>
    `;
}

function initProductDetail(productId) {
    // Increment views
    const products = Storage.get('products', []);
    const product = products.find(p => p.id === productId);
    if (product) {
        product.views = (product.views || 0) + 1;
        Storage.set('products', products);
    }
}

function changeGalleryImage(src, thumb) {
    document.getElementById('main-image').src = src;
    document.querySelectorAll('.gallery-thumb').forEach(t => t.classList.remove('active'));
    thumb.classList.add('active');
}

function buyProduct(productId) {
    const products = Storage.get('products', []);
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    showModal('Confirmer l\'achat', `
        <div style="text-align:center;">
            <div style="font-size:48px;margin-bottom:16px;">🛒</div>
            <h3 style="margin-bottom:8px;">${product.name}</h3>
            <p style="font-size:28px;font-weight:900;color:var(--z-orange);margin-bottom:16px;">${formatCurrency(product.price)}</p>
            <p style="color:var(--text-secondary);">Confirmer l'achat de ce produit ?</p>
        </div>
    `, `
        <button class="btn btn-ghost" onclick="closeModal()">Annuler</button>
        <button class="btn btn-primary" onclick="confirmBuy('${productId}')"><i class="fas fa-check"></i> Confirmer l'achat</button>
    `);
}

function confirmBuy(productId) {
    const products = Storage.get('products', []);
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const orders = Storage.get('orders', []);
    orders.push({
        id: generateId(),
        buyerId: currentUser.id,
        sellerId: product.sellerId,
        productId: product.id,
        negotiatedPrice: product.price,
        status: 'pending',
        createdAt: new Date().toISOString()
    });
    Storage.set('orders', orders);
    
    closeModal();
    showToast('success', 'Achat confirmé !', `Commande de ${product.name} enregistrée`);
    navigateTo('orders');
}

function shareProduct(platform, productId) {
    const url = `https://zeemarket.com/product/${productId}`;
    const text = 'Regardez ce produit sur ZEEMARKET !';
    
    switch(platform) {
        case 'facebook': window.open(`https://facebook.com/sharer/sharer.php?u=${url}`); break;
        case 'twitter': window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`); break;
        case 'whatsapp': window.open(`https://wa.me/?text=${text} ${url}`); break;
    }
    showToast('success', 'Partagé !', `Lien partagé sur ${platform}`);
}

function copyProductLink(productId) {
    navigator.clipboard?.writeText(`https://zeemarket.com/product/${productId}`);
    showToast('success', 'Copié !', 'Lien copié dans le presse-papier');
}

function renderMyProducts() {
    const products = Storage.get('products', []).filter(p => p.sellerId === currentUser.id);
    const users = Storage.get('users', []);
    
    return `
        <div>
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:24px;">
                <div>
                    <h1 style="font-size:24px;font-weight:800;">Mes Produits</h1>
                    <p style="color:var(--text-secondary);">${products.length} produit${products.length > 1 ? 's' : ''} ${currentUser.subscription === 'free' ? '(max 10 pour gratuit)' : '(illimité)'}</p>
                </div>
                <button class="btn btn-primary" onclick="openCreateProduct()">
                    <i class="fas fa-plus"></i> Ajouter un produit
                </button>
            </div>
            
            <div class="products-grid">
                ${products.length > 0 ? renderProductCards(products, users) : `
                    <div class="empty-state" style="grid-column:1/-1;">
                        <i class="fas fa-box-open"></i>
                        <h3>Aucun produit</h3>
                        <p>Commencez à vendre en ajoutant votre premier produit !</p>
                    </div>
                `}
            </div>
        </div>
    `;
}
