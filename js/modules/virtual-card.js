/* ==========================================
   ZEEMARKET V1.0.0 - Virtual Card Module
   ========================================== */

let cardVisible = false;

function renderVirtualCard() {
    const cards = Storage.get('virtual_cards', []);
    const card = cards.find(c => c.userId === currentUser.id);
    const transactions = Storage.get('transactions', []).filter(t => t.userId === currentUser.id);
    const country = getCountryByCode(currentUser.country);
    
    if (!card) {
        return `<div class="empty-state"><i class="fas fa-credit-card"></i><h3>Aucune carte virtuelle</h3><p>Une carte sera créée automatiquement</p></div>`;
    }
    
    return `
        <div class="virtual-card-page">
            <h1 style="font-size:24px;font-weight:800;margin-bottom:24px;">💳 Carte Virtuelle</h1>
            
            <!-- Credit Card -->
            <div class="credit-card ${card.type}" onclick="toggleCardVisibility()">
                <div class="card-logo">${card.type === 'visa' ? 'VISA' : 'Mastercard'}</div>
                <div class="card-chip"></div>
                <div class="card-number" id="card-number">
                    ${cardVisible ? card.number.replace(/•/g, () => Math.floor(Math.random()*10)) : card.number}
                </div>
                <div class="card-details">
                    <div class="card-holder">
                        <span>TITULAIRE</span>
                        ${currentUser.name.toUpperCase()}
                    </div>
                    <div class="card-balance">
                        <span>SOLDE</span>
                        <div class="card-balance-amount" id="card-balance">
                            ${cardVisible ? formatCurrency(card.balance) : '••••••'}
                            <button style="background:none;border:none;color:white;cursor:pointer;margin-left:4px;" onclick="event.stopPropagation();toggleCardVisibility()">
                                <i class="fas ${cardVisible ? 'fa-eye-slash' : 'fa-eye'}"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            
            <!-- PIN Section -->
            <div class="card-pin-section">
                <p style="font-size:14px;color:var(--text-secondary);margin-bottom:8px;">Code PIN à 4 chiffres</p>
                <div class="pin-inputs">
                    <input type="password" class="pin-input" maxlength="1" oninput="pinNext(this, 0)" id="pin-0">
                    <input type="password" class="pin-input" maxlength="1" oninput="pinNext(this, 1)" id="pin-1">
                    <input type="password" class="pin-input" maxlength="1" oninput="pinNext(this, 2)" id="pin-2">
                    <input type="password" class="pin-input" maxlength="1" oninput="pinNext(this, 3)" id="pin-3">
                </div>
                <button class="btn btn-outline btn-sm" onclick="changeCardPIN()">
                    <i class="fas fa-key"></i> Modifier le PIN
                </button>
            </div>
            
            <!-- Recharge Section -->
            <div class="card mt-3">
                <div class="card-header">
                    <h3><i class="fas fa-wallet" style="color:var(--z-orange);"></i> Recharger le solde</h3>
                </div>
                <div class="card-body">
                    <div class="recharge-amounts">
                        <div class="recharge-amount" onclick="selectRecharge(this, 5000)">
                            <div class="amount">5,000</div>
                            <div class="currency">${country.currencySymbol}</div>
                        </div>
                        <div class="recharge-amount" onclick="selectRecharge(this, 10000)">
                            <div class="amount">10,000</div>
                            <div class="currency">${country.currencySymbol}</div>
                        </div>
                        <div class="recharge-amount" onclick="selectRecharge(this, 25000)">
                            <div class="amount">25,000</div>
                            <div class="currency">${country.currencySymbol}</div>
                        </div>
                        <div class="recharge-amount" onclick="selectRecharge(this, 50000)">
                            <div class="amount">50,000</div>
                            <div class="currency">${country.currencySymbol}</div>
                        </div>
                        <div class="recharge-amount" onclick="selectRecharge(this, 100000)">
                            <div class="amount">100,000</div>
                            <div class="currency">${country.currencySymbol}</div>
                        </div>
                        <div class="recharge-amount" onclick="selectRecharge(this, 'custom')">
                            <div class="amount">...</div>
                            <div class="currency">Personnalisé</div>
                        </div>
                    </div>
                    <div id="custom-recharge" style="display:none;">
                        <div class="form-group">
                            <input type="number" id="custom-amount" placeholder="Montant personnalisé" style="width:100%;padding:12px;border:2px solid var(--border-color);border-radius:8px;background:var(--input-bg);color:var(--text-primary);">
                        </div>
                    </div>
                    <button class="btn btn-primary btn-full" onclick="processRecharge()">
                        <i class="fas fa-bolt"></i> Recharger via Stripe
                    </button>
                </div>
            </div>
            
            <!-- Transfer -->
            <div class="card mt-2">
                <div class="card-header">
                    <h3><i class="fas fa-exchange-alt" style="color:var(--z-blue);"></i> Transfert</h3>
                </div>
                <div class="card-body">
                    <div class="form-group">
                        <div class="input-icon"><i class="fas fa-user"></i></div>
                        <input type="text" id="transfer-recipient" placeholder="Nom ou téléphone du destinataire" style="width:100%;padding:12px 12px 12px 44px;border:2px solid var(--border-color);border-radius:8px;background:var(--input-bg);color:var(--text-primary);">
                    </div>
                    <div class="form-group">
                        <div class="input-icon"><i class="fas fa-money-bill"></i></div>
                        <input type="number" id="transfer-amount" placeholder="Montant" style="width:100%;padding:12px 12px 12px 44px;border:2px solid var(--border-color);border-radius:8px;background:var(--input-bg);color:var(--text-primary);">
                    </div>
                    <button class="btn btn-secondary btn-full" onclick="processTransfer()">
                        <i class="fas fa-paper-plane"></i> Envoyer
                    </button>
                </div>
            </div>
            
            <!-- Transaction History -->
            <div class="card mt-2">
                <div class="card-header">
                    <h3><i class="fas fa-history" style="color:var(--gray-600);"></i> Historique</h3>
                    <button class="btn btn-sm btn-ghost" onclick="showToast('info','Export','Export PDF disponible')">Exporter</button>
                </div>
                <div class="card-body">
                    <div class="transaction-list">
                        ${transactions.sort((a, b) => new Date(b.date) - new Date(a.date)).map(tx => `
                            <div class="transaction-item">
                                <div class="transaction-icon ${tx.type}">
                                    <i class="fas ${tx.type === 'credit' ? 'fa-arrow-down' : tx.type === 'debit' ? 'fa-arrow-up' : 'fa-exchange-alt'}"></i>
                                </div>
                                <div class="transaction-info">
                                    <h4>${tx.description}</h4>
                                    <p>${formatDate(tx.date)}</p>
                                </div>
                                <span class="transaction-amount ${tx.type === 'credit' ? 'positive' : 'negative'}">
                                    ${tx.type === 'credit' ? '+' : '-'}${formatCurrency(tx.amount)}
                                </span>
                            </div>
                        `).join('')}
                        ${transactions.length === 0 ? '<p style="text-align:center;color:var(--text-secondary);padding:16px;">Aucune transaction</p>' : ''}
                    </div>
                </div>
            </div>
        </div>
    `;
}

function initVirtualCard() {
    // Virtual card initialized
}

function toggleCardVisibility() {
    cardVisible = !cardVisible;
    navigateTo('virtual-card');
}

function pinNext(input, index) {
    if (input.value.length === 1 && index < 3) {
        document.getElementById(`pin-${index + 1}`).focus();
    }
}

function changeCardPIN() {
    const pins = [];
    for (let i = 0; i < 4; i++) {
        pins.push(document.getElementById(`pin-${i}`)?.value);
    }
    
    if (pins.some(p => !p || isNaN(p))) {
        showToast('error', 'Erreur', 'Veuillez entrer 4 chiffres');
        return;
    }
    
    const cards = Storage.get('virtual_cards', []);
    const card = cards.find(c => c.userId === currentUser.id);
    if (card) {
        card.pin = pins.join('');
        Storage.set('virtual_cards', cards);
        showToast('success', 'PIN modifié', 'Votre code PIN a été mis à jour');
    }
}

let selectedRechargeAmount = 0;

function selectRecharge(el, amount) {
    document.querySelectorAll('.recharge-amount').forEach(a => a.classList.remove('selected'));
    el.classList.add('selected');
    
    const customDiv = document.getElementById('custom-recharge');
    
    if (amount === 'custom') {
        customDiv.style.display = 'block';
        selectedRechargeAmount = 0;
    } else {
        customDiv.style.display = 'none';
        selectedRechargeAmount = amount;
    }
}

function processRecharge() {
    let amount = selectedRechargeAmount;
    if (!amount) {
        const custom = document.getElementById('custom-amount');
        amount = parseInt(custom?.value);
    }
    
    if (!amount || amount <= 0) {
        showToast('error', 'Erreur', 'Veuillez sélectionner un montant');
        return;
    }
    
    showModal('Confirmer la recharge', `
        <div style="text-align:center;">
            <i class="fas fa-credit-card" style="font-size:48px;color:var(--z-orange);margin-bottom:16px;"></i>
            <h3>Recharge de ${formatCurrency(amount)}</h3>
            <p style="color:var(--text-secondary);margin-top:8px;">Paiement sécurisé via Stripe</p>
            <div style="margin-top:16px;padding:16px;background:var(--input-bg);border-radius:8px;">
                <p style="font-size:13px;color:var(--text-secondary);">Carte: •••• •••• •••• 4242</p>
                <p style="font-size:13px;color:var(--text-secondary);">Exp: 12/28 · CVC: •••</p>
            </div>
        </div>
    `, `
        <button class="btn btn-ghost" onclick="closeModal()">Annuler</button>
        <button class="btn btn-primary" onclick="confirmRecharge(${amount})">
            <i class="fas fa-lock"></i> Payer ${formatCurrency(amount)}
        </button>
    `);
}

function confirmRecharge(amount) {
    const cards = Storage.get('virtual_cards', []);
    const card = cards.find(c => c.userId === currentUser.id);
    if (card) {
        card.balance += amount;
        Storage.set('virtual_cards', cards);
        
        // Add transaction
        const transactions = Storage.get('transactions', []);
        transactions.push({
            id: generateId(),
            userId: currentUser.id,
            type: 'credit',
            amount,
            description: 'Recharge carte virtuelle via Stripe',
            date: new Date().toISOString()
        });
        Storage.set('transactions', transactions);
        
        addNotification(currentUser.id, 'payment', 'Recharge effectuée', 
            `${formatCurrency(amount)} ajoutés à votre carte virtuelle`);
    }
    
    closeModal();
    showToast('success', 'Recharge réussie !', `${formatCurrency(amount)} ajoutés à votre solde`);
    navigateTo('virtual-card');
}

function processTransfer() {
    const recipient = document.getElementById('transfer-recipient')?.value?.trim();
    const amount = parseInt(document.getElementById('transfer-amount')?.value);
    
    if (!recipient || !amount || amount <= 0) {
        showToast('error', 'Erreur', 'Veuillez remplir tous les champs');
        return;
    }
    
    const cards = Storage.get('virtual_cards', []);
    const myCard = cards.find(c => c.userId === currentUser.id);
    
    if (!myCard || myCard.balance < amount) {
        showToast('error', 'Solde insuffisant', 'Votre solde est insuffisant pour ce transfert');
        return;
    }
    
    // Find recipient
    const users = Storage.get('users', []);
    const recipientUser = users.find(u => 
        u.name.toLowerCase().includes(recipient.toLowerCase()) || u.phone === recipient
    );
    
    if (!recipientUser) {
        showToast('error', 'Destinataire non trouvé', 'Aucun utilisateur trouvé avec ces informations');
        return;
    }
    
    if (recipientUser.id === currentUser.id) {
        showToast('error', 'Erreur', 'Vous ne pouvez pas vous transférer de l\'argent');
        return;
    }
    
    showModal('Confirmer le transfert', `
        <div style="text-align:center;">
            <i class="fas fa-paper-plane" style="font-size:48px;color:var(--z-blue);margin-bottom:16px;"></i>
            <h3>Transfert de ${formatCurrency(amount)}</h3>
            <p style="margin-top:8px;">Vers: <strong>${recipientUser.name}</strong></p>
        </div>
    `, `
        <button class="btn btn-ghost" onclick="closeModal()">Annuler</button>
        <button class="btn btn-primary" onclick="confirmTransfer('${recipientUser.id}', ${amount})">
            <i class="fas fa-check"></i> Confirmer
        </button>
    `);
}

function confirmTransfer(recipientId, amount) {
    const cards = Storage.get('virtual_cards', []);
    const myCard = cards.find(c => c.userId === currentUser.id);
    const recipientCard = cards.find(c => c.userId === recipientId);
    const users = Storage.get('users', []);
    const recipient = users.find(u => u.id === recipientId);
    
    if (myCard) {
        myCard.balance -= amount;
        if (recipientCard) recipientCard.balance += amount;
        Storage.set('virtual_cards', cards);
        
        const transactions = Storage.get('transactions', []);
        transactions.push({
            id: generateId(),
            userId: currentUser.id,
            type: 'transfer',
            amount,
            description: `Transfert vers ${recipient?.name || 'Utilisateur'}`,
            date: new Date().toISOString()
        });
        if (recipientCard) {
            transactions.push({
                id: generateId(),
                userId: recipientId,
                type: 'credit',
                amount,
                description: `Transfert reçu de ${currentUser.name}`,
                date: new Date().toISOString()
            });
        }
        Storage.set('transactions', transactions);
        
        addNotification(currentUser.id, 'payment', 'Transfert envoyé', 
            `${formatCurrency(amount)} envoyés à ${recipient?.name}`);
        addNotification(recipientId, 'payment', 'Transfert reçu', 
            `${formatCurrency(amount)} reçus de ${currentUser.name}`);
    }
    
    closeModal();
    showToast('success', 'Transfert effectué !', `${formatCurrency(amount)} envoyés à ${recipient?.name}`);
    navigateTo('virtual-card');
}
