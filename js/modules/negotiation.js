/* ==========================================
   ZEEMARKET V1.0.0 - Negotiation Module
   ========================================== */

let activeNegotiation = null;

function renderNegotiations() {
    const negotiations = Storage.get('negotiations', []).filter(n => 
        n.buyerId === currentUser.id || n.sellerId === currentUser.id
    );
    const users = Storage.get('users', []);
    const products = Storage.get('products', []);
    
    return `
        <div class="nego-container">
            <div class="nego-list">
                <div class="nego-list-header">
                    <h3>💬 Négociations</h3>
                    <span style="font-size:13px;color:var(--text-secondary);">${negotiations.length} conversation${negotiations.length > 1 ? 's' : ''}</span>
                </div>
                <div id="nego-list-items">
                    ${negotiations.map(nego => {
                        const otherUserId = nego.buyerId === currentUser.id ? nego.sellerId : nego.buyerId;
                        const other = users.find(u => u.id === otherUserId);
                        const product = products.find(p => p.id === nego.productId);
                        const lastMsg = nego.messages[nego.messages.length - 1];
                        
                        return `
                            <div class="nego-item" onclick="openNegotiationChat('${nego.productId}', '${otherUserId}')" data-nego-id="${nego.id}">
                                <img src="${other?.avatar || generateAvatar(other?.name || 'U')}" alt="">
                                <div class="nego-item-info">
                                    <h4>${other?.name || 'Utilisateur'}</h4>
                                    <p>${product?.name || 'Produit'} - ${lastMsg?.type === 'price' ? '💰 ' + formatCurrency(parseInt(lastMsg.content)) : lastMsg?.content || ''}</p>
                                </div>
                                <span class="nego-item-time">${lastMsg ? formatDate(lastMsg.time) : ''}</span>
                            </div>
                        `;
                    }).join('')}
                    ${negotiations.length === 0 ? `
                        <div class="empty-state" style="padding:32px;">
                            <i class="fas fa-handshake" style="font-size:40px;"></i>
                            <h3 style="font-size:16px;">Aucune négociation</h3>
                            <p style="font-size:13px;">Trouvez un produit et commencez à négocier !</p>
                        </div>
                    ` : ''}
                </div>
            </div>
            <div class="nego-chat" id="nego-chat-area">
                <div class="empty-state" style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;">
                    <i class="fas fa-comments" style="font-size:64px;"></i>
                    <h3>Sélectionnez une négociation</h3>
                    <p>Choisissez une conversation pour commencer</p>
                </div>
            </div>
        </div>
    `;
}

function initNegotiations() {
    // Negotiations initialized
}

function openNegotiationChat(productId, sellerId) {
    const products = Storage.get('products', []);
    const product = products.find(p => p.id === productId);
    const users = Storage.get('users', []);
    
    const buyerId = currentUser.id === sellerId ? 
        (Storage.get('negotiations', []).find(n => n.productId === productId && n.sellerId === sellerId)?.buyerId || currentUser.id) : 
        currentUser.id;
    
    const otherUserId = currentUser.id === sellerId ? buyerId : sellerId;
    const other = users.find(u => u.id === otherUserId);
    
    if (!product) return;
    
    // Find or create negotiation
    let negotiations = Storage.get('negotiations', []);
    let nego = negotiations.find(n => 
        n.productId === productId && 
        ((n.buyerId === buyerId && n.sellerId === sellerId) || 
         (n.buyerId === sellerId && n.sellerId === buyerId))
    );
    
    if (!nego) {
        nego = {
            id: generateId(),
            productId,
            buyerId: buyerId,
            sellerId: sellerId,
            messages: [],
            status: 'active',
            createdAt: new Date().toISOString()
        };
        negotiations.push(nego);
        Storage.set('negotiations', negotiations);
    }
    
    activeNegotiation = nego;
    
    const isBuyer = currentUser.id === nego.buyerId;
    const isSeller = currentUser.id === nego.sellerId;
    
    const chatArea = document.getElementById('nego-chat-area');
    if (!chatArea) return;
    
    chatArea.innerHTML = `
        <div class="nego-chat-header">
            <img src="${other?.avatar || generateAvatar(other?.name || 'U')}" alt="">
            <div class="flex-1">
                <h4>${other?.name || 'Utilisateur'}</h4>
                <p>${product.name}</p>
            </div>
            <span style="font-size:20px;font-weight:800;color:var(--z-orange);">${formatCurrency(product.price)}</span>
        </div>
        
        <div class="nego-chat-messages" id="nego-messages">
            ${nego.messages.map(msg => {
                const isMine = msg.senderId === currentUser.id;
                if (msg.type === 'price') {
                    return `
                        <div class="nego-price-bubble">
                            <div class="label">OFFRE DE PRIX</div>
                            <div class="price">${formatCurrency(parseInt(msg.content))}</div>
                            <span class="message-time">${formatDate(msg.time)}</span>
                            ${isBuyer && msg.senderId !== currentUser.id ? `
                                <div class="nego-price-actions">
                                    <button class="btn btn-sm btn-primary" onclick="acceptPrice('${nego.id}', ${msg.content})">
                                        <i class="fas fa-check"></i> Accepter
                                    </button>
                                    <button class="btn btn-sm btn-outline" onclick="counterOffer('${nego.id}')">
                                        <i class="fas fa-reply"></i> Contre-offre
                                    </button>
                                </div>
                            ` : ''}
                            ${isSeller && msg.senderId !== currentUser.id ? `
                                <div class="nego-price-actions">
                                    <button class="btn btn-sm btn-primary" onclick="acceptPrice('${nego.id}', ${msg.content})">
                                        <i class="fas fa-check"></i> Accepter
                                    </button>
                                    <button class="btn btn-sm btn-outline" onclick="counterOffer('${nego.id}')">
                                        <i class="fas fa-reply"></i> Contre-offre
                                    </button>
                                </div>
                            ` : ''}
                        </div>
                    `;
                }
                return `
                    <div class="message-bubble ${isMine ? 'message-sent' : 'message-received'}">
                        ${msg.content}
                        <span class="message-time">${formatDate(msg.time)}</span>
                    </div>
                `;
            }).join('')}
        </div>
        
        ${nego.status === 'accepted' ? `
            <div style="padding:16px;text-align:center;background:rgba(46,204,113,0.1);border-top:1px solid var(--border-color);">
                <p style="color:var(--success);font-weight:600;">
                    <i class="fas fa-check-circle"></i> Prix négocié accepté : <strong>${formatCurrency(nego.acceptedPrice)}</strong>
                </p>
                ${isBuyer ? `
                    <button class="btn btn-primary mt-1" onclick="orderNegotiatedProduct('${nego.id}')">
                        <i class="fas fa-shopping-cart"></i> Commander au prix négocié
                    </button>
                ` : ''}
            </div>
        ` : `
            <div class="nego-chat-input">
                <button class="btn-icon" onclick="showToast('info','Image','Envoi d\'image disponible')">
                    <i class="fas fa-image"></i>
                </button>
                <input type="text" id="nego-input" placeholder="Tapez votre message..." onkeypress="if(event.key==='Enter')sendNegoMessage('${nego.id}')">
                <button class="btn-icon" onclick="sendPriceOffer('${nego.id}', '${product.id}')">
                    <i class="fas fa-dollar-sign"></i>
                </button>
                <button class="btn-icon" onclick="sendNegoMessage('${nego.id}')">
                    <i class="fas fa-paper-plane"></i>
                </button>
            </div>
        `}
    `;
    
    // Scroll to bottom
    const messagesDiv = document.getElementById('nego-messages');
    if (messagesDiv) messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

function sendNegoMessage(negoId) {
    const input = document.getElementById('nego-input');
    if (!input || !input.value.trim()) return;
    
    const negotiations = Storage.get('negotiations', []);
    const nego = negotiations.find(n => n.id === negoId);
    if (!nego) return;
    
    nego.messages.push({
        id: generateId(),
        senderId: currentUser.id,
        type: 'text',
        content: input.value.trim(),
        time: new Date().toISOString()
    });
    
    Storage.set('negotiations', negotiations);
    input.value = '';
    
    openNegotiationChat(nego.productId, nego.sellerId === currentUser.id ? nego.buyerId : nego.sellerId);
}

function sendPriceOffer(negoId, productId) {
    const products = Storage.get('products', []);
    const product = products.find(p => p.id === productId);
    
    showModal('Faire une offre de prix', `
        <div style="text-align:center;margin-bottom:16px;">
            <p style="color:var(--text-secondary);">Prix affiché: <strong>${formatCurrency(product.price)}</strong></p>
        </div>
        <div class="form-group" style="text-align:center;">
            <input type="number" id="nego-price-offer" placeholder="Votre prix" style="text-align:center;font-size:24px;font-weight:800;padding:16px;">
        </div>
    `, `
        <button class="btn btn-ghost" onclick="closeModal()">Annuler</button>
        <button class="btn btn-primary" onclick="submitPriceOffer('${negoId}')">
            <i class="fas fa-paper-plane"></i> Envoyer l'offre
        </button>
    `);
}

function submitPriceOffer(negoId) {
    const price = document.getElementById('nego-price-offer')?.value;
    if (!price || isNaN(price)) {
        showToast('error', 'Erreur', 'Veuillez entrer un prix valide');
        return;
    }
    
    const negotiations = Storage.get('negotiations', []);
    const nego = negotiations.find(n => n.id === negoId);
    if (!nego) return;
    
    nego.messages.push({
        id: generateId(),
        senderId: currentUser.id,
        type: 'price',
        content: price.toString(),
        time: new Date().toISOString()
    });
    
    Storage.set('negotiations', negotiations);
    closeModal();
    
    // Add notification
    const recipientId = nego.buyerId === currentUser.id ? nego.sellerId : nego.buyerId;
    addNotification(recipientId, 'negotiation', 'Nouvelle offre de prix', 
        `${currentUser.name} propose ${formatCurrency(parseInt(price))}`);
    
    openNegotiationChat(nego.productId, nego.sellerId === currentUser.id ? nego.buyerId : nego.sellerId);
}

function acceptPrice(negoId, price) {
    const negotiations = Storage.get('negotiations', []);
    const nego = negotiations.find(n => n.id === negoId);
    if (!nego) return;
    
    nego.status = 'accepted';
    nego.acceptedPrice = price;
    
    nego.messages.push({
        id: generateId(),
        senderId: currentUser.id,
        type: 'text',
        content: `✅ Prix de ${formatCurrency(price)} accepté !`,
        time: new Date().toISOString()
    });
    
    Storage.set('negotiations', negotiations);
    
    const recipientId = nego.buyerId === currentUser.id ? nego.sellerId : nego.buyerId;
    addNotification(recipientId, 'negotiation', 'Offre acceptée !', 
        `${currentUser.name} a accepté votre prix de ${formatCurrency(price)}`);
    
    showToast('success', 'Prix accepté !', `Offre de ${formatCurrency(price)} acceptée`);
    
    openNegotiationChat(nego.productId, nego.sellerId === currentUser.id ? nego.buyerId : nego.sellerId);
}

function counterOffer(negoId) {
    const negotiations = Storage.get('negotiations', []);
    const nego = negotiations.find(n => n.id === negoId);
    if (!nego) return;
    
    sendPriceOffer(negoId, nego.productId);
}

function orderNegotiatedProduct(negoId) {
    const negotiations = Storage.get('negotiations', []);
    const nego = negotiations.find(n => n.id === negoId);
    if (!nego || !nego.acceptedPrice) return;
    
    const orders = Storage.get('orders', []);
    orders.push({
        id: generateId(),
        buyerId: nego.buyerId,
        sellerId: nego.sellerId,
        productId: nego.productId,
        negotiatedPrice: nego.acceptedPrice,
        status: 'pending',
        createdAt: new Date().toISOString()
    });
    Storage.set('orders', orders);
    
    showToast('success', 'Commande passée !', `Commande au prix négocié de ${formatCurrency(nego.acceptedPrice)} confirmée`);
    navigateTo('orders');
}

function addNotification(userId, type, title, message) {
    const notifications = Storage.get('notifications', []);
    notifications.unshift({
        id: generateId(),
        userId,
        type,
        title,
        message,
        read: false,
        createdAt: new Date().toISOString()
    });
    Storage.set('notifications', notifications);
    updateNotificationBadge();
}
