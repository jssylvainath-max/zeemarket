/* ==========================================
   ZEEMARKET V1.0.0 - Phone Module
   (iPhone-style with Calculator & Currency Converter)
   ========================================== */

let phoneMode = 'dialer';
let calcExpression = '';
let calcResult = '0';
let phoneDisplay = '';

function renderPhone() {
    return `
        <div class="phone-device">
            <div class="phone-notch"></div>
            <div class="phone-screen">
                <div class="phone-status-bar">
                    <span>${new Date().toLocaleTimeString('fr-FR', {hour:'2-digit', minute:'2-digit'})}</span>
                    <span>
                        <i class="fas fa-signal"></i> 
                        <i class="fas fa-wifi"></i> 
                        <i class="fas fa-battery-three-quarters"></i>
                    </span>
                </div>
                
                <div class="phone-content" id="phone-content">
                    ${phoneMode === 'dialer' ? renderDialer() : 
                      phoneMode === 'calculator' ? renderCalculator() :
                      phoneMode === 'converter' ? renderConverter() :
                      phoneMode === 'sim' ? renderSIMConfig() : renderDialer()}
                </div>
                
                <div class="phone-tabs">
                    <button class="phone-tab ${phoneMode === 'dialer' ? 'active' : ''}" onclick="switchPhoneMode('dialer')">
                        <i class="fas fa-phone"></i>
                        <span>Appel</span>
                    </button>
                    <button class="phone-tab ${phoneMode === 'calculator' ? 'active' : ''}" onclick="switchPhoneMode('calculator')">
                        <i class="fas fa-calculator"></i>
                        <span>Calc</span>
                    </button>
                    <button class="phone-tab ${phoneMode === 'converter' ? 'active' : ''}" onclick="switchPhoneMode('converter')">
                        <i class="fas fa-exchange-alt"></i>
                        <span>Devise</span>
                    </button>
                    <button class="phone-tab ${phoneMode === 'sim' ? 'active' : ''}" onclick="switchPhoneMode('sim')">
                        <i class="fas fa-sim-card"></i>
                        <span>SIM</span>
                    </button>
                </div>
            </div>
        </div>
    `;
}

function initPhone() {
    // Phone initialized
}

function switchPhoneMode(mode) {
    phoneMode = mode;
    navigateTo('phone');
}

function renderDialer() {
    return `
        <div class="phone-dialer">
            <div class="phone-number-display" id="phone-display">${phoneDisplay || 'Entrez un numéro'}</div>
            <div class="phone-keypad">
                ${[1,2,3,4,5,6,7,8,9,'*',0,'#'].map(key => `
                    <button class="phone-key" onclick="dialKey('${key}')">
                        ${key}
                        ${typeof key === 'number' ? `<small>${getPhoneLetters(key)}</small>` : ''}
                    </button>
                `).join('')}
            </div>
            <div style="display:flex;justify-content:center;gap:32px;margin-top:16px;">
                <button class="btn-icon" style="width:48px;height:48px;background:rgba(255,255,255,0.1);color:white;" onclick="phoneDisplay='';navigateTo('phone')">
                    <i class="fas fa-trash"></i>
                </button>
                <button class="phone-call-btn" onclick="makeCall()">
                    <i class="fas fa-phone"></i>
                </button>
                <button class="btn-icon" style="width:48px;height:48px;background:rgba(255,255,255,0.1);color:white;" onclick="phoneDisplay=phoneDisplay.slice(0,-1);navigateTo('phone')">
                    <i class="fas fa-backspace"></i>
                </button>
            </div>
        </div>
    `;
}

function getPhoneLetters(num) {
    const map = {2:'ABC',3:'DEF',4:'GHI',5:'JKL',6:'MNO',7:'PQRS',8:'TUV',9:'WXYZ'};
    return map[num] || '';
}

function dialKey(key) {
    phoneDisplay += key;
    const display = document.getElementById('phone-display');
    if (display) display.textContent = phoneDisplay;
}

function makeCall() {
    if (!phoneDisplay) {
        showToast('warning', 'Numéro vide', 'Veuillez entrer un numéro');
        return;
    }
    showToast('info', 'Appel en cours...', `📞 Appel vers ${phoneDisplay}`);
    phoneDisplay = '';
}

function renderCalculator() {
    return `
        <div class="calculator-display">
            <div class="expression" id="calc-expression">${calcExpression}</div>
            <div class="result" id="calc-result">${calcResult}</div>
        </div>
        <div class="calculator-grid">
            <button class="calc-key function" onclick="calcFunc('C')">C</button>
            <button class="calc-key function" onclick="calcFunc('±')">±</button>
            <button class="calc-key function" onclick="calcFunc('%')">%</button>
            <button class="calc-key operator" onclick="calcOp('÷')">÷</button>
            
            <button class="calc-key number" onclick="calcNum('7')">7</button>
            <button class="calc-key number" onclick="calcNum('8')">8</button>
            <button class="calc-key number" onclick="calcNum('9')">9</button>
            <button class="calc-key operator" onclick="calcOp('×')">×</button>
            
            <button class="calc-key number" onclick="calcNum('4')">4</button>
            <button class="calc-key number" onclick="calcNum('5')">5</button>
            <button class="calc-key number" onclick="calcNum('6')">6</button>
            <button class="calc-key operator" onclick="calcOp('-')">−</button>
            
            <button class="calc-key number" onclick="calcNum('1')">1</button>
            <button class="calc-key number" onclick="calcNum('2')">2</button>
            <button class="calc-key number" onclick="calcNum('3')">3</button>
            <button class="calc-key operator" onclick="calcOp('+')">+</button>
            
            <button class="calc-key number" onclick="calcNum('0')" style="grid-column:span 2;">0</button>
            <button class="calc-key number" onclick="calcNum('.')">.</button>
            <button class="calc-key equals" onclick="calcEquals()">=</button>
        </div>
        <div style="text-align:center;margin-top:12px;">
            <button style="background:rgba(255,255,255,0.1);color:white;border:none;padding:6px 16px;border-radius:8px;font-size:12px;cursor:pointer;" 
                    onclick="showToast('info','Scientifique','Mode scientifique disponible')">
                <i class="fas fa-square-root-alt"></i> Scientifique
            </button>
        </div>
    `;
}

function calcNum(n) {
    if (calcResult === '0' && n !== '.') calcResult = '';
    calcResult += n;
    const el = document.getElementById('calc-result');
    if (el) el.textContent = calcResult;
}

function calcOp(op) {
    calcExpression += calcResult + ' ' + op + ' ';
    calcResult = '0';
    const exprEl = document.getElementById('calc-expression');
    const resEl = document.getElementById('calc-result');
    if (exprEl) exprEl.textContent = calcExpression;
    if (resEl) resEl.textContent = calcResult;
}

function calcFunc(fn) {
    if (fn === 'C') {
        calcExpression = '';
        calcResult = '0';
    } else if (fn === '±') {
        calcResult = (parseFloat(calcResult) * -1).toString();
    } else if (fn === '%') {
        calcResult = (parseFloat(calcResult) / 100).toString();
    }
    const exprEl = document.getElementById('calc-expression');
    const resEl = document.getElementById('calc-result');
    if (exprEl) exprEl.textContent = calcExpression;
    if (resEl) resEl.textContent = calcResult;
}

function calcEquals() {
    try {
        const expr = (calcExpression + calcResult).replace(/×/g, '*').replace(/÷/g, '/');
        calcResult = eval(expr).toString();
        calcExpression = '';
    } catch(e) {
        calcResult = 'Erreur';
    }
    const exprEl = document.getElementById('calc-expression');
    const resEl = document.getElementById('calc-result');
    if (exprEl) exprEl.textContent = calcExpression;
    if (resEl) resEl.textContent = calcResult;
}

function renderConverter() {
    return `
        <div class="converter-section">
            <h3 style="text-align:center;color:white;margin-bottom:16px;font-size:16px;">
                <i class="fas fa-exchange-alt"></i> Convertisseur
            </h3>
            <div class="converter-input-group">
                <label>De</label>
                <input type="number" id="conv-from" value="1" oninput="convertCurrency()">
                <div class="converter-currency-select">
                    <select id="conv-from-currency" onchange="convertCurrency()" style="background:rgba(255,255,255,0.1);border:none;color:white;padding:8px;border-radius:8px;font-size:14px;width:100%;">
                        ${COUNTRIES.slice(0, 20).map(c => `<option value="${c.currency}" ${c.code === 'CI' ? 'selected' : ''}>${c.flag} ${c.currency} (${c.currencySymbol})</option>`).join('')}
                    </select>
                </div>
            </div>
            <div style="text-align:center;margin:8px 0;">
                <button style="background:var(--z-orange);color:white;border:none;width:40px;height:40px;border-radius:50%;cursor:pointer;font-size:18px;" onclick="swapCurrencies()">
                    <i class="fas fa-exchange-alt"></i>
                </button>
            </div>
            <div class="converter-input-group">
                <label>Vers</label>
                <input type="number" id="conv-to" readonly>
                <div class="converter-currency-select">
                    <select id="conv-to-currency" onchange="convertCurrency()" style="background:rgba(255,255,255,0.1);border:none;color:white;padding:8px;border-radius:8px;font-size:14px;width:100%;">
                        ${COUNTRIES.slice(0, 20).map(c => `<option value="${c.currency}" ${c.code === 'FR' ? 'selected' : ''}>${c.flag} ${c.currency} (${c.currencySymbol})</option>`).join('')}
                    </select>
                </div>
            </div>
            <p style="text-align:center;color:rgba(255,255,255,0.5);font-size:11px;margin-top:12px;">
                Taux approximatifs · Mis à jour en temps réel
            </p>
        </div>
    `;
}

function convertCurrency() {
    const amount = parseFloat(document.getElementById('conv-from')?.value) || 0;
    const from = document.getElementById('conv-from-currency')?.value || 'XOF';
    const to = document.getElementById('conv-to-currency')?.value || 'EUR';
    
    const fromRate = EXCHANGE_RATES[from] || 1;
    const toRate = EXCHANGE_RATES[to] || 1;
    
    const result = (amount / fromRate) * toRate;
    const toEl = document.getElementById('conv-to');
    if (toEl) toEl.value = result.toFixed(2);
}

function swapCurrencies() {
    const fromSelect = document.getElementById('conv-from-currency');
    const toSelect = document.getElementById('conv-to-currency');
    if (fromSelect && toSelect) {
        const temp = fromSelect.value;
        fromSelect.value = toSelect.value;
        toSelect.value = temp;
        convertCurrency();
    }
}

function renderSIMConfig() {
    return `
        <div style="color:white;">
            <h3 style="text-align:center;margin-bottom:20px;font-size:16px;">
                <i class="fas fa-sim-card"></i> Configuration SIM
            </h3>
            ${[1,2,3].map(i => `
                <div style="background:rgba(255,255,255,0.05);border-radius:12px;padding:16px;margin-bottom:12px;">
                    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">
                        <span style="font-weight:600;">SIM ${i}</span>
                        <div class="toggle-switch ${i <= 2 ? 'active' : ''}" onclick="this.classList.toggle('active')"></div>
                    </div>
                    <div style="font-size:13px;opacity:0.7;">
                        <p>Opérateur: ${i === 1 ? 'Orange' : i === 2 ? 'MTN' : 'Non configuré'}</p>
                        <p>Numéro: ${i === 1 ? '+225 07 XX XX XX' : i === 2 ? '+225 05 XX XX XX' : '---'}</p>
                    </div>
                </div>
            `).join('')}
            <button style="width:100%;padding:12px;background:var(--z-orange);color:white;border:none;border-radius:8px;font-weight:600;cursor:pointer;margin-top:8px;" 
                    onclick="showToast('info','SIM','Configuration SIM sauvegardée')">
                Sauvegarder
            </button>
        </div>
    `;
}
