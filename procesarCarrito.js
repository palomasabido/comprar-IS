// Archivo: procesarCarrito.js

function procesar(c, d) {
    let t = 0;

    for (let i = 0; i < c.length; i++) {
        if (c[i].t === 'PROMO') {
            t += (c[i].p * 0.8) * c[i].q; // 20% descuento
        } else {
            t += c[i].p * c[i].q;
        }
    }

    if (d == true) {
        t = t; 
    } else {
        t = t + 50; 
    }

    return t;
}

const miCarrito = [
    { n: 'Libro', t: 'NORMAL', p: 200, q: 2 },
    { n: 'Cuaderno', t: 'PROMO', p: 50, q: 1 }
];

console.log("Total a pagar: " + procesar(miCarrito, false));
