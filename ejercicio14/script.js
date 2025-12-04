// Autor: Pacheco Medina Geisel Reymar
// Ejercicio 14: mostrar 12 pokemon en grupos de 3 con navegacion

document.addEventListener("DOMContentLoaded", () => {
    const contenedor = document.getElementById("contenedor");
    const btnAnterior = document.getElementById("btnAnterior");
    const btnSiguiente = document.getElementById("btnSiguiente");
    let pokemons = []; // lista completa con los 12 pokemon
    let paginaActual = 0; // pagina que se esta mostrando

    // funcion para cargar los 12 pokemon
    async function cargarPokemons() {
        for (let id = 1; id <= 12; id++) {
            const res = await fetch("https://pokeapi.co/api/v2/pokemon/" + id);
            const data = await res.json();
            pokemons.push(data);  // guardar pokemon
        }
        mostrarPagina(); // mostrar los primeros 3
    }

    // funcion para mostrar 3 pokemon segun la paginaActual
    function mostrarPagina() {

        contenedor.innerHTML = ""; // limpiar contenido

        const inicio = paginaActual * 3;
        const fin = inicio + 3;
        const grupo = pokemons.slice(inicio, fin);  // obtener pokemon de la pagina

        grupo.forEach(p => {
            const card = document.createElement("div");
            card.classList.add("poke-card");

            card.innerHTML = `
                <img src="${p.sprites.front_default}">
                <h3>${p.name}</h3>
                <p>ID: ${p.id}</p>
            `;

            contenedor.appendChild(card);
        });
    }

    // boton siguiente -> avanza pagina
    btnSiguiente.addEventListener("click", () => {
        if (paginaActual < 3) {  // hay 4 paginas (0 al 3)
            paginaActual++;
            mostrarPagina();
        }
    });

    // boton anterior <- retrocede pagina
    btnAnterior.addEventListener("click", () => {
        if (paginaActual > 0) {
            paginaActual--;
            mostrarPagina();
        }
    });

    // cargar todo al iniciar
    cargarPokemons();

});
