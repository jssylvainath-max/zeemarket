/* ==========================================
   ZEEMARKET V1.0.0 - Authentication Module
   ========================================== */

let currentUser = null;

function showLogin() {
    document.getElementById('login-form').style.display = 'block';
    document.getElementById('register-form').style.display = 'none';
}

function showRegister() {
    document.getElementById('login-form').style.display = 'none';
    document.getElementById('register-form').style.display = 'block';
    populateCountrySelect('reg-country');
}

function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;
    const rememberMe = document.getElementById('remember-me').checked;
    
    const users = Storage.get('users', []);
    const user = users.find(u => 
        (u.email === email || u.phone === email) && u.password === password
    );
    
    if (!user) {
        showToast('error', 'Erreur de connexion', 'Email/téléphone ou mot de passe incorrect');
        return false;
    }
    
    currentUser = user;
    Storage.set('current_user_id', user.id);
    if (rememberMe) {
        Storage.set('remember_user', true);
    }
    
    showToast('success', 'Bienvenue !', `Bon retour, ${user.name} !`);
    
    setTimeout(() => {
        showApp();
    }, 500);
    
    return false;
}

function handleRegister(e) {
    e.preventDefault();
    const name = document.getElementById('reg-name').value.trim();
    const phone = document.getElementById('reg-phone').value.trim();
    const password = document.getElementById('reg-password').value;
    const country = document.getElementById('reg-country').value;
    const userType = document.querySelector('input[name="user-type"]:checked').value;
    const newsletter = document.getElementById('newsletter').checked;
    
    if (password.length < 6 || password.length > 12) {
        showToast('error', 'Erreur', 'Le mot de passe doit contenir entre 6 et 12 caractères');
        return false;
    }
    
    const users = Storage.get('users', []);
    
    if (users.find(u => u.phone === phone || u.name === name)) {
        showToast('error', 'Erreur', 'Ce nom ou téléphone est déjà utilisé');
        return false;
    }
    
    const newUser = {
        id: generateId(),
        name,
        email: '',
        phone,
        password,
        country,
        role: 'user',
        type: userType,
        subscription: 'free',
        subscriptionEnd: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString(),
        avatar: null,
        cover: null,
        createdAt: new Date().toISOString(),
        newsletter
    };
    
    users.push(newUser);
    Storage.set('users', users);
    
    // Create virtual card
    const cards = Storage.get('virtual_cards', []);
    cards.push({
        id: generateId(),
        userId: newUser.id,
        number: `4532 •••• •••• ${Math.floor(1000 + Math.random() * 9000)}`,
        balance: 0,
        pin: '1234',
        type: 'visa'
    });
    Storage.set('virtual_cards', cards);
    
    currentUser = newUser;
    Storage.set('current_user_id', newUser.id);
    
    showToast('success', 'Inscription réussie !', 'Bienvenue sur ZEEMARKET ! Votre compte a été créé.');
    
    setTimeout(() => {
        showApp();
    }, 500);
    
    return false;
}

function handleLogout() {
    currentUser = null;
    Storage.remove('current_user_id');
    Storage.remove('remember_user');
    
    document.getElementById('app-container').style.display = 'none';
    document.getElementById('auth-container').style.display = 'block';
    
    showToast('info', 'Déconnexion', 'À bientôt sur ZEEMARKET !');
}

function checkAuth() {
    const userId = Storage.get('current_user_id');
    if (userId) {
        const users = Storage.get('users', []);
        currentUser = users.find(u => u.id === userId);
        if (currentUser) {
            return true;
        }
    }
    return false;
}

function showApp() {
    document.getElementById('auth-container').style.display = 'none';
    document.getElementById('app-container').style.display = 'block';
    
    // Update UI with user info
    updateUserUI();
    
    // Show admin link if admin
    if (currentUser.role === 'admin') {
        document.getElementById('admin-link').style.display = 'flex';
    }
    
    // Navigate to feed
    navigateTo('feed');
}

function updateUserUI() {
    const avatar = currentUser.avatar || generateAvatar(currentUser.name);
    
    document.getElementById('nav-avatar').src = avatar;
    document.getElementById('nav-username').textContent = currentUser.name.split(' ')[0];
    document.getElementById('sidebar-avatar').src = avatar;
    document.getElementById('sidebar-name').textContent = currentUser.name;
    
    // Subscription badge
    const subBadge = document.getElementById('sidebar-sub-badge');
    const subs = { free: 'Gratuit', premium: 'Premium', gold: 'Gold' };
    const classes = { free: 'badge-free', premium: 'badge-premium', gold: 'badge-gold' };
    subBadge.textContent = subs[currentUser.subscription] || 'Gratuit';
    subBadge.className = `sidebar-badge ${classes[currentUser.subscription] || 'badge-free'}`;
    
    // Update notifications count
    updateNotificationBadge();
}

function updateNotificationBadge() {
    const notifications = Storage.get('notifications', []);
    const unread = notifications.filter(n => n.userId === currentUser.id && !n.read).length;
    document.getElementById('notif-badge').textContent = unread;
    document.getElementById('notif-badge').style.display = unread > 0 ? 'block' : 'none';
}
