/* ==========================================
   ZEEMARKET V1.0.0 - Delivery Persons Module
   ========================================== */

function renderDeliveryPersons() {
    const deliveryPersons = Storage.get('delivery_persons', []).filter(dp => dp.userId === currentUser.id);
    const isFree = currentUser.subscription === 'free';
    const maxDP = isFree ? 5 : Infinity;
    
    return `
        <div style="max-width:900px;margin:0 auto;">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:24px;">
                <div>
                    <h1 style="font-size:24px;font-weight:800;">🚚 Mes Livreurs</h1>
                    <p style="color:var(--text-secondary);">
                        ${deliveryPersons.length}/${isFree ? '5' : '∞'} livreurs enregistrés
                        ${isFree ? ' <span class="badge badge-free">Gratuit: max 5</span>' : ' <span class="badge badge-premium">Illimité</span>'}
                    </p>
                </div>
                <button class="btn btn-primary" onclick="${deliveryPersons.length >= maxDP && isFree ? "showToast('warning','Limite','Passez à Premium pour plus de livreurs');navigateTo('subscriptions')" : 'addDeliveryPerson()'}">
                    <i class="fas fa-plus"></i> Ajouter un livreur
                </button>
            </div>
            
            ${isFree ? `
                <div style="background:rgba(255,107,0,0.1);border:1px solid var(--z-orange);border-radius:8px;padding:12px 16px;margin-bottom:16px;display:flex;align-items:center;gap:12px;">
                    <i class="fas fa-info-circle" style="color:var(--z-orange);font-size:20px;"></i>
                    <div>
                        <p style="font-size:14px;font-weight:600;">Plan Gratuit</p>
                        <p style="font-size:12px;color:var(--text-secondary);">Vous pouvez enregistrer jusqu'à 5 livreurs. Passez à Premium pour un nombre illimité.</p>
                    </div>
                </div>
            ` : ''}
            
            <div class="delivery-persons-grid">
                ${deliveryPersons.map(dp => `
                    <div class="dp-card">
                        <img src="${generateAvatar(dp.name, 80)}" alt="">
                        <h4>${dp.name}</h4>
                        <p>${dp.phone} · ${dp.vehicle}</p>
                        <div style="display:flex;align-items:center;justify-content:center;gap:4px;margin-bottom:12px;">
                            <span style="color:#FFD700;">${'⭐'.repeat(Math.floor(dp.rating))}</span>
                            <span style="font-size:13px;color:var(--text-secondary);">${dp.rating}</span>
                        </div>
                        <span class="badge ${dp.status === 'available' ? 'badge-success' : 'badge-danger'}">
                            ${dp.status === 'available' ? 'Disponible' : 'Occupé'}
                        </span>
                        <div style="display:flex;gap:8px;margin-top:12px;justify-content:center;">
                            <button class="btn btn-sm btn-ghost" onclick="showToast('info','Appel','Appel livreur')">
                                <i class="fas fa-phone" style="color:var(--success);"></i>
                            </button>
                            <button class="btn btn-sm btn-ghost" onclick="editDeliveryPerson('${dp.id}')">
                                <i class="fas fa-edit" style="color:var(--z-blue);"></i>
                            </button>
                            <button class="btn btn-sm btn-ghost" onclick="deleteDeliveryPerson('${dp.id}')">
                                <i class="fas fa-trash" style="color:var(--danger);"></i>
                            </button>
                        </div>
                    </div>
                `).join('')}
                
                ${deliveryPersons.length === 0 ? `
                    <div class="empty-state" style="grid-column:1/-1;padding:48px;">
                        <i class="fas fa-users"></i>
                        <h3>Aucun livreur enregistré</h3>
                        <p>Ajoutez vos livreurs pour gérer vos livraisons</p>
                    </div>
                ` : ''}
            </div>
        </div>
    `;
}

function addDeliveryPerson() {
    showModal('Ajouter un livreur', `
        <div class="form-group">
            <div class="input-icon"><i class="fas fa-user"></i></div>
            <input type="text" id="dp-name" placeholder="Nom complet" required style="width:100%;padding:12px 12px 12px 44px;border:2px solid var(--border-color);border-radius:8px;background:var(--input-bg);color:var(--text-primary);">
        </div>
        <div class="form-group">
            <div class="input-icon"><i class="fas fa-phone"></i></div>
            <input type="text" id="dp-phone" placeholder="Numéro de téléphone" required style="width:100%;padding:12px 12px 12px 44px;border:2px solid var(--border-color);border-radius:8px;background:var(--input-bg);color:var(--text-primary);">
        </div>
        <div class="form-group">
            <div class="input-icon"><i class="fas fa-motorcycle"></i></div>
            <select id="dp-vehicle" style="width:100%;padding:12px 12px 12px 44px;border:2px solid var(--border-color);border-radius:8px;background:var(--input-bg);color:var(--text-primary);">
                <option value="Moto">🏍️ Moto</option>
                <option value="Vélo">🚲 Vélo</option>
                <option value="Voiture">🚗 Voiture</option>
                <option value="Camion">🚛 Camion</option>
            </select>
        </div>
    `, `
        <button class="btn btn-ghost" onclick="closeModal()">Annuler</button>
        <button class="btn btn-primary" onclick="saveDeliveryPerson()"><i class="fas fa-plus"></i> Ajouter</button>
    `);
}

function saveDeliveryPerson() {
    const name = document.getElementById('dp-name')?.value?.trim();
    const phone = document.getElementById('dp-phone')?.value?.trim();
    const vehicle = document.getElementById('dp-vehicle')?.value;
    
    if (!name || !phone) {
        showToast('error', 'Erreur', 'Veuillez remplir tous les champs');
        return;
    }
    
    const persons = Storage.get('delivery_persons', []);
    persons.push({
        id: generateId(),
        userId: currentUser.id,
        name,
        phone,
        vehicle,
        status: 'available',
        rating: 4.0 + Math.random() * 1
    });
    Storage.set('delivery_persons', persons);
    
    closeModal();
    showToast('success', 'Livreur ajouté !', `${name} a été ajouté à votre liste`);
    navigateTo('delivery-persons');
}

function editDeliveryPerson(dpId) {
    const persons = Storage.get('delivery_persons', []);
    const dp = persons.find(p => p.id === dpId);
    if (!dp) return;
    
    showModal('Modifier le livreur', `
        <div class="form-group">
            <div class="input-icon"><i class="fas fa-user"></i></div>
            <input type="text" id="dp-edit-name" value="${dp.name}" style="width:100%;padding:12px 12px 12px 44px;border:2px solid var(--border-color);border-radius:8px;background:var(--input-bg);color:var(--text-primary);">
        </div>
        <div class="form-group">
            <div class="input-icon"><i class="fas fa-phone"></i></div>
            <input type="text" id="dp-edit-phone" value="${dp.phone}" style="width:100%;padding:12px 12px 12px 44px;border:2px solid var(--border-color);border-radius:8px;background:var(--input-bg);color:var(--text-primary);">
        </div>
        <div class="form-group">
            <div class="input-icon"><i class="fas fa-motorcycle"></i></div>
            <select id="dp-edit-vehicle" style="width:100%;padding:12px 12px 12px 44px;border:2px solid var(--border-color);border-radius:8px;background:var(--input-bg);color:var(--text-primary);">
                <option value="Moto" ${dp.vehicle === 'Moto' ? 'selected' : ''}>🏍️ Moto</option>
                <option value="Vélo" ${dp.vehicle === 'Vélo' ? 'selected' : ''}>🚲 Vélo</option>
                <option value="Voiture" ${dp.vehicle === 'Voiture' ? 'selected' : ''}>🚗 Voiture</option>
                <option value="Camion" ${dp.vehicle === 'Camion' ? 'selected' : ''}>🚛 Camion</option>
            </select>
        </div>
    `, `
        <button class="btn btn-ghost" onclick="closeModal()">Annuler</button>
        <button class="btn btn-primary" onclick="updateDeliveryPerson('${dpId}')"><i class="fas fa-save"></i> Enregistrer</button>
    `);
}

function updateDeliveryPerson(dpId) {
    const persons = Storage.get('delivery_persons', []);
    const dp = persons.find(p => p.id === dpId);
    if (dp) {
        dp.name = document.getElementById('dp-edit-name')?.value?.trim() || dp.name;
        dp.phone = document.getElementById('dp-edit-phone')?.value?.trim() || dp.phone;
        dp.vehicle = document.getElementById('dp-edit-vehicle')?.value || dp.vehicle;
        Storage.set('delivery_persons', persons);
        closeModal();
        showToast('success', 'Livreur modifié', 'Les informations ont été mises à jour');
        navigateTo('delivery-persons');
    }
}

function deleteDeliveryPerson(dpId) {
    const persons = Storage.get('delivery_persons', []).filter(p => p.id !== dpId);
    Storage.set('delivery_persons', persons);
    showToast('success', 'Livreur supprimé', 'Le livreur a été retiré de votre liste');
    navigateTo('delivery-persons');
}
