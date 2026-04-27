// 工具函数

// 显示弹窗提示
function showToast(message, type = 'success') {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.className = `toast show ${type}`;
  
  setTimeout(() => {
    toast.classList.remove('show');
  }, 2000);
}

// 获取购物车数据
function getCart() {
  const cart = localStorage.getItem('cart');
  return cart ? JSON.parse(cart) : [];
}

// 保存购物车数据
function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
}

// 更新购物车数量显示
function updateCartCount() {
  const cart = getCart();
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartCountElement = document.getElementById('cart-count');
  if (cartCountElement) {
    cartCountElement.textContent = count;
  }
}

// 添加商品到购物车
function addToCart(productId, quantity = 1, specs = {}) {
  const cart = getCart();
  const product = products.find(p => p.id === productId);
  
  if (!product) {
    showToast('商品不存在', 'error');
    return false;
  }
  
  // 检查购物车中是否已存在相同规格的商品
  const existingItem = cart.find(item => 
    item.productId === productId && 
    JSON.stringify(item.specs) === JSON.stringify(specs)
  );
  
  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({
      id: Date.now(), // 唯一标识符
      productId: productId,
      quantity: quantity,
      specs: specs,
      selected: true // 默认选中
    });
  }
  
  saveCart(cart);
  showToast('已添加到购物车');
  return true;
}

// 更新购物车商品数量
function updateCartQuantity(cartItemId, quantity) {
  const cart = getCart();
  const item = cart.find(item => item.id === cartItemId);
  
  if (item) {
    item.quantity = Math.max(1, quantity);
    saveCart(cart);
    return true;
  }
  return false;
}

// 从购物车删除商品
function removeFromCart(cartItemId) {
  let cart = getCart();
  cart = cart.filter(item => item.id !== cartItemId);
  saveCart(cart);
  showToast('已从购物车移除');
  return true;
}

// 切换购物车商品选中状态
function toggleCartItemSelection(cartItemId) {
  const cart = getCart();
  const item = cart.find(item => item.id === cartItemId);
  
  if (item) {
    item.selected = !item.selected;
    saveCart(cart);
    return true;
  }
  return false;
}

// 全选/取消全选购物车
function toggleAllCartItems(selected) {
  const cart = getCart();
  cart.forEach(item => {
    item.selected = selected;
  });
  saveCart(cart);
  return true;
}

// 计算购物车总价
function calculateCartTotal() {
  const cart = getCart();
  let total = 0;
  
  cart.forEach(item => {
    if (item.selected) {
      const product = products.find(p => p.id === item.productId);
      if (product) {
        total += product.price * item.quantity;
      }
    }
  });
  
  return total;
}

// 获取收藏数据
function getFavorites() {
  const favorites = localStorage.getItem('favorites');
  return favorites ? JSON.parse(favorites) : [];
}

// 保存收藏数据
function saveFavorites(favorites) {
  localStorage.setItem('favorites', JSON.stringify(favorites));
}

// 检查商品是否已收藏
function checkFavorite(productId) {
  const favorites = getFavorites();
  return favorites.includes(productId);
}

// 切换收藏状态
function toggleFavorite(button) {
  const productId = parseInt(button.dataset.id);
  let favorites = getFavorites();
  
  if (favorites.includes(productId)) {
    // 取消收藏
    favorites = favorites.filter(id => id !== productId);
    button.innerHTML = '<i class="far fa-heart"></i>';
    button.querySelector('i').style.color = 'inherit';
    showToast('已取消收藏');
  } else {
    // 添加收藏
    favorites.push(productId);
    button.innerHTML = '<i class="fas fa-heart"></i>';
    button.querySelector('i').style.color = 'var(--primary-color)';
    showToast('已添加到收藏');
  }
  
  saveFavorites(favorites);
  
  // 添加缩放动画
  button.style.transform = 'scale(0.9)';
  setTimeout(() => {
    button.style.transform = 'scale(1)';
  }, 150);
}

// 获取商品详情
function getProductDetail(productId) {
  return products.find(p => p.id === productId);
}

// 根据分类获取商品
function getProductsByCategory(categoryId) {
  if (categoryId === 'all') {
    return products;
  }
  return products.filter(p => p.category === categoryId);
}

// 搜索商品
function searchProducts(keyword) {
  if (!keyword || keyword.trim() === '') {
    return products;
  }
  
  const lowerKeyword = keyword.toLowerCase();
  return products.filter(p => 
    p.title.toLowerCase().includes(lowerKeyword) ||
    p.description.toLowerCase().includes(lowerKeyword)
  );
}

// 排序商品
function sortProducts(productsList, sortOption) {
  const sorted = [...productsList];
  
  switch (sortOption) {
    case 'price-asc':
      sorted.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      sorted.sort((a, b) => b.price - a.price);
      break;
    case 'sales':
      sorted.sort((a, b) => b.sales - a.sales);
      break;
    case 'rating':
      sorted.sort((a, b) => b.rating - a.rating);
      break;
    default:
      // 综合排序（默认）
      break;
  }
  
  return sorted;
}

// 价格区间筛选
function filterByPrice(productsList, minPrice, maxPrice) {
  return productsList.filter(p => 
    p.price >= minPrice && p.price <= maxPrice
  );
}

// 格式化价格
function formatPrice(price) {
  return '¥' + price.toFixed(2);
}

// 获取URL参数
function getUrlParam(paramName) {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get(paramName);
}

// 模拟用户登录状态
function isLoggedIn() {
  return localStorage.getItem('isLoggedIn') === 'true';
}

// 获取当前用户信息
function getCurrentUser() {
  const user = localStorage.getItem('currentUser');
  return user ? JSON.parse(user) : null;
}

// 登录
function login(username, password) {
  // 模拟登录验证
  if (username && password) {
    const user = {
      id: Date.now(),
      username: username,
      email: `${username}@example.com`,
      avatar: null,
      createdAt: new Date().toISOString()
    };
    
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('currentUser', JSON.stringify(user));
    showToast('登录成功');
    return true;
  }
  
  showToast('用户名或密码不能为空', 'error');
  return false;
}

// 注册
function register(username, email, password, confirmPassword) {
  // 模拟注册验证
  if (!username || !email || !password || !confirmPassword) {
    showToast('请填写完整信息', 'error');
    return false;
  }
  
  if (password !== confirmPassword) {
    showToast('两次输入的密码不一致', 'error');
    return false;
  }
  
  if (password.length < 6) {
    showToast('密码长度不能少于6位', 'error');
    return false;
  }
  
  // 注册成功后自动登录
  const user = {
    id: Date.now(),
    username: username,
    email: email,
    avatar: null,
    createdAt: new Date().toISOString()
  };
  
  localStorage.setItem('isLoggedIn', 'true');
  localStorage.setItem('currentUser', JSON.stringify(user));
  showToast('注册成功，已自动登录');
  return true;
}

// 退出登录
function logout() {
  localStorage.removeItem('isLoggedIn');
  localStorage.removeItem('currentUser');
  showToast('已退出登录');
}

// 初始化
document.addEventListener('DOMContentLoaded', function() {
  // 初始化购物车数量
  updateCartCount();
});
