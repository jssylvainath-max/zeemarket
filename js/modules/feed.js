/* ==========================================
   ZEEMARKET V1.0.0 - Feed Module (Facebook-like)
   ========================================== */

function renderFeed() {
    const posts = Storage.get('posts', []);
    const users = Storage.get('users', []);
    const products = Storage.get('products', []);
    const avatar = currentUser.avatar || generateAvatar(currentUser.name);
    
    return `
        <div class="feed-container">
            <!-- Stories -->
            <div class="stories-section">
                <div class="story-card story-create" onclick="showToast('info', 'Créer une story', 'Fonctionnalité disponible bientôt')">
                    <div class="plus-icon"><i class="fas fa-plus"></i></div>
                    <span class="story-name">Créer une story</span>
                </div>
                ${users.filter(u => u.id !== currentUser.id).slice(0, 5).map((u, i) => `
                    <div class="story-card" onclick="showToast('info', 'Story de ${u.name}', 'Stories bientôt disponibles')">
                        <div class="story-bg" style="background: linear-gradient(135deg, hsl(${i*60}, 70%, 50%), hsl(${i*60+40}, 70%, 40%))"></div>
                        <img class="story-avatar" src="${u.avatar || generateAvatar(u.name)}" alt="">
                        <span class="story-name">${u.name.split(' ')[0]}</span>
                    </div>
                `).join('')}
            </div>
            
            <!-- Create Post -->
            <div class="create-post">
                <div class="create-post-top">
                    <img src="${avatar}" alt="">
                    <button class="create-post-input" onclick="openCreatePost()">
                        Quoi de neuf, ${currentUser.name.split(' ')[0]} ?
                    </button>
                </div>
                <div class="create-post-actions">
                    <button class="post-action-btn live" onclick="showToast('info', 'ZLIVE', 'Fonctionnalité disponible pour Premium et Gold')">
                        <i class="fas fa-video"></i> ZLIVE
                    </button>
                    <button class="post-action-btn photo" onclick="openCreatePost()">
                        <i class="fas fa-images"></i> Photo/Vidéo
                    </button>
                    <button class="post-action-btn product" onclick="openCreateProduct()">
                        <i class="fas fa-tag"></i> Produit
                    </button>
                </div>
            </div>
            
            <!-- Posts -->
            ${posts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).map(post => {
                const author = users.find(u => u.id === post.userId);
                if (!author) return '';
                const product = post.productId ? products.find(p => p.id === post.productId) : null;
                
                return `
                    <div class="post-card ${product ? 'product-post-card' : ''}" data-post-id="${post.id}">
                        <div class="post-header">
                            <img src="${author.avatar || generateAvatar(author.name)}" alt="">
                            <div class="post-user-info">
                                <h4>${author.name} ${author.subscription === 'gold' ? '<span class="badge badge-gold">GOLD</span>' : (author.subscription === 'premium' ? '<span class="badge badge-premium">PRO</span>' : '')}</h4>
                                <p>${formatDate(post.createdAt)} · <i class="fas fa-globe-africa"></i></p>
                            </div>
                            <button class="post-menu-btn"><i class="fas fa-ellipsis-h"></i></button>
                        </div>
                        <div class="post-content">
                            <p>${post.content}</p>
                        </div>
                        ${product ? `
                            <div class="product-info-banner">
                                <div>
                                    <h3 style="font-size:16px;font-weight:600;margin-bottom:4px;">${product.name}</h3>
                                    <span class="product-price-tag">${formatCurrency(product.price)}</span>
                                </div>
                                <button class="product-nego-btn" onclick="startNegotiation('${product.id}', '${product.sellerId}')">
                                    <i class="fas fa-handshake"></i> Négocier
                                </button>
                            </div>
                        ` : ''}
                        <div class="post-stats">
                            <span><i class="fas fa-thumbs-up" style="color:var(--z-blue)"></i> ${post.likes}</span>
                            <span>${post.comments} commentaires · ${post.shares} partages</span>
                        </div>
                        <div class="post-actions-bar">
                            <button class="post-action" onclick="likePost('${post.id}')">
                                <i class="far fa-thumbs-up"></i> J'aime
                            </button>
                            <button class="post-action" onclick="showToast('info', 'Commentaires', 'Section commentaires ouverte')">
                                <i class="far fa-comment"></i> Commenter
                            </button>
                            <button class="post-action" onclick="sharePost('${post.id}')">
                                <i class="far fa-share-square"></i> Partager
                            </button>
                            ${product ? `
                                <button class="post-action" onclick="navigateTo('product-detail', '${product.id}')" style="color:var(--z-orange)">
                                    <i class="fas fa-eye"></i> Voir
                                </button>
                            ` : ''}
                        </div>
                    </div>
                `;
            }).join('')}
            
            ${posts.length === 0 ? `
                <div class="empty-state">
                    <i class="fas fa-newspaper"></i>
                    <h3>Aucune publication</h3>
                    <p>Soyez le premier à publier sur ZEEMARKET !</p>
                    <button class="btn btn-primary mt-2" onclick="openCreatePost()">
                        <i class="fas fa-plus"></i> Créer une publication
                    </button>
                </div>
            ` : ''}
        </div>
    `;
}

function initFeed() {
    // Auto-refresh simulation
}

function openCreatePost() {
    const avatar = currentUser.avatar || generateAvatar(currentUser.name);
    showModal('Créer une publication', `
        <div style="display:flex;gap:12px;margin-bottom:16px;">
            <img src="${avatar}" style="width:40px;height:40px;border-radius:50%;background:var(--gray-200);">
            <div>
                <h4 style="font-size:14px;font-weight:600;">${currentUser.name}</h4>
                <span style="font-size:12px;color:var(--text-secondary);"><i class="fas fa-globe-africa"></i> Public</span>
            </div>
        </div>
        <textarea id="new-post-content" style="width:100%;min-height:120px;border:none;outline:none;font-size:16px;resize:none;background:transparent;color:var(--text-primary);" placeholder="Quoi de neuf, ${currentUser.name.split(' ')[0]} ?"></textarea>
        <div style="display:flex;gap:8px;margin-top:16px;">
            <button class="btn btn-ghost" onclick="showToast('info','Photo','Upload photo disponible')"><i class="fas fa-image" style="color:var(--success)"></i> Photo</button>
            <button class="btn btn-ghost" onclick="showToast('info','Vidéo','Upload vidéo disponible')"><i class="fas fa-video" style="color:var(--z-orange)"></i> Vidéo</button>
            <button class="btn btn-ghost" onclick="showToast('info','Tag','Tag produit disponible')"><i class="fas fa-tag" style="color:var(--z-blue)"></i> Produit</button>
        </div>
    `, `
        <button class="btn btn-ghost" onclick="closeModal()">Annuler</button>
        <button class="btn btn-primary" onclick="submitPost()">Publier</button>
    `);
}

function submitPost() {
    const content = document.getElementById('new-post-content')?.value?.trim();
    if (!content) {
        showToast('error', 'Erreur', 'Veuillez écrire quelque chose');
        return;
    }
    
    const posts = Storage.get('posts', []);
    posts.unshift({
        id: generateId(),
        userId: currentUser.id,
        type: 'text',
        content,
        likes: 0,
        comments: 0,
        shares: 0,
        createdAt: new Date().toISOString()
    });
    Storage.set('posts', posts);
    
    closeModal();
    showToast('success', 'Publication créée', 'Votre publication est en ligne !');
    navigateTo('feed');
}

function likePost(postId) {
    const posts = Storage.get('posts', []);
    const post = posts.find(p => p.id === postId);
    if (post) {
        post.likes++;
        Storage.set('posts', posts);
        
        const btn = document.querySelector(`[data-post-id="${postId}"] .post-action`);
        if (btn) {
            btn.classList.add('liked');
            btn.querySelector('i').className = 'fas fa-thumbs-up';
        }
        
        const statsEl = document.querySelector(`[data-post-id="${postId}"] .post-stats span:first-child`);
        if (statsEl) statsEl.innerHTML = `<i class="fas fa-thumbs-up" style="color:var(--z-blue)"></i> ${post.likes}`;
    }
}

function sharePost(postId) {
    showToast('success', 'Partagé !', 'Publication partagée avec succès');
    const posts = Storage.get('posts', []);
    const post = posts.find(p => p.id === postId);
    if (post) {
        post.shares++;
        Storage.set('posts', posts);
    }
}

function openCreateProduct() {
    if (currentUser.subscription === 'free') {
        const products = Storage.get('products', []).filter(p => p.sellerId === currentUser.id);
        if (products.length >= 10) {
            showToast('warning', 'Limite atteinte', 'Passez à Premium pour des produits illimités !');
            navigateTo('subscriptions');
            return;
        }
    }
    
    showModal('Ajouter un produit', `
        <div class="form-group">
            <div class="input-icon"><i class="fas fa-box"></i></div>
            <input type="text" id="prod-name" placeholder="Nom du produit" required>
        </div>
        <div class="form-group">
            <div class="input-icon"><i class="fas fa-tag"></i></div>
            <select id="prod-category" style="width:100%;padding:12px 16px 12px 44px;border:2px solid var(--border-color);border-radius:8px;background:var(--input-bg);color:var(--text-primary);">
                ${CATEGORIES.map(c => `<option value="${c.name}">${c.icon} ${c.name}</option>`).join('')}
            </select>
        </div>
        <div class="form-group">
            <div class="input-icon"><i class="fas fa-money-bill"></i></div>
            <input type="number" id="prod-price" placeholder="Prix affiché (FCFA)" required>
        </div>
        <div class="form-group">
            <div class="input-icon"><i class="fas fa-lock"></i></div>
            <input type="number" id="prod-reserve" placeholder="Prix de réserve (caché de l'acheteur)" required>
            <span style="position:absolute;right:12px;top:50%;transform:translateY(-50%);font-size:11px;color:var(--danger);">
                <i class="fas fa-eye-slash"></i> Caché
            </span>
        </div>
        <div class="form-group">
            <div class="input-icon"><i class="fas fa-align-left"></i></div>
            <textarea id="prod-desc" placeholder="Description du produit" style="width:100%;padding:12px 16px 12px 44px;border:2px solid var(--border-color);border-radius:8px;background:var(--input-bg);color:var(--text-primary);min-height:80px;resize:vertical;"></textarea>
        </div>
        <div class="form-group">
            <div class="input-icon"><i class="fas fa-cubes"></i></div>
            <input type="number" id="prod-stock" placeholder="Stock disponible" min="1" value="1">
        </div>
        <label class="checkbox-label">
            <input type="checkbox" id="prod-negotiable" checked>
            <span class="checkmark"></span>
            Prix négociable
        </label>
    `, `
        <button class="btn btn-ghost" onclick="closeModal()">Annuler</button>
        <button class="btn btn-primary" onclick="submitProduct()"><i class="fas fa-plus"></i> Ajouter</button>
    `);
}

function submitProduct() {
    const name = document.getElementById('prod-name')?.value?.trim();
    const category = document.getElementById('prod-category')?.value;
    const price = parseInt(document.getElementById('prod-price')?.value);
    const reservePrice = parseInt(document.getElementById('prod-reserve')?.value);
    const description = document.getElementById('prod-desc')?.value?.trim();
    const stock = parseInt(document.getElementById('prod-stock')?.value) || 1;
    const negotiable = document.getElementById('prod-negotiable')?.checked;
    
    if (!name || !price || !reservePrice) {
        showToast('error', 'Erreur', 'Veuillez remplir tous les champs obligatoires');
        return;
    }
    
    if (reservePrice > price) {
        showToast('error', 'Erreur', 'Le prix de réserve doit être inférieur au prix affiché');
        return;
    }
    
    const products = Storage.get('products', []);
    const newProduct = {
        id: generateId(),
        name,
        category,
        price,
        reservePrice,
        description: description || `${name} - Disponible sur ZEEMARKET`,
        images: [getProductImage(products.length)],
        videos: [],
        sellerId: currentUser.id,
        stock,
        negotiable,
        createdAt: new Date().toISOString(),
        likes: 0,
        views: 0
    };
    
    products.push(newProduct);
    Storage.set('products', products);
    
    // Auto-post to feed
    const posts = Storage.get('posts', []);
    posts.unshift({
        id: generateId(),
        userId: currentUser.id,
        type: 'product',
        productId: newProduct.id,
        content: `🏷️ Nouveau produit : ${name} à ${formatCurrency(price)}. ${negotiable ? 'Prix négociable !' : ''}`,
        likes: 0,
        comments: 0,
        shares: 0,
        createdAt: new Date().toISOString()
    });
    Storage.set('posts', posts);
    
    closeModal();
    showToast('success', 'Produit ajouté !', `${name} est maintenant en ligne`);
    navigateTo('feed');
}

function startNegotiation(productId, sellerId) {
    if (sellerId === currentUser.id) {
        showToast('warning', 'Info', 'Vous ne pouvez pas négocier votre propre produit');
        return;
    }
    navigateTo('negotiations');
    setTimeout(() => {
        openNegotiationChat(productId, sellerId);
    }, 300);
}
