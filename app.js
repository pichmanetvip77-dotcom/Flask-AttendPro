// ============================================================================
// ឯកសារ៖ app.js
// វត្ថុបំណង៖ គ្រប់គ្រងទំនិញទាំង ២៥ មុខ ការស្វែងរក កន្ត្រកទំនិញ និងផ្ទាំង Admin
// ============================================================================

const EXCHANGE_RATE = 4100;

const products = [
    { id: 1, name: "កាសប៊្លូធូសឥតខ្សែ Pro", category: "អេឡិចត្រូនិក", price: 25.00, badge: "លក់ដាច់បំផុត", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=500&q=80", description: "កាសស្តាប់តន្ត្រីឥតខ្សែ សំឡេងបុកបាសធ្ងន់ កាត់បន្ថយសំឡេងរំខានពីខាងក្រៅ ថ្មកាន់បានរហូតដល់ ២០ ម៉ោង។" },
    { id: 2, name: "នាឡិកាឆ្លាតវៃ Smart Watch S9", category: "អេឡិចត្រូនិក", price: 45.00, badge: "ថ្មី", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=80", description: "នាឡិកាឆ្លាតវៃ អាចវាស់ចង្វាក់បេះដូង តាមដានការហាត់ប្រាណ ការពារជម្រាបទឹក និងភ្ជាប់ជាមួយទូរស័ព្ទបានគ្រប់ប្រភេទ។" },
    { id: 3, name: "ថ្មជំនួយ Power Bank 20000mAh", category: "អេឡិចត្រូនិក", price: 22.50, badge: "", image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=500&q=80", description: "ថ្មសាកជំនួយទំហំធំ 20000mAh សាកថ្មលឿន Fast Charging 22.5W មានអេក្រង់បង្ហាញភាគរយថ្មច្បាស់ល្អ។" },
    { id: 4, name: "ឧបករណ៍បំពងសំឡេង Mini Speaker", category: "អេឡិចត្រូនិក", price: 18.00, badge: "បញ្ចុះតម្លៃ", image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=500&q=80", description: "បាសប៊្លូធូសខ្នាតតូចងាយស្រួលយកតាមខ្លួន សំឡេងឮច្បាស់ពិរោះ ធន់នឹងទឹកភ្លៀងស្រាលៗ។" },
    { id: 5, name: "ក្តារចុចមេកានិច RGB Keyboard", category: "អេឡិចត្រូនិក", price: 35.00, badge: "", image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=500&q=80", description: "ក្តារចុចសម្រាប់លេងហ្គេម និងធ្វើការងារ មានភ្លើងពណ៌ RGB ស្អាត គ្រាប់ចុចស្រួលវាយ និងធន់ប្រើបានយូរ។" },
    { id: 6, name: "កណ្តុរឥតខ្សែ Wireless Mouse", category: "អេឡិចត្រូនិក", price: 12.00, badge: "", image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=500&q=80", description: "កណ្តុរកុំព្យូទ័រឥតខ្សែ ស្ងាត់ល្អពេលចុច រចនាបថសមស្របតាមបាតដៃ មិនធ្វើឱ្យរោយដៃពេលប្រើយូរ។" },
    { id: 7, name: "អាវយឺតកប្បាសសុទ្ធ Premium", category: "ម៉ូតសម្លៀកបំពាក់", price: 10.00, badge: "ពេញនិយម", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=500&q=80", description: "អាវយឺតផលិតពីសាច់កប្បាស ១០០% ត្រជាក់ស្រួលពាក់ មិនស្អុះស្អាប់ និងមិនយារក្រោយពេលបោកគក់។" },
    { id: 8, name: "ស្បែកជើងប៉ាតាកីឡា Sport Shoes", category: "ម៉ូតសម្លៀកបំពាក់", price: 38.00, badge: "លក់ដាច់បំផុត", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80", description: "ស្បែកជើងប៉ាតាទម្ងន់ស្រាល បាតទន់ការពារការឈឺជើង ស័ក្តិសមសម្រាប់ការរត់ហាត់ប្រាណ និងដើរកម្សាន្ត។" },
    { id: 9, name: "កាបូបស្ពាយក្រោយដាក់ Laptop", category: "ម៉ូតសម្លៀកបំពាក់", price: 28.00, badge: "", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=500&q=80", description: "កាបូបស្ពាយក្រោយការពារជម្រាបទឹក មានថតការពារកុំព្យូទ័រយួរដៃទំហំរហូតដល់ 15.6 អ៊ីញ និងរន្ធសាកថ្ម USB។" },
    { id: 10, name: "វ៉ែនតាការពារកម្តៅថ្ងៃ UV400", category: "ម៉ូតសម្លៀកបំពាក់", price: 15.00, badge: "", image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=500&q=80", description: "វ៉ែនតាការពារកាំរស្មី UV400 ជួយការពារភ្នែកពីពន្លឺថ្ងៃចាំងខ្លាំង រាងស្អាតទាន់សម័យពាក់បានទាំងបុរសនិងនារី។" },
    { id: 11, name: "មួកកីឡាការពារកម្តៅថ្ងៃ Cap", category: "ម៉ូតសម្លៀកបំពាក់", price: 8.50, badge: "", image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=500&q=80", description: "មួកសាច់ក្រណាត់ក្រាស់ល្អ មានរន្ធខ្យល់ចេញចូលមិនហប់ក្បាល អាចសារ៉េទំហំតាមតម្រូវការ។" },
    { id: 12, name: "កាបូបលុយស្បែកបុរស Leather Wallet", category: "ម៉ូតសម្លៀកបំពាក់", price: 16.50, badge: "", image: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=500&q=80", description: "កាបូបលុយផលិតពីស្បែកគុណភាពល្អ មានថតដាក់កាតធនាគារ និងក្រដាសប្រាក់បានច្រើន រាងស្តើងស្រួលដាក់ហោប៉ៅ។" },
    { id: 13, name: "ដបទឹករក្សាកម្តៅ Stainless 750ml", category: "សម្ភារៈផ្ទះបាយ", price: 11.00, badge: "ពេញនិយម", image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=500&q=80", description: "ដបទឹកអ៊ីណុក 304 រក្សាទឹកក្តៅ ឬទឹកត្រជាក់បានរហូតដល់ ១២-២៤ ម៉ោង គម្របបិទជិតល្អមិនជ្រាបទឹក។" },
    { id: 14, name: "ម៉ាស៊ីនឆុងកាហ្វេខ្នាតតូច Coffee Maker", category: "សម្ភារៈផ្ទះបាយ", price: 42.00, badge: "ថ្មី", image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?auto=format&fit=crop&w=500&q=80", description: "ម៉ាស៊ីនឆុងកាហ្វេប្រើប្រាស់ងាយស្រួល រហ័សទាន់ចិត្ត ផ្តល់នូវរសជាតិកាហ្វេឈ្ងុយឆ្ងាញ់រៀងរាល់ព្រឹក។" },
    { id: 15, name: "អំពូលភ្លើងលើតុ LED Desk Lamp", category: "សម្ភារៈផ្ទះបាយ", price: 14.50, badge: "", image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=500&q=80", description: "អំពូលភ្លើងការពារភ្នែកសម្រាប់អានសៀវភៅ ឬធ្វើការងារ អាចប្តូរពណ៌ភ្លើងបាន ៣ កម្រិត និងសាកថ្មទុកប្រើបាន។" },
    { id: 16, name: "ម៉ាស៊ីនក្រឡុកផ្លែឈើចល័ត Blender", category: "សម្ភារៈផ្ទះបាយ", price: 19.00, badge: "", image: "https://images.unsplash.com/photo-1570222094114-d054a817e56b?auto=format&fit=crop&w=500&q=80", description: "ម៉ាស៊ីនក្រឡុកទឹកផ្លែឈើខ្នាតតូច សាកថ្មតាមខ្សែ USB អាចក្រឡុកទឹកផ្លែឈើស្រស់ៗបានគ្រប់ទីកន្លែង។" },
    { id: 17, name: "ឈុតកំប៉ុងដាក់គ្រឿងទេស ៤ ប្រអប់", category: "សម្ភារៈផ្ទះបាយ", price: 9.50, badge: "", image: "https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?auto=format&fit=crop&w=500&q=80", description: "ឈុតក្រឡកែវសម្រាប់ដាក់ស្ករ អំបិល ប៊ីចេង មានស្លាបព្រាភ្ជាប់មកជាមួយស្រាប់ ជួយរៀបចំផ្ទះបាយឱ្យមានរបៀប។" },
    { id: 18, name: "ឡេការពារកម្តៅថ្ងៃ SPF50+ PA++++", category: "សម្រស់ និងសុខភាព", price: 13.50, badge: "លក់ដាច់បំផុត", image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=500&q=80", description: "ឡេការពារកម្តៅថ្ងៃសាច់ស្រាល ឆាប់ជ្រាបចូលស្បែក មិនស្អិត ការពារស្បែកពីភាពខ្មៅស្រអាប់ និងស្នាមអុចខ្មៅ។" },
    { id: 19, name: "ទឹកអប់បុរស-នារី ក្លិនស្រស់ស្រាយ", category: "សម្រស់ និងសុខភាព", price: 24.00, badge: "", image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=500&q=80", description: "ទឹកអប់ក្លិនក្រអូបប្រហើរបែបធម្មជាតិ ជាប់ក្លិនបានយូររហូតដល់ ៨ ម៉ោង បង្កើនទំនុកចិត្តគ្រប់ពេលវេលា។" },
    { id: 20, name: "សេរ៉ូមវីតាមីន C បំប៉នស្បែកមុខ", category: "សម្រស់ និងសុខភាព", price: 15.50, badge: "", image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=500&q=80", description: "សេរ៉ូមជួយឱ្យស្បែកមុខភ្លឺថ្លា ផ្តល់សំណើម និងកាត់បន្ថយស្នាមជាំលើផ្ទៃមុខ ស័ក្តិសមសម្រាប់គ្រប់ប្រភេទស្បែក។" },
    { id: 21, name: "ម៉ាស៊ីនម៉ាស្សាបំបាត់ការឈឺចុករោយ", category: "សម្រស់ និងសុខភាព", price: 29.00, badge: "បញ្ចុះតម្លៃ", image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=500&q=80", description: "ឧបករណ៍ម៉ាស្សាសាច់ដុំក ស្មា និងខ្នង ជួយសម្រួលចរន្តឈាម និងបំបាត់ភាពនឿយហត់ក្រោយពេលធ្វើការងារ។" },
    { id: 22, name: "គ្រាប់កាហ្វេលីងធម្មជាតិ មណ្ឌលគិរី", category: "អាហារ និងភេសជ្ជៈ", price: 12.50, badge: "ផលិតផលខ្មែរ", image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=500&q=80", description: "គ្រាប់កាហ្វេដាំដុះនៅខេត្តមណ្ឌលគិរី លីងថ្មីៗ ក្លិនឈ្ងុយឈ្ងប់ រសជាតិដើមពិតៗ (ទម្ងន់ ៥០០ក្រាម)។" },
    { id: 23, name: "ទឹកឃ្មុំព្រៃធម្មជាតិសុទ្ធ ១០០%", category: "អាហារ និងភេសជ្ជៈ", price: 18.00, badge: "ផលិតផលខ្មែរ", image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=500&q=80", description: "ទឹកឃ្មុំព្រៃសុទ្ធគ្មានលាយស្ករ ជំនួយដល់សុខភាព ប៉ូវកម្លាំង និងជួយឱ្យគេងលក់ស្រួល (ចំណុះ ៧៥០មីលីលីត្រ)។" },
    { id: 24, name: "ម្រេចកំពតសរីរាង្គ Kampot Pepper", category: "អាហារ និងភេសជ្ជៈ", price: 14.00, badge: "ផលិតផលខ្មែរ", image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=500&q=80", description: "ម្រេចកំពតល្បីល្បាញលំដាប់ពិភពលោក ក្លិនឈ្ងុយ ហឹរមុតល្អ សម្រាប់ផ្សំរសជាតិម្ហូបអាហារគ្រប់មុខ។" },
    { id: 25, name: "ដំណាប់ស្វាយកែវរមៀតក្រៀម", category: "អាហារ និងភេសជ្ជៈ", price: 7.50, badge: "លក់ដាច់បំផុត", image: "https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=500&q=80", description: "ដំណាប់ស្វាយកែវរមៀតធម្មជាតិ ផ្អែមជូរអែមឆ្ងាញ់ ទន់ស្រួលទំពា គ្មានសារធាតុរក្សាទុកយូរ។" }
];

let currentCategory = "ទាំងអស់";
let searchQuery = "";
const ADMIN_CREDENTIALS = { email: "admin@khmermart.com", password: "admin1234" };
let cart = JSON.parse(localStorage.getItem('khmerShopCart')) || [];
let currentUser = JSON.parse(localStorage.getItem('khmerShopCurrentUser')) || null;
let adminUserLogs = JSON.parse(localStorage.getItem('khmerShopAdminLogs')) || {};
let pendingProductId = null;

function formatKHR(usdAmount) {
    return Math.round(usdAmount * EXCHANGE_RATE).toLocaleString('en-US') + " ៛";
}

document.addEventListener('DOMContentLoaded', () => {
    renderCategories();
    renderProducts();
    updateUserBadge();
    updateCartUI();
    if (currentUser && currentUser.role === 'admin') {
        switchToAdminDashboard();
    }
});

function renderCategories() {
    const categories = ["ទាំងអស់", ...new Set(products.map(p => p.category))];
    const container = document.getElementById('categoryButtons');
    container.innerHTML = categories.map(cat => {
        const isActive = cat === currentCategory;
        const activeClasses = isActive
            ? "bg-blue-600 text-white shadow-md shadow-blue-200 border-blue-600"
            : "bg-white text-slate-600 hover:bg-slate-100 border-slate-200";
        return `<button onclick="selectCategory('${cat}')" class="px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition-all ${activeClasses}">${cat}</button>`;
    }).join('');
}

function selectCategory(category) {
    currentCategory = category;
    renderCategories();
    renderProducts();
}

function handleSearch(query) {
    searchQuery = query.trim().toLowerCase();
    document.getElementById('searchInputDesktop').value = query;
    document.getElementById('searchInputMobile').value = query;
    renderProducts();
}

function resetFilters() {
    switchToStorefront();
    currentCategory = "ទាំងអស់";
    searchQuery = "";
    document.getElementById('searchInputDesktop').value = "";
    document.getElementById('searchInputMobile').value = "";
    renderCategories();
    renderProducts();
}

function renderProducts() {
    const grid = document.getElementById('productGrid');
    const emptyState = document.getElementById('emptyState');
    const countText = document.getElementById('productCountText');
    const filtered = products.filter(product => {
        const matchesCategory = currentCategory === "ទាំងអស់" || product.category === currentCategory;
        const matchesSearch = product.name.toLowerCase().includes(searchQuery) ||
            product.description.toLowerCase().includes(searchQuery) ||
            product.category.toLowerCase().includes(searchQuery);
        return matchesCategory && matchesSearch;
    });

    countText.textContent = `កំពុងបង្ហាញទំនិញចំនួន ${filtered.length} មុខ`;
    if (filtered.length === 0) {
        grid.innerHTML = "";
        emptyState.classList.remove('hidden');
        return;
    }
    emptyState.classList.add('hidden');
    grid.innerHTML = filtered.map(product => {
        const badgeHTML = product.badge
            ? `<span class="absolute top-3 left-3 bg-amber-500 text-slate-900 text-[11px] font-bold px-2.5 py-1 rounded-lg shadow-sm">${product.badge}</span>`
            : '';
        return `
            <div class="group bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-xl hover:border-blue-200 transition-all duration-300 flex flex-col">
                <div class="relative aspect-square overflow-hidden bg-slate-100 cursor-pointer" onclick="openProductModal(${product.id})">
                    ${badgeHTML}
                    <img src="${product.image}" alt="${product.name}" loading="lazy" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                </div>
                <div class="p-4 flex-1 flex flex-col justify-between">
                    <div>
                        <div class="text-[11px] font-medium text-blue-600 mb-1">${product.category}</div>
                        <h4 onclick="openProductModal(${product.id})" class="font-bold text-slate-900 text-sm sm:text-base line-clamp-2 hover:text-blue-600 cursor-pointer transition mb-2">${product.name}</h4>
                    </div>
                    <div class="pt-3 border-t border-slate-100 mt-2">
                        <div class="flex items-baseline justify-between mb-3">
                            <div>
                                <span class="text-lg font-bold text-slate-900">$${product.price.toFixed(2)}</span>
                                <span class="block text-xs text-slate-500">${formatKHR(product.price)}</span>
                            </div>
                            <span class="text-[11px] text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md font-medium">មានក្នុងស្តុក</span>
                        </div>
                        <button onclick="addToCart(${product.id})" class="w-full py-2.5 px-3 bg-blue-50 hover:bg-blue-600 text-blue-700 hover:text-white font-semibold rounded-xl text-xs sm:text-sm transition-colors flex items-center justify-center gap-2">
                            <i class="fa-solid fa-cart-plus"></i><span>ដាក់កន្ត្រក</span>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    document.getElementById('modalContent').innerHTML = `
        <div class="grid grid-cols-1 md:grid-cols-2">
            <div class="bg-slate-100 aspect-square md:aspect-auto">
                <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover">
            </div>
            <div class="p-6 sm:p-8 flex flex-col justify-between">
                <div>
                    <span class="inline-block px-3 py-1 bg-blue-50 text-blue-600 text-xs font-bold rounded-full mb-3">${product.category}</span>
                    <h3 class="text-xl sm:text-2xl font-bold text-slate-900 mb-2">${product.name}</h3>
                    <div class="flex items-baseline gap-3 mb-4">
                        <span class="text-2xl font-bold text-blue-600">$${product.price.toFixed(2)}</span>
                        <span class="text-sm text-slate-500">(${formatKHR(product.price)})</span>
                    </div>
                    <p class="text-sm text-slate-600 leading-relaxed mb-6">${product.description}</p>
                </div>
                <button onclick="addToCart(${product.id}); closeProductModal();" class="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md transition flex items-center justify-center gap-2">
                    <i class="fa-solid fa-cart-plus"></i><span>ដាក់ចូលកន្ត្រកទំនិញ</span>
                </button>
            </div>
        </div>
    `;
    document.getElementById('productModal').classList.remove('hidden');
}

function closeProductModal() {
    document.getElementById('productModal').classList.add('hidden');
}

function addToCart(productId) {
    if (!currentUser || !currentUser.email) {
        pendingProductId = productId;
        openUnifiedLoginModal("សូមបញ្ចូល Email និង Password របស់អ្នកជាមុន ដើម្បីអាចដាក់ទំនិញចូលកន្ត្រកបាន។");
        return;
    }
    executeAddToCart(productId);
}

function executeAddToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    saveCart();
    syncUserAdminLog();
    updateCartUI();
    showToast("បានដាក់ចូលកន្ត្រក!", `បានបន្ថែម "${product.name}" ទៅក្នុងកន្ត្រក។`);
}

function openUnifiedLoginModal(customSubtitle) {
    const subtitleEl = document.getElementById('loginModalSubtitle');
    subtitleEl.textContent = customSubtitle || 'បញ្ចូល Email និង Password របស់លោកអ្នក ដើម្បីដាក់ទំនិញចូលកន្ត្រក ឬគ្រប់គ្រងប្រព័ន្ធ។';
    document.getElementById('unifiedLoginModal').classList.remove('hidden');
}

function closeUnifiedLoginModal() {
    document.getElementById('unifiedLoginModal').classList.add('hidden');
    pendingProductId = null;
}

function togglePasswordVisibility() {
    const pwdInput = document.getElementById('loginPasswordInput');
    const eyeIcon = document.getElementById('passwordEyeIcon');
    if (pwdInput.type === "password") {
        pwdInput.type = "text";
        eyeIcon.classList.replace('fa-eye', 'fa-eye-slash');
    } else {
        pwdInput.type = "password";
        eyeIcon.classList.replace('fa-eye-slash', 'fa-eye');
    }
}

function fillAdminDemoCredentials() {
    document.getElementById('loginEmailInput').value = ADMIN_CREDENTIALS.email;
    document.getElementById('loginPasswordInput').value = ADMIN_CREDENTIALS.password;
}

function submitUnifiedLogin(event) {
    event.preventDefault();
    const emailInput = document.getElementById('loginEmailInput').value.trim().toLowerCase();
    const passwordInput = document.getElementById('loginPasswordInput').value.trim();
    if (!emailInput || !passwordInput) return;

    if (emailInput === ADMIN_CREDENTIALS.email && passwordInput === ADMIN_CREDENTIALS.password) {
        currentUser = { email: emailInput, name: "អ្នកគ្រប់គ្រង (Admin)", role: "admin" };
        localStorage.setItem('khmerShopCurrentUser', JSON.stringify(currentUser));
        document.getElementById('unifiedLoginModal').classList.add('hidden');
        document.getElementById('loginEmailInput').value = "";
        document.getElementById('loginPasswordInput').value = "";
        pendingProductId = null;
        updateUserBadge();
        switchToAdminDashboard();
        showToast("ចូលគណនី Admin ជោគជ័យ!", "សូមស្វាគមន៍មកកាន់ផ្ទាំងគ្រប់គ្រង Admin។");
        return;
    }

    if (adminUserLogs[emailInput] && adminUserLogs[emailInput].password && adminUserLogs[emailInput].password !== passwordInput) {
        showToast("ពាក្យសម្ងាត់មិនត្រឹមត្រូវ!", "សូមបញ្ចូលពាក្យសម្ងាត់ឱ្យបានត្រឹមត្រូវ។");
        return;
    }

    currentUser = { email: emailInput, password: passwordInput, name: emailInput.split('@')[0], role: "customer" };
    localStorage.setItem('khmerShopCurrentUser', JSON.stringify(currentUser));
    cart = (adminUserLogs[emailInput] && adminUserLogs[emailInput].cartItems) ? [...adminUserLogs[emailInput].cartItems] : [];
    saveCart();
    updateUserBadge();
    syncUserAdminLog();
    document.getElementById('unifiedLoginModal').classList.add('hidden');
    document.getElementById('loginEmailInput').value = "";
    document.getElementById('loginPasswordInput').value = "";

    if (pendingProductId !== null) {
        const prodToAdd = pendingProductId;
        pendingProductId = null;
        executeAddToCart(prodToAdd);
    } else {
        updateCartUI();
        showToast("ចូលគណនីជោគជ័យ!", `ស្វាគមន៍ ${currentUser.email}`);
    }
}

function updateUserBadge() {
    const loginBtn = document.getElementById('headerLoginBtn');
    const badge = document.getElementById('userAccountBadge');
    const textEl = document.getElementById('currentUserEmailText');
    const roleIcon = document.getElementById('userRoleIcon');
    const quickAdminBtn = document.getElementById('quickAdminSwitchBtn');

    if (currentUser && currentUser.email) {
        loginBtn.classList.add('hidden');
        badge.classList.remove('hidden');
        badge.classList.add('flex');
        textEl.textContent = currentUser.email;
        if (currentUser.role === 'admin') {
            roleIcon.className = "fa-solid fa-user-shield text-indigo-600 text-sm";
            quickAdminBtn.classList.remove('hidden');
        } else {
            roleIcon.className = "fa-solid fa-circle-user text-emerald-600 text-sm";
            quickAdminBtn.classList.add('hidden');
        }
    } else {
        loginBtn.classList.remove('hidden');
        badge.classList.add('hidden');
        badge.classList.remove('flex');
        quickAdminBtn.classList.add('hidden');
    }
}

function logoutAccount() {
    const wasAdmin = currentUser && currentUser.role === 'admin';
    currentUser = null;
    cart = [];
    localStorage.removeItem('khmerShopCurrentUser');
    localStorage.removeItem('khmerShopCart');
    updateUserBadge();
    updateCartUI();
    if (wasAdmin) switchToStorefront();
    showToast("បានចាកចេញពីគណនី", "លោកអ្នកបានចាកចេញដោយជោគជ័យ។");
}

function syncUserAdminLog() {
    if (!currentUser || !currentUser.email || currentUser.role === 'admin') return;
    const existingLog = adminUserLogs[currentUser.email] || {
        email: currentUser.email,
        password: currentUser.password,
        name: currentUser.name,
        firstSeen: new Date().toLocaleString('km-KH'),
        completedOrders: []
    };
    adminUserLogs[currentUser.email] = {
        ...existingLog,
        password: currentUser.password || existingLog.password,
        lastActive: new Date().toLocaleString('km-KH'),
        cartItems: cart.map(item => ({ id: item.id, name: item.name, price: item.price, quantity: item.quantity, image: item.image }))
    };
    localStorage.setItem('khmerShopAdminLogs', JSON.stringify(adminUserLogs));
    if (!document.getElementById('adminDashboardView').classList.contains('hidden')) {
        renderAdminDashboard();
    }
}

function updateQuantity(productId, change) {
    const idx = cart.findIndex(item => item.id === productId);
    if (idx === -1) return;
    cart[idx].quantity += change;
    if (cart[idx].quantity <= 0) cart.splice(idx, 1);
    saveCart();
    syncUserAdminLog();
    updateCartUI();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    syncUserAdminLog();
    updateCartUI();
}

function saveCart() {
    localStorage.setItem('khmerShopCart', JSON.stringify(cart));
}

function updateCartUI() {
    const badge = document.getElementById('cartBadge');
    const container = document.getElementById('cartItemsContainer');
    const footer = document.getElementById('cartFooter');
    const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalUSD = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    badge.textContent = totalQty;

    if (cart.length === 0) {
        footer.classList.add('hidden');
        container.innerHTML = `<div class="text-center py-16 text-slate-500 text-sm">កន្ត្រកទំនិញនៅទំនេរ</div>`;
        return;
    }

    footer.classList.remove('hidden');
    document.getElementById('cartTotalItems').textContent = `${totalQty} មុខ`;
    document.getElementById('cartTotalUSD').textContent = `$${totalUSD.toFixed(2)}`;
    document.getElementById('cartTotalKHR').textContent = formatKHR(totalUSD);
    document.getElementById('checkoutTotalDisplay').textContent = `$${totalUSD.toFixed(2)} (${formatKHR(totalUSD)})`;

    container.innerHTML = cart.map(item => `
        <div class="flex gap-3 bg-white p-3 rounded-2xl border border-slate-200 items-center">
            <img src="${item.image}" alt="${item.name}" class="w-16 h-16 rounded-xl object-cover bg-slate-100">
            <div class="flex-1 min-w-0">
                <h5 class="text-sm font-bold text-slate-900 truncate">${item.name}</h5>
                <div class="text-xs text-blue-600 font-semibold mt-0.5">$${item.price.toFixed(2)}</div>
                <div class="flex items-center gap-2 mt-2">
                    <button onclick="updateQuantity(${item.id}, -1)" class="w-6 h-6 rounded-lg bg-slate-100 text-xs font-bold">-</button>
                    <span class="text-xs font-bold w-5 text-center">${item.quantity}</span>
                    <button onclick="updateQuantity(${item.id}, 1)" class="w-6 h-6 rounded-lg bg-slate-100 text-xs font-bold">+</button>
                </div>
            </div>
            <button onclick="removeFromCart(${item.id})" class="text-slate-400 hover:text-red-500 p-2"><i class="fa-solid fa-trash-can"></i></button>
        </div>
    `).join('');
}

function toggleCart() {
    document.getElementById('cartDrawer').classList.toggle('hidden');
}

function openCheckoutModal() {
    toggleCart();
    if (currentUser && currentUser.name) document.getElementById('custName').value = currentUser.name;
    document.getElementById('checkoutModal').classList.remove('hidden');
}

function closeCheckoutModal() {
    document.getElementById('checkoutModal').classList.add('hidden');
}

async function submitOrder(event) {
    event.preventDefault();
    const name = document.getElementById('custName').value;
    const phone = document.getElementById('custPhone').value;
    const address = document.getElementById('custAddress').value;
    const payment = document.getElementById('paymentMethod').value;
const totalOrderUSD = cart.reduce(
    (sum, item) => sum + (item.price * item.quantity),
    0
);

const orderData = {
    customerName: name,
    phone: phone,
    address: address,
    payment: payment,
    totalUSD: totalOrderUSD,
    items: cart
};

const response = await fetch(
    "https://URL-របស់អ្នក.onrender.com/api/orders",
    {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(orderData)
    }
);

if (!response.ok) {
    alert("ការបញ្ជាទិញបរាជ័យ");
    return;
}
    if (currentUser && currentUser.email && adminUserLogs[currentUser.email]) {
        const totalOrderUSD = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        adminUserLogs[currentUser.email].completedOrders = adminUserLogs[currentUser.email].completedOrders || [];
        adminUserLogs[currentUser.email].completedOrders.push({
            orderTime: new Date().toLocaleString('km-KH'),
            customerName: name, phone, address, payment,
            totalUSD: totalOrderUSD, items: [...cart]
        });
    }

    cart = [];
    saveCart();
    syncUserAdminLog();
    updateCartUI();
    closeCheckoutModal();
    document.getElementById('checkoutForm').reset();
    showToast("ការកម្ម៉ង់ទិញជោគជ័យ!", `សូមអរគុណ ${name}!`);
}

function toggleAdminView() {
    if (!currentUser || currentUser.role !== 'admin') {
        openUnifiedLoginModal("សូមចូលគណនី Admin ជាមុនសិន។");
        return;
    }
    const adminView = document.getElementById('adminDashboardView');
    if (!adminView.classList.contains('hidden')) switchToStorefront();
    else switchToAdminDashboard();
}

function switchToAdminDashboard() {
    document.getElementById('storefrontView').classList.add('hidden');
    document.getElementById('adminDashboardView').classList.remove('hidden');
    renderAdminDashboard();
}

function switchToStorefront() {
    document.getElementById('adminDashboardView').classList.add('hidden');
    document.getElementById('storefrontView').classList.remove('hidden');
}

function renderAdminDashboard() {
    const allUsersArray = Object.values(adminUserLogs);
    const searchFilter = (document.getElementById('adminEmailSearchInput')?.value || "").trim().toLowerCase();
    const container = document.getElementById('adminUsersListContainer');

    let totalUsers = allUsersArray.length;
    let totalItemsCount = 0;
    let totalOrdersCount = 0;
    let totalRevenueUSD = 0;

    allUsersArray.forEach(user => {
        (user.cartItems || []).forEach(item => {
            totalItemsCount += item.quantity;
            totalRevenueUSD += (item.price * item.quantity);
        });
        (user.completedOrders || []).forEach(order => {
            totalOrdersCount += 1;
            totalRevenueUSD += order.totalUSD;
            order.items.forEach(item => { totalItemsCount += item.quantity; });
        });
    });

    document.getElementById('adminTotalUsers').textContent = `${totalUsers} នាក់`;
    document.getElementById('adminTotalItemsPicked').textContent = `${totalItemsCount} មុខ`;
    document.getElementById('adminTotalOrdersCount').textContent = `${totalOrdersCount} លើក`;
    document.getElementById('adminTotalRevenue').textContent = `$${totalRevenueUSD.toFixed(2)}`;

    const filteredUsers = allUsersArray.filter(u => u.email.toLowerCase().includes(searchFilter));
    if (filteredUsers.length === 0) {
        container.innerHTML = `<div class="text-center py-10 text-slate-500 text-sm">មិនទាន់មានទិន្នន័យអតិថិជនទេ</div>`;
        return;
    }

    container.innerHTML = filteredUsers.reverse().map(user => `
        <div class="border border-slate-200 rounded-2xl p-4 bg-white">
            <div class="font-bold text-slate-900">${user.email} <span class="text-xs text-amber-700 font-mono ml-2">(Pass: ${user.password || '****'})</span></div>
            <div class="text-xs text-slate-400 mb-2">សកម្មភាពចុងក្រោយ៖ ${user.lastActive || user.firstSeen}</div>
            <div class="text-xs text-slate-700">ទំនិញក្នុងកន្ត្រក៖ ${(user.cartItems || []).map(i => `${i.name} (x${i.quantity})`).join(', ') || 'ទំនេរ'}</div>
        </div>
    `).join('');
}

function clearAdminLogs() {
    adminUserLogs = {};
    localStorage.removeItem('khmerShopAdminLogs');
    renderAdminDashboard();
}

function openPythonModal() {
    document.getElementById('pythonModal').classList.remove('hidden');
}

function closePythonModal() {
    document.getElementById('pythonModal').classList.add('hidden');
}

function copyPythonCode() {
    const codeText = document.getElementById('pythonCodeBlock').innerText;
    const tempTextArea = document.createElement('textarea');
    tempTextArea.value = codeText;
    document.body.appendChild(tempTextArea);
    tempTextArea.select();
    document.execCommand('copy');
    document.body.removeChild(tempTextArea);
    showToast("បានចម្លងកូដ!", "បានចម្លងកូដ Python (app.py) រួចរាល់។");
}

let toastTimeout;
function showToast(title, message) {
    const toast = document.getElementById('toastNotification');
    document.getElementById('toastTitle').textContent = title;
    document.getElementById('toastMessage').textContent = message;
    toast.classList.remove('translate-y-24', 'opacity-0');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toast.classList.add('translate-y-24', 'opacity-0'), 3500);
}
