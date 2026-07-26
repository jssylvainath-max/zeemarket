/* ==========================================
   ZEEMARKET V1.0.0 - Profile Module
   ========================================== */

function renderProfile(userId) {
    const users = Storage.get('users', []);
    const user = users.find(u => u.id === userId);
    if (!user) return '<div class="empty-state"><i class="fas fa-user"></i><h3>Profil non trouvé</h3></div>';
    
    const products = Storage.get('products', []).filter(p => p.sellerId === user.id);
    const posts = Storage.get('posts', []).filter(p => p.userId === user.id);
    const isOwn = user.id === currentUser.id;
    const country = getCountryByCode(user.country);
    
    return `
        <div class="profile-page animate-fadeIn">
            <!-- Cover -->
            <div class="profile-cover">
                ${user.cover ? `<img src="${user.cover}" alt="Couverture">` : ''}
                ${isOwn ? `
                    <button class="edit-cover" onclick="editCover()">
                        <i class="fas fa-camera"></i> Modifier la couverture
                    </button>
                ` : ''}
            </div>
            
            <!-- Profile Info -->
            <div class="profile-info">
                <div class="profile-avatar-wrapper">
                    <img src="${user.avatar || generateAvatar(user.name, 140)}" alt="">
                    ${isOwn ? `
                        <button class="edit-avatar" onclick="editAvatar()">
                            <i class="fas fa-camera"></i>
                        </button>
                    ` : ''}
                </div>
                <div class="profile-details">
                    <h1>${user.name} 
                        ${user.subscription === 'gold' ? '<span class="badge badge-gold">👑 GOLD</span>' : 
                          user.subscription === 'premium' ? '<span class="badge badge-premium">⭐ PREMIUM</span>' : ''}
                    </h1>
                    <p>${country.flag} ${country.name} · ${user.type === 'seller' ? 'Vendeur' : 'Acheteur'}</p>
                    <div class="profile-stats">
                        <div class="profile-stat">
                            <div class="number">${products.length}</div>
                            <div class="label">Produits</div>
                        </div>
                        <div class="profile-stat">
                            <div class="number">${posts.length}</div>
                            <div class="label">Publications</div>
                        </div>
                        <div class="profile-stat">
                            <div class="number">0</div>
                            <div class="label">Abonnés</div>
                        </div>
                    </div>
                </div>
                ${!isOwn ? `
                    <div style="margin-left:auto;display:flex;gap:8px;">
                        <button class="btn btn-primary" onclick="showToast('info','Suivi','Vous suivez cet utilisateur')">
                            <i class="fas fa-user-plus"></i> Suivre
                        </button>
                        <button class="btn btn-outline" onclick="navigateTo('zmessenger')">
                            <i class="fas fa-comment"></i> Message
                        </button>
                    </div>
                ` : ''}
            </div>
            
            <!-- Tabs -->
            <div class="tabs" style="max-width:900px;margin:0 auto;">
                <button class="tab-btn active" onclick="showProfileTab(this, 'posts')">Publications</button>
                <button class="tab-btn" onclick="showProfileTab(this, 'products')">Produits</button>
                <button class="tab-btn" onclick="showProfileTab(this, 'about')">À propos</button>
            </div>
            
            <!-- Posts Tab -->
            <div id="profile-posts" style="max-width:900px;margin:0 auto;">
                ${posts.length > 0 ? posts.map(post => `
                    <div class="post-card" style="margin-bottom:16px;">
                        <div class="post-content"><p>${post.content}</p></div>
                        <div class="post-stats">
                            <span><i class="fas fa-thumbs-up" style="color:var(--z-blue)"></i> ${post.likes}</span>
                            <span>${post.comments} commentaires</span>
                        </div>
                    </div>
                `).join('') : `
                    <div class="empty-state" style="padding:48px;">
                        <i class="fas fa-newspaper"></i>
                        <h3>Aucune publication</h3>
                    </div>
                `}
            </div>
            
            <!-- Products Tab -->
            <div id="profile-products" style="display:none;max-width:900px;margin:0 auto;">
                <div class="products-grid">
                    ${products.length > 0 ? products.map((p, i) => `
                        <div class="product-card" onclick="navigateTo('product-detail', '${p.id}')">
                            <div class="product-card-image"><img src="${p.images[0] || getProductImage(i)}" alt=""></div>
                            <div class="product-card-body">
                                <h3>${p.name}</h3>
                                <div class="product-card-price">${formatCurrency(p.price)}</div>
                            </div>
                        </div>
                    `).join('') : '<div class="empty-state"><i class="fas fa-box-open"></i><h3>Aucun produit</h3></div>'}
                </div>
            </div>
            
            <!-- About Tab -->
            <div id="profile-about" style="display:none;max-width:900px;margin:0 auto;">
                <div class="card">
                    <div class="card-body">
                        <div style="display:flex;flex-direction:column;gap:16px;">
                            <div style="display:flex;align-items:center;gap:12px;">
                                <i class="fas fa-user" style="width:24px;color:var(--text-secondary);"></i>
                                <span>${user.name}</span>
                            </div>
                            <div style="display:flex;align-items:center;gap:12px;">
                                <i class="fas fa-phone" style="width:24px;color:var(--text-secondary);"></i>
                                <span>${user.phone || 'Non renseigné'}</span>
                            </div>
                            <div style="display:flex;align-items:center;gap:12px;">
                                <i class="fas fa-globe" style="width:24px;color:var(--text-secondary);"></i>
                                <span>${country.flag} ${country.name}</span>
                            </div>
                            <div style="display:flex;align-items:center;gap:12px;">
                                <i class="fas fa-store" style="width:24px;color:var(--text-secondary);"></i>
                                <span>${user.type === 'seller' ? 'Vendeur' : 'Acheteur'}</span>
                            </div>
                            <div style="display:flex;align-items:center;gap:12px;">
                                <i class="fas fa-calendar" style="width:24px;color:var(--text-secondary);"></i>
                                <span>Inscrit ${formatDate(user.createdAt)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function showProfileTab(btn, tab) {
    document.querySelectorAll('.tab-btn').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
    
    document.getElementById('profile-posts').style.display = tab === 'posts' ? 'block' : 'none';
    document.getElementById('profile-products').style.display = tab === 'products' ? 'block' : 'none';
    document.getElementById('profile-about').style.display = tab === 'about' ? 'block' : 'none';
}

function editAvatar() {
    showModal('Modifier la photo de profil', `
        <div style="text-align:center;">
            <div style="width:120px;height:120px;border-radius:50%;background:var(--input-bg);margin:0 auto 16px;display:flex;align-items:center;justify-content:center;font-size:48px;">
                📷
            </div>
            <p style="color:var(--text-secondary);">Cliquez pour sélectionner une image</p>
            <input type="file" accept="image/*" id="avatar-upload" style="margin-top:12px;">
        </div>
    `, `
        <button class="btn btn-ghost" onclick="closeModal()">Annuler</button>
        <button class="btn btn-primary" onclick="saveAvatar()">Enregistrer</button>
    `);
}

function saveAvatar() {
    showToast('success', 'Avatar mis à jour', 'Votre photo de profil a été modifiée');
    closeModal();
}

function editCover() {
    showModal('Modifier la couverture', `
        <div style="text-align:center;">
            <div style="width:100%;height:200px;border-radius:12px;background:linear-gradient(135deg,var(--z-orange),var(--z-blue));margin-bottom:16px;display:flex;align-items:center;justify-content:center;font-size:48px;">
                📷
            </div>
            <input type="file" accept="image/*" id="cover-upload">
        </div>
    `, `
        <button class="btn btn-ghost" onclick="closeModal()">Annuler</button>
        <button class="btn btn-primary" onclick="saveCover()">Enregistrer</button>
    `);
}

function saveCover() {
    showToast('success', 'Couverture mise à jour', 'Votre photo de couverture a été modifiée');
    closeModal();
}
