// 1. Seleccionar los elementos del DOM (Bloque 9)
const botonMenu = document.querySelector('.btn-menu');
const menu = document.querySelector('.menu-principal');

// 2. Añadir el 'escuchador' de eventos al botón (Bloque 9)
botonMenu.addEventListener('click', () => {
    
    // 3. Alterna la clase "abierto" en el menú (Bloque 9)
    menu.classList.toggle('abierto');

    // 4. (Mejora de Accesibilidad Bloque 9) Actualiza el estado ARIA
    const estaAbierto = menu.classList.contains('abierto');
    botonMenu.setAttribute('aria-expanded', estaAbierto);

    // 5. (Mejora UX) Cambia el icono del botón
    if (estaAbierto) {
        botonMenu.innerHTML = '×'; // Icono 'X' para cerrar
        botonMenu.setAttribute('aria-label', 'Cerrar menú');
    } else {
        botonMenu.innerHTML = '☰'; // Icono 'hamburguesa' para abrir
        botonMenu.setAttribute('aria-label', 'Abrir menú');
    }
});