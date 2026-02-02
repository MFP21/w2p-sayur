// Mobile Menu Toggle
const menuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// Smooth Navbar Shadow on Scroll
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 20) {
        nav.classList.add('shadow-md');
    } else {
        nav.classList.remove('shadow-md');
    }
});

// Produk Data
const allProducts = [
    {
        id: 1,
        name: 'Beras Pandan Wangi 5kg',
        category: 'Beras',
        price: 'Rp 75.000',
        image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=400',
        promo: true
    },
    {
        id: 2,
        name: 'Minyak Goreng Bimoli 2L',
        category: 'Minyak',
        price: 'Rp 34.500',
        image: 'https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full/MTA-3406179/bimoli_bimoli-klasik-minyak-goreng--2-l--pouch-_full03.jpg',
        promo: false
    },
    {
        id: 3,
        name: 'Gula Pasir Kristal 1kg',
        category: 'Gula',
        price: 'Rp 16.000',
        image: 'https://www.jagel.id/api/listimage/v/Gulaku-GulaPasir-1Kg-0-40227471458185a965e8fde2cc5.46245958.jpg',
        promo: false
    },
    {
        id: 4,
        name: 'Telur Ayam Negeri 1kg',
        category: 'Telur',
        price: 'Rp 28.000',
        image: 'https://down-id.img.susercontent.com/file/id-11134207-23010-yg55bhhcm8lv19',
        promo: false
    },
    {
        id: 5,
        name: 'Tepung Terigu Segitiga Biru 1kg',
        category: 'Tepung',
        price: 'Rp 12.500',
        image: 'https://id-test-11.slatic.net/p/ef457e91924080867657f00bd41299b6.jpg',
        promo: false
    },
    {
        id: 6,
        name: 'Susu Full Cream Indomilk 950ml',
        category: 'Susu',
        price: 'Rp 22.000',
        image: 'https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full/MTA-3975650/indomilk_indomilk-full-cream-susu-uht--1l-_full03.jpg',
        promo: true
    },
    {
        id: 7,
        name: 'Garam Halus Dharma 500gr',
        category: 'Bumbu',
        price: 'Rp 8.500',
        image: 'https://down-id.img.susercontent.com/file/id-11134207-7r98v-lqwu0yzex7w445',
        promo: false
    },
    {
        id: 8,
        name: 'Kecap Manis ABC 620ml',
        category: 'Bumbu',
        price: 'Rp 14.000',
        image: 'https://down-id.img.susercontent.com/file/9c995e7ec5c0c1467fc41f8b726c4dbc',
        promo: false
    },
    {
        id: 9,
        name: 'Beras Jasmine Thailand 5kg',
        category: 'Beras',
        price: 'Rp 85.000',
        image: 'https://down-id.img.susercontent.com/file/id-11134207-81ztm-mfbxst087abz89',
        promo: false
    },
    {
        id: 10,
        name: 'Minyak Kelapa Sawit Sanie 1L',
        category: 'Minyak',
        price: 'Rp 16.000',
        image: 'https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full/103/MTA-38136478/sania_sania_minyak_goreng_sawit_1_liter_-_palm_cooking_oil_1l_refill_bag_full01_32a39a82.jpg',
        promo: true
    },
    {
        id: 11,
        name: 'Gula Aren Asli Murni 500gr',
        category: 'Gula',
        price: 'Rp 28.000',
        image: 'https://down-id.img.susercontent.com/file/id-11134207-7r98q-lnv0hhfoz3ih3e',
        promo: false
    },
    {
        id: 12,
        name: 'Telur Puyuh Organik 10 butir',
        category: 'Telur',
        price: 'Rp 32.000',
        image: 'https://down-id.img.susercontent.com/file/sg-11134201-23020-6egkv4isfdnva9',
        promo: false
    }
];

// Function untuk render product card
function createProductCard(product) {
    return `
        <div class="bg-white rounded-3xl p-4 shadow-sm hover:shadow-xl transition-shadow border border-gray-100 group product-card">
            <div class="relative overflow-hidden rounded-2xl mb-4 h-48 bg-gray-100">
                <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover group-hover:scale-110 transition duration-500">
                ${product.promo ? '<span class="absolute top-3 left-3 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded">PROMO</span>' : ''}
            </div>
            <h4 class="text-gray-500 text-xs uppercase font-bold mb-1">${product.category}</h4>
            <h3 class="font-bold text-gray-900 mb-2 truncate">${product.name}</h3>
            <div class="flex items-center justify-between mt-4">
                <span class="text-green-600 font-bold text-lg">${product.price}</span>
                <button class="bg-green-600 text-white p-2.5 rounded-xl hover:bg-green-700 transition product-add-btn">
                    <i class="fas fa-plus"></i>
                </button>
            </div>
        </div>
    `;
}

// Modal Functions
function openProductModal() {
    const modal = document.getElementById('productModal');
    const allProductsGrid = document.getElementById('all-products-grid');
    
    // Clear dan render semua produk
    allProductsGrid.innerHTML = allProducts.map(product => createProductCard(product)).join('');
    
    // Tampilkan modal
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    
    // Prevent scroll
    document.body.style.overflow = 'hidden';
    
    // Attach event listeners ke semua tombol add
    attachAddButtonListeners();
}

function closeProductModal() {
    const modal = document.getElementById('productModal');
    modal.classList.add('closing');
    
    setTimeout(() => {
        modal.classList.add('hidden');
        modal.classList.remove('flex', 'closing');
        document.body.style.overflow = 'auto';
    }, 300);
}

// Close modal saat klik backdrop
const modalOverlay = document.getElementById('productModal');
modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
        closeProductModal();
    }
});

// Close modal saat tekan Escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const modal = document.getElementById('productModal');
        if (!modal.classList.contains('hidden')) {
            closeProductModal();
        }
    }
});

// Simple Cart Logic Mockup
let count = 0;
const cartCount = document.querySelector('.relative span');

function attachAddButtonListeners() {
    const addButtons = document.querySelectorAll('.product-add-btn');
    addButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            count++;
            cartCount.innerText = count;
            // Animation
            btn.innerHTML = '<i class="fas fa-check"></i>';
            btn.classList.add('bg-green-700');
            setTimeout(() => {
                btn.innerHTML = '<i class="fas fa-plus"></i>';
                btn.classList.remove('bg-green-700');
            }, 1000);
        });
    });
}

// Initialize cart buttons on page load
attachAddButtonListeners();


// --- CHATBOT INTEGRATION ---

document.addEventListener('DOMContentLoaded', () => {
    const chatFab = document.getElementById('chat-fab');
    const chatContainer = document.getElementById('chat-container');
    const closeChatBtn = document.getElementById('close-chat');
    const chatForm = document.getElementById('chat-form');
    const chatInput = document.getElementById('chat-input');
    const chatBox = document.getElementById('chat-box');

    let conversation = [];

    // Toggle chat window
    chatFab.addEventListener('click', () => {
        chatContainer.classList.remove('hidden');
        chatFab.classList.add('hidden');
        if (conversation.length === 0) {
            // Start the conversation if it's the first time
            startConversation();
        }
    });

    closeChatBtn.addEventListener('click', () => {
        chatContainer.classList.add('hidden');
        chatFab.classList.remove('hidden');
    });

    // Handle chat form submission
    chatForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const userInput = chatInput.value.trim();
        if (!userInput) return;

        // Add user message to conversation and UI
        const userMessage = { role: 'user', text: userInput };
        conversation.push(userMessage);
        addMessageToBox(userMessage);

        chatInput.value = '';
        showTypingIndicator();

        try {
            // Send conversation to the backend
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ conversation }),
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const { result } = await response.json();

            // Add bot message to conversation and UI
            const botMessage = { role: 'model', text: result };
            conversation.push(botMessage);
            removeTypingIndicator();
            addMessageToBox(botMessage);

        } catch (error) {
            console.error('Error during chat:', error);
            removeTypingIndicator();
            const errorMessage = { role: 'model', text: 'Maaf, terjadi kesalahan. Silakan coba lagi.' };
            addMessageToBox(errorMessage);
        }
    });
    
    // Function to start the conversation with the initial bot message
    async function startConversation() {
        showTypingIndicator();
        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ conversation: [] }) // Start with an empty conversation
            });

            if (!response.ok) throw new Error('Failed to get initial message');

            const { result } = await response.json();
            const initialBotMessage = { role: 'model', text: result };
            conversation.push(initialBotMessage);
            removeTypingIndicator();
            addMessageToBox(initialBotMessage);
        } catch (error) {
            console.error('Failed to start conversation:', error);
            removeTypingIndicator();
            const errorMessage = { role: 'model', text: 'Gagal memulai percakapan. Coba buka lagi.' };
            addMessageToBox(errorMessage);
        }
    }


    // Function to add a message to the chat box
    function addMessageToBox(message) {
        const messageElement = document.createElement('div');
        const isUser = message.role === 'user';
        
        messageElement.className = `w-full flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`;
        
        messageElement.innerHTML = `
            <div class="max-w-xs md:max-w-md p-3 rounded-2xl ${isUser ? 'bg-green-600 text-white rounded-br-lg' : 'bg-gray-200 text-gray-800 rounded-bl-lg'}">
                <p class="text-sm">${message.text}</p>
            </div>
        `;
        
        chatBox.appendChild(messageElement);
        scrollToBottom();
    }

    // Function to show typing indicator
    function showTypingIndicator() {
        const typingElement = document.createElement('div');
        typingElement.id = 'typing-indicator';
        typingElement.className = 'w-full flex justify-start';
        typingElement.innerHTML = `
            <div class="max-w-xs md:max-w-md p-3 rounded-2xl bg-gray-200 text-gray-500 rounded-bl-lg">
                <p class="text-sm">
                    <span class="typing-dot">.</span><span class="typing-dot">.</span><span class="typing-dot">.</span>
                </p>
            </div>
        `;
        chatBox.appendChild(typingElement);
        scrollToBottom();
    }

    // Function to remove typing indicator
    function removeTypingIndicator() {
        const typingIndicator = document.getElementById('typing-indicator');
        if (typingIndicator) {
            chatBox.removeChild(typingIndicator);
        }
    }

    // Function to scroll the chat box to the bottom
    function scrollToBottom() {
        chatBox.scrollTop = chatBox.scrollHeight;
    }
});