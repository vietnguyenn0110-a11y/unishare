/* ============================================================
   📦 UNISHARE – SHARED.JS (v6.1)
   Dữ liệu động, phân quyền, doanh thu chính xác, đầy đủ các hàm dùng chung
   ============================================================ */

/* ---------- 1. MOCK DATA ---------- */
const CATS = [
  { ic: '📸', lb: 'Máy ảnh\n& Thiết bị', bg: '#FFF3EE' },
  { ic: '📚', lb: 'Sách &\nGiáo trình', bg: '#EEF7FF' },
  { ic: '🎭', lb: 'Cosplay\n& Phục trang', bg: '#F5EEFF' },
  { ic: '🏕️', lb: 'Dã ngoại\n& Du lịch', bg: '#EEFBF5' },
  { ic: '🏸', lb: 'Thể thao\n& Gym', bg: '#FFFAEE' },
  { ic: '💻', lb: 'Công nghệ\n& Điện tử', bg: '#EEF2FF' },
  { ic: '🎮', lb: 'Game &\nGiải trí', bg: '#FEEEEE' },
  { ic: '🎨', lb: 'Nghệ thuật\n& Sáng tạo', bg: '#FFFFF0' }
];

const DEFAULT_PRODS = [
  {
    id: 1,
    name: 'Máy ảnh Sony A6000 + Lens 16-50mm kit',
    img: 'https://picsum.photos/seed/cam-sony-a6000/400/300',
    day: 120000,
    dep: 3000000,
    rate: 4.8,
    rev: 34,
    loc: 'ĐH Bách Khoa HN',
    tag: 'Hot',
    stock: 1,
    ownerEmail: 'vietnb@ulis.vnu.edu.vn',
    isActive: true,
    reviews: [
      { user: 'Khánh Vy', rating: 5, comment: 'Chụp rất ưng ý!' },
      { user: 'Minh Tú', rating: 4, comment: 'Máy hoạt động tốt, giao đúng hẹn.' }
    ]
  },
  {
    id: 2,
    name: 'Bộ Giáo trình Kế toán – Kiểm toán HK2 (6 cuốn)',
    img: 'https://picsum.photos/seed/books-study77/400/300',
    day: 5000,
    dep: 150000,
    rate: 4.5,
    rev: 120,
    loc: 'ĐH Kinh tế QD',
    tag: 'Phổ biến',
    stock: 1,
    ownerEmail: 'vietnb@ulis.vnu.edu.vn',
    isActive: true,
    reviews: [
      { user: 'Thu Hà', rating: 5, comment: 'Sách sạch đẹp, tiết kiệm được nhiều.' },
      { user: 'Văn Nam', rating: 4, comment: 'Giao đúng bộ, có thể thuê cả kỳ.' }
    ]
  },
  {
    id: 3,
    name: 'Full set Cosplay Hu Tao – Genshin Impact',
    img: 'https://picsum.photos/seed/costume-anime/400/300',
    day: 150000,
    dep: 1500000,
    rate: 4.9,
    rev: 18,
    loc: 'ĐH KHXH&NV HCM',
    tag: 'Mới',
    stock: 1,
    ownerEmail: 'vietnb@ulis.vnu.edu.vn',
    isActive: true,
    reviews: [
      { user: 'Ngọc Ánh', rating: 5, comment: 'Chất liệu tuyệt vời, form đẹp.' },
      { user: 'Hải Yến', rating: 5, comment: 'Giặt sạch sẽ, thơm tho.' }
    ]
  },
  {
    id: 4,
    name: 'Lều Naturehike 4 người + 2 Túi ngủ chống lạnh',
    img: 'https://picsum.photos/seed/camping-tent-88/400/300',
    day: 80000,
    dep: 800000,
    rate: 4.7,
    rev: 56,
    loc: 'ĐH Quốc gia HN',
    tag: 'Hot',
    stock: 1,
    ownerEmail: 'vietnb@ulis.vnu.edu.vn',
    isActive: true,
    reviews: [
      { user: 'Hải Đăng', rating: 5, comment: 'Lều dễ dựng, chắc chắn.' },
      { user: 'Mai Lan', rating: 4, comment: 'Túi ngủ ấm, đi cắm trại cực êm.' }
    ]
  },
  {
    id: 5,
    name: 'Vợt Cầu lông Yonex Astrox 88S Pro (full cước)',
    img: 'https://picsum.photos/seed/sport-racket55/400/300',
    day: 30000,
    dep: 500000,
    rate: 4.6,
    rev: 89,
    loc: 'ĐH TDTT Hà Nội',
    tag: null,
    stock: 1,
    ownerEmail: 'vietnb@ulis.vnu.edu.vn',
    isActive: true,
    reviews: [
      { user: 'Quốc Khánh', rating: 5, comment: 'Vợt xịn, căng cước ngon.' },
      { user: 'Thanh Hằng', rating: 5, comment: 'Cảm giác đánh rất đầm tay.' }
    ]
  },
  {
    id: 6,
    name: 'iPad Air M1 64GB WiFi + Apple Pencil Gen 2',
    img: 'https://picsum.photos/seed/ipad-air-m1/400/300',
    day: 100000,
    dep: 8000000,
    rate: 4.8,
    rev: 42,
    loc: 'ĐH FPT Hà Nội',
    tag: 'Mới',
    stock: 1,
    ownerEmail: 'vietnb@ulis.vnu.edu.vn',
    isActive: true,
    reviews: [
      { user: 'Minh Tú', rating: 5, comment: 'Máy mới 99%, mượt mà.' },
      { user: 'Phương Anh', rating: 5, comment: 'Pin trâu, vẽ đồ họa cực mượt.' }
    ]
  }
];

/* ---------- 2. KHỞI TẠO DỮ LIỆU ---------- */
function initDatabase() {
  if (!loadData('US_PRODS')) {
    saveData('US_PRODS', DEFAULT_PRODS);
  }
}
initDatabase();

/* ---------- 3. TIỆN ÍCH ---------- */
const vnd = (n) => (typeof n === 'number' && !isNaN(n) ? n.toLocaleString('vi-VN') + 'đ' : '0đ');

function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('on');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => el.classList.remove('on'), 2600);
}

function saveData(key, data) {
  try { localStorage.setItem(key, JSON.stringify(data)); } catch (e) {}
}

function loadData(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch (e) { return null; }
}

function calculateTotal(price, qty, days, deposit) {
  const rentTotal = price * qty * days;
  const depositTotal = deposit * qty;
  return { rentTotal, depositTotal, grandTotal: rentTotal + depositTotal };
}

/* ---------- 4. TRUY XUẤT SẢN PHẨM (PHÂN QUYỀN) ---------- */
function getPublicProducts() {
  const prods = loadData('US_PRODS') || [];
  return prods.filter(p => p.isActive !== false);
}

function getSellerProducts(email) {
  const prods = loadData('US_PRODS') || [];
  return prods.filter(p => p.ownerEmail === email);
}

function getProductById(id) {
  return getPublicProducts().find(p => p.id === id);
}

function _getAllProducts() {
  return loadData('US_PRODS') || [];
}

/* ---------- 5. QUẢN LÝ SẢN PHẨM (SELLER) ---------- */
function addProduct(data) {
  const user = checkAuth();
  if (!user) { showToast('❌ Vui lòng đăng nhập để đăng đồ'); return null; }
  let prods = loadData('US_PRODS') || [];
  const newId = prods.length ? Math.max(...prods.map(p => p.id)) + 1 : 1;
  const newProduct = {
    id: newId,
    name: data.name,
    img: data.img || 'https://picsum.photos/400/300',
    day: data.day,
    dep: data.dep,
    rate: 0,
    rev: 0,
    loc: data.loc || 'ĐH Quốc gia HN',
    tag: 'Mới',
    stock: data.stock || 1,
    category: data.category || '📸',
    ownerEmail: user.email,
    isActive: true,
    reviews: []
  };
  prods.push(newProduct);
  saveData('US_PRODS', prods);
  showToast('✅ Đã thêm đồ mới!');
  return newProduct;
}

function deleteProduct(id) {
  const user = checkAuth();
  let prods = loadData('US_PRODS') || [];
  const idx = prods.findIndex(p => p.id === id && p.ownerEmail === user?.email);
  if (idx === -1) { showToast('⚠️ Bạn không có quyền xóa sản phẩm này'); return false; }
  prods[idx].isActive = false;
  saveData('US_PRODS', prods);
  showToast('🗑️ Đã ẩn sản phẩm');
  return true;
}

/* ---------- 6. GIỎ HÀNG ---------- */
function updateCartBadge() {
  const cart = loadData('US_CART') || [];
  const total = cart.reduce((sum, item) => sum + (item.qty || 0), 0);
  const badge = document.getElementById('cartBdg');
  if (badge) badge.textContent = total;
}

function addToCart(id, qty = 1, rentDays = 1) {
  const product = getProductById(id);
  if (!product) { showToast('❌ Sản phẩm không khả dụng'); return; }
  const maxStock = product.stock || 1;
  let cart = loadData('US_CART') || [];
  const idx = cart.findIndex(item => item.id === id);
  if (idx > -1) {
    cart[idx].qty = Math.min(cart[idx].qty + qty, maxStock);
    cart[idx].rentDays = rentDays;
  } else {
    cart.push({ id, qty: Math.min(qty, maxStock), rentDays });
  }
  saveData('US_CART', cart);
  updateCartBadge();
  showToast('🛒 Đã thêm vào giỏ hàng');
}

/* ---------- 7. YÊU THÍCH ---------- */
function isWished(id) { return (loadData('US_WISHLIST') || []).includes(id); }

function toggleWish(id) {
  let wishlist = loadData('US_WISHLIST') || [];
  const idx = wishlist.indexOf(id);
  if (idx === -1) wishlist.push(id);
  else wishlist.splice(idx, 1);
  saveData('US_WISHLIST', wishlist);
  return wishlist.includes(id);
}

/* ---------- 8. THUÊ NGAY ---------- */
function prepareCheckout(id, qty = 1, rentDays = 1) {
  localStorage.removeItem('US_CHECKOUT_TEMP');
  const product = getProductById(id);
  if (!product) { showToast('❌ Sản phẩm không tồn tại hoặc đã gỡ'); return; }
  const totals = calculateTotal(product.day, qty, rentDays, product.dep);
  saveData('US_CHECKOUT_TEMP', {
    id: product.id, name: product.name, img: product.img,
    day: product.day, dep: product.dep, loc: product.loc,
    qty, rentDays, ...totals
  });
  window.location.href = 'checkout.html';
}

/* ---------- 9. ĐƠN HÀNG & DOANH THU ---------- */
function createOrder(orderData) {
  const orders = getOrders();
  const newOrder = {
    ...orderData,
    orderId: 'US-' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).substring(2,6).toUpperCase(),
    createdAt: new Date().toISOString(),
    status: 'Đang chờ nhận đồ'
  };
  orders.push(newOrder);
  saveData('US_ORDERS', orders);
  return newOrder;
}

function getOrders() {
  return loadData('US_ORDERS') || [];
}

function getSellerOrders(email) {
  const allOrders = getOrders();
  const sellerProducts = getSellerProducts(email);
  const sellerProductIds = new Set(sellerProducts.map(p => p.id));
  return allOrders.filter(order =>
    order.items && order.items.some(item => sellerProductIds.has(item.id))
  );
}

function getSellerRevenueInOrder(order, email) {
  const sellerProducts = getSellerProducts(email);
  const sellerProductIds = new Set(sellerProducts.map(p => p.id));
  let revenue = 0;
  if (!order.items) return 0;
  order.items.forEach(item => {
    if (sellerProductIds.has(item.id)) {
      const product = sellerProducts.find(p => p.id === item.id);
      if (product) {
        const totals = calculateTotal(product.day, item.qty, item.rentDays, product.dep);
        revenue += totals.rentTotal + totals.depositTotal;
      } else {
        const rent = item.rentTotal || (item.day * item.qty * item.rentDays) || 0;
        const dep = item.depositTotal || (item.dep * item.qty) || 0;
        revenue += rent + dep;
      }
    }
  });
  return revenue;
}

function getSellerStats(email) {
  const orders = getSellerOrders(email);
  let totalRevenue = 0;
  let totalDeposit = 0;
  const orderCount = orders.length;
  orders.forEach(order => {
    const sellerItems = order.items.filter(item => {
      const sellerProductIds = new Set(getSellerProducts(email).map(p => p.id));
      return sellerProductIds.has(item.id);
    });
    sellerItems.forEach(item => {
      const product = getSellerProducts(email).find(p => p.id === item.id);
      if (product) {
        const totals = calculateTotal(product.day, item.qty, item.rentDays, product.dep);
        totalRevenue += totals.rentTotal;
        totalDeposit += totals.depositTotal;
      } else {
        totalRevenue += (item.rentTotal || (item.day * item.qty * item.rentDays) || 0);
        totalDeposit += (item.depositTotal || (item.dep * item.qty) || 0);
      }
    });
  });
  return { totalRevenue, totalDeposit, orderCount };
}

/* ---------- 10. AUTH & UI ---------- */
let _dropOpen = false;

function checkAuth() { return loadData('US_USER') || null; }

function updateAuthUI() {
  const user = checkAuth();
  const btn = document.getElementById('loginBtn');
  if (!btn) return;
  if (user) {
    btn.textContent = '👤 ' + user.ten;
    btn.classList.add('loggedin');
  } else {
    btn.textContent = 'Đăng nhập';
    btn.classList.remove('loggedin');
  }
  renderLoginDrop();
}

function renderLoginDrop() {
  const drop = document.getElementById('loginDrop');
  if (!drop) return;
  const user = checkAuth();
  if (!user) {
    drop.innerHTML = `
      <div class="drop-title">Chào mừng đến<br><em>UniShare!</em></div>
      <div class="drop-sub">Đăng nhập để thuê đồ ngay hôm nay</div>
      <input class="drop-input" type="text" id="dEmail" placeholder="Email sinh viên / SĐT">
      <input class="drop-input" type="password" id="dPass" placeholder="Mật khẩu">
      <button class="drop-submit" onclick="doLogin()">Đăng nhập</button>
      <button class="drop-reg" onclick="doLogin()">Tạo tài khoản mới</button>
    `;
  } else {
    drop.innerHTML = `
      <div style="font-weight:800; font-size:16px; margin-bottom:12px;">👤 ${user.ten}</div>
      <button class="drop-submit" onclick="window.location.href='orders.html'">📋 Đơn hàng của tôi</button>
      <button class="drop-submit" onclick="window.location.href='seller.html'">⚙️ Quản lý tài sản</button>
      <button class="drop-submit" onclick="doLogout()" style="background:#eee; color:#333;">Đăng xuất</button>
    `;
  }
}

function doLogin() {
  const emailField = document.getElementById('dEmail');
  const email = emailField ? emailField.value.trim() : '';
  const finalEmail = email || 'vietnb@ulis.vnu.edu.vn';
  const name = finalEmail.split('@')[0];
  saveData('US_USER', {
    ten: name.charAt(0).toUpperCase() + name.slice(1),
    truong: 'ULIS',
    mssv: '23010001',
    email: finalEmail
  });
  updateAuthUI();
  showToast('✅ Chào mừng ' + name + ' đến với UniShare!');
  _dropOpen = false;
  const drop = document.getElementById('loginDrop');
  if (drop) drop.classList.remove('show');
}

function doLogout() {
  localStorage.removeItem('US_USER');
  location.reload();
}

function toggleDrop() {
  _dropOpen = !_dropOpen;
  const drop = document.getElementById('loginDrop');
  if (!drop) return;
  if (_dropOpen) {
    renderLoginDrop();
    drop.classList.add('show');
  } else {
    drop.classList.remove('show');
  }
}

document.addEventListener('click', function(e) {
  if (!e.target.closest('.hdr-acts') && _dropOpen) {
    _dropOpen = false;
    const drop = document.getElementById('loginDrop');
    if (drop) drop.classList.remove('show');
  }
});

document.addEventListener('DOMContentLoaded', function() {
  updateCartBadge();
  updateAuthUI();
});