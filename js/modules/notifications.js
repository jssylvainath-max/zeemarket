/* ==========================================
   ZEEMARKET V1.0.0 - Notifications Module
   ========================================== */

function renderNotifications() {
    const notifications = Storage.get('notifications', []).filter(n => n.userId === currentUser.id);
    
    const iconMap = {
        'negotiation': { icon: 'fa-handshake', color: 'var(--z-orange)', bg: 'rgba(255,107,0,0.1)' },
        'delivery': { icon: 'fa-truck', color: 'var(--z-blue)', bg: 'rgba(24,119,242,0.1)' },
        'sale': { icon: 'fa-shopping-cart', color: 'var(--success)', bg: 'rgba(46,204,113,0.1)' },
        'payment': { icon: 'fa-credit-card', color: 'var(--info)', bg: 'rgba(52,152,219,0.1)' },
        'subscription': { icon: 'fa-crown', color: '#FFD700', bg: 'rgba(255,215,0,0.1)' },
        'message': { icon: 'fa-comment', color: 'var(--z-blue)', bg: 'rgba(24,119,242,0.1)' },
        'system': { icon: 'fa-bell', color: 'var(--gray-600)', bg: 'var(--gray-100)' }
    };
    
    return `
        <div style="max-width:700px;margin:0 auto;">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:24px;">
                <h1 style="font-size:24px;font-weight:800;">
                    🔔 Notifications
                    ${notifications.filter(n => !n.read).length > 0 ? 
                        `<span class="badge badge-premium">${notifications.filter(n => !n.read).length} nouvelles</span>` : ''}
                </h1>
                <button class="btn btn-ghost btn-sm" onclick="markAllRead()">
                    <i class="fas fa-check-double"></i> Tout marquer lu
                </button>
            </div>
            
            <div class="card">
                <div class="notifications-list">
                    ${notifications.length > 0 ? notifications.map(notif => {
                        const config = iconMap[notif.type] || iconMap.system;
                        return `
                            <div class="notification-item ${notif.read ? '' : 'unread'}" onclick="readNotification('${notif.id}')">
                                <div class="notification-icon" style="background:${config.bg};color:${config.color};">
                                    <i class="fas ${config.icon}"></i>
                                </div>
                                <div class="notification-content">
                                    <h4>${notif.title}</h4>
                                    <p>${notif.message}</p>
                                </div>
                                <span class="notification-time">${formatDate(notif.createdAt)}</span>
                            </div>
                        `;
                    }).join('') : `
                        <div class="empty-state" style="padding:48px;">
                            <i class="fas fa-bell-slash"></i>
                            <h3>Aucune notification</h3>
                            <p>Vos notifications apparaîtront ici</p>
                        </div>
                    `}
                </div>
            </div>
        </div>
    `;
}

function readNotification(notifId) {
    const notifications = Storage.get('notifications', []);
    const notif = notifications.find(n => n.id === notifId);
    if (notif) {
        notif.read = true;
        Storage.set('notifications', notifications);
        updateNotificationBadge();
        navigateTo('notifications');
    }
}

function markAllRead() {
    const notifications = Storage.get('notifications', []);
    notifications.filter(n => n.userId === currentUser.id).forEach(n => n.read = true);
    Storage.set('notifications', notifications);
    updateNotificationBadge();
    showToast('success', 'Fait !', 'Toutes les notifications marquées comme lues');
    navigateTo('notifications');
}
