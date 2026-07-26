/* ==========================================
   ZEEMARKET V1.0.0 - Subscriptions Module
   ========================================== */

function renderSubscriptions() {
    return `
        <div>
            <div style="text-align:center;margin-bottom:40px;">
                <h1 style="font-size:32px;font-weight:900;margin-bottom:8px;">
                    <span style="background:linear-gradient(135deg,var(--z-orange),var(--z-blue));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;">
                        Choisissez votre plan
                    </span>
                </h1>
                <p style="color:var(--text-secondary);font-size:16px;">Développez votre activité avec ZEEMARKET</p>
            </div>
            
            <div class="subscriptions-grid">
                <!-- Free -->
                <div class="subscription-card">
                    <div class="sub-icon free"><i class="fas fa-gift"></i></div>
                    <h3>Gratuit</h3>
                    <div class="sub-price">0 FCFA <small>/ 15 jours</small></div>
                    <ul class="sub-features">
                        <li><i class="fas fa-check"></i> 10 produits maximum</li>
                        <li><i class="fas fa-check"></i> Flux social</li>
                        <li><i class="fas fa-check"></i> Négociation</li>
                        <li><i class="fas fa-check"></i> Suivi GPS livraison</li>
                        <li><i class="fas fa-check"></i> 5 livreurs enregistrés</li>
                        <li><i class="fas fa-check"></i> Carte virtuelle</li>
                        <li><i class="fas fa-times"></i> Agent IA</li>
                        <li><i class="fas fa-times"></i> ZMESSENGER</li>
                        <li><i class="fas fa-times"></i> ZLIVE</li>
                        <li><i class="fas fa-times"></i> Partenariats IA</li>
                    </ul>
                    <button class="btn btn-outline btn-full" onclick="showToast('info','Plan actuel','Vous êtes sur le plan gratuit')">
                        Plan actuel
                    </button>
                </div>
                
                <!-- Premium -->
                <div class="subscription-card featured">
                    <div class="sub-icon premium"><i class="fas fa-star"></i></div>
                    <h3>Premium</h3>
                    <div class="sub-price">15,000 FCFA <small>/ 30 jours</small></div>
                    <ul class="sub-features">
                        <li><i class="fas fa-check"></i> Produits illimités</li>
                        <li><i class="fas fa-check"></i> Flux social</li>
                        <li><i class="fas fa-check"></i> Négociation</li>
                        <li><i class="fas fa-check"></i> Suivi GPS livraison</li>
                        <li><i class="fas fa-check"></i> Livreurs illimités</li>
                        <li><i class="fas fa-check"></i> Carte virtuelle</li>
                        <li><i class="fas fa-check"></i> Agent IA avancé</li>
                        <li><i class="fas fa-check"></i> ZMESSENGER</li>
                        <li><i class="fas fa-check"></i> ZLIVE</li>
                        <li><i class="fas fa-times"></i> Partenariats IA</li>
                    </ul>
                    <button class="btn btn-primary btn-full" onclick="subscribeTo('premium')">
                        <i class="fas fa-crown"></i> Passer à Premium
                    </button>
                </div>
                
                <!-- Gold -->
                <div class="subscription-card" style="border:3px solid #FFD700;">
                    <div class="sub-icon gold"><i class="fas fa-gem"></i></div>
                    <h3>Gold 👑</h3>
                    <div class="sub-price">35,000 FCFA <small>/ 30 jours</small></div>
                    <ul class="sub-features">
                        <li><i class="fas fa-check"></i> Produits illimités</li>
                        <li><i class="fas fa-check"></i> Flux social</li>
                        <li><i class="fas fa-check"></i> Négociation</li>
                        <li><i class="fas fa-check"></i> Suivi GPS livraison</li>
                        <li><i class="fas fa-check"></i> Livreurs illimités</li>
                        <li><i class="fas fa-check"></i> Carte virtuelle</li>
                        <li><i class="fas fa-check"></i> Agent IA Premium</li>
                        <li><i class="fas fa-check"></i> ZMESSENGER</li>
                        <li><i class="fas fa-check"></i> ZLIVE</li>
                        <li><i class="fas fa-check"></i> Partenariats IA 🤝</li>
                    </ul>
                    <button class="btn btn-full" style="background:linear-gradient(135deg,#FFD700,#FFA500);color:#333;" onclick="subscribeTo('gold')">
                        <i class="fas fa-gem"></i> Passer à Gold
                    </button>
                </div>
            </div>
            
            <div style="text-align:center;margin-top:40px;">
                <p style="color:var(--text-secondary);font-size:14px;">
                    <i class="fas fa-lock"></i> Paiement sécurisé via Stripe · Annulation à tout moment
                </p>
            </div>
        </div>
    `;
}

function subscribeTo(plan) {
    const prices = { premium: 15000, gold: 35000 };
    const names = { premium: 'Premium', gold: 'Gold' };
    
    showModal(`Abonnement ${names[plan]}`, `
        <div style="text-align:center;">
            <div style="font-size:64px;margin-bottom:16px;">${plan === 'gold' ? '👑' : '⭐'}</div>
            <h3>Passer à ${names[plan]}</h3>
            <p style="font-size:28px;font-weight:900;color:var(--z-orange);margin:16px 0;">${formatCurrency(prices[plan])} <small style="font-size:14px;color:var(--text-secondary);">/ 30 jours</small></p>
        </div>
        
        <div class="payment-form" style="margin-top:24px;">
            <div class="payment-methods">
                <div class="payment-method selected" onclick="selectPayment(this, 'stripe')">
                    <i class="fab fa-stripe" style="color:#635BFF;"></i>
                    <span>Stripe</span>
                </div>
                <div class="payment-method" onclick="selectPayment(this, 'card')">
                    <i class="fas fa-credit-card" style="color:var(--z-blue);"></i>
                    <span>Carte</span>
                </div>
                <div class="payment-method" onclick="selectPayment(this, 'mobile')">
                    <i class="fas fa-mobile-alt" style="color:var(--success);"></i>
                    <span>Mobile</span>
                </div>
            </div>
            
            <div class="form-group">
                <div class="input-icon"><i class="fas fa-credit-card"></i></div>
                <input type="text" placeholder="Numéro de carte" value="4242 4242 4242 4242" style="width:100%;padding:12px 12px 12px 44px;border:2px solid var(--border-color);border-radius:8px;background:var(--input-bg);color:var(--text-primary);">
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
                <div class="form-group">
                    <div class="input-icon"><i class="fas fa-calendar"></i></div>
                    <input type="text" placeholder="MM/AA" value="12/28" style="width:100%;padding:12px 12px 12px 44px;border:2px solid var(--border-color);border-radius:8px;background:var(--input-bg);color:var(--text-primary);">
                </div>
                <div class="form-group">
                    <div class="input-icon"><i class="fas fa-lock"></i></div>
                    <input type="text" placeholder="CVC" value="123" style="width:100%;padding:12px 12px 12px 44px;border:2px solid var(--border-color);border-radius:8px;background:var(--input-bg);color:var(--text-primary);">
                </div>
            </div>
        </div>
    `, `
        <button class="btn btn-ghost" onclick="closeModal()">Annuler</button>
        <button class="btn btn-primary" onclick="confirmSubscription('${plan}', ${prices[plan]})">
            <i class="fas fa-lock"></i> Payer ${formatCurrency(prices[plan])}
        </button>
    `);
}

function selectPayment(el, method) {
    document.querySelectorAll('.payment-method').forEach(m => m.classList.remove('selected'));
    el.classList.add('selected');
}

function confirmSubscription(plan, price) {
    const users = Storage.get('users', []);
    const user = users.find(u => u.id === currentUser.id);
    if (user) {
        user.subscription = plan;
        user.subscriptionEnd = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();
        Storage.set('users', users);
        currentUser.subscription = plan;
        
        // Add transaction
        const transactions = Storage.get('transactions', []);
        transactions.push({
            id: generateId(),
            userId: currentUser.id,
            type: 'debit',
            amount: price,
            description: `Abonnement ${plan === 'gold' ? 'Gold' : 'Premium'} - 30 jours`,
            date: new Date().toISOString()
        });
        Storage.set('transactions', transactions);
        
        addNotification(currentUser.id, 'subscription', 'Abonnement activé !', 
            `Votre abonnement ${plan === 'gold' ? 'Gold' : 'Premium'} est maintenant actif pour 30 jours`);
    }
    
    closeModal();
    showToast('success', 'Abonnement activé !', `Bienvenue dans ${plan === 'gold' ? 'Gold' : 'Premium'} ! Profitez de toutes les fonctionnalités.`);
    updateUserUI();
    navigateTo('subscriptions');
}
