const misFotos = [
    "img/FOTO1.jpg",
    "img/FOTO2.jpg",
    "img/FOTO3.jpg",
    "img/FOTO4.jpg",
];

let indiceActual = 0;

const imagenDisplay = document.getElementById('foto-principal');
const btnAtras = document.querySelector('.atras');
const btnSiguiente = document.querySelector('.adelante');


function actualizarImagen() {
    
    imagenDisplay.style.opacity = 0;
    
    setTimeout(() => {
        imagenDisplay.src = misFotos[indiceActual];
        imagenDisplay.style.opacity = 1;
    }, 100);
}

btnSiguiente.addEventListener('click', () => {
    indiceActual++;
    if (indiceActual >= misFotos.length) {
        indiceActual = 0;
    }
    actualizarImagen();
});

btnAtras.addEventListener('click', () => {
    indiceActual--;
    if (indiceActual < 0) {
        indiceActual = misFotos.length - 1;
    }
    actualizarImagen();
});

setInterval(() => {
    indiceActual++;
    if (indiceActual >= misFotos.length) {
        indiceActual = 0;
    }
    actualizarImagen();
}, 20000);

actualizarImagen();