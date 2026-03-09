// Dados dos produtos
const products = [
    {
        id: 1,
        name: "SocksBurguer",
        price: 14.99,
        image: "https://ameias.pt/cdn/shop/files/Canon0387.jpg?v=1698325960&width=2000",
        description: "Meias SocksBurguer térmicas e impermiaveis, quentinhas e divertidas — uma boa compra para os dias frios!"
    },
    {
        id: 2,
        name: "SocksBigBurguer",
        price: 14.99,
        image: "https://ameias.pt/cdn/shop/files/Canon0415.jpg?v=1698325966&width=600",
        description: "Meias SocksBigBurguer térmicas e impermiaveis, quentinhas e divertidas — uma boa compra para os dias frios!"
    },
    {
        id: 3,
        name: "BeerSocks",
        price: 17.99,
        image: "https://ameias.pt/cdn/shop/files/Canon0471.jpg?v=1701184149&width=800",
        description: "Meias BeerSocks térmicas e impermiaveis, quentinhas e divertidas — uma boa compra para os dias frios!"
    },
    {
        id: 4,
        name: "LemonSocks",
        price: 14.99,
        image: "https://ameias.pt/cdn/shop/files/Sobrinhasmalucas-56.jpg?v=1702990355&width=2000",
        description: "Meias LemonSocks térmicas e impermiaveis, quentinhas e divertidas — uma boa compra para os dias frios!"
    },
    {
        id: 5,
        name: "PopSocksCorn",
        price: 14.99,
        image: "https://ameias.pt/cdn/shop/files/Maria1011-1.jpg?v=1699631533&width=2000",
        description: "Meias PopSocksCorn térmicas e impermiaveis, quentinhas e divertidas — uma boa compra para os dias frios!"
    },
    {
        id: 6,
        name: "CokeSocks",
        price: 14.99,
        image: "https://ameias.pt/cdn/shop/files/meias_divertidas_originais_coca_cola.jpg?v=1747302952&width=2000",
        description: "Meias CokeSocks térmicas e impermiaveis, quentinhas e divertidas — uma boa compra para os dias frios!"
    },
    {
        id: 7,
        name: "HeroMommySocks",
        price: 44.99,
        image: "https://ameias.pt/cdn/shop/files/mae-4.jpg?v=1712673292&width=1000",
        description: "Meias HeroMommySocks térmicas e impermiaveis, quentinhas e divertidas — uma boa compra para os dias frios!"
    },
    {
        id: 8,
        name: "ALWAYSinSOCKSLOVE",
        price: 44.99,
        image: "https://ameias.pt/cdn/shop/files/love-ameias--5-2.jpg?v=1705427861&width=2000",
        description: "Meias ALWAYSinSOCKSLOVE térmicas e impermiaveis, quentinhas e divertidas — uma boa compra para os dias frios!"
    },
    {
        id: 9,
        name: "LoveGodSocks",
        price: 39.99,
        image: "https://ameias.pt/cdn/shop/files/love-ameias.jpg?v=1705427500&width=2000",
        description: "Meias LoveGodSocks térmicas e impermiaveis, quentinhas e divertidas — uma boa compra para os dias frios!"
    },
];

// Gestão de Autenticação
let currentUser = null;
let pendingCheckoutAfterLogin = false;

const USERS_KEY = 'sockseca-users';
const CURRENT_USER_KEY = 'sockseca-current-user';

function getUsers() {
    const saved = localStorage.getItem(USERS_KEY);
    if (!saved) return [];
    try {
        return JSON.parse(saved);
    } catch (e) {
        console.error('Erro ao ler utilizadores:', e);
        return [];
    }
}

function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function loadCurrentUser() {
    const saved = localStorage.getItem(CURRENT_USER_KEY);
    if (!saved) {
        currentUser = null;
        updateAuthUI();
        return;
    }
    try {
        currentUser = JSON.parse(saved);
    } catch (e) {
        console.error('Erro ao ler sessão do utilizador:', e);
        currentUser = null;
    }
    updateAuthUI();
}

function saveCurrentUser() {
    if (currentUser) {
        localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(currentUser));
    } else {
        localStorage.removeItem(CURRENT_USER_KEY);
    }
}

function registerUser({ username, email, password }) {
    const users = getUsers();
    const usernameExists = users.some(u => u.username.toLowerCase() === username.toLowerCase());
    const emailExists = users.some(u => u.email.toLowerCase() === email.toLowerCase());

    if (usernameExists) {
        alert('Este username já está a ser usado.');
        return false;
    }
    if (emailExists) {
        alert('Este email já está registado.');
        return false;
    }

    const newUser = {
        id: 'USR-' + Date.now(),
        username,
        email,
        password
    };

    users.push(newUser);
    saveUsers(users);
    currentUser = { id: newUser.id, username: newUser.username, email: newUser.email };
    saveCurrentUser();
    updateAuthUI();
    return true;
}

function loginUser({ identifier, password }) {
    const users = getUsers();
    const user = users.find(u =>
        u.username.toLowerCase() === identifier.toLowerCase() ||
        u.email.toLowerCase() === identifier.toLowerCase()
    );

    if (!user || user.password !== password) {
        alert('Credenciais inválidas. Verifica os dados.');
        return false;
    }

    currentUser = { id: user.id, username: user.username, email: user.email };
    saveCurrentUser();
    updateAuthUI();
    return true;
}

function logoutUser() {
    currentUser = null;
    saveCurrentUser();
    updateAuthUI();
}

function updateAuthUI() {
    const accountLabel = document.getElementById('accountLabel');
    const authSessionInfo = document.getElementById('authSessionInfo');
    const logoutBtn = document.getElementById('logoutBtn');

    if (!accountLabel) return;

    if (currentUser) {
        accountLabel.textContent = currentUser.username || currentUser.email;
        if (authSessionInfo) {
            authSessionInfo.textContent = `Sessão iniciada como ${currentUser.username || currentUser.email}.`;
        }
        if (logoutBtn) {
            logoutBtn.classList.remove('hidden');
        }
    } else {
        accountLabel.textContent = 'Entrar / Registar';
        if (authSessionInfo) {
            authSessionInfo.textContent = 'Não tens conta? Usa o separador "Registar".';
        }
        if (logoutBtn) {
            logoutBtn.classList.add('hidden');
        }
    }
}

function openAuthModal(defaultTab = 'login') {
    const overlay = document.getElementById('authOverlay');
    const modal = document.getElementById('authModal');
    if (!overlay || !modal) return;

    overlay.classList.add('show');
    modal.classList.add('show');

    setAuthTab(defaultTab);
}

function closeAuthModal() {
    const overlay = document.getElementById('authOverlay');
    const modal = document.getElementById('authModal');
    if (!overlay || !modal) return;

    overlay.classList.remove('show');
    modal.classList.remove('show');
}

function setAuthTab(tab) {
    const loginTab = document.getElementById('loginTab');
    const registerTab = document.getElementById('registerTab');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');

    if (!loginTab || !registerTab || !loginForm || !registerForm) return;

    if (tab === 'login') {
        loginTab.classList.add('auth-tab-active');
        registerTab.classList.remove('auth-tab-active');
        loginForm.classList.add('auth-form-active');
        registerForm.classList.remove('auth-form-active');
    } else {
        registerTab.classList.add('auth-tab-active');
        loginTab.classList.remove('auth-tab-active');
        registerForm.classList.add('auth-form-active');
        loginForm.classList.remove('auth-form-active');
    }
}

// Gerenciamento do Carrinho
let cart = [];

// Carregar carrinho do localStorage
function loadCart() {
    const savedCart = localStorage.getItem('sockseca-cart');
    if (savedCart) {
        try {
            cart = JSON.parse(savedCart);
            updateCartUI();
        } catch (error) {
            console.error('Erro ao carregar carrinho:', error);
            cart = [];
        }
    }
}

// Salvar carrinho no localStorage
function saveCart() {
    localStorage.setItem('sockseca-cart', JSON.stringify(cart));
}

// Adicionar produto ao carrinho
function addToCart(product) {
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    saveCart();
    updateCartUI();
    openCart();
}

// Remover produto do carrinho
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
}

// Atualizar quantidade
function updateQuantity(productId, newQuantity) {
    if (newQuantity <= 0) {
        removeFromCart(productId);
        return;
    }
    
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = newQuantity;
        saveCart();
        updateCartUI();
    }
}

// Limpar carrinho
function clearCart() {
    cart = [];
    localStorage.removeItem('sockseca-cart');
    updateCartUI();
}

// Calcular total de itens
function getTotalItems() {
    return cart.reduce((total, item) => total + item.quantity, 0);
}

// Calcular preço total
function getTotalPrice() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// Renderizar produtos
function renderProducts() {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = products.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" class="product-image" 
                 onerror="this.src='data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'500\' height=\'500\'%3E%3Crect fill=\'%23ddd\' width=\'500\' height=\'500\'/%3E%3Ctext x=\'50%25\' y=\'50%25\' text-anchor=\'middle\' dy=\'.3em\' fill=\'%23999\' font-family=\'sans-serif\' font-size=\'20\'%3EImagem não disponível%3C/text%3E%3C/svg%3E'">
            <div class="product-content">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-footer">
                    <span class="product-price">€${product.price.toFixed(2)}</span>
                    <button class="btn btn-primary product-btn" data-product-id="${product.id}">
                        🛒 Comprar
                    </button>
                </div>
            </div>
        </div>
    `).join('');
    
    // Adicionar event listeners aos botões
    productsGrid.querySelectorAll('.product-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const productId = parseInt(btn.getAttribute('data-product-id'));
            const product = products.find(p => p.id === productId);
            if (product) {
                addToCart(product);
            }
        });
    });
}

// Atualizar UI do carrinho
function updateCartUI() {
    // Atualizar badge
    const cartBadge = document.getElementById('cartBadge');
    const totalItems = getTotalItems();
    cartBadge.textContent = totalItems > 9 ? '9+' : totalItems;
    cartBadge.classList.toggle('hidden', totalItems === 0);
    
    // Atualizar lista de itens
    const cartItems = document.getElementById('cartItems');
    const cartFooter = document.getElementById('cartFooter');
    
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="cart-empty">
                <div class="cart-empty-icon">🛒</div>
                <p class="cart-empty-text">O teu carrinho está vazio</p>
                <p class="cart-empty-subtext">Adiciona produtos para começar!</p>
            </div>
        `;
        cartFooter.style.display = 'none';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image"
                     onerror="this.src='data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'100\' height=\'100\'%3E%3Crect fill=\'%23ddd\' width=\'100\' height=\'100\'/%3E%3Ctext x=\'50%25\' y=\'50%25\' text-anchor=\'middle\' dy=\'.3em\' fill=\'%23999\' font-family=\'sans-serif\' font-size=\'12\'%3EImagem%3C/text%3E%3C/svg%3E'">
                <div class="cart-item-content">
                    <h3 class="cart-item-name">${item.name}</h3>
                    <p class="cart-item-description">${item.description}</p>
                    <div class="cart-item-footer">
                        <span class="cart-item-price">€${(item.price * item.quantity).toFixed(2)}</span>
                        <div class="cart-item-controls">
                            <div class="quantity-control">
                                <button class="quantity-btn" data-product-id="${item.id}" data-action="decrease">−</button>
                                <span class="quantity-value">${item.quantity}</span>
                                <button class="quantity-btn" data-product-id="${item.id}" data-action="increase">+</button>
                            </div>
                            <button class="remove-btn" data-product-id="${item.id}" title="Remover">🗑️</button>
                        </div>
                    </div>
                    <p class="cart-item-unit-price">€${item.price.toFixed(2)} cada</p>
                </div>
            </div>
        `).join('');
        cartFooter.style.display = 'flex';
        
        // Atualizar total
        document.getElementById('cartTotal').textContent = `€${getTotalPrice().toFixed(2)}`;
        
        // Adicionar event listeners
        cartItems.querySelectorAll('.quantity-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const productId = parseInt(btn.getAttribute('data-product-id'));
                const action = btn.getAttribute('data-action');
                const item = cart.find(i => i.id === productId);
                if (item) {
                    if (action === 'increase') {
                        updateQuantity(productId, item.quantity + 1);
                    } else if (action === 'decrease') {
                        updateQuantity(productId, item.quantity - 1);
                    }
                }
            });
        });
        
        cartItems.querySelectorAll('.remove-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const productId = parseInt(btn.getAttribute('data-product-id'));
                removeFromCart(productId);
            });
        });
    }
}

// Abrir carrinho
function openCart() {
    document.getElementById('cartOverlay').classList.add('show');
    document.getElementById('cartSidebar').classList.add('open');
}

// Fechar carrinho
function closeCart() {
    document.getElementById('cartOverlay').classList.remove('show');
    document.getElementById('cartSidebar').classList.remove('open');
}

// Abrir checkout
function openCheckout() {
    if (cart.length === 0) {
        alert('O teu carrinho está vazio!');
        return;
    }

    // Obrigatório estar autenticado para finalizar compra
    if (!currentUser) {
        alert('Precisas de iniciar sessão ou registar-te antes de finalizar a compra.');
        pendingCheckoutAfterLogin = true;
        openAuthModal('login');
        return;
    }
    
    closeCart();
    
    // Preencher resumo do pedido
    const checkoutSummary = document.getElementById('checkoutSummary');
    checkoutSummary.innerHTML = cart.map(item => `
        <div class="checkout-summary-item">
            <div>
                <div class="checkout-summary-item-name">${item.name}</div>
                <div class="checkout-summary-item-qty">Quantidade: ${item.quantity}</div>
            </div>
            <div>€${(item.price * item.quantity).toFixed(2)}</div>
        </div>
    `).join('');
    
    document.getElementById('checkoutTotalPrice').textContent = `€${getTotalPrice().toFixed(2)}`;

    // Preencher dados pessoais com o utilizador atual, se existir
    const nameInput = document.getElementById('checkoutName');
    const emailInput = document.getElementById('checkoutEmail');
    if (currentUser) {
        if (nameInput && !nameInput.value) {
            nameInput.value = currentUser.username || '';
        }
        if (emailInput && !emailInput.value) {
            emailInput.value = currentUser.email || '';
        }
    }
    
    // Mostrar modal
    document.getElementById('checkoutOverlay').classList.add('show');
    document.getElementById('checkoutModal').classList.add('show');
}

// Fechar checkout
function closeCheckout() {
    document.getElementById('checkoutOverlay').classList.remove('show');
    document.getElementById('checkoutModal').classList.remove('show');
}

// Processar pedido
function processOrder(formData) {
    const orderId = 'PED-' + Date.now();
    const order = {
        id: orderId,
        date: new Date().toISOString(),
        status: 'Pendente',
        items: [...cart],
        total: getTotalPrice(),
        customer: {
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            address: formData.address,
            postalCode: formData.postalCode,
            city: formData.city,
            country: formData.country
        },
        userId: currentUser ? currentUser.id : null,
        paymentMethod: formData.paymentMethod || null
    };
    
    // Salvar pedido no localStorage
    const orders = getOrders();
    orders.unshift(order); // Adicionar no início
    localStorage.setItem('sockseca-orders', JSON.stringify(orders));
    
    // Limpar carrinho
    clearCart();
    
    // Fechar checkout
    closeCheckout();
    
    // Mostrar confirmação
    showConfirmation(orderId);
    
    // Atualizar lista de pedidos se estiver visível
    renderOrders();
}

// Obter pedidos do localStorage
function getOrders() {
    const savedOrders = localStorage.getItem('sockseca-orders');
    if (savedOrders) {
        try {
            return JSON.parse(savedOrders);
        } catch (error) {
            console.error('Erro ao carregar pedidos:', error);
            return [];
        }
    }
    return [];
}

// Renderizar pedidos
function renderOrders() {
    const allOrders = getOrders();
    const ordersList = document.getElementById('ordersList');
    const ordersEmpty = document.getElementById('ordersEmpty');
    
    if (!currentUser) {
        ordersList.classList.add('hidden');
        ordersEmpty.classList.remove('hidden');
        const emptyText = document.querySelector('.orders-empty-text');
        const emptySubtext = document.querySelector('.orders-empty-subtext');
        if (emptyText) emptyText.textContent = 'Inicia sessão para veres os teus pedidos';
        if (emptySubtext) emptySubtext.textContent = 'Assim que fizeres uma compra com sessão iniciada, ela aparece aqui.';
        return;
    }

    const orders = allOrders.filter(order => order.userId === currentUser.id);

    if (orders.length === 0) {
        ordersList.classList.add('hidden');
        ordersEmpty.classList.remove('hidden');
    } else {
        ordersList.classList.remove('hidden');
        ordersEmpty.classList.add('hidden');
        
        ordersList.innerHTML = orders.map(order => {
            const orderDate = new Date(order.date);
            const formattedDate = orderDate.toLocaleDateString('pt-PT', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });
            
            return `
                <div class="order-card">
                    <div class="order-header">
                        <div>
                            <div class="order-id">${order.id}</div>
                            <div class="order-date">${formattedDate}</div>
                        </div>
                        <span class="order-status">${order.status}</span>
                    </div>
                    <div class="order-items">
                        ${order.items.map(item => `
                            <div class="order-item">
                                <span>${item.name} x${item.quantity}</span>
                                <span>€${(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                        `).join('')}
                    </div>
                    <div class="order-footer">
                        <div>
                            <div class="order-total">Total: €${order.total.toFixed(2)}</div>
                            <div class="order-address">${order.customer.address}, ${order.customer.postalCode} ${order.customer.city}</div>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }
}

// Mostrar confirmação
function showConfirmation(orderId) {
    document.getElementById('confirmationOrderId').textContent = orderId;
    document.getElementById('confirmationOverlay').classList.add('show');
    document.getElementById('confirmationModal').classList.add('show');
}

// Fechar confirmação
function closeConfirmation() {
    document.getElementById('confirmationOverlay').classList.remove('show');
    document.getElementById('confirmationModal').classList.remove('show');
}

// Menu Mobile
function toggleMobileMenu() {
    const nav = document.getElementById('nav');
    const menuBtn = document.getElementById('mobileMenuBtn');
    nav.classList.toggle('open');
    menuBtn.classList.toggle('active');
}

// Fechar menu mobile ao clicar em link
function closeMobileMenu() {
    const nav = document.getElementById('nav');
    const menuBtn = document.getElementById('mobileMenuBtn');
    nav.classList.remove('open');
    menuBtn.classList.remove('active');
}

// Scroll suave
function smoothScroll(targetId) {
    const target = document.getElementById(targetId);
    if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        closeMobileMenu();
    }
}

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    // Renderizar produtos
    renderProducts();
    
    // Carregar sessão do utilizador
    loadCurrentUser();

    // Carregar carrinho
    loadCart();
    
    // Renderizar pedidos
    renderOrders();
    
    // Event listeners - Conta / Autenticação
    const accountBtn = document.getElementById('accountBtn');
    if (accountBtn) {
        accountBtn.addEventListener('click', () => {
            openAuthModal(currentUser ? 'login' : 'login');
        });
    }

    const authOverlay = document.getElementById('authOverlay');
    const authClose = document.getElementById('authClose');
    if (authOverlay) {
        authOverlay.addEventListener('click', closeAuthModal);
    }
    if (authClose) {
        authClose.addEventListener('click', closeAuthModal);
    }

    const loginTab = document.getElementById('loginTab');
    const registerTab = document.getElementById('registerTab');
    if (loginTab) {
        loginTab.addEventListener('click', () => setAuthTab('login'));
    }
    if (registerTab) {
        registerTab.addEventListener('click', () => setAuthTab('register'));
    }

    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const identifier = document.getElementById('loginIdentifier').value.trim();
            const password = document.getElementById('loginPassword').value;
            if (!identifier || !password) return;

            const ok = loginUser({ identifier, password });
            if (ok) {
                closeAuthModal();
                renderOrders();
                if (pendingCheckoutAfterLogin && cart.length > 0) {
                    pendingCheckoutAfterLogin = false;
                    openCheckout();
                }
            }
        });
    }

    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const username = document.getElementById('registerUsername').value.trim();
            const email = document.getElementById('registerEmail').value.trim();
            const password = document.getElementById('registerPassword').value;
            if (!username || !email || !password) return;

            const ok = registerUser({ username, email, password });
            if (ok) {
                closeAuthModal();
                renderOrders();
                if (pendingCheckoutAfterLogin && cart.length > 0) {
                    pendingCheckoutAfterLogin = false;
                    openCheckout();
                }
            }
        });
    }

    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            if (confirm('Tens a certeza que queres terminar sessão?')) {
                logoutUser();
                renderOrders();
                closeAuthModal();
            }
        });
    }

    // Event listeners - Carrinho
    document.getElementById('cartBtn').addEventListener('click', openCart);
    document.getElementById('cartClose').addEventListener('click', closeCart);
    document.getElementById('cartOverlay').addEventListener('click', closeCart);
    document.getElementById('checkoutBtn').addEventListener('click', openCheckout);
    document.getElementById('clearCartBtn').addEventListener('click', () => {
        if (confirm('Tens a certeza que queres limpar o carrinho?')) {
            clearCart();
        }
    });
    
    // Event listeners - Checkout
    document.getElementById('checkoutClose').addEventListener('click', closeCheckout);
    document.getElementById('checkoutCancelBtn').addEventListener('click', closeCheckout);
    document.getElementById('checkoutOverlay').addEventListener('click', closeCheckout);
    document.getElementById('checkoutForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = {
            name: document.getElementById('checkoutName').value,
            email: document.getElementById('checkoutEmail').value,
            phone: document.getElementById('checkoutPhone').value,
            address: document.getElementById('checkoutAddress').value,
            postalCode: document.getElementById('checkoutPostalCode').value,
            city: document.getElementById('checkoutCity').value,
            country: document.getElementById('checkoutCountry').value,
            paymentMethod: (document.querySelector('input[name="paymentMethod"]:checked') || {}).value || null
        };
        processOrder(formData);
    });
    
    // Event listeners - Confirmação
    document.getElementById('confirmationOverlay').addEventListener('click', closeConfirmation);
    document.getElementById('confirmationOkBtn').addEventListener('click', () => {
        closeConfirmation();
        smoothScroll('pedidos');
    });
    document.getElementById('confirmationHomeBtn').addEventListener('click', () => {
        closeConfirmation();
        smoothScroll('produtos');
    });
    
    // Event listeners - Menu Mobile
    document.getElementById('mobileMenuBtn').addEventListener('click', toggleMobileMenu);
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                smoothScroll(href.substring(1));
            }
        });
    });
    
    // Event listeners - Hero buttons
    document.getElementById('heroProductsBtn').addEventListener('click', () => {
        smoothScroll('produtos');
    });
    document.getElementById('heroAboutBtn').addEventListener('click', () => {
        smoothScroll('sobre');
    });
    
    // Event listeners - Orders
    const ordersShopBtn = document.getElementById('ordersShopBtn');
    if (ordersShopBtn) {
        ordersShopBtn.addEventListener('click', () => {
            smoothScroll('produtos');
        });
    }
    
    // Fechar modais com ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeCart();
            closeCheckout();
            closeConfirmation();
        }
    });
});
