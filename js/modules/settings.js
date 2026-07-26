/* ==========================================
   ZEEMARKET V1.0.0 - Settings Module
   ========================================== */

function renderSettings() {
    const theme = Storage.get('theme', 'light');
    const country = getCountryByCode(currentUser.country);
    
    return `
        <div class="settings-container">
            <h1 style="font-size:24px;font-weight:800;margin-bottom:24px;">⚙️ Paramètres</h1>
            
            <!-- Profile Settings -->
            <div class="settings-section">
                <h3><i class="fas fa-user" style="color:var(--z-orange);"></i> Profil</h3>
                <div class="form-group">
                    <label style="font-size:13px;font-weight:600;display:block;margin-bottom:4px;">Nom</label>
                    <input type="text" value="${currentUser.name}" id="settings-name" style="width:100%;padding:10px 12px;border:2px solid var(--border-color);border-radius:8px;background:var(--input-bg);color:var(--text-primary);">
                </div>
                <div class="form-group">
                    <label style="font-size:13px;font-weight:600;display:block;margin-bottom:4px;">Téléphone</label>
                    <input type="text" value="${currentUser.phone}" id="settings-phone" style="width:100%;padding:10px 12px;border:2px solid var(--border-color);border-radius:8px;background:var(--input-bg);color:var(--text-primary);">
                </div>
                <div class="form-group">
                    <label style="font-size:13px;font-weight:600;display:block;margin-bottom:4px;">Pays</label>
                    <select id="settings-country" style="width:100%;padding:10px 12px;border:2px solid var(--border-color);border-radius:8px;background:var(--input-bg);color:var(--text-primary);">
                        ${COUNTRIES.map(c => `<option value="${c.code}" ${c.code === currentUser.country ? 'selected' : ''}>${c.flag} ${c.name}</option>`).join('')}
                    </select>
                </div>
                <button class="btn btn-primary" onclick="saveProfileSettings()">
                    <i class="fas fa-save"></i> Enregistrer
                </button>
            </div>
            
            <!-- Appearance -->
            <div class="settings-section">
                <h3><i class="fas fa-palette" style="color:var(--z-blue);"></i> Apparence</h3>
                <div class="setting-item">
                    <div class="setting-item-info">
                        <h4>Mode sombre</h4>
                        <p>Basculer entre le thème clair et sombre</p>
                    </div>
                    <div class="toggle-switch ${theme === 'dark' ? 'active' : ''}" onclick="toggleTheme();this.classList.toggle('active')"></div>
                </div>
            </div>
            
            <!-- Notifications -->
            <div class="settings-section">
                <h3><i class="fas fa-bell" style="color:var(--success);"></i> Notifications</h3>
                <div class="setting-item">
                    <div class="setting-item-info">
                        <h4>Notifications push</h4>
                        <p>Recevoir des notifications</p>
                    </div>
                    <div class="toggle-switch active" onclick="this.classList.toggle('active')"></div>
                </div>
                <div class="setting-item">
                    <div class="setting-item-info">
                        <h4>Notifications email</h4>
                        <p>Recevoir des emails</p>
                    </div>
                    <div class="toggle-switch active" onclick="this.classList.toggle('active')"></div>
                </div>
                <div class="setting-item">
                    <div class="setting-item-info">
                        <h4>Newsletter</h4>
                        <p>Recevoir la newsletter ZEEMARKET</p>
                    </div>
                    <div class="toggle-switch ${currentUser.newsletter ? 'active' : ''}" onclick="this.classList.toggle('active')"></div>
                </div>
            </div>
            
            <!-- Security -->
            <div class="settings-section">
                <h3><i class="fas fa-shield-alt" style="color:var(--danger);"></i> Sécurité</h3>
                <div class="form-group">
                    <label style="font-size:13px;font-weight:600;display:block;margin-bottom:4px;">Mot de passe actuel</label>
                    <input type="password" placeholder="••••••" style="width:100%;padding:10px 12px;border:2px solid var(--border-color);border-radius:8px;background:var(--input-bg);color:var(--text-primary);">
                </div>
                <div class="form-group">
                    <label style="font-size:13px;font-weight:600;display:block;margin-bottom:4px;">Nouveau mot de passe</label>
                    <input type="password" placeholder="12 caractères max" maxlength="12" style="width:100%;padding:10px 12px;border:2px solid var(--border-color);border-radius:8px;background:var(--input-bg);color:var(--text-primary);">
                </div>
                <button class="btn btn-outline" onclick="showToast('success','Mot de passe','Mot de passe mis à jour')">
                    <i class="fas fa-key"></i> Changer le mot de passe
                </button>
            </div>
            
            <!-- Language -->
            <div class="settings-section">
                <h3><i class="fas fa-globe" style="color:var(--info);"></i> Langue & Région</h3>
                <div class="form-group">
                    <label style="font-size:13px;font-weight:600;display:block;margin-bottom:4px;">Langue</label>
                    <select style="width:100%;padding:10px 12px;border:2px solid var(--border-color);border-radius:8px;background:var(--input-bg);color:var(--text-primary);">
                        <option selected>Français</option>
                        <option>English</option>
                        <option>العربية</option>
                    </select>
                </div>
                <div class="form-group">
                    <label style="font-size:13px;font-weight:600;display:block;margin-bottom:4px;">Devise</label>
                    <select style="width:100%;padding:10px 12px;border:2px solid var(--border-color);border-radius:8px;background:var(--input-bg);color:var(--text-primary);">
                        ${COUNTRIES.slice(0, 20).map(c => `<option value="${c.currency}" ${c.code === currentUser.country ? 'selected' : ''}>${c.flag} ${c.currency} (${c.currencySymbol})</option>`).join('')}
                    </select>
                </div>
            </div>
            
            <!-- Danger Zone -->
            <div class="settings-section" style="border:2px solid var(--danger);">
                <h3 style="color:var(--danger);"><i class="fas fa-exclamation-triangle"></i> Zone dangereuse</h3>
                <div class="setting-item">
                    <div class="setting-item-info">
                        <h4>Supprimer le compte</h4>
                        <p>Cette action est irréversible</p>
                    </div>
                    <button class="btn btn-sm" style="background:var(--danger);color:white;" onclick="confirmDeleteAccount()">
                        Supprimer
                    </button>
                </div>
            </div>
        </div>
    `;
}

function saveProfileSettings() {
    const name = document.getElementById('settings-name')?.value?.trim();
    const phone = document.getElementById('settings-phone')?.value?.trim();
    const country = document.getElementById('settings-country')?.value;
    
    if (!name) {
        showToast('error', 'Erreur', 'Le nom est requis');
        return;
    }
    
    const users = Storage.get('users', []);
    const user = users.find(u => u.id === currentUser.id);
    if (user) {
        user.name = name;
        user.phone = phone;
        user.country = country;
        Storage.set('users', users);
        currentUser = user;
        updateUserUI();
        showToast('success', 'Profil mis à jour', 'Vos paramètres ont été sauvegardés');
    }
}

function confirmDeleteAccount() {
    showModal('Supprimer le compte', `
        <div style="text-align:center;">
            <i class="fas fa-exclamation-triangle" style="font-size:48px;color:var(--danger);margin-bottom:16px;"></i>
            <h3>Êtes-vous sûr ?</h3>
            <p style="color:var(--text-secondary);margin-top:8px;">Cette action est irréversible. Toutes vos données seront supprimées.</p>
        </div>
    `, `
        <button class="btn btn-ghost" onclick="closeModal()">Annuler</button>
        <button class="btn" style="background:var(--danger);color:white;" onclick="deleteAccount()">Supprimer définitivement</button>
    `);
}

function deleteAccount() {
    const users = Storage.get('users', []).filter(u => u.id !== currentUser.id);
    Storage.set('users', users);
    closeModal();
    handleLogout();
    showToast('info', 'Compte supprimé', 'Votre compte a été supprimé');
}
