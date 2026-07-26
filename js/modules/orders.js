/* ==========================================
   ZEEMARKET V1.0.0 - Orders Module
   ========================================== */

function renderOrders() {
    const orders = Storage.get('orders', []).filter(o => 
        o.buyerId === currentUser.id || o.sellerId === currentUser.id
    );
    const users = Storage.get('users', []);
    const products = Storage.get('products', []);
    
    const statusConfig = {
        'pending': { label: 'En attente', color: 'var(--warning)', icon: 'fa-clock' },
        'confirmed': { label: 'Confirmée', color: 'var(--info)', icon: 'fa-check' },
        'in_delivery': { label: 'En livraison', color: 'var(--z-orange)', icon: 'fa-truck' },
        'delivered': { label: 'Livrée', color: 'var(--success)', icon: 'fa-check-circle' },
        'cancelled': { label: 'Annulée', color: 'var(--danger)', icon: 'fa-times-circle' }
    };
    
    return `
        <div style="max-width:800px;margin:0 auto;">
            <h1 style="font-size:24px;font-weight:800;margin-bottom:24px;">📋 Commandes</h1>
            
            <div class="tabs">
                <button class="tab-btn active" onclick="filterOrders(this, 'all')">Toutes</button>
                <button class="tab-btn" onclick="filterOrders(this, 'pending')">En attente</button>
                <button class="tab-btn" onclick="filterOrders(this, 'in_delivery')">En livraison</button>
                <button class="tab-btn" onclick="filterOrders(this, 'delivered')">Livrées</button>
            </div>
            
            <div id="orders-list">
                ${orders.length > 0 ? orders.map(order => {
                    const product = products.find(p => p.id === order.productId);
                    const buyer = users.find(u => u.id === order.buyerId);
                    const seller = users.find(u => u.id === order.sellerId);
                    const status = statusConfig[order.status] || statusConfig.pending;
                    const isBuyer = order.buyerId === currentUser.id;
                    
                    return `
                        <div class="order-card" data-status="${order.status}">
                            <div class="order-header">
                                <div>
                                    <span style="font-size:13px;color:var(--text-secondary);">Commande #${order.id.slice(-8)}</span>
                                    <h3 style="font-size:16px;font-weight:700;margin-top:4px;">${product?.name || 'Produit'}</h3>
                                </div>
                                <span class="badge" style="background:${status.color}20;color:${status.color};">
                                    <i class="fas ${status.icon}"></i> ${status.label}
                                </span>
                            </div>
                            
                            <div class="order-products">
                                <div class="order-product-item">
                                    <img src="${product?.images?.[0] || getProductImage(0)}" alt="">
                                    <div>
                                        <p style="font-weight:600;">${product?.name || 'Produit'}</p>
                                        <p style="color:var(--z-orange);font-weight:800;font-size:18px;">${formatCurrency(order.negotiatedPrice)}</p>
                                    </div>
                                </div>
                            </div>
                            
                            <div style="display:flex;align-items:center;justify-content:space-between;padding-top:12px;border-top:1px solid var(--border-color);">
                                <div>
                                    <p style="font-size:13px;color:var(--text-secondary);">
                                        ${isBuyer ? `Vendeur: ${seller?.name || 'N/A'}` : `Acheteur: ${buyer?.name || 'N/A'}`}
                                    </p>
                                    <p style="font-size:12px;color:var(--text-tertiary);">${formatDate(order.createdAt)}</p>
                                </div>
                                <div style="display:flex;gap:8px;">
                                    ${order.status === 'in_delivery' ? `
                                        <button class="btn btn-sm btn-primary" onclick="navigateTo('delivery')">
                                            <i class="fas fa-map-marker-alt"></i> Suivi
                                        </button>
                                    ` : ''}
                                    ${order.status === 'pending' && order.sellerId === currentUser.id ? `
                                        <button class="btn btn-sm btn-primary" onclick="confirmOrder('${order.id}')">
                                            <i class="fas fa-check"></i> Confirmer
                                        </button>
                                    ` : ''}
                                    <button class="btn btn-sm btn-ghost" onclick="navigateTo('product-detail', '${order.productId}')">
                                        <i class="fas fa-eye"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    `;
                }).join('') : `
                    <div class="empty-state" style="padding:48px;">
                        <i class="fas fa-shopping-bag"></i>
                        <h3>Aucune commande</h3>
                        <p>Vos commandes apparaîtront ici</p>
                        <button class="btn btn-primary mt-2" onclick="navigateTo('marketplace')">
                            <i class="fas fa-store"></i> Aller au Marketplace
                        </button>
                    </div>
                `}
            </div>
        </div>
    `;
}

function filterOrders(btn, status) {
    document.querySelectorAll('.tab-btn').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
    
    document.querySelectorAll('.order-card').forEach(card => {
        card.style.display = status === 'all' || card.dataset.status === status ? 'block' : 'none';
    });
}

function confirmOrder(orderId) {
    const orders = Storage.get('orders', []);
    const order = orders.find(o => o.id === orderId);
    if (order) {
        order.status = 'confirmed';
        Storage.set('orders', orders);
        
        addNotification(order.buyerId, 'sale', 'Commande confirmée', 'Le vendeur a confirmé votre commande');
        showToast('success', 'Commande confirmée', 'La commande a été marquée comme confirmée');
        navigateTo('orders');
    }
}
