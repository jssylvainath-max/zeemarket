/* ==========================================
   ZEEMARKET V1.0.0 - Storage Manager
   ========================================== */

const Storage = {
    prefix: 'zeemarket_',
    
    set(key, value) {
        try {
            localStorage.setItem(this.prefix + key, JSON.stringify(value));
        } catch(e) {
            console.warn('Storage full or unavailable');
        }
    },
    
    get(key, defaultValue = null) {
        try {
            const item = localStorage.getItem(this.prefix + key);
            return item ? JSON.parse(item) : defaultValue;
        } catch(e) {
            return defaultValue;
        }
    },
    
    remove(key) {
        localStorage.removeItem(this.prefix + key);
    },
    
    clear() {
        Object.keys(localStorage).forEach(key => {
            if (key.startsWith(this.prefix)) {
                localStorage.removeItem(key);
            }
        });
    },
    
    // Initialize default data
    initDefaults() {
        // Default admin
        if (!this.get('admin_initialized')) {
            this.set('users', [
                {
                    id: 'admin_001',
                    name: 'Administrateur ZEEMARKET',
                    email: 'admin@zeemarket.com',
                    password: 'Admin@2024!',
                    phone: '+225 00 000 0000',
                    country: 'CI',
                    role: 'admin',
                    type: 'seller',
                    subscription: 'gold',
                    avatar: null,
                    cover: null,
                    createdAt: new Date().toISOString(),
                    newsletter: true
                }
            ]);
            
            // Sample users
            const sampleUsers = [
                { id: 'user_001', name: 'Kouadio Jean', email: 'jean@test.com', password: 'Jean@2024!', phone: '+225 07 070 7070', country: 'CI', role: 'user', type: 'seller', subscription: 'premium' },
                { id: 'user_002', name: 'Fatou Diallo', email: 'fatou@test.com', password: 'Fatou@2024!', phone: '+225 05 050 5050', country: 'CI', role: 'user', type: 'buyer', subscription: 'free' },
                { id: 'user_003', name: 'Amadou Traoré', email: 'amadou@test.com', password: 'Amadou@2024!', phone: '+223 70 000 0000', country: 'ML', role: 'user', type: 'seller', subscription: 'gold' },
                { id: 'user_004', name: 'Awa Koné', email: 'awa@test.com', password: 'Awa@2024!', phone: '+225 01 010 1010', country: 'CI', role: 'user', type: 'buyer', subscription: 'premium' },
                { id: 'user_005', name: 'Ibrahim Sanogo', email: 'ibrahim@test.com', password: 'Ibrahim@2024!', phone: '+225 08 080 8080', country: 'CI', role: 'user', type: 'seller', subscription: 'free' }
            ];
            
            const users = this.get('users', []);
            users.push(...sampleUsers.map(u => ({
                ...u,
                avatar: null,
                cover: null,
                createdAt: new Date().toISOString(),
                newsletter: true
            })));
            this.set('users', users);
            
            // Sample products
            const sampleProducts = SAMPLE_PRODUCTS.map((p, i) => ({
                id: `prod_${i+1}`,
                ...p,
                sellerId: i % 3 === 0 ? 'user_001' : (i % 3 === 1 ? 'user_003' : 'user_005'),
                images: [getProductImage(i)],
                videos: [],
                description: `${p.name} - Produit de qualité disponible à la livraison immédiate. Négociation possible.`,
                stock: Math.floor(Math.random() * 50) + 1,
                negotiable: true,
                createdAt: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
                likes: Math.floor(Math.random() * 200),
                views: Math.floor(Math.random() * 1000)
            }));
            this.set('products', sampleProducts);
            
            // Sample feed posts
            const posts = [
                {
                    id: 'post_1',
                    userId: 'user_001',
                    type: 'text',
                    content: '🎉 Nouvelle collection disponible sur ma boutique ! Venez découvrir des produits incroyables à prix négociable. #ZEEMARKET #Shopping',
                    likes: 45,
                    comments: 12,
                    shares: 5,
                    createdAt: new Date(Date.now() - 3600000).toISOString()
                },
                {
                    id: 'post_2',
                    userId: 'user_003',
                    type: 'product',
                    productId: 'prod_1',
                    content: '🔥 Flash Deal ! iPhone 15 Pro Max à prix exceptionnel. Négociez maintenant !',
                    likes: 120,
                    comments: 34,
                    shares: 18,
                    createdAt: new Date(Date.now() - 7200000).toISOString()
                },
                {
                    id: 'post_3',
                    userId: 'user_004',
                    type: 'text',
                    content: 'Merci ZEEMARKET pour la livraison rapide ! Le livreur était très professionnel. Je recommande cette plateforme à 100% 🙌✨',
                    likes: 89,
                    comments: 23,
                    shares: 8,
                    createdAt: new Date(Date.now() - 14400000).toISOString()
                },
                {
                    id: 'post_4',
                    userId: 'user_005',
                    type: 'product',
                    productId: 'prod_6',
                    content: 'Collection de robes traditionnelles wax disponibles ! Négociation ouverte 💃🏾',
                    likes: 67,
                    comments: 15,
                    shares: 11,
                    createdAt: new Date(Date.now() - 21600000).toISOString()
                }
            ];
            this.set('posts', posts);
            
            // Virtual cards
            const cards = [
                { id: 'card_1', userId: 'user_001', number: '4532 •••• •••• 7821', balance: 150000, pin: '1234', type: 'visa' },
                { id: 'card_2', userId: 'user_002', number: '5412 •••• •••• 3456', balance: 50000, pin: '5678', type: 'mastercard' },
                { id: 'card_3', userId: 'user_003', number: '4532 •••• •••• 9012', balance: 500000, pin: '9012', type: 'visa' },
                { id: 'card_admin', userId: 'admin_001', number: '4532 •••• •••• 0001', balance: 10000000, pin: '0000', type: 'visa' }
            ];
            this.set('virtual_cards', cards);
            
            // Negotiations
            const negotiations = [
                {
                    id: 'nego_1',
                    productId: 'prod_1',
                    buyerId: 'user_002',
                    sellerId: 'user_001',
                    messages: [
                        { id: 'm1', senderId: 'user_002', type: 'text', content: 'Bonjour, le prix est-il négociable?', time: new Date(Date.now() - 3600000).toISOString() },
                        { id: 'm2', senderId: 'user_001', type: 'text', content: 'Oui bien sûr ! Quel est votre budget?', time: new Date(Date.now() - 3000000).toISOString() },
                        { id: 'm3', senderId: 'user_002', type: 'price', content: '650000', time: new Date(Date.now() - 2400000).toISOString() },
                        { id: 'm4', senderId: 'user_001', type: 'text', content: 'Je peux accepter 700000, c\'est mon dernier prix', time: new Date(Date.now() - 1800000).toISOString() }
                    ],
                    status: 'active',
                    createdAt: new Date(Date.now() - 3600000).toISOString()
                }
            ];
            this.set('negotiations', negotiations);
            
            // Deliveries
            const deliveries = [
                {
                    id: 'del_1',
                    orderId: 'ord_1',
                    productId: 'prod_1',
                    buyerId: 'user_002',
                    sellerId: 'user_001',
                    deliveryPersonId: 'dp_1',
                    status: 'in_transit',
                    origin: { lat: 5.3600, lng: -4.0083, name: 'Abidjan, Cocody' },
                    destination: { lat: 5.3400, lng: -3.9900, name: 'Abidjan, Plateau' },
                    currentLocation: { lat: 5.3500, lng: -3.9990 },
                    eta: '25 min',
                    steps: [
                        { status: 'ordered', label: 'Commande confirmée', time: new Date(Date.now() - 7200000).toISOString(), done: true },
                        { status: 'picked', label: 'Colis récupéré', time: new Date(Date.now() - 5400000).toISOString(), done: true },
                        { status: 'in_transit', label: 'En cours de livraison', time: new Date(Date.now() - 1800000).toISOString(), done: false, current: true },
                        { status: 'delivered', label: 'Livré', time: null, done: false }
                    ],
                    createdAt: new Date(Date.now() - 7200000).toISOString()
                }
            ];
            this.set('deliveries', deliveries);
            
            // Delivery persons
            const deliveryPersons = [
                { id: 'dp_1', userId: 'user_001', name: 'Moussa Camara', phone: '+225 07 123 4567', vehicle: 'Moto', status: 'available', rating: 4.8 },
                { id: 'dp_2', userId: 'user_001', name: 'Sékou Bamba', phone: '+225 05 987 6543', vehicle: 'Vélo', status: 'available', rating: 4.5 },
                { id: 'dp_3', userId: 'user_003', name: 'Drissa Touré', phone: '+223 70 111 2222', vehicle: 'Moto', status: 'busy', rating: 4.9 }
            ];
            this.set('delivery_persons', deliveryPersons);
            
            // Transactions
            const transactions = [
                { id: 'tx_1', userId: 'user_001', type: 'credit', amount: 500000, description: 'Recharge carte virtuelle', date: new Date(Date.now() - 86400000).toISOString() },
                { id: 'tx_2', userId: 'user_001', type: 'debit', amount: 75000, description: 'Achat: Nike Air Max 90', date: new Date(Date.now() - 43200000).toISOString() },
                { id: 'tx_3', userId: 'user_001', type: 'transfer', amount: 25000, description: 'Transfert vers Fatou Diallo', date: new Date(Date.now() - 21600000).toISOString() }
            ];
            this.set('transactions', transactions);
            
            // Notifications
            const notifications = [
                { id: 'notif_1', userId: 'user_002', type: 'negotiation', title: 'Nouvelle offre', message: 'Le vendeur a accepté votre prix de 700000 FCFA', read: false, createdAt: new Date(Date.now() - 1800000).toISOString() },
                { id: 'notif_2', userId: 'user_002', type: 'delivery', title: 'Livraison en cours', message: 'Votre colis est en route ! ETA: 25 minutes', read: false, createdAt: new Date(Date.now() - 900000).toISOString() },
                { id: 'notif_3', userId: 'user_001', type: 'sale', title: 'Nouvelle vente', message: 'Votre produit a été acheté par Fatou Diallo', read: true, createdAt: new Date(Date.now() - 7200000).toISOString() },
                { id: 'notif_4', userId: 'user_001', type: 'payment', title: 'Paiement reçu', message: '700000 FCFA reçus pour la vente iPhone 15 Pro Max', read: true, createdAt: new Date(Date.now() - 7000000).toISOString() }
            ];
            this.set('notifications', notifications);
            
            // Messenger conversations
            const conversations = [
                {
                    id: 'conv_1',
                    participants: ['user_001', 'user_002'],
                    messages: [
                        { id: 'cm1', senderId: 'user_002', content: 'Bonjour ! Je suis intéressée par votre iPhone', time: new Date(Date.now() - 5400000).toISOString() },
                        { id: 'cm2', senderId: 'user_001', content: 'Bien sûr ! Il est encore disponible. Vous voulez négocier?', time: new Date(Date.now() - 5000000).toISOString() },
                        { id: 'cm3', senderId: 'user_002', content: 'Oui, est-ce que 650000 ça vous irait?', time: new Date(Date.now() - 4800000).toISOString() }
                    ],
                    lastMessage: new Date(Date.now() - 4800000).toISOString()
                },
                {
                    id: 'conv_2',
                    participants: ['user_001', 'user_004'],
                    messages: [
                        { id: 'cm4', senderId: 'user_004', content: 'Merci pour la livraison rapide ! 🙌', time: new Date(Date.now() - 86400000).toISOString() },
                        { id: 'cm5', senderId: 'user_001', content: 'Merci à vous ! N\'hésitez pas à laisser un avis 😊', time: new Date(Date.now() - 82800000).toISOString() }
                    ],
                    lastMessage: new Date(Date.now() - 82800000).toISOString()
                }
            ];
            this.set('conversations', conversations);
            
            // Orders
            const orders = [
                {
                    id: 'ord_1',
                    buyerId: 'user_002',
                    sellerId: 'user_001',
                    productId: 'prod_1',
                    negotiatedPrice: 700000,
                    status: 'in_delivery',
                    deliveryId: 'del_1',
                    createdAt: new Date(Date.now() - 7200000).toISOString()
                }
            ];
            this.set('orders', orders);
            
            this.set('admin_initialized', true);
        }
    }
};
