/* ==========================================
   ZEEMARKET V1.0.0 - AI Agent Module
   ========================================== */

let aiConversation = [];

function renderAIAgent() {
    const isPremium = currentUser.subscription === 'premium' || currentUser.subscription === 'gold';
    
    return `
        <div class="ai-container">
            <div class="ai-chat">
                <div class="ai-chat-header">
                    <div class="ai-avatar"><i class="fas fa-robot"></i></div>
                    <div class="flex-1">
                        <h4 style="font-weight:700;">Assistant IA ZEEMARKET</h4>
                        <p style="font-size:12px;color:var(--success);">● En ligne</p>
                    </div>
                    <button class="btn-icon" onclick="clearAIChat()" title="Nouvelle conversation">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
                
                <div class="ai-chat-messages" id="ai-messages">
                    <div class="ai-bubble">
                        <div class="ai-bubble-avatar"><i class="fas fa-robot"></i></div>
                        <div class="ai-bubble-content">
                            👋 Bonjour ${currentUser.name} ! Je suis votre assistant IA personnel sur ZEEMARKET. 
                            Comment puis-je vous aider aujourd'hui ?<br><br>
                            Je peux vous aider à :
                            <ul style="margin:8px 0;padding-left:20px;">
                                <li>🔍 Rechercher des produits</li>
                                <li>💡 Conseiller sur les achats</li>
                                <li>📊 Analyser les tendances</li>
                                <li>🤝 Aider dans vos négociations</li>
                                ${isPremium ? '<li>🎯 Recommandations personnalisées</li>' : ''}
                                ${currentUser.subscription === 'gold' ? '<li>🤝 Trouver des partenaires</li>' : ''}
                            </ul>
                        </div>
                    </div>
                    ${aiConversation.map(msg => `
                        <div class="ai-bubble" style="${msg.role === 'user' ? 'align-self:flex-end;flex-direction:row-reverse;' : ''}">
                            <div class="ai-bubble-avatar" style="${msg.role === 'user' ? 'background:var(--z-blue);' : ''}">
                                <i class="fas ${msg.role === 'user' ? 'fa-user' : 'fa-robot'}"></i>
                            </div>
                            <div class="ai-bubble-content" style="${msg.role === 'user' ? 'background:var(--z-blue);color:white;border-radius:16px 16px 4px 16px;' : ''}">
                                ${msg.content}
                            </div>
                        </div>
                    `).join('')}
                </div>
                
                <div class="ai-suggestions" id="ai-suggestions">
                    <button class="ai-suggestion-chip" onclick="askAI('Quels sont les produits les plus populaires ?')">🔥 Produits populaires</button>
                    <button class="ai-suggestion-chip" onclick="askAI('Aide-moi à négocier un prix')">🤝 Aide négociation</button>
                    <button class="ai-suggestion-chip" onclick="askAI('Conseille-moi pour acheter un téléphone')">📱 Conseil achat</button>
                    <button class="ai-suggestion-chip" onclick="askAI('Quelles sont les tendances du moment ?')">📊 Tendances</button>
                    ${currentUser.subscription === 'gold' ? `
                        <button class="ai-suggestion-chip" onclick="askAI('Trouve-moi des partenaires pour mes produits')">🤝 Partenaires</button>
                    ` : ''}
                </div>
                
                <div class="ai-input-area">
                    <button class="btn-icon" onclick="showToast('info','Image','Envoi d\'image à l\'IA')">
                        <i class="fas fa-image"></i>
                    </button>
                    <input type="text" id="ai-input" placeholder="Posez votre question à l'IA..." 
                           onkeypress="if(event.key==='Enter')sendAIMessage()">
                    <button class="btn-icon" onclick="showToast('info','Vocal','Message vocal IA')">
                        <i class="fas fa-microphone"></i>
                    </button>
                    <button class="btn-icon" style="background:var(--z-orange);color:white;" onclick="sendAIMessage()">
                        <i class="fas fa-paper-plane"></i>
                    </button>
                </div>
            </div>
            
            <div class="ai-config-panel">
                <div class="ai-config-header">
                    <div class="ai-config-avatar">
                        <i class="fas fa-robot"></i>
                        <button class="edit-avatar"><i class="fas fa-camera"></i></button>
                    </div>
                    <h3>Configuration IA</h3>
                    <p style="font-size:12px;color:var(--text-secondary);">Personnalisez votre agent</p>
                </div>
                <div class="ai-config-body">
                    <div class="form-group">
                        <label style="font-size:13px;font-weight:600;display:block;margin-bottom:8px;">Nom de l'agent</label>
                        <input type="text" value="ZeeBot" style="width:100%;padding:10px 12px;border:2px solid var(--border-color);border-radius:8px;background:var(--input-bg);color:var(--text-primary);">
                    </div>
                    <div class="form-group">
                        <label style="font-size:13px;font-weight:600;display:block;margin-bottom:8px;">Style de réponse</label>
                        <select style="width:100%;padding:10px 12px;border:2px solid var(--border-color);border-radius:8px;background:var(--input-bg);color:var(--text-primary);">
                            <option>Professionnel</option>
                            <option>Amical</option>
                            <option>Concise</option>
                            <option>Détaillée</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label style="font-size:13px;font-weight:600;display:block;margin-bottom:8px;">Langue</label>
                        <select style="width:100%;padding:10px 12px;border:2px solid var(--border-color);border-radius:8px;background:var(--input-bg);color:var(--text-primary);">
                            <option>Français</option>
                            <option>English</option>
                            <option>العربية</option>
                        </select>
                    </div>
                    
                    <h4 style="font-size:14px;font-weight:700;margin:16px 0 12px;">Conversations IA</h4>
                    <div id="ai-conversations-list" style="display:flex;flex-direction:column;gap:8px;">
                        <div style="padding:10px;background:var(--input-bg);border-radius:8px;cursor:pointer;" onclick="clearAIChat()">
                            <p style="font-size:13px;font-weight:600;"><i class="fas fa-plus" style="color:var(--z-orange);"></i> Nouvelle conversation</p>
                        </div>
                    </div>
                    
                    <div class="mt-2">
                        <button class="btn btn-primary btn-full" onclick="saveAIConfig()">
                            <i class="fas fa-save"></i> Sauvegarder
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function initAIAgent() {
    const messagesDiv = document.getElementById('ai-messages');
    if (messagesDiv) messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

function sendAIMessage() {
    const input = document.getElementById('ai-input');
    if (!input || !input.value.trim()) return;
    
    const message = input.value.trim();
    input.value = '';
    
    askAI(message);
}

function askAI(message) {
    aiConversation.push({ role: 'user', content: message });
    
    // Show typing indicator
    const messagesDiv = document.getElementById('ai-messages');
    if (!messagesDiv) return;
    
    messagesDiv.innerHTML += `
        <div class="ai-bubble" id="typing-indicator">
            <div class="ai-bubble-avatar"><i class="fas fa-robot"></i></div>
            <div class="ai-bubble-content">
                <span class="typing-dots">● ● ●</span>
            </div>
        </div>
    `;
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
    
    // Generate AI response
    setTimeout(() => {
        const response = generateAIResponse(message);
        aiConversation.push({ role: 'assistant', content: response });
        
        const typing = document.getElementById('typing-indicator');
        if (typing) typing.remove();
        
        messagesDiv.innerHTML += `
            <div class="ai-bubble">
                <div class="ai-bubble-avatar"><i class="fas fa-robot"></i></div>
                <div class="ai-bubble-content">${response}</div>
            </div>
        `;
        messagesDiv.scrollTop = messagesDiv.scrollHeight;
    }, 1000 + Math.random() * 1500);
}

function generateAIResponse(message) {
    const msg = message.toLowerCase();
    const products = Storage.get('products', []);
    const users = Storage.get('users', []);
    
    if (msg.includes('populaire') || msg.includes('tendance')) {
        const top = products.sort((a, b) => (b.views || 0) - (a.views || 0)).slice(0, 3);
        return `🔥 Voici les produits les plus populaires sur ZEEMARKET :<br><br>
            ${top.map((p, i) => `${i+1}. <strong>${p.name}</strong> - ${formatCurrency(p.price)} (${p.views || 0} vues)`).join('<br>')}<br><br>
            Voulez-vous plus de détails sur l'un de ces produits ?`;
    }
    
    if (msg.includes('négoci') || msg.includes('prix')) {
        return `🤝 Voici mes conseils pour négocier efficacement :<br><br>
            1. <strong>Recherchez</strong> le prix moyen du produit<br>
            2. <strong>Commencez</strong> avec une offre raisonnable (15-20% sous le prix)<br>
            3. <strong>Justifiez</strong> votre offre avec des arguments<br>
            4. <strong>Soyez patient</strong> - le vendeur peut contre-proposer<br>
            5. <strong>Proposez</strong> un paiement immédiat pour appuyer votre offre<br><br>
            💡 Le prix de réserve du vendeur est secret, mais votre IA peut vous aider à estimer le prix optimal !`;
    }
    
    if (msg.includes('téléphone') || msg.includes('phone') || msg.includes('smartphone')) {
        return `📱 Pour choisir le bon téléphone, voici ce que je recommande :<br><br>
            <strong>Haut de gamme :</strong> iPhone 15 Pro Max, Samsung Galaxy S24 Ultra<br>
            <strong>Excellent rapport qualité/prix :</strong> Samsung Galaxy A54, Xiaomi 13T<br>
            <strong>Budget :</strong> Tecno Spark 10, Infinix Note 30<br><br>
            Quel est votre budget ? Je peux vous trouver la meilleure offre sur ZEEMARKET !`;
    }
    
    if (msg.includes('partenaire') && currentUser.subscription === 'gold') {
        return `🤝 En tant qu'abonné GOLD, voici les partenaires potentiels pour vos produits :<br><br>
            📍 Basé sur votre localisation (${getCountryByCode(currentUser.country).name}) :<br>
            - <strong>Fournisseurs locaux</strong> pour réduire les coûts de livraison<br>
            - <strong>Revendeurs</strong> dans les pays voisins (Sénégal, Mali, Ghana)<br>
            - <strong>Logistique</strong> : partenaires de livraison ZEEMARKET<br><br>
            Voulez-vous que je vous mette en contact avec un partenaire spécifique ?`;
    }
    
    if (msg.includes('livraison') || msg.includes('colis')) {
        return `🚚 Informations livraison ZEEMARKET :<br><br>
            📍 <strong>Suivi GPS</strong> en temps réel de votre colis<br>
            ⏱️ <strong>Temps estimé</strong> affiché sur la carte<br>
            ✅ <strong>Seul l'acheteur</strong> peut confirmer la réception<br>
            🔔 <strong>Notifications</strong> à chaque étape<br><br>
            Votre livraison est visible par l'acheteur, le vendeur et le livreur !`;
    }
    
    return `Merci pour votre question ! 🙏<br><br>
        En tant qu'assistant IA de ZEEMARKET, je suis là pour vous aider avec :<br>
        - 🔍 La recherche de produits<br>
        - 💰 Les conseils de négociation<br>
        - 📦 Le suivi des livraisons<br>
        - 📊 L'analyse des tendances<br><br>
        N'hésitez pas à me poser une question plus précise ! 😊`;
}

function clearAIChat() {
    aiConversation = [];
    navigateTo('ai-agent');
}

function saveAIConfig() {
    showToast('success', 'Configuration sauvegardée', 'Les paramètres de votre agent IA ont été mis à jour');
}
