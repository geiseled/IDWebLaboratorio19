// Autor: Pacheco Medina Geisel Reymar
// Ejercicio 10: mostrar los pokemons del 1 al 10 en tarjetas div

document.addEventListener("DOMContentLoaded", () => {

    const contenedor = document.getElementById("contenedor"); // contenedor principal
    const listaPokemons = []; // lista para almacenar los pokemons

    // funcion para cargar un pokemon segun su ID
    function cargarPokemon(id) {
        return fetch("https://pokeapi.co/api/v2/pokemon/" + id)
            .then(res => res.json());
    }

    // carga de los pokemon del 1 al 10
    async function cargarListado() {

        for (let i = 1; i <= 10; i++) { // pedir 10 pokemon con un for
            const data = await cargarPokemon(i);
            listaPokemons.push(data); // guardar en la lista
        }

        // recorrer la lista y crear tarjetas
        listaPokemons.forEach(p => {

            const card = document.createElement("div"); // crear tarjeta
            card.classList.add("tarjeta");

            card.innerHTML = `
                <img src="${p.sprites.front_default}">
                <p><strong>${p.name}</strong></p>
                <p>ID: ${p.id}</p>
            `;

            contenedor.appendChild(card); // agregar tarjeta al HTML
        });
    }

    cargarListado(); // ejecutar al cargar la pagina

});
