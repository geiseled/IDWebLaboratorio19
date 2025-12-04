// Autor: Pacheco Medina Geisel Reymar
// Ejercicio 12: mostrar estadisticas base de un pokemon

document.addEventListener("DOMContentLoaded", () => {

    const input = document.getElementById("inputPokemon"); // input del usuario
    const boton = document.getElementById("btnBuscar"); // boton de busqueda
    const resultado = document.getElementById("resultado"); // div donde se muestra la tarjeta

    // funcion principal para obtener y mostrar datos
    async function buscarPokemon() {

        const valor = input.value.trim().toLowerCase(); // nombre o ID ingresado

        if (valor === "") {
            resultado.innerHTML = "<p>Ingrese un nombre o ID valido.</p>";
            return;
        }

        try {
            const res = await fetch("https://pokeapi.co/api/v2/pokemon/" + valor); // solicitud a la API

            if (!res.ok) {
                throw new Error("No se encontro el pokemon");
            }

            const data = await res.json(); // convertir a JSON

            // obtener estadisticas base
            const statsLista = data.stats
                .map(s => `<li>${s.stat.name}: ${s.base_stat}</li>`)
                .join("");

            // mostrar tarjeta con imagen, nombre y estadisticas
            resultado.innerHTML = `
                <div class="tarjeta">
                    <img src="${data.sprites.front_default}">
                    <p><strong>${data.name}</strong></p>
                    <p>ID: ${data.id}</p>
                    <p><strong>Estadisticas base</strong></p>
                    <ul style="text-align:left">
                        ${statsLista}
                    </ul>
                </div>
            `;

        } catch (error) {
            resultado.innerHTML = `<p>Error: ${error.message}</p>`;
        }
    }

    boton.addEventListener("click", buscarPokemon);
});
