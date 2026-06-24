const imagenes = {
    "1 Million": "img/one-million.png",
    "Phantom": "img/phantom.png",
    "Khamrah": "img/khamrah.png",
    "Scandal": "img/scandal.png",
    "Amber Royale": "img/amber-royale.png",
    "212": "img/212-clasico.png",
    "212 Clásico": "img/212-clasico.png",
};

async function cargarPerfumes() {
    const respuesta = await fetch("https://web-production-64275.up.railway.app/api/productos")
    const perfumes = await respuesta.json();

    const contenedor = document.getElementById("productos-dinamicos");
    contenedor.innerHTML = "";

    perfumes
.filter(perfume => perfume.stock > 0)
.forEach(perfume => {
        const imagen = imagenes[perfume.nombre] || "img/default.png";

        contenedor.innerHTML += `
            <div class="product-card">
                <img src="${imagen}" alt="${perfume.nombre}">

                <div class="product-info">
                    <span>${perfume.stock > 0 ? "Disponible" : "Sin stock"}</span>
                    <h3>${perfume.nombre}</h3>
                    <p>📦 Quedan ${perfume.stock} unidades</p>

                    <strong>$${perfume.precio}</strong>

                    <a 
                        class="buy"
                        href="https://wa.me/5492241564499?text=Hola,%20quiero%20consultar%20por%20${encodeURIComponent(perfume.nombre)}"
                    >
                        Consultar
                    </a>
                </div>
            </div>
        `;
    });
}

cargarPerfumes();