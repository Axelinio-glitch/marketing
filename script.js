// Sample Data Generation
const initialProducts = [
    { id: 1, name: 'Laptop Gamer', category: 'Computación', description: 'Potente laptop para gaming con RTX 4060.', stock: 12, price: 1299.99, image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&q=80&w=100' },
    { id: 2, name: 'Mouse Logitech', category: 'Periféricos', description: 'Mouse inalámbrico ergonómico de alta precisión.', stock: 45, price: 49.99, image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&q=80&w=100' },
    { id: 3, name: 'Teclado Mecánico', category: 'Periféricos', description: 'Teclado mecánico RGB con switches Blue.', stock: 30, price: 89.99, image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&q=80&w=100' },
    { id: 4, name: 'Monitor 24"', category: 'Monitores', description: 'Monitor IPS Full HD 144Hz ideal para eSports.', stock: 8, price: 199.99, image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=100' },
    { id: 5, name: 'Audífonos Bluetooth', category: 'Audio', description: 'Audífonos over-ear con cancelación de ruido.', stock: 25, price: 149.99, image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&q=80&w=100' },
    { id: 6, name: 'SSD 1TB', category: 'Componentes', description: 'Unidad de estado sólido NVMe PCIe Gen4.', stock: 50, price: 119.99, image: 'https://images.unsplash.com/photo-1597852074816-d933c7d2b988?auto=format&fit=crop&q=80&w=100' },
    { id: 7, name: 'Tarjeta Gráfica RTX', category: 'Componentes', description: 'Gráfica dedidcada para rendimiento extremo.', stock: 4, price: 899.99, image: 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&q=80&w=100' },
    { id: 8, name: 'Webcam HD', category: 'Periféricos', description: 'Cámara web 1080p con micrófono estéreo.', stock: 60, price: 59.99, image: 'https://images.unsplash.com/photo-1625842268584-8f3296236761?auto=format&fit=crop&q=80&w=100' },
    { id: 9, name: 'Router WiFi', category: 'Redes', description: 'Router Gigabit de doble banda AC1200.', stock: 20, price: 79.99, image: 'https://images.unsplash.com/photo-1544258925-5ff15dd2c9f5?auto=format&fit=crop&q=80&w=100' },
    { id: 10, name: 'Laptop HP', category: 'Computación', description: 'Laptop para productividad y oficina.', stock: 15, price: 699.99, image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=100' }
];

// State variables
let products = [...initialProducts];
let filteredProducts = [...products];
let currentPage = 1;
const itemsPerPage = 5;
let currentSort = { column: 'id', order: 'asc' }; // order: 'asc' or 'desc'

// DOM Elements
const tbody = document.getElementById('productsTableBody');
const searchInput = document.getElementById('productSearch');
const paginationControls = document.getElementById('paginationControls');
const startIdxSpan = document.getElementById('startIdx');
const endIdxSpan = document.getElementById('endIdx');
const totalItemsSpan = document.getElementById('totalItems');
const sortHeaders = document.querySelectorAll('.sortable');

// Modal Elements
const modal = document.getElementById('productModal');
const btnAddProduct = document.getElementById('btnAddProduct');
const btnCloseModal = document.getElementById('closeModalBtn');
const btnCancelModal = document.getElementById('cancelModalBtn');
const productForm = document.getElementById('productForm');
const modalTitle = document.getElementById('modalTitle');

// Initialize
function init() {
    renderTable();
    setupEventListeners();
}

// Render Table
function renderTable() {
    // Sort
    const sorted = [...filteredProducts].sort((a, b) => {
        let valA = a[currentSort.column];
        let valB = b[currentSort.column];

        if (typeof valA === 'string') valA = valA.toLowerCase();
        if (typeof valB === 'string') valB = valB.toLowerCase();

        if (valA < valB) return currentSort.order === 'asc' ? -1 : 1;
        if (valA > valB) return currentSort.order === 'asc' ? 1 : -1;
        return 0;
    });

    // Pagination bounds
    const totalItems = sorted.length;
    const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
    if (currentPage > totalPages) currentPage = totalPages;

    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
    const pageItems = sorted.slice(startIndex, endIndex);

    // Update DOM bounds
    startIdxSpan.textContent = totalItems === 0 ? 0 : startIndex + 1;
    endIdxSpan.textContent = endIndex;
    totalItemsSpan.textContent = totalItems;

    // Build Rows
    tbody.innerHTML = '';

    if (pageItems.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; padding: 30px; color: var(--clr-text-muted);">No se encontraron productos.</td></tr>`;
    } else {
        pageItems.forEach(prod => {
            const tr = document.createElement('tr');

            // Stock styling
            const stockClass = prod.stock < 10 ? 'stock-low' : 'stock-ok';

            tr.innerHTML = `
                <td><img src="${prod.image}" alt="${prod.name}" class="product-img" onerror="this.src='https://via.placeholder.com/100?text=No+Img'"></td>
                <td class="product-name-cell">${prod.name}</td>
                <td><span class="badge-category">${prod.category}</span></td>
                <td class="product-desc-cell" title="${prod.description}">${prod.description}</td>
                <td class="stock-status ${stockClass}">${prod.stock}</td>
                <td class="price-cell">$${parseFloat(prod.price).toFixed(2)}</td>
                <td>
                    <button class="btn-icon edit-btn" onclick="editProduct(${prod.id})" title="Editar"><i class="fa-solid fa-pen"></i></button>
                    <button class="btn-icon delete-btn" onclick="deleteProduct(${prod.id})" title="Eliminar"><i class="fa-solid fa-trash"></i></button>
                </td>
            `;
            tbody.appendChild(tr);
        });
    }

    renderPagination(totalPages);
    updateSortIcons();
}

function renderPagination(totalPages) {
    paginationControls.innerHTML = '';

    // Prev Button
    const prevBtn = document.createElement('button');
    prevBtn.className = 'page-btn';
    prevBtn.innerHTML = '<i class="fa-solid fa-chevron-left"></i>';
    prevBtn.disabled = currentPage === 1;
    prevBtn.onclick = () => { if (currentPage > 1) { currentPage--; renderTable(); } };
    paginationControls.appendChild(prevBtn);

    // Page Numbers
    for (let i = 1; i <= totalPages; i++) {
        const pageBtn = document.createElement('button');
        pageBtn.className = `page-btn ${i === currentPage ? 'active' : ''}`;
        pageBtn.textContent = i;
        pageBtn.onclick = () => { currentPage = i; renderTable(); }
        paginationControls.appendChild(pageBtn);
    }

    // Next Button
    const nextBtn = document.createElement('button');
    nextBtn.className = 'page-btn';
    nextBtn.innerHTML = '<i class="fa-solid fa-chevron-right"></i>';
    nextBtn.disabled = currentPage === totalPages;
    nextBtn.onclick = () => { if (currentPage < totalPages) { currentPage++; renderTable(); } };
    paginationControls.appendChild(nextBtn);
}

function updateSortIcons() {
    sortHeaders.forEach(th => {
        th.classList.remove('active');
        const icon = th.querySelector('i');
        icon.className = 'fa-solid fa-sort'; // default

        if (th.dataset.sort === currentSort.column) {
            th.classList.add('active');
            icon.className = currentSort.order === 'asc' ? 'fa-solid fa-sort-up' : 'fa-solid fa-sort-down';
        }
    });
}

function handleSort(column) {
    if (currentSort.column === column) {
        currentSort.order = currentSort.order === 'asc' ? 'desc' : 'asc';
    } else {
        currentSort.column = column;
        currentSort.order = 'asc';
    }
    renderTable();
}

function handleSearch(query) {
    query = query.toLowerCase().trim();
    if (!query) {
        filteredProducts = [...products];
    } else {
        filteredProducts = products.filter(p =>
            p.name.toLowerCase().includes(query) ||
            p.category.toLowerCase().includes(query) ||
            p.description.toLowerCase().includes(query)
        );
    }
    currentPage = 1;
    renderTable();
}

// Modal and Form functions
function openModal(editMode = false) {
    modalTitle.textContent = editMode ? 'Editar Producto' : 'Añadir Producto';
    modal.classList.add('show');
}

function closeModal() {
    modal.classList.remove('show');
    productForm.reset();
    document.getElementById('productId').value = '';
}

// Global functions for inline onclick handlers
window.editProduct = function (id) {
    const prod = products.find(p => p.id === id);
    if (!prod) return;

    document.getElementById('productId').value = prod.id;
    document.getElementById('productImage').value = prod.image;
    document.getElementById('productName').value = prod.name;
    document.getElementById('productCategory').value = prod.category;
    document.getElementById('productStock').value = prod.stock;
    document.getElementById('productPrice').value = prod.price;
    document.getElementById('productDescription').value = prod.description;

    openModal(true);
}

window.deleteProduct = function (id) {
    if (confirm('¿Estás seguro de que deseas eliminar este producto?')) {
        products = products.filter(p => p.id !== id);
        handleSearch(searchInput.value); // Re-apply filter and render
    }
}

function saveProduct(e) {
    e.preventDefault();

    const idVal = document.getElementById('productId').value;
    const newProduct = {
        name: document.getElementById('productName').value,
        image: document.getElementById('productImage').value,
        category: document.getElementById('productCategory').value,
        stock: parseInt(document.getElementById('productStock').value) || 0,
        price: parseFloat(document.getElementById('productPrice').value) || 0,
        description: document.getElementById('productDescription').value
    };

    if (idVal) {
        // Edit
        const targetId = parseInt(idVal);
        newProduct.id = targetId;
        const index = products.findIndex(p => p.id === targetId);
        if (index !== -1) {
            products[index] = newProduct;
        }
    } else {
        // Add
        const maxId = products.length > 0 ? Math.max(...products.map(p => p.id)) : 0;
        newProduct.id = maxId + 1;
        products.push(newProduct);
    }

    closeModal();
    handleSearch(searchInput.value); // Re-apply current filter & render
}

// Event Listeners
function setupEventListeners() {
    searchInput.addEventListener('input', (e) => handleSearch(e.target.value));

    sortHeaders.forEach(th => {
        th.addEventListener('click', () => {
            const column = th.dataset.sort;
            handleSort(column);
        });
    });

    btnAddProduct.addEventListener('click', () => openModal(false));
    btnCloseModal.addEventListener('click', closeModal);
    btnCancelModal.addEventListener('click', closeModal);

    // Close modal on outside click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    productForm.addEventListener('submit', saveProduct);
}

// Run
document.addEventListener('DOMContentLoaded', init);
