/* ==========================================
   ZEEMARKET V1.0.0 - Admin Module
   ========================================== */

let adminSection = 'dashboard';

function renderAdmin() {
    if (currentUser.role !== 'admin') {
        return '<div class="empty-state"><i class="fas fa-lock"></i><h3>Accès refusé</h3><p>Vous n\'êtes pas administrateur</p></div>';
    }
    
    const users = Storage.get('users', []);
    const products = Storage.get('products', []);
    const orders = Storage.get('orders', []);
    const transactions = Storage.get('transactions', []);
    
    const totalRevenue = transactions.filter(t => t.type === 'debit').reduce((s, t) => s + t.amount, 0);
    
    return `
        <div class="admin-container">
            <div class="admin-sidebar">
                <h3>Administration</h3>
                <div class="admin-menu-link ${adminSection === 'dashboard' ? 'active' : ''}" onclick="switchAdminSection('dashboard')">
                    <i class="fas fa-tachometer-alt"></i> Tableau de bord
                </div>
                <div class="admin-menu-link ${adminSection === 'users' ? 'active' : ''}" onclick="switchAdminSection('users')">
                    <i class="fas fa-users"></i> Utilisateurs
                </div>
                <div class="admin-menu-link ${adminSection === 'products' ? 'active' : ''}" onclick="switchAdminSection('products')">
                    <i class="fas fa-box"></i> Produits
                </div>
                <div class="admin-menu-link ${adminSection === 'orders' ? 'active' : ''}" onclick="switchAdminSection('orders')">
                    <i class="fas fa-shopping-cart"></i> Commandes
                </div>
                <div class="admin-menu-link ${adminSection === 'payments' ? 'active' : ''}" onclick="switchAdminSection('payments')">
                    <i class="fas fa-credit-card"></i> Paiements
                </div>
                <div class="admin-menu-link ${adminSection === 'subscriptions' ? 'active' : ''}" onclick="switchAdminSection('subscriptions')">
                    <i class="fas fa-crown"></i> Abonnements
                </div>
            </div>
            
            <div class="admin-content">
                ${adminSection === 'dashboard' ? `
                    <h2 style="font-size:24px;font-weight:800;margin-bottom:24px;">📊 Tableau de bord</h2>
                    
                    <div class="admin-stats-grid">
                        <div class="admin-stat-card">
                            <div class="stat-icon" style="background:rgba(255,107,0,0.1);color:var(--z-orange);">
                                <i class="fas fa-users"></i>
                            </div>
                            <h4>${users.length}</h4>
                            <p>Utilisateurs</p>
                        </div>
                        <div class="admin-stat-card">
                            <div class="stat-icon" style="background:rgba(24,119,242,0.1);color:var(--z-blue);">
                                <i class="fas fa-box"></i>
                            </div>
                            <h4>${products.length}</h4>
                            <p>Produits</p>
                        </div>
                        <div class="admin-stat-card">
                            <div class="stat-icon" style="background:rgba(46,204,113,0.1);color:var(--success);">
                                <i class="fas fa-shopping-cart"></i>
                            </div>
                            <h4>${orders.length}</h4>
                            <p>Commandes</p>
                        </div>
                        <div class="admin-stat-card">
                            <div class="stat-icon" style="background:rgba(155,89,182,0.1);color:#9B59B6;">
                                <i class="fas fa-money-bill"></i>
                            </div>
                            <h4>${formatCurrency(totalRevenue)}</h4>
                            <p>Revenus</p>
                        </div>
                    </div>
                    
                    <div class="card">
                        <div class="card-header"><h3>Activité récente</h3></div>
                        <div class="card-body">
                            <div style="display:flex;flex-direction:column;gap:12px;">
                                ${orders.slice(-5).reverse().map(order => {
                                    const buyer = users.find(u => u.id === order.buyerId);
                                    const product = products.find(p => p.id === order.productId);
                                    return `
                                        <div style="display:flex;align-items:center;gap:12px;padding:8px 0;border-bottom:1px solid var(--border-color);">
                                            <i class="fas fa-shopping-cart" style="color:var(--z-orange);"></i>
                                            <div class="flex-1">
                                                <p style="font-size:14px;"><strong>${buyer?.name || 'N/A'}</strong> a acheté <strong>${product?.name || 'N/A'}</strong></p>
                                                <p style="font-size:12px;color:var(--text-secondary);">${formatDate(order.createdAt)}</p>
                                            </div>
                                            <span style="font-weight:700;color:var(--z-orange);">${formatCurrency(order.negotiatedPrice)}</span>
                                        </div>
                                    `;
                                }).join('')}
                            </div>
                        </div>
                    </div>
                ` : ''}
                
                ${adminSection === 'users' ? `
                    <h2 style="font-size:24px;font-weight:800;margin-bottom:24px;">👥 Gestion des utilisateurs</h2>
                    <div class="card">
                        <div class="card-body" style="overflow-x:auto;">
                            <table style="width:100%;border-collapse:collapse;">
                                <thead>
                                    <tr style="border-bottom:2px solid var(--border-color);">
                                        <th style="padding:12px;text-align:left;font-size:13px;">Utilisateur</th>
                                        <th style="padding:12px;text-align:left;font-size:13px;">Type</th>
                                        <th style="padding:12px;text-align:left;font-size:13px;">Abonnement</th>
                                        <th style="padding:12px;text-align:left;font-size:13px;">Pays</th>
                                        <th style="padding:12px;text-align:left;font-size:13px;">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${users.map(user => `
                                        <tr style="border-bottom:1px solid var(--border-color);">
                                            <td style="padding:12px;">
                                                <div style="display:flex;align-items:center;gap:8px;">
                                                    <img src="${user.avatar || generateAvatar(user.name)}" style="width:32px;height:32px;border-radius:50%;background:var(--gray-200);">
                                                    <div>
                                                        <p style="font-weight:600;font-size:14px;">${user.name}</p>
                                                        <p style="font-size:11px;color:var(--text-secondary);">${user.email || user.phone}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td style="padding:12px;"><span class="badge badge-info">${user.type}</span></td>
                                            <td style="padding:12px;"><span class="badge badge-${user.subscription === 'gold' ? 'gold' : user.subscription === 'premium' ? 'premium' : 'free'}">${user.subscription}</span></td>
                                            <td style="padding:12px;">${getCountryByCode(user.country).flag} ${getCountryByCode(user.country).name}</td>
                                            <td style="padding:12px;">
                                                <button class="btn btn-sm btn-ghost" onclick="showToast('info','Détails','Détails utilisateur')"><i class="fas fa-eye"></i></button>
                                                <button class="btn btn-sm btn-ghost" style="color:var(--danger);" onclick="deleteUser('${user.id}')"><i class="fas fa-trash"></i></button>
                                            </td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                ` : ''}
                
                ${adminSection === 'products' ? `
                    <h2 style="font-size:24px;font-weight:800;margin-bottom:24px;">📦 Gestion des produits</h2>
                    <div class="card">
                        <div class="card-body" style="overflow-x:auto;">
                            <table style="width:100%;border-collapse:collapse;">
                                <thead>
                                    <tr style="border-bottom:2px solid var(--border-color);">
                                        <th style="padding:12px;text-align:left;">Produit</th>
                                        <th style="padding:12px;text-align:left;">Prix</th>
                                        <th style="padding:12px;text-align:left;">Réserve</th>
                                        <th style="padding:12px;text-align:left;">Stock</th>
                                        <th style="padding:12px;text-align:left;">Vendeur</th>
                                        <th style="padding:12px;text-align:left;">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${products.map(product => {
                                        const seller = users.find(u => u.id === product.sellerId);
                                        return `
                                            <tr style="border-bottom:1px solid var(--border-color);">
                                                <td style="padding:12px;font-weight:600;">${product.name}</td>
                                                <td style="padding:12px;color:var(--z-orange);font-weight:700;">${formatCurrency(product.price)}</td>
                                                <td style="padding:12px;color:var(--danger);"><i class="fas fa-eye-slash"></i> ${formatCurrency(product.reservePrice)}</td>
                                                <td style="padding:12px;">${product.stock}</td>
                                                <td style="padding:12px;">${seller?.name || 'N/A'}</td>
                                                <td style="padding:12px;">
                                                    <button class="btn btn-sm btn-ghost" onclick="deleteProduct('${product.id}')"><i class="fas fa-trash" style="color:var(--danger);"></i></button>
                                                </td>
                                            </tr>
                                        `;
                                    }).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                ` : ''}
                
                ${adminSection === 'orders' ? `
                    <h2 style="font-size:24px;font-weight:800;margin-bottom:24px;">🛒 Commandes</h2>
                    <div class="card">
                        <div class="card-body">
                            ${orders.map(order => {
                                const buyer = users.find(u => u.id === order.buyerId);
                                const product = products.find(p => p.id === order.productId);
                                return `
                                    <div class="order-card">
                                        <div class="order-header">
                                            <span class="badge badge-${order.status === 'delivered' ? 'success' : 'info'}">${order.status}</span>
                                            <span style="font-size:13px;color:var(--text-secondary);">${formatDate(order.createdAt)}</span>
                                        </div>
                                        <p><strong>Acheteur:</strong> ${buyer?.name || 'N/A'}</p>
                                        <p><strong>Produit:</strong> ${product?.name || 'N/A'}</p>
                                        <p><strong>Prix:</strong> <span style="color:var(--z-orange);font-weight:700;">${formatCurrency(order.negotiatedPrice)}</span></p>
                                    </div>
                                `;
                            }).join('')}
                        </div>
                    </div>
                ` : ''}
                
                ${adminSection === 'payments' ? `
                    <h2 style="font-size:24px;font-weight:800;margin-bottom:24px;">💳 Paiements</h2>
                    <div class="card">
                        <div class="card-body">
                            <div class="transaction-list">
                                ${transactions.sort((a,b) => new Date(b.date) - new Date(a.date)).map(tx => {
                                    const user = users.find(u => u.id === tx.userId);
                                    return `
                                        <div class="transaction-item">
                                            <div class="transaction-icon ${tx.type}">
                                                <i class="fas ${tx.type === 'credit' ? 'fa-arrow-down' : 'fa-arrow-up'}"></i>
                                            </div>
                                            <div class="transaction-info">
                                                <h4>${tx.description}</h4>
                                                <p>${user?.name || 'N/A'} · ${formatDate(tx.date)}</p>
                                            </div>
                                            <span class="transaction-amount ${tx.type === 'credit' ? 'positive' : 'negative'}">
                                                ${tx.type === 'credit' ? '+' : '-'}${formatCurrency(tx.amount)}
                                            </span>
                                        </div>
                                    `;
                                }).join('')}
                            </div>
                        </div>
                    </div>
                ` : ''}
                
                ${adminSection === 'subscriptions' ? `
                    <h2 style="font-size:24px;font-weight:800;margin-bottom:24px;">👑 Abonnements</h2>
                    <div class="admin-stats-grid" style="grid-template-columns:repeat(3,1fr);">
                        <div class="admin-stat-card">
                            <h4>${users.filter(u => u.subscription === 'free').length}</h4>
                            <p>Gratuits</p>
                        </div>
                        <div class="admin-stat-card">
                            <h4>${users.filter(u => u.subscription === 'premium').length}</h4>
                            <p>Premium</p>
                        </div>
                        <div class="admin-stat-card">
                            <h4>${users.filter(u => u.subscription === 'gold').length}</h4>
                            <p>Gold</p>
                        </div>
                    </div>
                ` : ''}
            </div>
        </div>
    `;
}

function initAdmin() {
    // Admin initialized
}

function switchAdminSection(section) {
    adminSection = section;
    navigateTo('admin');
}

function deleteUser(userId) {
    if (userId === 'admin_001') {
        showToast('error', 'Erreur', 'Impossible de supprimer l\'administrateur');
        return;
    }
    const users = Storage.get('users', []).filter(u => u.id !== userId);
    Storage.set('users', users);
    showToast('success', 'Supprimé', 'Utilisateur supprimé');
    navigateTo('admin');
}

function deleteProduct(productId) {
    const products = Storage.get('products', []).filter(p => p.id !== productId);
    Storage.set('products', products);
    showToast('success', 'Supprimé', 'Produit supprimé');
    navigateTo('admin');
}
