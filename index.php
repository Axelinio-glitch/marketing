<?php
// Aquí después podrás conectar base de datos si quieres
?>

<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<title>Tienda Online</title>

<style>
*{
    margin:0;
    padding:0;
    box-sizing:border-box;
    font-family: "Segoe UI", sans-serif;
}

body{
    background:#f2f4f7;
}

/* HEADER */
header{
    background:#1f2937;
    color:white;
    padding:12px 20px;
}

.top-bar{
    display:flex;
    align-items:center;
    gap:15px;
}

.logo{
    font-weight:bold;
    font-size:20px;
}

.search{
    flex:1;
}

.search input{
    width:100%;
    padding:10px;
    border-radius:20px;
    border:none;
    outline:none;
}

.icons{
    display:flex;
    gap:15px;
    font-size:20px;
}

.menu{
    margin-top:10px;
    display:flex;
    gap:20px;
    font-size:14px;
}

.menu span{
    cursor:pointer;
}

.menu span:hover{
    text-decoration:underline;
}

/* CONTENIDO */
.container{
    display:grid;
    grid-template-columns: 1fr 1fr;
    gap:25px;
    padding:25px;
}

.category{
    background:white;
    padding:20px;
    border-radius:15px;
    box-shadow:0 4px 10px rgba(0,0,0,.1);
}

.category h2{
    margin-bottom:15px;
    border-bottom:2px solid #e5e7eb;
    padding-bottom:5px;
}

.products{
    display:grid;
    grid-template-columns: repeat(2,1fr);
    gap:15px;
}

.product{
    background:#fafafa;
    border-radius:12px;
    padding:10px;
    box-shadow:0 2px 6px rgba(0,0,0,.1);
    transition:.2s;
}

.product:hover{
    transform:scale(1.03);
}

.product-img{
    height:120px;
    background:#d1d5db;
    border-radius:10px;
    margin-bottom:8px;
    display:flex;
    justify-content:center;
    align-items:center;
    font-size:14px;
    color:#374151;
}

.product p{
    font-size:14px;
}

.price{
    color:#16a34a;
    font-weight:bold;
}

/* RESPONSIVE */
@media(max-width:800px){
    .container{
        grid-template-columns:1fr;
    }
}
</style>
</head>

<body>

<header>
    <div class="top-bar">
        <div class="logo">MiTienda</div>
        <div class="search">
            <input type="text" placeholder="Buscar productos...">
        </div>
        <div class="icons">
            👤 🛒 ☰
        </div>
    </div>

    <div class="menu">
        <span>Categorías</span>
        <span>Ofertas</span>
        <span>Supermercado</span>
        <span>Moda</span>
        <span>Ayuda</span>
        <span style="margin-left:auto;">Mis compras</span>
    </div>
</header>

<div class="container">

<?php
// Simulación de categorías (luego será de BD)
for($c=1; $c<=2; $c++){
?>
    <div class="category">
        <h2>Categoría <?php echo $c; ?></h2>
        <div class="products">

        <?php for($i=1; $i<=4; $i++){ ?>
            <div class="product">
                <div class="product-img">Imagen</div>
                <p>Descripción del producto<br>(Vendedor)</p>
                <p class="price">$100.00</p>
            </div>
        <?php } ?>

        </div>
    </div>
<?php } ?>

</div>

</body>
</html>

