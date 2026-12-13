/* =========================================================
   AI CHATBOT — Offline, Multi-language, Voice-enabled
   ========================================================= */

const Chatbot = {
    isOpen: false,
    voiceEnabled: true,
    recognition: null,
    isListening: false,
    messages: [],

    /* ---------- INIT ---------- */
    init() {
        this.messages = JSON.parse(localStorage.getItem('chatMessages') || '[]');
        this.voiceEnabled = localStorage.getItem('chatVoice') !== 'false';
        this.bindEvents();
        this.renderMessages();
        this.updateVoiceBtn();

        // Welcome message if first time
        if (this.messages.length === 0) {
            setTimeout(() => this.addBotMessage(this.getGreeting()), 600);
        }

        // Init speech recognition
        this.initSpeechRecognition();
    },

    /* ---------- GREETING (multi-language) ---------- */
    getGreeting() {
        const greetings = {
            en: `👋 Hello! I'm **Discounts AI**, your smart assistant.\n\nI can help you with:\n• 📊 Check sales & profit\n• 📉 Monitor stock levels\n• 🏆 Find top sellers\n• 🧾 Start billing\n• 🔍 Search products\n\nTry asking: *"What's my total sales?"* or click a quick action below!`,
            hi: `👋 नमस्ते! मैं **डिस्काउंट्स AI** हूँ, आपका स्मार्ट सहायक।\n\nमैं आपकी मदद कर सकता हूँ:\n• 📊 बिक्री और लाभ जाँचें\n• 📉 स्टॉक स्तर की निगरानी करें\n• 🏆 टॉप सेलर खोजें\n• 🧾 बिलिंग शुरू करें\n• 🔍 उत्पाद खोजें\n\nपूछें: *"मेरी कुल बिक्री क्या है?"* या नीचे त्वरित कार्रवाई पर क्लिक करें!`,
            mr: `👋 नमस्कार! मी **डिस्काउंट्स AI** आहे, तुमचा स्मार्ट सहाय्यक.\n\nमी तुम्हाला मदत करू शकतो:\n• 📊 विक्री आणि नफा तपासा\n• 📉 स्टॉक पातळी मॉनिटर करा\n• 🏆 टॉप सेलर शोधा\n• 🧾 बिलिंग सुरू करा\n• 🔍 उत्पादने शोधा\n\nविचारा: *"मा एकूण विक्री किती?"*`,
            ta: `👋 வணக்கம்! நான் **டிஸ்கவுண்ட்ஸ் AI**, உங்கள் ஸ்மார்ட் உதவியாளர்.\n\nநான் உங்களுக்கு உதவ முடியும்:\n• 📊 விற்பனை & லாபம் சரிபார்க்க\n• 📉 சரக்கு நிலை கண்காணிக்க\n• 🏆 டாப் செல்லர் கண்டுபிடிக்க\n• 🧾 பில்லிங் தொடங்க\n• 🔍 தயாரிப்புகள் தேட\n\nகேளுங்கள்: *"என் மொத்த விற்பனை என்ன?"*`,
            te: `👋 నమస్కారం! నేను **డిస్కౌంట్స్ AI**, మీ స్మార్ట్ సహాయకుడు.\n\nనేను మీకు సహాయం చేయగలను:\n• 📊 అమ్మకాలు & లాభం తనిఖీ చేయండి\n• 📉 స్టాక్ స్థాయిలు పర్యవేక్షించండి\n• 🏆 టాప్ సెల్లర్ కనుగొనండి\n• 🧾 బిల్లింగ్ ప్రారంభించండి\n• 🔍 ఉత్పత్తులు శోధించండి\n\nఅడగండి: *"నా మొత్తం అమ్మకాలు ఎంత?"*`,
            bn: `👋 নমস্কার! আমি **ডিসকাউন্টস AI**, আপনার স্মার্ট সহকারী।\n\nআমি আপনাকে সাহায্য করতে পারি:\n• 📊 বিক্রয় ও লাভ পরীক্ষা করুন\n• 📉 স্টক স্তর নিরীক্ষণ করুন\n• 🏆 টপ সেলার খুঁজুন\n• 🧾 বিলিং শুরু করুন\n• 🔍 পণ্য অনুসন্ধান করুন\n\nজিজ্ঞাসা করুন: *"আমার মোট বিক্রয় কত?"*`,
            gu: `👋 નમસ્તે! હું **ડિસ્કાઉન્ટ્સ AI** છું, તમારો સ્માર્ટ સહાયક.\n\nહું તમને મદદ કરી શકું છું:\n• 📊 વેચાણ અને નફો તપાસો\n• 📉 સ્ટોક સ્તર મોનિટર કરો\n• 🏆 ટોપ સેલર શોધો\n• 🧾 બિલિંગ શરૂ કરો\n• 🔍 ઉત્પાદનો શોધો\n\nપૂછો: *"મારું કુલ વેચાણ શું છે?"*`,
            kn: `👋 ನಮಸ್ಕಾರ! ನಾನು **ಡಿಸ್ಕೌಂಟ್ಸ್ AI**, ನಿಮ್ಮ ಸ್ಮಾರ್ಟ್ ಸಹಾಯಕ.\n\nನಾನು ನಿಮಗೆ ಸಹಾಯ ಮಾಡಬಲ್ಲೆ:\n• 📊 ಮಾರಾಟ ಮತ್ತು ಲಾಭ ಪರಿಶೀಲಿಸಿ\n• 📉 ಸ್ಟಾಕ್ ಮಟ್ಟ ಮೇಲ್ವಿಚಾರಣೆ\n• 🏆 ಟಾಪ್ ಸೆಲ್ಲರ್ ಹುಡುಕಿ\n• 🧾 ಬಿಲ್ಲಿಂಗ್ ಪ್ರಾರಂಭಿಸಿ\n• 🔍 ಉತ್ಪನ್ನಗಳನ್ನು ಹುಡುಕಿ\n\nಕೇಳಿ: *"ನನ್ನ ಒಟ್ಟು ಮಾರಾಟ ಎಷ್ಟು?"*`,
            ml: `👋 നമസ്കാരം! ഞാൻ **ഡിസ്കൗണ്ട്സ് AI**, നിങ്ങളുടെ സ്മാർട്ട് സഹായി.\n\nഞാൻ നിങ്ങളെ സഹായിക്കാം:\n• 📊 വിൽപ്പനയും ലാഭവും പരിശോധിക്കുക\n• 📉 സ്റ്റോക്ക് നില നിരീക്ഷിക്കുക\n• 🏆 ടോപ്പ് സെല്ലർ കണ്ടെത്തുക\n• 🧾 ബില്ലിംഗ് ആരംഭിക്കുക\n• 🔍 ഉൽപ്പന്നങ്ങൾ തിരയുക\n\nചോദിക്കൂ: *"എന്റെ ആകെ വിൽപ്പന എന്താണ്?"*`,
            pa: `👋 ਸਤ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਂ **ਡਿਸਕਾਊਂਟਸ AI** ਹਾਂ, ਤੁਹਾਡਾ ਸਮਾਰਟ ਸਹਾਇਕ।\n\nਮੈਂ ਤੁਹਾਡੀ ਮਦਦ ਕਰ ਸਕਦਾ ਹਾਂ:\n• 📊 ਵਿਕਰੀ ਅਤੇ ਲਾਭ ਚੈੱਕ ਕਰੋ\n• 📉 ਸਟਾਕ ਪੱਧਰ ਦੀ ਨਿਗਰਾਨੀ ਕਰੋ\n• 🏆 ਟਾਪ ਸੈਲਰ ਲੱਭੋ\n• 🧾 ਬਿਲਿੰਗ ਸ਼ੁਰੂ ਕਰੋ\n• 🔍 ਉਤਪਾਦ ਖੋਜੋ\n\nਪੁੱਛੋ: *"ਮੇਰੀ ਕੁੱਲ ਵਿਕਰੀ ਕਿੰਨੀ ਹੈ?"*`
        };
        const lang = localStorage.getItem('lang') || 'en';
        return greetings[lang] || greetings.en;
    },

    /* ---------- BIND EVENTS ---------- */
    bindEvents() {
        document.getElementById('chatbotFab').addEventListener('click', () => this.toggle());
        document.getElementById('closeChatBtn').addEventListener('click', () => this.close());
        document.getElementById('chatbotSendBtn').addEventListener('click', () => this.sendMessage());
        document.getElementById('chatbotInput').addEventListener('keydown', (e) => {
            if (e.key === 'Enter') this.sendMessage();
        });
        document.getElementById('clearChatBtn').addEventListener('click', () => this.clearChat());
        document.getElementById('voiceToggleBtn').addEventListener('click', () => this.toggleVoice());
        document.getElementById('voiceInputBtn').addEventListener('click', () => this.toggleVoiceInput());

        // Quick actions
        document.querySelectorAll('.quick-action').forEach(btn => {
            btn.addEventListener('click', () => {
                const action = btn.dataset.action;
                this.handleQuickAction(action);
            });
        });
    },

    /* ---------- TOGGLE ---------- */
    toggle() {
        this.isOpen = !this.isOpen;
        document.getElementById('chatbotWindow').classList.toggle('open', this.isOpen);
        document.getElementById('chatbotFab').classList.toggle('open', this.isOpen);
        if (this.isOpen) {
            document.getElementById('chatbotUnread').style.display = 'none';
            setTimeout(() => document.getElementById('chatbotInput').focus(), 300);
        }
    },

    open() { if (!this.isOpen) this.toggle(); },
    close() { if (this.isOpen) this.toggle(); },

    /* ---------- MESSAGES ---------- */
    addMessage(role, text) {
        this.messages.push({ role, text, time: Date.now() });
        localStorage.setItem('chatMessages', JSON.stringify(this.messages.slice(-50))); // Keep last 50
        this.renderMessages();
        if (!this.isOpen) {
            const unread = document.getElementById('chatbotUnread');
            unread.style.display = 'grid';
            const current = parseInt(unread.textContent || '0');
            unread.textContent = current + 1;
        }
    },

    addUserMessage(text) { this.addMessage('user', text); },
    addBotMessage(text) { this.addMessage('bot', text); },

    renderMessages() {
        const container = document.getElementById('chatbotMessages');
        container.innerHTML = this.messages.map(m => `
      <div class="chat-message ${m.role}">
        <div class="chat-avatar">${m.role === 'bot' ? '🤖' : '👤'}</div>
        <div class="chat-bubble">${this.formatMessage(m.text)}</div>
      </div>
    `).join('');
        container.scrollTop = container.scrollHeight;
    },

    formatMessage(text) {
        // Bold: **text**
        text = text.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
        // Italic: *text*
        text = text.replace(/\*(.+?)\*/g, '<em>$1</em>');
        // Line breaks
        text = text.replace(/\n/g, '<br>');
        return text;
    },

    /* ---------- SEND MESSAGE ---------- */
    sendMessage() {
        const input = document.getElementById('chatbotInput');
        const text = input.value.trim();
        if (!text) return;
        this.addUserMessage(text);
        input.value = '';
        this.showTyping();
        setTimeout(() => {
            this.hideTyping();
            const response = this.processIntent(text);
            this.addBotMessage(response);
            if (this.voiceEnabled) this.speak(response);
        }, 600 + Math.random() * 400);
    },

    /* ---------- TYPING INDICATOR ---------- */
    showTyping() {
        const container = document.getElementById('chatbotMessages');
        const typing = document.createElement('div');
        typing.className = 'chat-message bot typing';
        typing.id = 'typingIndicator';
        typing.innerHTML = `
      <div class="chat-avatar">🤖</div>
      <div class="chat-bubble">
        <span class="typing-dot"></span>
        <span class="typing-dot"></span>
        <span class="typing-dot"></span>
      </div>
    `;
        container.appendChild(typing);
        container.scrollTop = container.scrollHeight;
    },

    hideTyping() {
        const t = document.getElementById('typingIndicator');
        if (t) t.remove();
    },

    /* ---------- QUICK ACTIONS ---------- */
    handleQuickAction(action) {
        const actionTexts = {
            'low-stock': { en: 'What products are low on stock?', hi: 'किन उत्पादों का स्टॉक कम है?', mr: 'कोणत्या उत्पादनांचा स्टॉक कमी आहे?', ta: 'எந்த தயாரிப்புகளின் சரக்கு குறைவாக உள்ளது?', te: 'ఏ ఉత్పత్తుల స్టాక్ తక్కువగా ఉంది?', bn: 'কোন পণ্যের স্টক কম?', gu: 'કયા ઉત્પાદનોનો સ્ટોક ઓછો છે?', kn: 'ಯಾವ ಉತ್ಪನ್ನಗಳ ಸ್ಟಾಕ್ ಕಡಿಮೆ?', ml: 'ഏത് ഉൽപ്പന്നങ്ങളുടെ സ്റ്റോക്ക് കുറവാണ്?', pa: 'ਕਿਹੜੇ ਉਤਪਾਦਾਂ ਦਾ ਸਟਾਕ ਘੱਟ ਹੈ?' },
            'total-sales': { en: 'What is my total sales?', hi: 'मेरी कुल बिक्री क्या है?', mr: 'मा एकूण विक्री किती?', ta: 'என் மொத்த விற்பனை என்ன?', te: 'నా మొత్తం అమ్మకాలు ఎంత?', bn: 'আমার মোট বিক্রয় কত?', gu: 'મારું કુલ વેચાણ શું છે?', kn: 'ನನ್ನ ಒಟ್ಟು ಮಾರಾಟ ಎಷ್ಟು?', ml: 'എന്റെ ആകെ വിൽപ്പന എന്താണ്?', pa: 'ਮੇਰੀ ਕੁੱਲ ਵਿਕਰੀ ਕਿੰਨੀ ਹੈ?' },
            'top-seller': { en: 'Who is my top seller?', hi: 'मेरा टॉप सेलर कौन है?', mr: 'माझा टॉप सेलर कोण?', ta: 'என் டாப் செல்லர் யார்?', te: 'నా టాప్ సెల్లర్ ఎవరు?', bn: 'আমার টপ সেলার কে?', gu: 'મારો ટોપ સેલર કોણ?', kn: 'ನನ್ನ ಟಾಪ್ ಸೆಲ್ಲರ್ ಯಾರು?', ml: 'എന്റെ ടോപ്പ് സെല്ലർ ആര്?', pa: 'ਮੇਰਾ ਟਾਪ ਸੈਲਰ ਕੌਣ ਹੈ?' },
            'help': { en: 'What can you help me with?', hi: 'आप मेरी क्या मदद कर सकते हैं?', mr: 'तू माझी काय मदत करू शकतोस?', ta: 'நீங்கள் எனக்கு என்ன உதவ முடியும்?', te: ' మీరు నాకు ఎలా సహాయం చేయగలరు?', bn: 'আপনি আমাকে কীভাবে সাহায্য করতে পারেন?', gu: 'તમે મારી શું મદદ કરી શકો?', kn: 'ನೀವು ನನಗೆ ಏನು ಸಹಾಯ ಮಾಡಬಹುದು?', ml: 'നിങ്ങൾക്ക് എന്നെ എങ്ങനെ സഹായിക്കാൻ കഴിയും?', pa: 'ਤੁਸੀਂ ਮੇਰੀ ਕੀ ਮਦਦ ਕਰ ਸਕਦੇ ਹੋ?' }
        };
        const lang = localStorage.getItem('lang') || 'en';
        const text = actionTexts[action]?.[lang] || actionTexts[action]?.en || action;
        document.getElementById('chatbotInput').value = text;
        this.sendMessage();
    },

    /* ---------- INTENT PROCESSING ---------- */
    processIntent(text) {
        const lower = text.toLowerCase();
        const lang = localStorage.getItem('lang') || 'en';

        // Greetings
        if (/^(hi|hello|hey|namaste|नमस्ते|नमस्कार|வணக்கம்|నమస్కారం|নমস্কার|નમસ્તે|ನಮಸ್ಕಾರ|നമസ്കാരം|ਸਤ ਸ੍ਰੀ)/i.test(lower)) {
            return this.getGreeting();
        }

        // Help
        if (/\b(help|commands|what can you|क्या मदद|मदत|செய்ய|సహాయం|সাহায্য|મદદ|ಸಹಾಯ|സഹായി|ਮਦਦ)\b/i.test(lower)) {
            return this.getHelpResponse();
        }

        // Total sales / revenue
        if (/\b(total sales|revenue|कुल बिक्री|एकूण विक्री|மொத்த விற்பனை|మొత్తం అమ్మకాలు|মোট বিক্রয়|કુલ વેચાણ|ಒಟ್ಟು ಮಾರಾಟ|ആകെ വിൽപ്പന|ਕੁੱਲ ਵਿਕਰੀ)\b/i.test(lower)) {
            return this.getTotalSalesResponse();
        }

        // Profit
        if (/\b(profit|लाभ|नफा|லாபம்|లాభం|লাভ|નફો|ಲಾಭ|ലാഭ|ਲਾਭ)\b/i.test(lower)) {
            return this.getProfitResponse();
        }

        // Low stock
        if (/\b(low stock|out of stock|कम स्टॉक|कमी स्टॉक|குறைந்த சரக்கு|తక్కువ స్టాక్|কম স্টক|ઓછો સ્ટોક|ಕಡಿಮೆ ಸ್ಟಾಕ್|കുറഞ്ഞ സ്റ്റോക്ക്|ਘੱਟ ਸਟਾਕ)\b/i.test(lower)) {
            return this.getLowStockResponse();
        }

        // Top seller
        if (/\b(top seller|best seller|टॉप सेलर|टॉप सेलर|டாப் செல்லர்|టాప్ సెల్లర్|টপ সেলার|ટોપ સેલર|ಟಾಪ್ ಸೆಲ್ಲರ್|ടോപ്പ് സെല്ലർ|ਟਾਪ ਸੈਲਰ)\b/i.test(lower)) {
            return this.getTopSellerResponse();
        }

        // Products count
        if (/\b(how many products|total products|कितने उत्पाद|किती उत्पादने|எத்தனை தயாரிப்புகள்|ఎన్ని ఉత్పత్తులు|কত পণ্য|કેટલા ઉત્પાદનો|ಎಷ್ಟು ಉತ್ಪನ್ನಗಳು|എത്ര ഉൽപ്പന്നങ്ങൾ|ਕਿੰਨੇ ਉਤਪਾਦ)\b/i.test(lower)) {
            return this.getProductsCountResponse();
        }

        // Search product
        const searchMatch = lower.match(/\b(?:search|find|look for|खोज|शोधा|தேடு|శోధ|অনুসন্ধান|શોધ|ಹುಡುಕ|തിരയ|ਖੋਜ)\s+(.+)/i);
        if (searchMatch) {
            return this.searchProductResponse(searchMatch[1].trim());
        }

        // Navigation
        if (/\b(dashboard|डैशबोर्ड|டாஷ்போர்டு|డ్యాష్‌బోర్డ్|ড্যাশবোর্ড|ડેશબોર્ડ|ಡ್ಯಾಶ್‌ಬೋರ್ಡ്|ഡാഷ്‌ബോർഡ്|ਡੈਸ਼ਬੋਰਡ)\b/i.test(lower)) {
            navigate('dashboard');
            return this.getNavResponse('dashboard');
        }
        if (/\b(products|उत्पाद|उत्पादने|தயாரிப்புகள்|ఉత్పత్తులు|পণ্য|ઉત્પાદનો|ಉತ್ಪನ್ನಗಳು|ഉൽപ്പന്നങ്ങൾ|ਉਤਪਾਦ)\b/i.test(lower) && /\b(show|go|open|list|all)\b/i.test(lower)) {
            navigate('products');
            return this.getNavResponse('products');
        }
        if (/\b(billing|new sale|बिलिंग|बिल्|பில்லிங்|బిల్లింగ్|বিলিং|બિલિંગ್|ಬಿಲ್ಲಿಂಗ್|ബില്ലിംഗ്|ਬਿਲਿੰਗ)\b/i.test(lower)) {
            navigate('billing');
            return this.getNavResponse('billing');
        }
        if (/\b(stock|इन्वेंटरी|స్టాక్|স্টক|સ્ટોક|ಸ್ಟಾಕ್|സ്റ്റോക്ക്|ਸਟਾਕ)\b/i.test(lower)) {
            navigate('stock');
            return this.getNavResponse('stock');
        }

        // Thanks
        if (/\b(thanks|thank you|धन्यवाद|நன்றி|ధన్యవాదాలు|ধন্যবাদ|આભાર|ಧನ್ಯವಾದ|നന്ദി|ਧੰਨਵਾਦ)\b/i.test(lower)) {
            return this.getThanksResponse();
        }

        // Time / Date
        if (/\b(time|date|today|समय|तारीख|நேரம்|సమయం|সময়|સમય|ಸಮಯ|സമയം|ਸਮਾਂ)\b/i.test(lower)) {
            return this.getTimeResponse();
        }

        // Default fallback
        return this.getDefaultResponse();
    },

    /* ---------- RESPONSE GENERATORS ---------- */
    getTotalSalesResponse() {
        const sales = DB.get('sales', []);
        const total = sales.reduce((s, x) => s + x.total, 0);
        const lang = localStorage.getItem('lang') || 'en';
        const responses = {
            en: `💰 **Total Revenue:** ${fmt(total)}\n\n📊 From ${sales.length} transaction(s) across all time.`,
            hi: `💰 **कुल राजस्व:** ${fmt(total)}\n\n📊 सभी समय में ${sales.length} लेनदेन से।`,
            mr: `💰 **एकूण महसूल:** ${fmt(total)}\n\n📊 सर्व वेळेत ${sales.length} व्यवहारांपासून.`,
            ta: `💰 **மொத்த வருவாய்:** ${fmt(total)}\n\n📊 ${sales.length} பரிவர்த்தனைகளிலிருந்து.`,
            te: `💰 **మొత్తం ఆదాయం:** ${fmt(total)}\n\n📊 ${sales.length} లావాదేవీల నుండి.`,
            bn: `💰 **মোট রাজস্ব:** ${fmt(total)}\n\n📊 ${sales.length}টি লেনদেন থেকে।`,
            gu: `💰 **કુલ આવક:** ${fmt(total)}\n\n📊 ${sales.length} વ્યવહારોમાંથી.`,
            kn: `💰 **ಒಟ್ಟು ಆದಾಯ:** ${fmt(total)}\n\n📊 ${sales.length} ವಹಿವಾಟುಗಳಿಂದ.`,
            ml: `💰 **ആകെ വരുമാനം:** ${fmt(total)}\n\n📊 ${sales.length} ഇടപാടുകളിൽ നിന്ന്.`,
            pa: `💰 **ਕੁੱਲ ਆਮਦਨ:** ${fmt(total)}\n\n📊 ${sales.length} ਲੈਣ-ਦੇਣ ਤੋਂ।`
        };
        return responses[lang] || responses.en;
    },

    getProfitResponse() {
        const sales = DB.get('sales', []);
        const profit = sales.reduce((s, x) => s + (x.total - (x.costTotal || 0)), 0);
        const revenue = sales.reduce((s, x) => s + x.total, 0);
        const margin = revenue > 0 ? ((profit / revenue) * 100).toFixed(1) : 0;
        const lang = localStorage.getItem('lang') || 'en';
        const responses = {
            en: `📈 **Gross Profit:** ${fmt(profit)}\n\n💹 **Margin:** ${margin}%\n📊 **Revenue:** ${fmt(revenue)}`,
            hi: `📈 **कुल लाभ:** ${fmt(profit)}\n\n💹 **मार्जिन:** ${margin}%\n📊 **राजस्व:** ${fmt(revenue)}`,
            mr: `📈 **एकूण नफा:** ${fmt(profit)}\n\n💹 **मार्जिन:** ${margin}%\n📊 **महसूल:** ${fmt(revenue)}`,
            ta: `📈 **மொத்த லாபம்:** ${fmt(profit)}\n\n💹 **மார்கின்:** ${margin}%\n📊 **வருவாய்:** ${fmt(revenue)}`,
            te: `📈 **మొత్తం లాభం:** ${fmt(profit)}\n\n💹 **మార్జిన్:** ${margin}%\n📊 **ఆదాయం:** ${fmt(revenue)}`,
            bn: `📈 **মোট লাভ:** ${fmt(profit)}\n\n💹 **মার্জিন:** ${margin}%\n📊 **রাজস্ব:** ${fmt(revenue)}`,
            gu: `📈 **કુલ નફો:** ${fmt(profit)}\n\n💹 **માર્જિન:** ${margin}%\n📊 **આવક:** ${fmt(revenue)}`,
            kn: `📈 **ಒಟ್ಟು ಲಾಭ:** ${fmt(profit)}\n\n💹 **ಮಾರ್ಜಿನ್:** ${margin}%\n📊 **ಆದಾಯ:** ${fmt(revenue)}`,
            ml: `📈 **ആകെ ലാഭം:** ${fmt(profit)}\n\n💹 **മാർജിൻ:** ${margin}%\n📊 **വരുമാനം:** ${fmt(revenue)}`,
            pa: `📈 **ਕੁੱਲ ਲਾਭ:** ${fmt(profit)}\n\n💹 **ਮਾਰਜਿਨ:** ${margin}%\n📊 **ਆਮਦਨ:** ${fmt(revenue)}`
        };
        return responses[lang] || responses.en;
    },

    getLowStockResponse() {
        const products = DB.get('products', []);
        const low = products.filter(p => p.stock <= 10);
        const lang = localStorage.getItem('lang') || 'en';
        if (low.length === 0) {
            const msgs = {
                en: '✅ Great news! All products are well stocked.',
                hi: '✅ अच्छी खबर! सभी उत्पाद अच्छी तरह से स्टॉक हैं।',
                mr: '✅ चांगली बात! सर्व उत्पादने चांगल्या प्रकारे स्टॉक आहेत.',
                ta: '✅ நல்ல செய்தி! அனைத்து தயாரிப்புகளும் நன்றாக சரக்கு உள்ளன.',
                te: '✅ శుభవార్త! అన్ని ఉత్పత్తులు బాగా స్టాక్ చేయబడ్డాయి.',
                bn: '✅ সুখবর! সমস্ত পণ্য ভালভাবে স্টক করা আছে।',
                gu: '✅ સારા સમાચાર! બધા ઉત્પાદનો સારી રીતે સ્ટોક છે.',
                kn: '✅ ಒಳ್ಳೆಯ ಸುದ್ದಿ! ಎಲ್ಲಾ ಉತ್ಪನ್ನಗಳು ಚೆನ್ನಾಗಿ ಸ್ಟಾಕ್ ಆಗಿವೆ.',
                ml: '✅ നല്ല വാർത്ത! എല്ലാ ഉൽപ്പന്നങ്ങളും നന്നായി സ്റ്റോക്ക് ചെയ്തിരിക്കുന്നു.',
                pa: '✅ ਚੰਗੀ ਖ਼ਬਰ! ਸਾਰੇ ਉਤਪਾਦ ਚੰਗੀ ਤਰ੍ਹਾਂ ਸਟਾਕ ਹਨ।'
            };
            return msgs[lang] || msgs.en;
        }
        const list = low.slice(0, 5).map(p => `• ${p.name} (${p.stock})`).join('\n');
        const msgs = {
            en: `⚠️ **${low.length} product(s) need restocking:**\n\n${list}\n\n💡 Go to Stock Levels page for details.`,
            hi: `⚠️ **${low.length} उत्पाद(ों) को रीस्टॉक करने की आवश्यकता है:**\n\n${list}\n\n💡 विवरण के लिए स्टॉक स्तर पेज पर जाएं।`,
            mr: `⚠️ **${low.length} उत्पाद(ना) रीस्टॉक आवश्यक:**\n\n${list}\n\n💹 तपशीलांसाठी स्टॉक पातळी पृष्ठावर जा.`,
            ta: `⚠️ **${low.length} தயாரிப்பு(கள்) ரீஸ்டாக் தேவை:**\n\n${list}\n\n💹 விவரங்களுக்கு சரக்கு நிலை பக்கத்திற்கு செல்லவும்.`,
            te: `⚠️ **${low.length} ఉత్పత్తి(లు) రీస్టాక్ అవసరం:**\n\n${list}\n\n💹 వివరాల కోసం స్టాక్ స్థాయిల పేజీకి వెళ్ళండి.`,
            bn: `⚠️ **${low.length} টি পণ্য রিস্টক প্রয়োজন:**\n\n${list}\n\n💹 বিবরণের জন্য স্টক স্তর পৃষ্ঠায় যান।`,
            gu: `⚠️ **${low.length} ઉત્પાદન(ો) ને રીસ્ટોક જરૂરી:**\n\n${list}\n\n💹 વિગતો માટે સ્ટોક સ્તર પૃષ્ઠ પર જાઓ.`,
            kn: `⚠️ **${low.length} ಉತ್ಪನ್ನ(ಗಳು) ರೀಸ್ಟಾಕ್ ಅಗತ್ಯ:**\n\n${list}\n\n💹 ವಿವರಗಳಿಗೆ ಸ್ಟಾಕ್ ಮಟ್ಟ ಪುಟಕ್ಕೆ ಹೋಗಿ.`,
            ml: `⚠️ **${low.length} ഉൽപ്പന്ന(ങ്ങൾ) റീസ്റ്റോക്ക് ആവശ്യമാണ്:**\n\n${list}\n\n💹 വിശദാംശങ്ങൾക്ക് സ്റ്റോക്ക് നില പേജിലേക്ക് പോകുക.`,
            pa: `⚠️ **${low.length} ਉਤਪਾਦ(ਾਂ) ਨੂੰ ਰੀਸਟਾਕ ਦੀ ਲੋੜ:**\n\n${list}\n\n💹 ਵੇਰਵਿਆਂ ਲਈ ਸਟਾਕ ਪੱਧਰ ਪੇਜ਼ 'ਤੇ ਜਾਓ।`
        };
        return msgs[lang] || msgs.en;
    },

    getTopSellerResponse() {
        const sales = DB.get('sales', []);
        const totals = {};
        sales.forEach(s => {
            if (s.items) s.items.forEach(i => totals[i.name] = (totals[i.name] || 0) + i.qty);
            else totals[s.productName] = (totals[s.productName] || 0) + s.quantity;
        });
        const top = Object.entries(totals).sort((a, b) => b[1] - a[1]).slice(0, 3);
        const lang = localStorage.getItem('lang') || 'en';
        if (top.length === 0) {
            return t('msg.noSales');
        }
        const list = top.map(([name, qty], i) => `${['🥇', '🥈', '🥉'][i]} **${name}** — ${qty} units`).join('\n');
        const msgs = {
            en: `🏆 **Top 3 Best Sellers:**\n\n${list}`,
            hi: `🏆 **शीर्ष 3 बेस्ट सेलर:**\n\n${list}`,
            mr: `🏆 **शीर्ष 3 बेस्ट सेलर:**\n\n${list}`,
            ta: `🏆 **முதல் 3 சிறந்த விற்பனையாளர்கள்:**\n\n${list}`,
            te: `🏆 **టాప్ 3 బెస్ట్ సెల్లర్స్:**\n\n${list}`,
            bn: `🏆 **শীর্ষ 3 বেস্ট সেলার:**\n\n${list}`,
            gu: `🏆 **ટોચના 3 બેસ્ટ સેલર્સ:**\n\n${list}`,
            kn: `🏆 **ಟಾಪ್ 3 ಬೆಸ್ಟ್ ಸೆಲ್ಲರ್ಸ್:**\n\n${list}`,
            ml: `🏆 **ടോപ്പ് 3 ബെസ്റ്റ് സെല്ലേഴ്സ്:**\n\n${list}`,
            pa: `🏆 **ਟਾਪ 3 ਬੈਸਟ ਸੈਲਰ:**\n\n${list}`
        };
        return msgs[lang] || msgs.en;
    },

    getProductsCountResponse() {
        const products = DB.get('products', []);
        const totalValue = products.reduce((a, p) => a + p.sellingPrice * p.stock, 0);
        const lang = localStorage.getItem('lang') || 'en';
        const msgs = {
            en: `📦 **Total Products:** ${products.length}\n\n💎 **Inventory Value:** ${fmt(totalValue)}`,
            hi: `📦 **कुल उत्पाद:** ${products.length}\n\n💎 **इन्वेंटरी मूल्य:** ${fmt(totalValue)}`,
            mr: `📦 **एकूण उत्पादने:** ${products.length}\n\n💎 **इन्व्हेंटरी मूल्य:** ${fmt(totalValue)}`,
            ta: `📦 **மொத்த தயாரிப்புகள்:** ${products.length}\n\n💎 **சரக்கு மதிப்பு:** ${fmt(totalValue)}`,
            te: `📦 **మొత్తం ఉత్పత్తులు:** ${products.length}\n\n💎 **ఇన్వెంటరీ విలువ:** ${fmt(totalValue)}`,
            bn: `📦 **মোট পণ্য:** ${products.length}\n\n💎 **ইনভেন্টরি মূল্য:** ${fmt(totalValue)}`,
            gu: `📦 **કુલ ઉત્પાદનો:** ${products.length}\n\n💎 **ઇન્વેન્ટરી મૂલ્ય:** ${fmt(totalValue)}`,
            kn: `📦 **ಒಟ್ಟು ಉತ್ಪನ್ನಗಳು:** ${products.length}\n\n💎 **ಇನ್ವೆಂಟರಿ ಮೌಲ್ಯ:** ${fmt(totalValue)}`,
            ml: `📦 **ആകെ ഉൽപ്പന്നങ്ങൾ:** ${products.length}\n\n💎 **ഇൻവെന്ററി മൂല്യം:** ${fmt(totalValue)}`,
            pa: `📦 **ਕੁੱਲ ਉਤਪਾਦ:** ${products.length}\n\n💎 **ਇਨਵੈਂਟਰੀ ਮੁੱਲ:** ${fmt(totalValue)}`
        };
        return msgs[lang] || msgs.en;
    },

    searchProductResponse(query) {
        const products = DB.get('products', []);
        const matches = products.filter(p => p.name.toLowerCase().includes(query.toLowerCase())).slice(0, 5);
        const lang = localStorage.getItem('lang') || 'en';
        if (matches.length === 0) {
            const msgs = {
                en: `🔍 No products found matching "${query}".`,
                hi: `🔍 "${query}" से मेल खाते कोई उत्पाद नहीं मिले।`,
                mr: `🔍 "${query}" शी जुळणारे कोणतेही उत्पाद सापडले नाही.`,
                ta: `🔍 "${query}" உடன் பொருந்தும் தயாரிப்புகள் எதுவும் இல்லை.`,
                te: `🔍 "${query}" తో సరిపోలే ఉత్పత్తులు ఏమీ లేవు.`,
                bn: `🔍 "${query}" এর সাথে মেলে এমন কোনো পণ্য পাওয়া যায়নি।`,
                gu: `🔍 "${query}" સાથે મેળ ખાતા કોઈ ઉત્પાદનો મળ્યા નથી.`,
                kn: `🔍 "${query}" ಗೆ ಹೊಂದಿಕೆಯಾಗುವ ಉತ್ಪನ್ನಗಳು ಕಂಡುಬಂದಿಲ್ಲ.`,
                ml: `🔍 "${query}" ഉമായി പൊരുത്തപ്പെടുന്ന ഉൽപ്പന്നങ്ങളൊന്നും കണ്ടെത്തിയില്ല.`,
                pa: `🔍 "${query}" ਨਾਲ ਮੇਲ ਖਾਂਦੇ ਕੋਈ ਉਤਪਾਦ ਨਹੀਂ ਮਿਲੇ।`
            };
            return msgs[lang] || msgs.en;
        }
        const list = matches.map(p => `• **${p.name}** — ${fmt(p.sellingPrice)} (Stock: ${p.stock})`).join('\n');
        const msgs = {
            en: `🔍 **Found ${matches.length} product(s):**\n\n${list}`,
            hi: `🔍 **${matches.length} उत्पाद मिले:**\n\n${list}`,
            mr: `🔍 **${matches.length} उत्पादने सापडली:**\n\n${list}`,
            ta: `🔍 **${matches.length} தயாரிப்புகள் கிடைத்தன:**\n\n${list}`,
            te: `🔍 **${matches.length} ఉత్పత్తులు కనుగొనబడ్డాయి:**\n\n${list}`,
            bn: `🔍 **${matches.length} টি পণ্য পাওয়া গেছে:**\n\n${list}`,
            gu: `🔍 **${matches.length} ઉત્પાદનો મળ્યા:**\n\n${list}`,
            kn: `🔍 **${matches.length} ಉತ್ಪನ್ನಗಳು ಕಂಡುಬಂದಿವೆ:**\n\n${list}`,
            ml: `🔍 **${matches.length} ഉൽപ്പന്നങ്ങൾ കണ്ടെത്തി:**\n\n${list}`,
            pa: `🔍 **${matches.length} ਉਤਪਾਦ ਮਿਲੇ:**\n\n${list}`
        };
        return msgs[lang] || msgs.en;
    },

    getNavResponse(page) {
        const lang = localStorage.getItem('lang') || 'en';
        const msgs = {
            en: `✅ Opening ${page}...`,
            hi: `✅ ${page} खोल रहे हैं...`,
            mr: `✅ ${page} उघडत आहे...`,
            ta: `✅ ${page} திறக்கிறது...`,
            te: `✅ ${page} తెరుస్తోంది...`,
            bn: `✅ ${page} খোলা হচ্ছে...`,
            gu: `✅ ${page} ખોલી રહ્યા છીએ...`,
            kn: `✅ ${page} ತೆರೆಯುತ್ತಿದೆ...`,
            ml: `✅ ${page} തുറക്കുന്നു...`,
            pa: `✅ ${page} ਖੋਲ੍ਹ ਰਹੇ ਹਾਂ...`
        };
        return msgs[lang] || msgs.en;
    },

    getThanksResponse() {
        const lang = localStorage.getItem('lang') || 'en';
        const msgs = {
            en: `🙏 You're welcome! Let me know if you need anything else.`,
            hi: `🙏 आपका स्वागत है! अगर कुछ और चाहिए तो बताएं।`,
            mr: `🙏 नक्की! काही अन्य मदत हवी असल्यास सांगा.`,
            ta: `🙏 கவலையில்லை! வேறு ஏதாவது தேவைப்பட்டால் சொல்லுங்கள்.`,
            te: `🙏 ఖచ్చితంగా! ఇంకేమైనా అవసరమైతే చెప్పండి.`,
            bn: `🙏 স্বাগতম! অন্য কিছু প্রয়োজন হলে জানান।`,
            gu: `🙏 તમારું સ્વાગત છે! બીજું કંઈ જોઈએ તો જણાવો.`,
            kn: `🙏 ಖಂಡಿತ! ಬೇರೆ ಏನಾದರೂ ಬೇಕಾದರೆ ಹೇಳಿ.`,
            ml: `🙏 തീർച്ചയായും! മറ്റെന്തെങ്കിലും ആവശ്യമുണ്ടെങ്കിൽ പറയൂ.`,
            pa: `🙏 ਜ਼ਰੂਰ! ਜੇ ਕੁਝ ਹੋਰ ਚਾਹੀਦਾ ਹੈ ਤੱੇ ਦੱਸੋ।`
        };
        return msgs[lang] || msgs.en;
    },

    getTimeResponse() {
        const now = new Date();
        const time = now.toLocaleTimeString('en-IN');
        const date = now.toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
        const lang = localStorage.getItem('lang') || 'en';
        const msgs = {
            en: `🕐 **Current Time:** ${time}\n📅 **Date:** ${date}`,
            hi: `🕐 **वर्तमान समय:** ${time}\n📅 **तारीख:** ${date}`,
            mr: `🕐 **सध्याची वेळ:** ${time}\n📅 **तारीख:** ${date}`,
            ta: `🕐 **தற்போதைய நேரம்:** ${time}\n📅 **தேதி:** ${date}`,
            te: `🕐 **ప్రస్తుత సమయం:** ${time}\n📅 **తేదీ:** ${date}`,
            bn: `🕐 **বর্তমান সময়:** ${time}\n📅 **তারিখ:** ${date}`,
            gu: `🕐 **વર્તમાન સમય:** ${time}\n📅 **તારીખ:** ${date}`,
            kn: `🕐 **ಪ್ರಸ್ತುತ ಸಮಯ:** ${time}\n📅 **ದಿನಾಂಕ:** ${date}`,
            ml: `🕐 **നിലവിൽ സമയം:** ${time}\n📅 **തീയതി:** ${date}`,
            pa: `🕐 **ਮੌਜੂਦਾ ਸਮਾਂ:** ${time}\n📅 **ਮਿਤੀ:** ${date}`
        };
        return msgs[lang] || msgs.en;
    },

    getHelpResponse() {
        const lang = localStorage.getItem('lang') || 'en';
        const msgs = {
            en: `💡 **I can help you with:**\n\n• 💰 "Total sales" — Revenue overview\n• 📈 "Profit" — Profit & margin\n• 📉 "Low stock" — Restock alerts\n• 🏆 "Top seller" — Best products\n• 🔍 "Search [name]" — Find products\n• 📦 "How many products" — Catalog size\n• 🕐 "Time" or "Date" — Current time\n• 🧾 "Start billing" — New sale\n• 📊 "Dashboard" — Go to dashboard\n\n🎤 You can also use voice input!`,
            hi: `💡 **मैं आपकी मदद कर सकता हूँ:**\n\n• 💰 "कुल बिक्री" — राजस्व अवलोकन\n• 📈 "लाभ" — लाभ और मार्जिन\n• 📉 "कम स्टॉक" — रीस्टॉक अलर्ट\n• 🏆 "टॉप सेलर" — सर्वश्रेष्ठ उत्पाद\n• 🔍 "खोज [नाम]" — उत्पाद खोजें\n• 📦 "कितने उत्पाद" — कैटलॉग आकार\n• 🕐 "समय" या "तारीख" — वर्तमान समय\n• 🧾 "बिलिंग शुरू" — नई बिक्री\n• 📊 "डैशबोर्ड" — डैशबोर्ड पर जाएं\n\n🎤 आप वॉइस इनपुट भी उपयोग कर सकते हैं!`,
            mr: `💡 **मी तुम्हाला मदत करू शकतो:**\n\n• 💰 "एकूण विक्री" — महसूल\n• 📈 "नफा" — नफा आणि मार्जिन\n• 📉 "कमी स्टॉक" — रीस्टॉक\n• 🏆 "टॉप सेलर" — सर्वोत्तम\n• 🔍 "शोधा [नाव]" — उत्पादने शोधा\n• 📦 "किती उत्पादने" — कॅटलॉग\n• 🕐 "वेळ" किंवा "तारीख"\n• 🧾 "बिलिंग सुरू"\n• 📊 "डॅशबोर्ड"\n\n🎤 तुम्ही व्हॉइस इनपुट देखील वापरू शकता!`,
            ta: `💡 **நான் உங்களுக்கு உதவ முடியும்:**\n\n• 💰 "மொத்த விற்பனை"\n• 📈 "லாபம்"\n• 📉 "குறைந்த சரக்கு"\n• 🏆 "டாப் செல்லர்"\n• 🔍 "தேடு [பெயர்]"\n• 📦 "எத்தனை தயாரிப்புகள்"\n• 🕐 "நேரம்" அல்லது "தேதி"\n• 🧾 "பில்லிங் தொடங்கு"\n• 📊 "டாஷ்போர்டு"\n\n🎤 குரல் உள்ளீட்டையும் பயன்படுத்தலாம்!`,
            te: `💡 **నేను మీకు సహాయం చేయగలను:**\n\n• 💰 "మొత్తం అమ్మకాలు"\n• 📈 "లాభం"\n• 📉 "తక్కువ స్టాక్"\n• 🏆 "టాప్ సెల్లర్"\n• 🔍 "శోధన [పేరు]"\n• 📦 "ఎన్ని ఉత్పత్తులు"\n• 🕐 "సమయం" లేదా "తేదీ"\n• 🧾 "బిల్లింగ్ ప్రారంభించు"\n• 📊 "డాష్‌బోర్డ్"\n\n🎤 వాయిస్ ఇన్‌పుట్ కూడా వాడవచ్చు!`,
            bn: `💡 **আমি আপনাকে সাহায্য করতে পারি:**\n\n• 💰 "মোট বিক্রয়"\n• 📈 "লাভ"\n• 📉 "কম স্টক"\n• 🏆 "টপ সেলার"\n• 🔍 "অনুসন্ধান [নাম]"\n• 📦 "কত পণ্য"\n• 🕐 "সময়" বা "তারিখ"\n• 🧾 "বিলিং শুরু"\n• 📊 "ড্যাশবোর্ড"\n\n🎤 ভয়েস ইনপুটও ব্যবহার করতে পারেন!`,
            gu: `💡 **હું તમને મદદ કરી શકું:**\n\n• 💰 "કુલ વેચાણ"\n• 📈 "નફો"\n• 📉 "ઓછો સ્ટોક"\n• 🏆 "ટોપ સેલર"\n• 🔍 "શોધ [નામ]"\n• 📦 "કેટલા ઉત્પાદનો"\n• 🕐 "સમય" અથવા "તારીખ"\n• 🧾 "બિલિંગ શરૂ"\n• 📊 "ડેશબોર્ડ"\n\n🎤 તમે વૉઇસ ઇનપુટ પણ વાપરી શકો!`,
            kn: `💡 **ನಾನು ನಿಮಗೆ ಸಹಾಯ ಮಾಡಬಲ್ಲೆ:**\n\n• 💰 "ಒಟ್ಟು ಮಾರಾಟ"\n• 📈 "ಲಾಭ"\n• 📉 "ಕಡಿಮೆ ಸ್ಟಾಕ್"\n• 🏆 "ಟಾಪ್ ಸೆಲ್ಲರ್"\n• 🔍 "ಹುಡುಕು [ಹೆಸರು]"\n• 📦 "ಎಷ್ಟು ಉತ್ಪನ್ನಗಳು"\n• 🕐 "ಸಮಯ" ಅಥವಾ "ದಿನಾಂಕ"\n• 🧾 "ಬಿಲ್ಲಿಂಗ್ ಪ್ರಾರಂಭ"\n• 📊 "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್"\n\n🎤 ಧ್ವನಿ ಇನ್‌ಪುಟ್ ಕೂಡ ಬಳಸಬಹುದು!`,
            ml: `💡 **ഞാൻ നിങ്ങളെ സഹായിക്കാം:**\n\n• 💰 "ആകെ വിൽപ്പന"\n• 📈 "ലാഭം"\n• 📉 "കുറഞ്ഞ സ്റ്റോക്ക്"\n• 🏆 "ടോപ്പ് സെല്ലർ"\n• 🔍 "തിരയുക [പേര്]"\n• 📦 "എത്ര ഉൽപ്പന്നങ്ങൾ"\n• 🕐 "സമയം" അല്ലെങ്കിൽ "തീയതി"\n• 🧾 "ബില്ലിംഗ് ആരംഭിക്കുക"\n• 📊 "ഡാഷ്‌ബോർഡ്"\n\n🎤 വോയ്സ് ഇൻപുട്ടും ഉപയോഗിക്കാം!`,
            pa: `💡 **ਮੈਂ ਤੁਹਾਡੀ ਮਦਦ ਕਰ ਸਕਦਾ ਹਾਂ:**\n\n• 💰 "ਕੁੱਲ ਵਿਕਰੀ"\n• 📈 "ਲਾਭ"\n• 📉 "ਘੱਟ ਸਟਾਕ"\n• 🏆 "ਟਾਪ ਸੈਲਰ"\n• 🔍 "ਖੋਜ [ਨਾਮ]"\n• 📦 "ਕਿੰਨੇ ਉਤਪਾਦ"\n• 🕐 "ਸਮਾਂ" ਜਾਂ "ਮਿਤੀ"\n• 🧾 "ਬਿਲਿੰਗ ਸ਼ੁਰੂ"\n• 📊 "ਡੈਸ਼ਬੋਰਡ"\n\n🎤 ਤੁਸੀਂ ਵੌਇਸ ਇਨਪੁਟ ਵੀ ਵਰਤ ਸਕਦੇ ਹੋ!`
        };
        return msgs[lang] || msgs.en;
    },

    getDefaultResponse() {
        const lang = localStorage.getItem('lang') || 'en';
        const msgs = {
            en: `🤔 I'm not sure I understood that. Try:\n\n• Ask about sales, profit, or stock\n• Say "help" for all commands\n• Or click a quick action below 👇`,
            hi: `🤔 मुझे यकीन नहीं है कि मैंने वह समझा। कोशिश करें:\n\n• बिक्री, लाभ, या स्टॉक के बारे में पूछें\n• सभी कमांड के लिए "help" कहें\n• या नीचे त्वरित कार्रवाई पर क्लिक करें 👇`,
            mr: `🤔 मला ते समजले नाही असे वाटते. प्रयत्न करा:\n\n• विक्री, नफा, किंवा स्टॉबद्दल विचारा\n• सर्व कमांडसाठी "help" म्हणा\n• किंवा खालील त्वरित कृतीवर क्लिक करा 👇`,
            ta: `🤔 அது எனக்கு புரியவில்லை போல. முயற்சிக்கவும்:\n\n• விற்பனை, லாபம் அல்லது சரக்கு பற்றி கேளுங்கள்\n• அனைத்து கட்டளைகளுக்கும் "help" சொல்லுங்கள்\n• அல்லது கீழே விரைவு செயலை கிளிக் செய்யவும் 👇`,
            te: `🤔 అది నాకు అర్థం కాలేదు. ప్రయత్నించండి:\n\n• అమ్మకాలు, లాభం లేదా స్టాక్ గురించి అడగండి\n• అన్ని ఆదేశాల కోసం "help" అనండి\n• లేదా కింద త్వరిత చర్యను క్లిక్ చేయండి 👇`,
            bn: `🤔 আমি সেটা বুঝতে পারিনি। চেষ্টা করুন:\n\n• বিক্রয়, লাভ বা স্টক সম্পর্কে জিজ্ঞাসা করুন\n• সমস্ত কমান্ডের জন্য "help" বলুন\n• অথবা নীচে একটি দ্রুত ক্রিয়ায় ক্লিক করুন 👇`,
            gu: `🤔 મને તે સમજાયું નથી. પ્રયાસ કરો:\n\n• વેચાણ, નફો અથવા સ્ટોક વિશે પૂછો\n• બધા આદેશો માટે "help" બોલો\n• અથવા નીચેની ઝડપી ક્રિયા પર ક્લિક કરો 👇`,
            kn: `🤔 ಅದು ನನಗೆ ಅರ್ಥವಾಗಲಿಲ್ಲ. ಪ್ರಯತ್ನಿಸಿ:\n\n• ಮಾರಾಟ, ಲಾಭ ಅಥವಾ ಸ್ಟಾಕ್ ಬಗ್ಗೆ ಕೇಳಿ\n• ಎಲ್ಲಾ ಆದೇಶಗಳಿಗೆ "help" ಹೇಳಿ\n• ಅಥವಾ ಕೆಳಗಿನ ತ್ವರಿತ ಕ್ರಿಯೆಯನ್ನು ಕ್ಲಿಕ್ ಮಾಡಿ 👇`,
            ml: `🤔 എനിക്ക് അത് മനസ്സിലായില്ല. ശ്രമിക്കൂ:\n\n• വിൽപ്പന, ലാഭം അല്ലെങ്കിൽ സ്റ്റോക്ക് ചോദിക്കൂ\n• എല്ലാ കമാൻഡുകൾക്കും "help" പറയൂ\n• അല്ലെങ്കിൽ താഴെയുള്ള ദ്രുത പ്രവർത്തനം ക്ലിക്ക് ചെയ്യൂ 👇`,
            pa: `🤔 ਮੈਨੂੰ ਇਹ ਸਮਝ ਨਹੀਂ ਆਇਆ। ਕੋਸ਼ਿਸ਼ ਕਰੋ:\n\n• ਵਿਕਰੀ, ਲਾਭ ਜਾਂ ਸਟਾਕ ਬਾਰੇ ਪੁੱਛੋ\n• ਸਾਰੇ ਆਦੇਸ਼ਾਂ ਲਈ "help" ਕਹੋ\n• ਜਾਂ ਹੇਠਾਂ ਤੁਰੰਤ ਕਾਰਵਾਈ 'ਤੇ ਕਲਿੱਕ ਕਰੋ 👇`
        };
        return msgs[lang] || msgs.en;
    },

    /* ---------- VOICE INPUT ---------- */
    initSpeechRecognition() {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) return;
        this.recognition = new SpeechRecognition();
        this.recognition.continuous = false;
        this.recognition.interimResults = false;
        this.recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            document.getElementById('chatbotInput').value = transcript;
            this.sendMessage();
        };
        this.recognition.onend = () => {
            this.isListening = false;
            document.getElementById('voiceInputBtn').classList.remove('listening');
        };
        this.recognition.onerror = () => {
            this.isListening = false;
            document.getElementById('voiceInputBtn').classList.remove('listening');
        };
    },

    toggleVoiceInput() {
        if (!this.recognition) {
            this.addBotMessage('🎤 Voice input is not supported in your browser. Try Chrome or Edge.');
            return;
        }
        if (this.isListening) {
            this.recognition.stop();
            this.isListening = false;
            document.getElementById('voiceInputBtn').classList.remove('listening');
        } else {
            const lang = localStorage.getItem('lang') || 'en';
            const langMap = { en: 'en-IN', hi: 'hi-IN', mr: 'mr-IN', ta: 'ta-IN', te: 'te-IN', bn: 'bn-IN', gu: 'gu-IN', kn: 'kn-IN', ml: 'ml-IN', pa: 'pa-IN' };
            this.recognition.lang = langMap[lang] || 'en-IN';
            this.recognition.start();
            this.isListening = true;
            document.getElementById('voiceInputBtn').classList.add('listening');
        }
    },

    /* ---------- VOICE OUTPUT ---------- */
    toggleVoice() {
        this.voiceEnabled = !this.voiceEnabled;
        localStorage.setItem('chatVoice', this.voiceEnabled);
        this.updateVoiceBtn();
    },

    updateVoiceBtn() {
        const btn = document.getElementById('voiceToggleBtn');
        btn.textContent = this.voiceEnabled ? '🔊' : '🔇';
        btn.title = this.voiceEnabled ? t('chatbot.voiceOn') : t('chatbot.voiceOff');
    },

    speak(text) {
        if (!window.speechSynthesis) return;
        // Strip markdown and emojis for cleaner speech
        const clean = text.replace(/\*\*/g, '').replace(/[🎉👋💰📊📈📉🏆🔍📦🕐🧾🙏💡🎤⚠️✅❓🥇🥈🥉💹💎🔔]/g, '').replace(/<[^>]+>/g, '');
        const utter = new SpeechSynthesisUtterance(clean);
        const lang = localStorage.getItem('lang') || 'en';
        const langMap = { en: 'en-IN', hi: 'hi-IN', mr: 'mr-IN', ta: 'ta-IN', te: 'te-IN', bn: 'bn-IN', gu: 'gu-IN', kn: 'kn-IN', ml: 'ml-IN', pa: 'pa-IN' };
        utter.lang = langMap[lang] || 'en-IN';
        utter.rate = 1;
        utter.pitch = 1;
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(utter);
    },

    /* ---------- CLEAR CHAT ---------- */
    clearChat() {
        if (!confirm('Clear chat history?')) return;
        this.messages = [];
        localStorage.removeItem('chatMessages');
        this.renderMessages();
        setTimeout(() => this.addBotMessage(this.getGreeting()), 300);
    }
};

window.Chatbot = Chatbot;