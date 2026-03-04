<?php
// Procesamiento de Datos (Backend Básico)
$mensaje_exito = "";
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $nombre_tienda = htmlspecialchars($_POST['nombre_tienda'] ?? '');
    $slug_principal = htmlspecialchars($_POST['slug_principal'] ?? '');
    $template_id = htmlspecialchars($_POST['template_id'] ?? 'Ninguna');

    $mensaje_exito = "
    <div class='success-alert'>
        <strong>¡Tienda Guardada Exitosamente!</strong><br>
        Nombre: $nombre_tienda <br>
        Slug: $slug_principal <br>
        Plantilla: $template_id
    </div>";
}

include('header.php');
include('sidebar.php');
?>

<!-- Main Content Area -->
<main class="main-content">
    <div class="geometric-overlay"></div>

    <header class="content-title-container">
        <h1>CREAR TIENDA</h1>
    </header>

    <?php echo $mensaje_exito; ?>

    <form action="crear_tienda.php" method="POST" id="shopForm">
        <div class="content-body">
            <section class="form-section">
                <div class="form-group">
                    <label for="nombre_tienda">Nombre de la tienda:</label>
                    <input type="text" id="nombre_tienda" name="nombre_tienda" placeholder="Escribe el nombre de tu tienda..." required>
                </div>

                <div class="form-group">
                    <label for="slug_principal">Slug/URL:</label>
                    <div class="url-inputs">
                        <input type="text" id="slug_principal" name="slug_principal" placeholder="ejemplo-tienda" required>
                        <input type="text" value="tienda.cubitnet.com" name="slug_extension" disabled>
                    </div>
                </div>
            </section>

            <section class="template-section">
                <label>Seleccionar plantilla:</label>
                <input type="hidden" name="template_id" id="template_id" value="">
                
                <div class="carousel-outer">
                    <button type="button" class="arrow-btn prev-btn">❮</button>

                    <div class="carousel-inner">
                        <div class="template-grid">
                            <div class="template-card" data-tid="Minimal Fashion">
                                <div class="card-preview" style="background-image: url('assets/template1.png');"></div>
                                <div class="card-footer">
                                    <span>Minimal Fashion</span>
                                    <button type="button" class="select-btn">Elegir</button>
                                </div>
                            </div>
                            <div class="template-card" data-tid="Tech Store">
                                <div class="card-preview" style="background-image: url('assets/template2.png');"></div>
                                <div class="card-footer">
                                    <span>Tech Store</span>
                                    <button type="button" class="select-btn">Elegir</button>
                                </div>
                            </div>
                            <div class="template-card" data-tid="Home Decor">
                                <div class="card-preview placeholder"></div>
                                <div class="card-footer">
                                    <span>Home Decor</span>
                                    <button type="button" class="select-btn">Elegir</button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <button type="button" class="arrow-btn next-btn">❯</button>
                </div>
            </section>
        </div>

        <footer class="main-actions">
            <button type="submit" class="btn-next">Guardar Tienda</button>
        </footer>
    </form>
</main>

</div> <!-- layout-wrapper end -->
</div> <!-- app-container end -->

<script src="main.js"></script>
</body>
</html>
