/* ==========================================
   ZEEMARKET V1.0.0 - Delivery & GPS Tracking Module
   ========================================== */

let deliveryInterval = null;

function renderDelivery() {
    const deliveries = Storage.get('deliveries', []).filter(d => 
        d.buyerId === currentUser.id || d.sellerId === currentUser.id
    );
    const users = Storage.get('users', []);
    const products = Storage.get('products', []);
    
    return `
        <div class="delivery-container">
            <div class="delivery-map" id="delivery-map">
                <div class="map-placeholder">
                    <div class="map-grid"></div>
                    <div class="map-route"></div>
                    <span class="map-marker origin">📍</span>
                    <span class="map-marker delivery-person">🚚</span>
                    <span class="map-marker destination">🏠</span>
                    <div class="map-controls">
                        <button onclick="showToast('info','Zoom+','Carte interactive')"><i class="fas fa-plus"></i></button>
                        <button onclick="showToast('info','Zoom-','Carte interactive')"><i class="fas fa-minus"></i></button>
                        <button onclick="showToast('info','Recentrer','Carte interactive')"><i class="fas fa-crosshairs"></i></button>
                    </div>
                </div>
            </div>
            
            <div class="delivery-info-panel" id="delivery-panel">
                ${deliveries.length > 0 ? deliveries.map(del => {
                    const product = products.find(p => p.id === del.productId);
                    const buyer = users.find(u => u.id === del.buyerId);
                    const seller = users.find(u => u.id === del.sellerId);
                    const dpPerson = Storage.get('delivery_persons', []).find(dp => dp.id === del.deliveryPersonId);
                    
                    return `
                        <div class="delivery-status-header">
                            <h3>📦 Livraison en cours</h3>
                            <div class="delivery-eta">${del.eta || 'Calcul...'}</div>
                            <p style="opacity:0.8;">Temps estimé d'arrivée</p>
                        </div>
                        
                        <div class="delivery-status-steps">
                            ${del.steps.map(step => `
                                <div class="delivery-step">
                                    <div class="step-icon ${step.done ? 'completed' : (step.current ? 'current' : 'pending')}">
                                        <i class="fas ${step.done ? 'fa-check' : (step.current ? 'fa-truck' : 'fa-circle')}"></i>
                                    </div>
                                    <div class="step-content">
                                        <h4>${step.label}</h4>
                                        <p>${step.time ? formatDate(step.time) : 'En attente'}</p>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                        
                        ${dpPerson ? `
                            <div class="delivery-person-card">
                                <img src="${generateAvatar(dpPerson.name)}" alt="">
                                <div class="flex-1">
                                    <h4 style="font-size:14px;font-weight:600;">${dpPerson.name}</h4>
                                    <p style="font-size:12px;color:var(--text-secondary);">${dpPerson.vehicle} · ⭐ ${dpPerson.rating}</p>
                                </div>
                                <button class="btn-icon" style="background:var(--success);color:white;" onclick="showToast('info','Appel','Appel livreur disponible')">
                                    <i class="fas fa-phone"></i>
                                </button>
                            </div>
                        ` : ''}
                        
                        <div class="delivery-actions">
                            ${del.buyerId === currentUser.id ? `
                                <button class="btn btn-primary" onclick="confirmDelivery('${del.id}')">
                                    <i class="fas fa-check-circle"></i> Confirmer la réception
                                </button>
                            ` : `
                                <button class="btn btn-secondary" onclick="showToast('info','Détails','Détails de livraison')">
                                    <i class="fas fa-info-circle"></i> Détails
                                </button>
                            `}
                        </div>
                        
                        <div style="padding:16px 20px;border-top:1px solid var(--border-color);">
                            <h4 style="font-size:14px;font-weight:600;margin-bottom:8px;">📍 Informations</h4>
                            <p style="font-size:13px;color:var(--text-secondary);margin-bottom:4px;">
                                <strong>De:</strong> ${del.origin.name}
                            </p>
                            <p style="font-size:13px;color:var(--text-secondary);">
                                <strong>Vers:</strong> ${del.destination.name}
                            </p>
                            <p style="font-size:13px;color:var(--text-secondary);margin-top:4px;">
                                <strong>Produit:</strong> ${product?.name || 'Produit'}
                            </p>
                        </div>
                    `;
                }).join('') : `
                    <div class="empty-state" style="padding:48px 24px;">
                        <i class="fas fa-truck"></i>
                        <h3>Aucune livraison en cours</h3>
                        <p>Les livraisons actives apparaîtront ici avec suivi GPS en temps réel</p>
                    </div>
                `}
            </div>
        </div>
    `;
}

function initDelivery() {
    // Simulate GPS movement
    if (deliveryInterval) clearInterval(deliveryInterval);
    
    const deliveries = Storage.get('deliveries', []).filter(d => d.status === 'in_transit');
    if (deliveries.length > 0) {
        let pos = 50;
        deliveryInterval = setInterval(() => {
            pos += Math.random() * 3;
            if (pos > 75) pos = 75;
            const marker = document.querySelector('.map-marker.delivery-person');
            if (marker) {
                marker.style.left = pos + '%';
                marker.style.top = (30 + (pos - 50) * 1.2) + '%';
            }
        }, 3000);
    }
}

function confirmDelivery(deliveryId) {
    showModal('Confirmer la réception', `
        <div style="text-align:center;">
            <div style="font-size:64px;margin-bottom:16px;">📦</div>
            <h3>Avez-vous bien reçu votre colis ?</h3>
            <p style="color:var(--text-secondary);margin-top:8px;">Seul l'acheteur peut confirmer la réception</p>
        </div>
    `, `
        <button class="btn btn-ghost" onclick="closeModal()">Pas encore</button>
        <button class="btn btn-primary" onclick="doConfirmDelivery('${deliveryId}')">
            <i class="fas fa-check-circle"></i> Oui, j'ai bien reçu
        </button>
    `);
}

function doConfirmDelivery(deliveryId) {
    const deliveries = Storage.get('deliveries', []);
    const delivery = deliveries.find(d => d.id === deliveryId);
    if (delivery) {
        delivery.status = 'delivered';
        delivery.steps[delivery.steps.length - 1].done = true;
        delivery.steps[delivery.steps.length - 1].time = new Date().toISOString();
        Storage.set('deliveries', deliveries);
        
        // Update order
        const orders = Storage.get('orders', []);
        const order = orders.find(o => o.deliveryId === deliveryId);
        if (order) {
            order.status = 'delivered';
            Storage.set('orders', orders);
        }
        
        addNotification(delivery.sellerId, 'delivery', 'Livraison confirmée', 
            `Le colis a été livré et confirmé par l'acheteur`);
    }
    
    closeModal();
    showToast('success', 'Livraison confirmée !', 'Merci d\'avoir confirmé la réception');
    navigateTo('delivery');
}
