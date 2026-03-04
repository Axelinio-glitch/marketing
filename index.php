<?php
/**
 * Product Management Dashboard
 * Versión PHP del index
 */

$site_name = "Antigravity";
$page_title = "Product Management Dashboard";
$current_year = date("Y");
?>
<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php echo $page_title; ?></title>
    <!-- Use Google Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <!-- Font Awesome for Icons -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link rel="stylesheet" href="styles.css">
</head>

<body>
    <div class="dashboard-container">
        <!-- Sidebar -->
        <aside class="sidebar">
            <div class="sidebar-logo">
                <i class="fa-solid fa-cube"></i>
                <span><?php echo $site_name; ?></span>
            </div>
            <nav class="sidebar-nav">
                <ul>
                    <li><a href="#" class="active"><i class="fa-solid fa-gauge"></i> <span>Dashboard</span></a></li>
                    <li><a href="#"><i class="fa-solid fa-boxes-stacked"></i> <span>Productos</span></a></li>
                    <li><a href="#"><i class="fa-solid fa-cart-shopping"></i> <span>Pedidos</span></a></li>
                    <li><a href="#"><i class="fa-solid fa-users"></i> <span>Clientes</span></a></li>
                    <li><a href="#"><i class="fa-solid fa-chart-line"></i> <span>Reportes</span></a></li>
                    <li><a href="#"><i class="fa-solid fa-gear"></i> <span>Configuración</span></a></li>
                </ul>
            </nav>
        </aside>

        <!-- Main Wrapper -->
        <div class="main-wrapper">
            <!-- Top Header -->
            <header class="top-header">
                <div class="header-search">
                    <i class="fa-solid fa-magnifying-glass"></i>
                    <input type="text" placeholder="Buscar en el sistema...">
                </div>
                <div class="header-profile">
                    <button class="notif-btn">
                        <i class="fa-solid fa-bell"></i>
                        <span class="badge">3</span>
                    </button>
                    <div class="avatar">
                        <img src="https://ui-avatars.com/api/?name=Admin&background=0D8ABC&color=fff" alt="Profile">
                    </div>
                </div>
            </header>

            <!-- Main Content -->
            <main class="main-content">
                <div class="page-header">
                    <div>
                        <h1>Gestión de Productos</h1>
                        <p class="subtitle">Administra tu inventario de forma eficiente</p>
                    </div>
                    <button class="btn btn-primary" id="btnAddProduct">
                        <i class="fa-solid fa-plus"></i> Añadir Producto
                    </button>
                </div>

                <div class="table-container">
                    <div class="table-controls">
                        <div class="search-box">
                            <i class="fa-solid fa-magnifying-glass"></i>
                            <input type="text" id="productSearch" placeholder="Buscar productos por nombre, categoría...">
                        </div>
                    </div>

                    <div class="table-responsive">
                        <table class="products-table">
                            <thead>
                                <tr>
                                    <th>Imagen</th>
                                    <th class="sortable" data-sort="name">Producto <i class="fa-solid fa-sort"></i></th>
                                    <th class="sortable" data-sort="category">Categoría <i class="fa-solid fa-sort"></i></th>
                                    <th>Descripción</th>
                                    <th class="sortable" data-sort="stock">Stock <i class="fa-solid fa-sort"></i></th>
                                    <th class="sortable" data-sort="price">Precio <i class="fa-solid fa-sort"></i></th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>
                            <tbody id="productsTableBody">
                                <!-- Filas generadas por JS -->
                            </tbody>
                        </table>
                    </div>

                    <div class="pagination">
                        <div class="page-info">
                            Mostrando <span id="startIdx">0</span> a <span id="endIdx">0</span> de <span id="totalItems">0</span> productos
                        </div>
                        <div class="page-controls" id="paginationControls">
                            <!-- Botones generados por JS -->
                        </div>
                    </div>
                </div>
            </main>
        </div>
    </div>

    <!-- Modal Form -->
    <div class="modal-overlay" id="productModal">
        <div class="modal-content">
            <div class="modal-header">
                <h2 id="modalTitle">Añadir Producto</h2>
                <button class="close-btn" id="closeModalBtn"><i class="fa-solid fa-xmark"></i></button>
            </div>
            <div class="modal-body">
                <form id="productForm">
                    <input type="hidden" id="productId">
                    <div class="form-group">
                        <label for="productImage">URL de la Imagen</label>
                        <input type="url" id="productImage" placeholder="https://ejemplo.com/imagen.jpg" required>
                    </div>
                    <div class="form-group">
                        <label for="productName">Nombre del Producto</label>
                        <input type="text" id="productName" placeholder="Ej. Laptop Gamer" required>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label for="productCategory">Categoría</label>
                            <select id="productCategory" required>
                                <option value="">Seleccionar...</option>
                                <option value="Computación">Computación</option>
                                <option value="Periféricos">Periféricos</option>
                                <option value="Monitores">Monitores</option>
                                <option value="Audio">Audio</option>
                                <option value="Componentes">Componentes</option>
                                <option value="Redes">Redes</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label for="productStock">Stock</label>
                            <input type="number" id="productStock" min="0" placeholder="Ej. 15" required>
                        </div>
                        <div class="form-group">
                            <label for="productPrice">Precio ($)</label>
                            <input type="number" id="productPrice" min="0" step="0.01" placeholder="Ej. 999.99"
                                required>
                        </div>
                    </div>
                    <div class="form-group">
                        <label for="productDescription">Descripción</label>
                        <textarea id="productDescription" rows="3" placeholder="Breve descripción del producto..."
                            required></textarea>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" id="cancelModalBtn">Cancelar</button>
                        <button type="submit" class="btn btn-primary" id="saveProductBtn">Guardar Producto</button>
                    </div>
                </form>
            </div>
        </div>
    </div>

    <script src="script.js"></script>
    <footer style="text-align: center; padding: 20px; color: var(--clr-text-muted); font-size: 0.85rem;">
        &copy; <?php echo $current_year; ?> <?php echo $site_name; ?> - Dashboard System
    </footer>
</body>

</html>
