/* =========================================================
   DISCOUNTS — Kirana Inventory Pro v2.0
   ========================================================= */

/* ---------- DATA LAYER ---------- */
const DB = {
    get(key, fallback) {
        try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
        catch { return fallback; }
    },
    set(key, val) { localStorage.setItem(key, JSON.stringify(val)); }
};

/* ---------- 100+ SAMPLE PRODUCTS (Indian Kirana) ---------- */
function seedIfEmpty() {
    if (DB.get('products', null)) return;

    const today = new Date();
    const daysAgo = (n) => new Date(today.getTime() - n * 86400000).toISOString();

    // [name, category, cost, mrp, stock]
    const raw = [
        // GROCERY (20)
        ['Tata Salt 1kg', 'Grocery', 22, 28, 45],
        ['Fortune Oil 1L', 'Grocery', 140, 165, 12],
        ['India Gate Basmati 5kg', 'Grocery', 520, 620, 8],
        ['Aashirvaad Atta 5kg', 'Grocery', 245, 285, 15],
        ['Toor Dal 1kg', 'Grocery', 130, 155, 20],
        ['Moong Dal 1kg', 'Grocery', 120, 145, 18],
        ['Chana Dal 1kg', 'Grocery', 100, 125, 22],
        ['Sugar 1kg', 'Grocery', 42, 48, 50],
        ['Tata Tea Premium 500g', 'Grocery', 210, 250, 30],
        ['Red Chilli Powder 200g', 'Grocery', 65, 80, 25],
        ['Turmeric Powder 200g', 'Grocery', 55, 70, 28],
        ['Coriander Powder 200g', 'Grocery', 48, 62, 24],
        ['Garam Masala 100g', 'Grocery', 75, 95, 30],
        ['MDH Deggi Mirch 100g', 'Grocery', 85, 110, 20],
        ['Everest Sambar Masala', 'Grocery', 70, 90, 18],
        ['White Vinegar 500ml', 'Grocery', 45, 60, 15],
        ['Soya Sauce 200ml', 'Grocery', 65, 85, 16],
        ['Tomato Ketchup 500g', 'Grocery', 95, 120, 22],
        ['Green Cardamom 50g', 'Grocery', 220, 280, 10],
        ['Cloves 50g', 'Grocery', 150, 195, 12],

        // SNACKS (15)
        ['Maggi Noodles', 'Snacks', 12, 15, 80],
        ['Parle-G Biscuit', 'Snacks', 8, 10, 100],
        ['Lays Classic 52g', 'Snacks', 16, 20, 60],
        ['Kurkure Masala', 'Snacks', 16, 20, 55],
        ['Haldirams Bhujia 200g', 'Snacks', 65, 80, 25],
        ['Haldirams Aloo Bhujia', 'Snacks', 70, 90, 20],
        ['Dark Fantasy Cookies', 'Snacks', 30, 40, 35],
        ['Oreo Vanilla', 'Snacks', 25, 30, 40],
        ['Good Day Cashew', 'Snacks', 28, 35, 38],
        ['Marie Gold Biscuit', 'Snacks', 22, 28, 45],
        ['Sunfeast Yippie Noodles', 'Snacks', 14, 18, 50],
        ['Too Yumm Multigrain', 'Snacks', 18, 22, 30],
        ['Bingo Mad Angles', 'Snacks', 16, 20, 42],
        ['Act II Popcorn', 'Snacks', 28, 35, 22],
        ['Haldirams Moong Dal', 'Snacks', 55, 70, 18],

        // BEVERAGES (12)
        ['Coca Cola 750ml', 'Beverages', 32, 40, 40],
        ['Pepsi 750ml', 'Beverages', 32, 40, 38],
        ['Sprite 750ml', 'Beverages', 32, 40, 35],
        ['Frooti Mango 1.2L', 'Beverages', 65, 80, 20],
        ['Real Fruit Juice 1L', 'Beverages', 95, 120, 15],
        ['Bisleri Water 1L', 'Beverages', 18, 20, 80],
        ['Kinley Water 1L', 'Beverages', 20, 25, 60],
        ['Red Bull 250ml', 'Beverages', 105, 125, 18],
        ['Nescafe Classic 50g', 'Beverages', 170, 210, 14],
        ['Bru Green Label 50g', 'Beverages', 140, 175, 16],
        ['Bournvita 500g', 'Beverages', 210, 260, 12],
        ['Horlicks 500g', 'Beverages', 225, 280, 10],

        // DAIRY (10)
        ['Amul Butter 100g', 'Dairy', 48, 56, 30],
        ['Amul Milk 1L', 'Dairy', 54, 64, 25],
        ['Mother Paneer 200g', 'Dairy', 85, 105, 18],
        ['Nestle Curd 400g', 'Dairy', 40, 50, 22],
        ['Amul Cheese Slices', 'Dairy', 110, 135, 14],
        ['Britannia Cheese Block', 'Dairy', 180, 220, 10],
        ['Go Cheese Slices', 'Dairy', 95, 120, 12],
        ['Mother Dahi 1kg', 'Dairy', 80, 100, 16],
        ['Amul Ghee 500ml', 'Dairy', 280, 340, 8],
        ['Patanjali Lassi', 'Dairy', 25, 30, 20],

        // PERSONAL CARE (12)
        ['Lux Soap', 'Personal Care', 32, 40, 50],
        ['Dove Soap', 'Personal Care', 52, 65, 35],
        ['Lifebuoy Soap', 'Personal Care', 28, 35, 60],
        ['Colgate 150g', 'Personal Care', 85, 105, 30],
        ['Pepsodent 150g', 'Personal Care', 80, 100, 28],
        ['Head & Shoulders 180ml', 'Personal Care', 195, 240, 15],
        ['Clinic Plus 180ml', 'Personal Care', 130, 160, 18],
        ['Dettol Handwash 200ml', 'Personal Care', 95, 120, 20],
        ['Nivea Cream 100ml', 'Personal Care', 160, 200, 12],
        ['Vaseline Lotion 200ml', 'Personal Care', 185, 230, 10],
        ['Gillette Razor', 'Personal Care', 85, 110, 22],
        ['Oral-B Toothbrush', 'Personal Care', 75, 95, 25],

        // HOUSEHOLD (10)
        ['Surf Excel 1kg', 'Household', 110, 135, 25],
        ['Ariel Matic 1kg', 'Household', 195, 240, 12],
        ['Ghadi Detergent 1kg', 'Household', 75, 95, 30],
        ['Vim Bar 300g', 'Household', 30, 38, 40],
        ['Lizol 900ml', 'Household', 145, 180, 15],
        ['Harpic 1L', 'Household', 175, 220, 12],
        ['Colin Glass Cleaner', 'Household', 120, 150, 14],
        ['Scotch Brite Scrubber', 'Household', 45, 60, 25],
        ['Garbage Bags 30pcs', 'Household', 85, 110, 18],
        ['Air Wick Refill', 'Household', 165, 205, 10],

        // STATIONERY (8)
        ['Classmate Notebook', 'Stationery', 55, 70, 40],
        ['Reynolds Pen', 'Stationery', 10, 15, 100],
        ['Camel Brush 000', 'Stationery', 35, 45, 25],
        ['A4 Paper 100 sheets', 'Stationery', 220, 280, 12],
        ['Stapler Pin Box', 'Stationery', 25, 35, 30],
        ['Fevicol 50g', 'Stationery', 30, 40, 35],
        ['Geometry Box', 'Stationery', 85, 110, 15],
        ['Color Pencils 12', 'Stationery', 95, 125, 14],

        // PUJA (8)
        ['Agarbatti Cycle', 'Puja', 40, 50, 50],
        ['Mangaldeep Agarbatti', 'Puja', 55, 70, 35],
        ['Diya Oil 500ml', 'Puja', 110, 140, 20],
        ['Camphor 100g', 'Puja', 75, 95, 25],
        ['Cotton Wicks 100pcs', 'Puja', 25, 35, 40],
        ['Havan Samagri', 'Puja', 120, 160, 12],
        ['Kumkum 100g', 'Puja', 35, 45, 30],
        ['Roli 100g', 'Puja', 30, 40, 32],

        // BABY CARE (6)
        ['Pampers Diapers 20pcs', 'Baby Care', 280, 350, 12],
        ['Huggies Diapers 20pcs', 'Baby Care', 260, 330, 10],
        ['Johnson Baby Soap', 'Baby Care', 45, 60, 20],
        ['Johnson Lotion 200ml', 'Baby Care', 180, 230, 10],
        ['Cerelac 300g', 'Baby Care', 220, 280, 8],
        ['Nan Pro 400g', 'Baby Care', 380, 480, 6],

        // FROZEN (6)
        ['McCain French Fries', 'Frozen', 140, 180, 10],
        ['ITC Aata Noodles', 'Frozen', 95, 120, 15],
        ['Mother Pizza Cheese', 'Frozen', 180, 230, 8],
        ['Venky Chicken Nuggets', 'Frozen', 160, 200, 10],
        ['Safal Mixed Veg', 'Frozen', 110, 140, 12],
        ['Amul Ice Cream 1L', 'Frozen', 280, 350, 6],
    ];

    const products = raw.map((r, i) => ({
        id: i + 1,
        name: r[0],
        category: r[1],
        costPrice: r[2],
        sellingPrice: r[3], // MRP
        stock: r[4]
    }));

    // Sample sales
    const sales = [];
    let saleId = 1;
    for (let d = 1; d <= 7; d++) {
        const dailyCount = 4 + Math.floor(Math.random() * 4);
        for (let i = 0; i < dailyCount; i++) {
            const p = products[Math.floor(Math.random() * products.length)];
            const qty = 1 + Math.floor(Math.random() * 4);
            sales.push({
                id: saleId++,
                productId: p.id,
                productName: p.name,
                quantity: qty,
                unitPrice: p.sellingPrice,
                total: p.sellingPrice * qty,
                costTotal: p.costPrice * qty,
                date: daysAgo(d - 1)
            });
        }
    }

    DB.set('products', products);
    DB.set('sales', sales);
    DB.set('nextProductId', products.length + 1);
    DB.set('nextSaleId', saleId);
    DB.set('nextReceiptNo', 1001);
}

/* ---------- ROUTING ---------- */
const pages = document.querySelectorAll('.page');
const navLinks = document.querySelectorAll('.nav-link');
const breadcrumbPage = document.getElementById('breadcrumbPage');

const pageTitleMap = {
    dashboard: 'Dashboard', products: 'Products', billing: 'New Billing',
    sales: 'Sales History', stock: 'Stock Levels',
    reports: 'Reports', insights: 'Insights', settings: 'Settings'
};

function navigate(page) {
    pages.forEach(p => p.classList.toggle('active', p.id === `page-${page}`));
    navLinks.forEach(l => l.classList.toggle('active', l.dataset.page === page));
    const title = pageTitleMap[page] || page;
    if (breadcrumbPage) breadcrumbPage.textContent = title;
    renderPage(page);
    document.getElementById('sidebar').classList.remove('open');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}
window.navigate = navigate;

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        navigate(link.dataset.page);
    });
});

/* ---------- HELPERS ---------- */
const fmt = (n) => '₹' + Number(n).toLocaleString('en-IN', { maximumFractionDigits: 2 });

/* ---------- ANIMATED COUNTER ---------- */
function animateCounter(el, target, prefix = '₹', duration = 1200) {
    const start = performance.now();
    const startVal = 0;
    function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const val = Math.floor(startVal + (target - startVal) * eased);
        el.textContent = prefix + val.toLocaleString('en-IN');
        if (progress < 1) requestAnimationFrame(tick);
        else el.textContent = prefix + target.toLocaleString('en-IN', { maximumFractionDigits: 2 });
    }
    requestAnimationFrame(tick);
}

/* ---------- DASHBOARD ---------- */
function renderDashboard() {
    const products = DB.get('products', []);
    const sales = DB.get('sales', []);
    const totalSales = sales.reduce((s, x) => s + x.total, 0);
    const totalProfit = sales.reduce((s, x) => s + (x.total - (x.costTotal || 0)), 0);
    const lowStock = products.filter(p => p.stock <= 10);

    animateCounter(document.getElementById('statSales'), Math.floor(totalSales));
    document.getElementById('statProducts').textContent = products.length;
    animateCounter(document.getElementById('statProfit'), Math.floor(totalProfit));
    document.getElementById('statLowStock').textContent = lowStock.length;
    document.getElementById('navProductCount').textContent = products.length;

    // Category breakdown
    const catTotals = {};
    sales.forEach(s => {
        const p = products.find(pr => pr.id === s.productId);
        const cat = p ? p.category : 'Other';
        catTotals[cat] = (catTotals[cat] || 0) + s.total;
    });
    const maxCat = Math.max(...Object.values(catTotals), 1);
    const sortedCats = Object.entries(catTotals).sort((a, b) => b[1] - a[1]);
    document.getElementById('categoryBars').innerHTML = sortedCats.length
        ? sortedCats.map(([cat, val]) => `
        <div class="category-bar">
          <div class="category-bar-label">${cat}</div>
          <div class="category-bar-track">
            <div class="category-bar-fill" style="width:${(val / maxCat * 100).toFixed(1)}%"></div>
          </div>
          <div class="category-bar-value">${fmt(val)}</div>
        </div>`).join('')
        : '<p class="muted">No sales data yet.</p>';

    // Recent sales
    const recent = [...sales].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5);
    document.getElementById('recentSalesBody').innerHTML = recent.length
        ? recent.map(s => `<tr>
        <td><strong>${s.productName}</strong></td>
        <td>${s.quantity}</td>
        <td><strong>${fmt(s.total)}</strong></td>
        <td>${new Date(s.date).toLocaleDateString('en-IN')}</td>
      </tr>`).join('')
        : `<tr><td colspan="4" class="muted">No sales recorded yet.</td></tr>`;

    // Low stock
    document.getElementById('lowStockBody').innerHTML = lowStock.length
        ? lowStock.slice(0, 6).map(p => `<tr>
        <td><strong>${p.name}</strong></td>
        <td>${p.stock}</td>
        <td><span class="badge ${p.stock <= 3 ? 'critical' : 'low'}">${p.stock <= 3 ? '⚠ Critical' : 'Low'}</span></td>
      </tr>`).join('')
        : `<tr><td colspan="3" class="muted">All products well stocked 👍</td></tr>`;
}

/* ---------- PRODUCTS ---------- */
let currentCategoryFilter = 'all';

function renderCategoryFilter() {
    const products = DB.get('products', []);
    const cats = [...new Set(products.map(p => p.category))];
    const container = document.getElementById('categoryFilter');
    container.innerHTML = `<button class="chip-btn ${currentCategoryFilter === 'all' ? 'active' : ''}" data-cat="all">All</button>` +
        cats.map(c => `<button class="chip-btn ${currentCategoryFilter === c ? 'active' : ''}" data-cat="${c}">${c}</button>`).join('');
    container.querySelectorAll('.chip-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            currentCategoryFilter = btn.dataset.cat;
            renderCategoryFilter();
            renderProducts();
        });
    });
}

function renderProducts() {
    const products = DB.get('products', []);
    const filtered = currentCategoryFilter === 'all'
        ? products
        : products.filter(p => p.category === currentCategoryFilter);

    document.getElementById('productsBody').innerHTML = filtered.length
        ? filtered.map(p => `<tr>
        <td><strong>${p.name}</strong></td>
        <td><span class="badge no-data">${p.category}</span></td>
        <td>${fmt(p.costPrice)}</td>
        <td><strong>${fmt(p.sellingPrice)}</strong></td>
        <td>${p.stock}</td>
        <td>${fmt(p.sellingPrice * p.stock)}</td>
        <td>
          <button class="btn sm" onclick="editProduct(${p.id})">✏️</button>
          <button class="btn sm danger" onclick="deleteProduct(${p.id})">🗑</button>
        </td>
      </tr>`).join('')
        : `<tr><td colspan="7" class="muted">No products found.</td></tr>`;
}

/* ---------- BILLING ---------- */
let cart = [];

function renderBillingProducts() {
    const products = DB.get('products', []);
    const search = (document.getElementById('billingSearch')?.value || '').toLowerCase();
    const filtered = products.filter(p =>
        p.name.toLowerCase().includes(search) || p.category.toLowerCase().includes(search)
    );

    document.getElementById('billingProductGrid').innerHTML = filtered.length
        ? filtered.map(p => `
        <div class="product-tile ${p.stock <= 0 ? 'out-of-stock' : ''}" onclick="${p.stock > 0 ? `addToCart(${p.id})` : ''}">
          <div class="product-tile-name">${p.name}</div>
          <div class="product-tile-cat">${p.category}</div>
          <div class="product-tile-price">${fmt(p.sellingPrice)}</div>
          <div class="product-tile-stock">Stock: ${p.stock}</div>
        </div>`).join('')
        : '<p class="muted">No products match your search.</p>';
}

window.addToCart = function (productId) {
    const products = DB.get('products', []);
    const product = products.find(p => p.id === productId);
    if (!product || product.stock <= 0) return;

    const existing = cart.find(c => c.productId === productId);
    if (existing) {
        if (existing.qty >= product.stock) {
            showToast('Not enough stock', 'error');
            return;
        }
        existing.qty++;
    } else {
        cart.push({
            productId,
            name: product.name,
            price: product.sellingPrice,
            cost: product.costPrice,
            qty: 1,
            maxStock: product.stock
        });
    }
    renderCart();
    showToast(`Added: ${product.name}`, 'success');
};

window.changeQty = function (productId, delta) {
    const item = cart.find(c => c.productId === productId);
    if (!item) return;
    const newQty = item.qty + delta;
    if (newQty <= 0) {
        cart = cart.filter(c => c.productId !== productId);
    } else if (newQty > item.maxStock) {
        showToast('Stock limit reached', 'error');
        return;
    } else {
        item.qty = newQty;
    }
    renderCart();
};

window.removeFromCart = function (productId) {
    cart = cart.filter(c => c.productId !== productId);
    renderCart();
};

window.clearCart = function () {
    cart = [];
    document.getElementById('discountInput').value = 0;
    renderCart();
};

function renderCart() {
    const container = document.getElementById('cartItems');
    const countEl = document.getElementById('cartCount');
    const totalItems = cart.reduce((s, c) => s + c.qty, 0);
    countEl.textContent = `${totalItems} item${totalItems !== 1 ? 's' : ''}`;

    if (cart.length === 0) {
        container.innerHTML = '<p class="empty-state">Cart is empty. Add products to begin.</p>';
    } else {
        container.innerHTML = cart.map(c => `
      <div class="cart-item">
        <div>
          <div class="cart-item-name">${c.name}</div>
          <div class="cart-item-price">${fmt(c.price)} × ${c.qty}</div>
        </div>
        <div class="cart-item-qty">
          <button class="qty-btn" onclick="changeQty(${c.productId}, -1)">−</button>
          <span class="qty-value">${c.qty}</span>
          <button class="qty-btn" onclick="changeQty(${c.productId}, 1)">+</button>
        </div>
        <div class="cart-item-total">${fmt(c.price * c.qty)}</div>
      </div>`).join('');
    }
    updateCartTotals();
}

function updateCartTotals() {
    const subtotal = cart.reduce((s, c) => s + c.price * c.qty, 0);
    const discountPct = parseFloat(document.getElementById('discountInput').value) || 0;
    const discountAmt = subtotal * (discountPct / 100);
    const afterDiscount = subtotal - discountAmt;
    const gst = afterDiscount * 0.05;
    const total = afterDiscount + gst;
    const profit = cart.reduce((s, c) => s + (c.price - c.cost) * c.qty, 0) - discountAmt;

    document.getElementById('cartSubtotal').textContent = fmt(subtotal);
    document.getElementById('cartGst').textContent = fmt(gst);
    document.getElementById('cartTotal').textContent = fmt(total);
    document.getElementById('cartProfit').textContent = fmt(profit);
}

window.completeSale = function () {
    if (cart.length === 0) {
        showToast('Cart is empty', 'error');
        return;
    }

    const products = DB.get('products', []);
    const sales = DB.get('sales', []);
    const now = new Date().toISOString();
    const receiptNo = DB.get('nextReceiptNo', 1001);
    const subtotal = cart.reduce((s, c) => s + c.price * c.qty, 0);
    const discountPct = parseFloat(document.getElementById('discountInput').value) || 0;
    const discountAmt = subtotal * (discountPct / 100);
    const afterDiscount = subtotal - discountAmt;
    const gst = afterDiscount * 0.05;
    const total = afterDiscount + gst;
    const costTotal = cart.reduce((s, c) => s + c.cost * c.qty, 0);

    // Record sale
    const saleId = DB.get('nextSaleId', 1);
    const sale = {
        id: saleId,
        receiptNo,
        items: cart.map(c => ({
            productId: c.productId,
            name: c.name,
            qty: c.qty,
            price: c.price,
            cost: c.cost
        })),
        subtotal,
        discountPct,
        discountAmt,
        gst,
        total,
        costTotal,
        date: now
    };
    sales.push(sale);
    DB.set('sales', sales);
    DB.set('nextSaleId', saleId + 1);
    DB.set('nextReceiptNo', receiptNo + 1);

    // Deduct stock
    cart.forEach(c => {
        const p = products.find(pr => pr.id === c.productId);
        if (p) p.stock -= c.qty;
    });
    DB.set('products', products);

    // Show receipt
    showReceipt(sale);

    // Confetti!
    triggerConfetti();

    // Reset
    cart = [];
    document.getElementById('discountInput').value = 0;
    renderCart();
    renderBillingProducts();
    showToast('Sale completed! 🎉', 'success');
};

function showReceipt(sale) {
    document.getElementById('receiptNo').textContent = '#' + sale.receiptNo;
    document.getElementById('receiptDate').textContent = new Date(sale.date).toLocaleString('en-IN');
    document.getElementById('receiptItems').innerHTML = sale.items.map(i => `
    <tr>
      <td>${i.name}</td>
      <td>${i.qty}</td>
      <td>${fmt(i.price)}</td>
      <td>${fmt(i.price * i.qty)}</td>
    </tr>`).join('');
    document.getElementById('receiptSubtotal').textContent = fmt(sale.subtotal);
    document.getElementById('receiptDiscount').textContent = '−' + fmt(sale.discountAmt);
    document.getElementById('receiptGst').textContent = fmt(sale.gst);
    document.getElementById('receiptTotal').textContent = fmt(sale.total);
    document.getElementById('receiptModal').classList.add('open');
}

window.closeReceipt = function () {
    document.getElementById('receiptModal').classList.remove('open');
};

window.printReceipt = function () {
    window.print();
};

/* ---------- SALES HISTORY ---------- */
function renderSales() {
    const sales = DB.get('sales', []);
    const products = DB.get('products', []);
    const sorted = [...sales].sort((a, b) => new Date(b.date) - new Date(a.date));

    document.getElementById('salesBody').innerHTML = sorted.length
        ? sorted.map(s => {
            const itemCount = s.items ? s.items.reduce((a, i) => a + i.qty, 0) : (s.quantity || 0);
            const profit = s.total - (s.costTotal || 0);
            return `<tr>
          <td><strong>#${s.receiptNo || s.id}</strong></td>
          <td>${new Date(s.date).toLocaleString('en-IN')}</td>
          <td>${itemCount} items</td>
          <td><strong>${fmt(s.total)}</strong></td>
          <td style="color:var(--success)">${fmt(profit)}</td>
          <td>
            <button class="btn sm" onclick='viewReceipt(${JSON.stringify(s).replace(/'/g, "\\'")})'>🧾 View</button>
          </td>
        </tr>`;
        }).join('')
        : `<tr><td colspan="6" class="muted">No sales recorded yet.</td></tr>`;
}

window.viewReceipt = function (sale) {
    // Normalize for old-format sales
    if (!sale.items) {
        sale.items = [{
            name: sale.productName,
            qty: sale.quantity,
            price: sale.unitPrice,
            cost: (DB.get('products', []).find(p => p.id === sale.productId)?.costPrice) || 0
        }];
        sale.subtotal = sale.total;
        sale.discountAmt = 0;
        sale.gst = 0;
        sale.receiptNo = sale.receiptNo || sale.id;
    }
    showReceipt(sale);
};

/* ---------- STOCK LEVELS ---------- */
function renderStockLevels() {
    const products = DB.get('products', []);
    const sales = DB.get('sales', []);
    const now = new Date();
    const sevenDaysAgo = new Date(now.getTime() - 7 * 86400000);
    const recentSales = sales.filter(s => new Date(s.date) >= sevenDaysAgo);
    const hasHistory = recentSales.length > 0;

    const rows = products.map(p => {
        const unitsSold = recentSales.reduce((sum, s) => {
            if (s.items) {
                const item = s.items.find(i => i.productId === p.id);
                return sum + (item ? item.qty : 0);
            }
            return sum + (s.productId === p.id ? s.quantity : 0);
        }, 0);
        const avgDaily = unitsSold / 7;
        const shelfDays = avgDaily > 0 ? p.stock / avgDaily : null;
        const reorder = avgDaily > 0 ? Math.max(0, Math.ceil(7 * avgDaily + 2 - p.stock)) : 0;
        let status;
        if (!hasHistory || unitsSold === 0) {
            status = `<span class="badge no-data">No recent sales</span>`;
        } else if (shelfDays !== null && shelfDays <= 3) {
            status = `<span class="badge critical">⚠ Reorder now</span>`;
        } else if (shelfDays !== null && shelfDays <= 7) {
            status = `<span class="badge low">Low</span>`;
        } else {
            status = `<span class="badge ok">✓ Healthy</span>`;
        }
        return `<tr>
      <td><strong>${p.name}</strong></td>
      <td>${p.stock}</td>
      <td>${avgDaily.toFixed(2)}</td>
      <td>${shelfDays === null ? '—' : shelfDays.toFixed(1)}</td>
      <td><strong>${reorder}</strong></td>
      <td>${status}</td>
    </tr>`;
    });

    document.getElementById('stockBody').innerHTML = rows.length
        ? rows.join('')
        : `<tr><td colspan="6" class="muted">No products in catalog.</td></tr>`;

    const note = document.getElementById('stockNote');
    note.textContent = !hasHistory
        ? '⚠ Not enough sales data in the last 7 days.'
        : `✨ Analysis based on ${recentSales.length} sale(s) recorded in the last 7 days.`;
}

/* ---------- REPORTS ---------- */
function renderReports() {
    const sales = DB.get('sales', []);
    const products = DB.get('products', []);
    const now = new Date();
    const weekSales = sales.filter(s => new Date(s.date) >= new Date(now.getTime() - 7 * 86400000)).reduce((a, s) => a + s.total, 0);
    const monthSales = sales.filter(s => new Date(s.date) >= new Date(now.getTime() - 30 * 86400000)).reduce((a, s) => a + s.total, 0);
    const invValue = products.reduce((a, p) => a + p.sellingPrice * p.stock, 0);

    animateCounter(document.getElementById('rptWeek'), Math.floor(weekSales));
    animateCounter(document.getElementById('rptMonth'), Math.floor(monthSales));
    document.getElementById('rptTxn').textContent = sales.length;
    animateCounter(document.getElementById('rptInvValue'), Math.floor(invValue));

    // Top sellers
    const totals = {};
    sales.forEach(s => {
        if (s.items) {
            s.items.forEach(i => {
                totals[i.name] = (totals[i.name] || 0) + i.qty;
            });
        } else {
            totals[s.productName] = (totals[s.productName] || 0) + s.quantity;
        }
    });
    const top = Object.entries(totals).sort((a, b) => b[1] - a[1]).slice(0, 10);
    const maxUnits = top[0]?.[1] || 1;
    document.getElementById('topSellers').innerHTML = top.length
        ? top.map(([name, qty], i) => `
        <div class="top-seller">
          <div class="top-seller-rank">${i + 1}</div>
          <div class="top-seller-info">
            ${name}
            <small>${qty} units sold</small>
          </div>
          <div class="top-seller-value">${fmt(qty * (products.find(p => p.name === name)?.sellingPrice || 0))}</div>
        </div>`).join('')
        : '<p class="muted">No sales data yet.</p>';
}

/* ---------- INSIGHTS ---------- */
function renderInsights() {
    const products = DB.get('products', []);
    const sales = DB.get('sales', []);
    const insights = [];

    if (!products.length) insights.push('💡 Add your first product to start tracking inventory.');
    if (!sales.length) insights.push('💡 Record your first sale to begin generating insights.');

    const lowStock = products.filter(p => p.stock <= 5);
    if (lowStock.length) insights.push(`⚠️ ${lowStock.length} product(s) have critically low stock: ${lowStock.map(p => p.name).join(', ')}.`);

    const totals = {};
    sales.forEach(s => {
        if (s.items) s.items.forEach(i => totals[i.name] = (totals[i.name] || 0) + i.qty);
        else totals[s.productName] = (totals[s.productName] || 0) + s.quantity;
    });
    const top = Object.entries(totals).sort((a, b) => b[1] - a[1])[0];
    if (top) insights.push(`🏆 Top seller: ${top[0]} (${top[1]} units sold).`);

    const revenue = sales.reduce((a, s) => a + s.total, 0);
    const cost = sales.reduce((a, s) => a + (s.costTotal || 0), 0);
    if (revenue > 0) insights.push(`💰 Overall gross margin: ${((revenue - cost) / revenue * 100).toFixed(1)}%.`);

    const invValue = products.reduce((a, p) => a + p.sellingPrice * p.stock, 0);
    insights.push(`💎 Total inventory value: ${fmt(invValue)}.`);

    document.getElementById('insightList').innerHTML = insights.length
        ? insights.map(i => `<li>${i}</li>`).join('')
        : `<li>No insights yet.</li>`;
}

/* ---------- RENDER ROUTER ---------- */
function renderPage(page) {
    if (page === 'dashboard') renderDashboard();
    else if (page === 'products') { renderCategoryFilter(); renderProducts(); }
    else if (page === 'billing') renderBillingProducts();
    else if (page === 'sales') renderSales();
    else if (page === 'stock') renderStockLevels();
    else if (page === 'reports') renderReports();
    else if (page === 'insights') renderInsights();
}

/* ---------- PRODUCT CRUD ---------- */
const modal = document.getElementById('productModal');

function openProductModal() {
    document.getElementById('modalTitle').textContent = 'Add Product';
    document.getElementById('productForm').reset();
    document.getElementById('productId').value = '';
    modal.classList.add('open');
}
window.openProductModal = openProductModal;

document.getElementById('addProductBtn').addEventListener('click', openProductModal);
document.getElementById('closeModal').addEventListener('click', () => modal.classList.remove('open'));
document.getElementById('cancelModal').addEventListener('click', () => modal.classList.remove('open'));

window.editProduct = function (id) {
    const p = DB.get('products', []).find(x => x.id === id);
    if (!p) return;
    document.getElementById('modalTitle').textContent = 'Edit Product';
    document.getElementById('productId').value = p.id;
    document.getElementById('pName').value = p.name;
    document.getElementById('pCategory').value = p.category;
    document.getElementById('pCost').value = p.costPrice;
    document.getElementById('pMrp').value = p.sellingPrice;
    document.getElementById('pStock').value = p.stock;
    modal.classList.add('open');
};

window.deleteProduct = function (id) {
    if (!confirm('Delete this product?')) return;
    DB.set('products', DB.get('products', []).filter(p => p.id !== id));
    renderProducts();
    showToast('Product deleted', 'info');
};

document.getElementById('productForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('productId').value;
    const data = {
        name: document.getElementById('pName').value.trim(),
        category: document.getElementById('pCategory').value,
        costPrice: parseFloat(document.getElementById('pCost').value),
        sellingPrice: parseFloat(document.getElementById('pMrp').value),
        stock: parseInt(document.getElementById('pStock').value)
    };
    const products = DB.get('products', []);
    if (id) {
        const idx = products.findIndex(p => p.id === parseInt(id));
        products[idx] = { ...products[idx], ...data };
        showToast('Product updated ✓', 'success');
    } else {
        const newId = DB.get('nextProductId', 1);
        products.push({ id: newId, ...data });
        DB.set('nextProductId', newId + 1);
        showToast('Product added ✓', 'success');
    }
    DB.set('products', products);
    modal.classList.remove('open');
    renderProducts();
});

/* ---------- SETTINGS ---------- */
window.exportData = function () {
    const data = {
        products: DB.get('products', []),
        sales: DB.get('sales', []),
        exportedAt: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `discounts-backup-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Data exported ✓', 'success');
};

document.getElementById('importFile').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
        try {
            const data = JSON.parse(ev.target.result);
            if (data.products) DB.set('products', data.products);
            if (data.sales) DB.set('sales', data.sales);
            showToast('Data imported ✓', 'success');
            navigate('dashboard');
        } catch {
            showToast('Invalid file', 'error');
        }
    };
    reader.readAsText(file);
});

window.resetAllData = function () {
    if (!confirm('⚠️ This will delete ALL data. Are you sure?')) return;
    localStorage.clear();
    location.reload();
};

document.getElementById('themeSelect').addEventListener('change', (e) => {
    document.body.className = '';
    if (e.target.value !== 'aurora') document.body.classList.add('theme-' + e.target.value);
    localStorage.setItem('theme', e.target.value);
    showToast('Theme changed ✓', 'info');
});

/* ---------- TOAST ---------- */
function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    const icons = { success: '✅', error: '❌', info: 'ℹ️' };
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<span class="toast-icon">${icons[type]}</span><span class="toast-msg">${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
        toast.classList.add('hiding');
        setTimeout(() => toast.remove(), 400);
    }, 3000);
}
window.showToast = showToast;

/* ---------- PARTICLES ---------- */
function initParticles() {
    const canvas = document.getElementById('particleCanvas');
    const ctx = canvas.getContext('2d');
    let particles = [];
    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < 60; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.3,
            vy: (Math.random() - 0.5) * 0.3,
            r: Math.random() * 2 + 0.5,
            alpha: Math.random() * 0.5 + 0.2
        });
    }

    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.x += p.vx; p.y += p.vy;
            if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
            if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(167, 139, 250, ${p.alpha})`;
            ctx.fill();
        });
        // Connect nearby particles
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 120) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(167, 139, 250, ${0.15 * (1 - dist / 120)})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(draw);
    }
    draw();
}

/* ---------- CONFETTI ---------- */
function triggerConfetti() {
    const canvas = document.getElementById('confettiCanvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ['#8b5cf6', '#ec4899', '#06b6d4', '#f59e0b', '#10b981', '#ef4444'];
    const pieces = [];
    for (let i = 0; i < 120; i++) {
        pieces.push({
            x: canvas.width / 2,
            y: canvas.height / 2,
            vx: (Math.random() - 0.5) * 15,
            vy: (Math.random() - 1) * 15 - 5,
            r: Math.random() * 6 + 3,
            color: colors[Math.floor(Math.random() * colors.length)],
            rot: Math.random() * 360,
            vr: (Math.random() - 0.5) * 10,
            life: 1
        });
    }
    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        let alive = false;
        pieces.forEach(p => {
            if (p.life <= 0) return;
            alive = true;
            p.x += p.vx; p.y += p.vy;
            p.vy += 0.4;
            p.rot += p.vr;
            p.life -= 0.012;
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rot * Math.PI / 180);
            ctx.globalAlpha = p.life;
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * 1.5);
            ctx.restore();
        });
        if (alive) requestAnimationFrame(draw);
        else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    draw();
}

/* ---------- LIVE CLOCK ---------- */
function updateClock() {
    const now = new Date();
    document.getElementById('liveTime').textContent = now.toLocaleTimeString('en-IN');
    document.getElementById('liveDate').textContent = now.toLocaleDateString('en-IN', {
        weekday: 'short', day: 'numeric', month: 'short'
    });
}
setInterval(updateClock, 1000);
updateClock();

/* ---------- 3D TILT ---------- */
document.querySelectorAll('[data-tilt]').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const rotateX = ((y - rect.height / 2) / rect.height) * -6;
        const rotateY = ((x - rect.width / 2) / rect.width) * 6;
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
});

/* ---------- FAB ---------- */
const fabBtn = document.getElementById('fabBtn');
const fabMenu = document.getElementById('fabMenu');
fabBtn.addEventListener('click', () => {
    fabBtn.classList.toggle('open');
    fabMenu.classList.toggle('open');
});
document.addEventListener('click', (e) => {
    if (!e.target.closest('.fab-container')) {
        fabBtn.classList.remove('open');
        fabMenu.classList.remove('open');
    }
});

/* ---------- SEARCH ---------- */
document.getElementById('globalSearch').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        const q = e.target.value.toLowerCase().trim();
        if (!q) return;
        const products = DB.get('products', []);
        const match = products.find(p => p.name.toLowerCase().includes(q));
        if (match) {
            navigate('products');
            showToast(`Found: ${match.name}`, 'info');
        } else {
            showToast('No results found', 'error');
        }
    }
});
document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        document.getElementById('globalSearch').focus();
    }
    if (e.key === '?' && !e.target.matches('input, textarea, select')) {
        document.getElementById('shortcutModal').classList.add('open');
    }
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal.open').forEach(m => m.classList.remove('open'));
    }
    // Number shortcuts
    if (!e.target.matches('input, textarea, select')) {
        const map = { '1': 'dashboard', '2': 'products', '3': 'billing', '4': 'sales', '5': 'stock' };
        if (map[e.key]) navigate(map[e.key]);
    }
});

/* ---------- BILLING SEARCH ---------- */
document.getElementById('billingSearch')?.addEventListener('input', renderBillingProducts);
document.getElementById('discountInput')?.addEventListener('input', updateCartTotals);

/* ---------- NOTIF ---------- */
document.getElementById('notifBtn').addEventListener('click', () => {
    const products = DB.get('products', []);
    const low = products.filter(p => p.stock <= 10);
    if (low.length) {
        showToast(`${low.length} product(s) need restocking`, 'info');
        navigate('stock');
    } else {
        showToast('All stock levels healthy ✓', 'success');
    }
});

function updateNotifDot() {
    const products = DB.get('products', []);
    const lowCount = products.filter(p => p.stock <= 10).length;
    const dot = document.getElementById('notifDot');
    dot.textContent = lowCount;
    dot.style.display = lowCount > 0 ? 'grid' : 'none';
}

document.getElementById('shortcutBtn').addEventListener('click', () => {
    document.getElementById('shortcutModal').classList.add('open');
});

/* ---------- INIT ---------- */
seedIfEmpty();
const savedTheme = localStorage.getItem('theme');
if (savedTheme && savedTheme !== 'aurora') document.body.classList.add('theme-' + savedTheme);
if (savedTheme) document.getElementById('themeSelect').value = savedTheme;

initParticles();
navigate('dashboard');
updateNotifDot();
setTimeout(() => showToast('Welcome to Discounts Pro! 🎉', 'success'), 500);/* =========================================================
   LANGUAGE SWITCHER + CHATBOT INIT
   ========================================================= */

/* ---------- LANGUAGE SWITCHER ---------- */
const langBtn = document.getElementById('langBtn');
const langDropdown = document.getElementById('langDropdown');
const currentLangEl = document.getElementById('currentLang');

// Load saved language
const savedLang = localStorage.getItem('lang') || 'en';
currentLangEl.textContent = LANG_META[savedLang].code;
applyTranslations(savedLang);
document.querySelectorAll('.lang-option').forEach(opt => {
    if (opt.dataset.lang === savedLang) opt.classList.add('active');
});

langBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    langDropdown.classList.toggle('open');
});

document.addEventListener('click', (e) => {
    if (!e.target.closest('.lang-switcher')) {
        langDropdown.classList.remove('open');
    }
});

document.querySelectorAll('.lang-option').forEach(opt => {
    opt.addEventListener('click', () => {
        const lang = opt.dataset.lang;
        localStorage.setItem('lang', lang);
        currentLangEl.textContent = LANG_META[lang].code;
        applyTranslations(lang);
        document.querySelectorAll('.lang-option').forEach(o => o.classList.remove('active'));
        opt.classList.add('active');
        langDropdown.classList.remove('open');
        showToast(`${LANG_META[lang].flag} ${LANG_META[lang].name} activated`, 'success');
        // Re-render current page for dynamic content
        const activePage = document.querySelector('.nav-link.active')?.dataset.page;
        if (activePage) renderPage(activePage);
    });
});

/* ---------- CHATBOT INIT ---------- */
Chatbot.init();

/* ---------- KEYBOARD SHORTCUT: C for Chat ---------- */
document.addEventListener('keydown', (e) => {
    if (e.target.matches('input, textarea, select')) return;
    if (e.key === 'c' || e.key === 'C') {
        e.preventDefault();
        Chatbot.toggle();
    }
});