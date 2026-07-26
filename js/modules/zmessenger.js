/* ==========================================
   ZEEMARKET V1.0.0 - ZMESSENGER Module
   ========================================== */

let activeConversation = null;

function renderZMessenger() {
    if (currentUser.subscription === 'free') {
        return `
            <div class="empty-state" style="padding:64px;">
                <i class="fas fa-lock" style="font-size:80px;color:var(--z-orange);"></i>
                <h2 style="margin-top:16px;">ZMESSENGER</h2>
                <p style="max-width:400px;margin:12px auto;">ZMESSENGER est réservé aux abonnés Premium et Gold. Passez à Premium pour accéder à la messagerie instantanée !</p>
                <button class="btn btn-primary btn-lg mt-2" onclick="navigateTo('subscriptions')">
                    <i class="fas fa-crown"></i> Voir les abonnements
                </button>
            </div>
        `;
    }
    
    const conversations = Storage.get('conversations', []).filter(c => 
        c.participants.includes(currentUser.id)
    );
    const users = Storage.get('users', []);
    
    return `
        <div class="messenger-container" id="messenger-container">
            <div class="messenger-sidebar" id="messenger-sidebar">
                <div class="messenger-sidebar-header">
                    <h3>ZMESSENGER</h3>
                    <button class="btn-icon" onclick="showToast('info','Nouveau','Nouvelle conversation')">
                        <i class="fas fa-edit"></i>
                    </button>
                </div>
                <div class="messenger-search">
                    <input type="text" placeholder="🔍 Rechercher..." oninput="searchConversations(this.value)">
                </div>
                <div class="messenger-chats" id="messenger-chats">
                    ${conversations.map(conv => {
                        const otherId = conv.participants.find(p => p !== currentUser.id);
                        const other = users.find(u => u.id === otherId);
                        const lastMsg = conv.messages[conv.messages.length - 1];
                        const unread = conv.messages.filter(m => m.senderId !== currentUser.id && !m.read).length;
                        
                        return `
                            <div class="messenger-chat-item ${activeConversation?.id === conv.id ? 'active' : ''}" 
                                 onclick="openConversation('${conv.id}')">
                                <img src="${other?.avatar || generateAvatar(other?.name || 'U')}" alt="">
                                <div class="messenger-chat-info">
                                    <h4>${other?.name || 'Utilisateur'}</h4>
                                    <p>${lastMsg?.content || 'Aucun message'}</p>
                                </div>
                                <div class="messenger-chat-meta">
                                    <span class="time">${lastMsg ? formatDate(lastMsg.time) : ''}</span>
                                    ${unread > 0 ? `<div class="unread-count">${unread}</div>` : ''}
                                </div>
                            </div>
                        `;
                    }).join('')}
                    ${conversations.length === 0 ? `
                        <div class="empty-state" style="padding:32px;">
                            <i class="fas fa-comments" style="font-size:32px;"></i>
                            <p style="font-size:13px;">Aucune conversation</p>
                        </div>
                    ` : ''}
                </div>
            </div>
            
            <div class="messenger-main" id="messenger-main">
                <div class="empty-state" style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;">
                    <i class="fas fa-comments" style="font-size:80px;color:var(--gray-300);"></i>
                    <h2>ZMESSENGER</h2>
                    <p>Sélectionnez une conversation pour commencer</p>
                </div>
            </div>
        </div>
    `;
}

function initZMessenger() {
    // ZMessenger initialized
}

function openConversation(convId) {
    const conversations = Storage.get('conversations', []);
    const conv = conversations.find(c => c.id === convId);
    if (!conv) return;
    
    activeConversation = conv;
    
    const users = Storage.get('users', []);
    const otherId = conv.participants.find(p => p !== currentUser.id);
    const other = users.find(u => u.id === otherId);
    
    const mainEl = document.getElementById('messenger-main');
    if (!mainEl) return;
    
    mainEl.innerHTML = `
        <div class="messenger-main-header">
            <img src="${other?.avatar || generateAvatar(other?.name || 'U')}" alt="">
            <div class="flex-1">
                <h4>${other?.name || 'Utilisateur'}</h4>
                <p>En ligne</p>
            </div>
            <button class="btn-icon" onclick="showToast('info','Appel','Appel audio disponible')">
                <i class="fas fa-phone"></i>
            </button>
            <button class="btn-icon" onclick="showToast('info','Vidéo','Appel vidéo disponible')">
                <i class="fas fa-video"></i>
            </button>
        </div>
        
        <div class="messenger-messages" id="conv-messages">
            ${conv.messages.map(msg => {
                const isMine = msg.senderId === currentUser.id;
                return `
                    <div class="message-bubble ${isMine ? 'message-sent' : 'message-received'}">
                        ${msg.content}
                        <span class="message-time">${formatDate(msg.time)}</span>
                    </div>
                `;
            }).join('')}
        </div>
        
        <div class="messenger-input-area">
            <button class="btn-icon" onclick="showToast('info','Image','Envoi d\'image')">
                <i class="fas fa-image"></i>
            </button>
            <button class="btn-icon" onclick="showToast('info','Emoji','Sélection emoji')">
                <i class="fas fa-smile"></i>
            </button>
            <input type="text" id="zmessenger-input" placeholder="Tapez un message..." 
                   onkeypress="if(event.key==='Enter')sendZMessage('${convId}')">
            <button class="btn-icon" onclick="showToast('info','Audio','Message vocal')">
                <i class="fas fa-microphone"></i>
            </button>
            <button class="btn-icon send-btn" onclick="sendZMessage('${convId}')">
                <i class="fas fa-paper-plane"></i>
            </button>
        </div>
    `;
    
    // Scroll to bottom
    const msgs = document.getElementById('conv-messages');
    if (msgs) msgs.scrollTop = msgs.scrollHeight;
    
    // Update sidebar
    document.querySelectorAll('.messenger-chat-item').forEach(item => {
        item.classList.remove('active');
    });
    event?.target?.closest('.messenger-chat-item')?.classList.add('active');
}

function sendZMessage(convId) {
    const input = document.getElementById('zmessenger-input');
    if (!input || !input.value.trim()) return;
    
    const conversations = Storage.get('conversations', []);
    const conv = conversations.find(c => c.id === convId);
    if (!conv) return;
    
    conv.messages.push({
        id: generateId(),
        senderId: currentUser.id,
        content: input.value.trim(),
        time: new Date().toISOString()
    });
    conv.lastMessage = new Date().toISOString();
    
    Storage.set('conversations', conversations);
    input.value = '';
    
    openConversation(convId);
}

function searchConversations(query) {
    const items = document.querySelectorAll('.messenger-chat-item');
    items.forEach(item => {
        const name = item.querySelector('h4')?.textContent?.toLowerCase() || '';
        item.style.display = name.includes(query.toLowerCase()) ? 'flex' : 'none';
    });
}
