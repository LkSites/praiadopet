// Número do WhatsApp da loja (DDI + DDD + Número)
const WHATSAPP_LOJA = "5555999999999";

// Catálogo de Produtos da Loja
const produtos = [
    {
        id: 1,
        nome: "Ração Super Premium Cães Adultos 10kg",
        categoria: "racoes",
        categoriaNome: "Rações & Petiscos",
        preco: 189.90,
        descricao: "Nutrição completa com ômega 3 e 6 para pelagem brilhante e digestão saudável.",
        imagem: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 2,
        nome: "Biscoitos Naturais Sabor Banana & Aveia",
        categoria: "racoes",
        categoriaNome: "Rações & Petiscos",
        preco: 24.90,
        descricao: "Petisco assado 100% natural, sem conservantes ou corantes artificiais.",
        imagem: "https://images.unsplash.com/photo-1582798358481-d199fb7347bb?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 3,
        nome: "Corda Náutica Resistente para Mordida",
        categoria: "brinquedos",
        categoriaNome: "Brinquedos",
        preco: 35.00,
        descricao: "Ideal para cabo de guerra e limpeza mecânica dos dentes do seu cão.",
        imagem: "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 4,
        nome: "Bolinha Interativa Porta-Petiscos",
        categoria: "brinquedos",
        categoriaNome: "Brinquedos",
        preco: 42.50,
        descricao: "Estimula o gasto de energia mental e reduz a ansiedade de separação.",
        imagem: "https://images.unsplash.com/photo-1535930891776-0c2dfb7fda1a?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 5,
        nome: "Cama Nuvem Ultra Macia Areia",
        categoria: "acessorios",
        categoriaNome: "Acessórios & Camas",
        preco: 149.00,
        descricao: "Conforto térmico com fundo impermeável e zíper para fácil lavagem.",
        imagem: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 6,
        nome: "Peitoral & Guia Estilo Praia",
        categoria: "acessorios",
        categoriaNome: "Acessórios & Camas",
        preco: 79.90,
        descricao: "Tecido respirável que não machuca os pelos, com fecho de segurança reforçado.",
        imagem: "https://images.unsplash.com/photo-1601758124510-52d02ddb7cbd?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 7,
        nome: "Shampoo Hipoalergênico Aveia & Camomila",
        categoria: "higiene",
        categoriaNome: "Higiene",
        preco: 38.90,
        descricao: "Fórmula suave que acalma peles sensíveis e deixa um perfume delicado.",
        imagem: "https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 8,
        nome: "Tapete Higiênico Super Absorção (30 un.)",
        categoria: "higiene",
        categoriaNome: "Higiene",
        preco: 69.90,
        descricao: "Gel ultra absorvente com atrativo canino e fitas adesivas de fixação.",
        imagem: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=600&q=80"
    }
];

let carrinho = JSON.parse(localStorage.getItem("praiaDoPetCarrinho")) || [];

// Elementos do DOM
const productsGrid = document.getElementById("productsGrid");
const filterBtns = document.querySelectorAll(".filter-btn");
const cartBtn = document.getElementById("openCartBtn");
const closeCartBtn = document.getElementById("closeCartBtn");
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const cartItemsContainer = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotalValue = document.getElementById("cartTotalValue");
const checkoutWhatsappBtn = document.getElementById("checkoutWhatsappBtn");
const toast = document.getElementById("toast");

// Formatar moeda BRL
function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

// Renderizar Produtos
function renderizarProdutos(categoria = "todos") {
    productsGrid.innerHTML = "";
    const filtrados = categoria === "todos"
        ? produtos
        : produtos.filter(p => p.categoria === categoria);

    filtrados.forEach(produto => {
        const card = document.createElement("div");
        card.className = "product-card";
        card.innerHTML = `
            <img src="${produto.imagem}" alt="${produto.nome}" class="product-img">
            <div class="product-body">
                <span class="product-cat">${produto.categoriaNome}</span>
                <h3 class="product-title">${produto.nome}</h3>
                <p class="product-desc">${produto.descricao}</p>
                <div class="product-bottom">
                    <span class="product-price">${formatarMoeda(produto.preco)}</span>
                    <button class="add-cart-btn" onclick="adicionarAoCarrinho(${produto.id})">
                        <i class="fas fa-plus"></i> Comprar
                    </button>
                </div>
            </div>
        `;
        productsGrid.appendChild(card);
    });
}

// Filtros de Categoria
filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        filterBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        renderizarProdutos(btn.dataset.category);
    });
});

// Adicionar ao Carrinho
function adicionarAoCarrinho(id) {
    const itemExistente = carrinho.find(item => item.id === id);
    if (itemExistente) {
        itemExistente.quantidade++;
    } else {
        const produto = produtos.find(p => p.id === id);
        carrinho.push({ ...produto, quantidade: 1 });
    }
    salvarEAtualizarCarrinho();
    mostrarToast("Item adicionado ao carrinho! 🐾");
}

// Alterar Quantidade
function alterarQuantidade(id, delta) {
    const item = carrinho.find(i => i.id === id);
    if (!item) return;

    item.quantidade += delta;
    if (item.quantidade <= 0) {
        carrinho = carrinho.filter(i => i.id !== id);
    }
    salvarEAtualizarCarrinho();
}

// Remover Item
function removerItem(id) {
    carrinho = carrinho.filter(i => i.id !== id);
    salvarEAtualizarCarrinho();
}

// Salvar e Atualizar Interface do Carrinho
function salvarEAtualizarCarrinho() {
    localStorage.setItem("praiaDoPetCarrinho", JSON.stringify(carrinho));
    atualizarUICarrinho();
}

function atualizarUICarrinho() {
    const totalItens = carrinho.reduce((acc, item) => acc + item.quantidade, 0);
    cartCount.textContent = totalItens;

    if (carrinho.length === 0) {
        cartItemsContainer.innerHTML = `<p class="empty-cart-msg">Seu carrinho está vazio.<br>Escolha mimos para o seu pet!</p>`;
        cartTotalValue.textContent = "R$ 0,00";
        return;
    }

    cartItemsContainer.innerHTML = "";
    let totalPreco = 0;

    carrinho.forEach(item => {
        totalPreco += item.preco * item.quantidade;
        const div = document.createElement("div");
        div.className = "cart-item";
        div.innerHTML = `
            <img src="${item.imagem}" alt="${item.nome}">
            <div class="cart-item-info">
                <h4>${item.nome}</h4>
                <span>${formatarMoeda(item.preco)}</span>
                <div class="cart-qty">
                    <button onclick="alterarQuantidade(${item.id}, -1)">-</button>
                    <span>${item.quantidade}</span>
                    <button onclick="alterarQuantidade(${item.id}, 1)">+</button>
                </div>
            </div>
            <button class="remove-item" onclick="removerItem(${item.id})" title="Remover">
                <i class="fas fa-trash"></i>
            </button>
        `;
        cartItemsContainer.appendChild(div);
    });

    cartTotalValue.textContent = formatarMoeda(totalPreco);
}

// Abrir e Fechar Carrinho
function abrirCarrinho() {
    cartDrawer.classList.add("open");
    cartOverlay.classList.add("active");
}

function fecharCarrinho() {
    cartDrawer.classList.remove("open");
    cartOverlay.classList.remove("active");
}

cartBtn.addEventListener("click", abrirCarrinho);
closeCartBtn.addEventListener("click", fecharCarrinho);
cartOverlay.addEventListener("click", fecharCarrinho);

// Finalizar Compra no WhatsApp
checkoutWhatsappBtn.addEventListener("click", () => {
    if (carrinho.length === 0) {
        alert("Adicione pelo menos um produto ao carrinho antes de finalizar!");
        return;
    }

    const nome = document.getElementById("customerName").value.trim();
    const endereco = document.getElementById("customerAddress").value.trim();
    const pagamento = document.getElementById("paymentMethod").value;

    if (!nome || !endereco) {
        alert("Por favor, preencha seu nome e endereço (ou 'Retirar na loja').");
        return;
    }

    let mensagem = `🐾 *NOVO PEDIDO - PRAIA DO PET* 🐾\n\n`;
    mensagem += `*Cliente:* ${nome}\n`;
    mensagem += `*Entrega:* ${endereco}\n`;
    mensagem += `*Pagamento:* ${pagamento}\n\n`;
    mensagem += `*Itens do Pedido:*\n`;

    let total = 0;
    carrinho.forEach(item => {
        const subtotal = item.preco * item.quantidade;
        total += subtotal;
        mensagem += `• ${item.quantidade}x ${item.nome} (${formatarMoeda(subtotal)})\n`;
    });

    mensagem += `\n*Total: ${formatarMoeda(total)}*`;

    const url = `https://wa.me/${WHATSAPP_LOJA}?text=${encodeURIComponent(mensagem)}`;
    window.open(url, "_blank");
});

// Agendamento de Banho & Tosa
function preencherAgendamento(servico) {
    const select = document.getElementById("serviceSelect");
    select.value = servico;
    document.getElementById("boxAgendamento").scrollIntoView({ behavior: "smooth" });
}

document.getElementById("bookingForm").addEventListener("submit", function(e) {
    e.preventDefault();
    const tutor = document.getElementById("tutorName").value;
    const pet = document.getElementById("petName").value;
    const servico = document.getElementById("serviceSelect").value;
    const data = document.getElementById("bookingDate").value.split("-").reverse().join("/");

    const texto = `🛁 *AGENDAMENTO - PRAIA DO PET* 🐾\n\n` +
                  `Olá! Gostaria de agendar um horário:\n` +
                  `• *Tutor:* ${tutor}\n` +
                  `• *Pet:* ${pet}\n` +
                  `• *Serviço:* ${servico}\n` +
                  `• *Data desejada:* ${data}`;

    window.open(`https://wa.me/${WHATSAPP_LOJA}?text=${encodeURIComponent(texto)}`, "_blank");
});

// Notificação Toast
function mostrarToast(texto) {
    toast.textContent = texto;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2500);
}

// Menu Mobile
document.getElementById("mobileMenuBtn").addEventListener("click", () => {
    document.getElementById("navLinks").classList.toggle("active");
});

// Inicializar
renderizarProdutos();
atualizarUICarrinho();