// Autor: Pacheco Medina Geisel Reymar
// Ejercicio 11: buscar un pokemon por nombre o ID y mostrar sus tipos

document.addEventListener("DOMContentLoaded", () => {

    const input = document.getElementById("inputPokemon");
    const boton = document.getElementById("btnBuscar");
    const resultado = document.getElementById("resultado");

    // funcion para obtener datos de un pokemon
    async function buscarPokemon() {
        const valor = input.value.trim().toLowerCase(); 
        if (valor === "") {
            resultado.innerHTML = "<p>Ingrese un nombre o ID valido.</p>";
            return;
        }

        try {
            const res = await fetch("https://pokeapi.co/api/v2/pokemon/" + valor);
            if (!res.ok) {
                throw new Error("No se encontro el pokemon");
            }
            const data = await res.json();
            // obtener tipos (1 o 2)
            const tipos = data.types.map(t => t.type.name).join(", ");
            // crear la tarjeta
            resultado.innerHTML = `
                <div class="tarjeta">
                    <img src="${data.sprites.front_default}">
                    <p><strong>${data.name}</strong></p>
                    <p>ID: ${data.id}</p>
                    <p>Tipos: ${tipos}</p>
                </div>
            `;
        } catch (error) {
            resultado.innerHTML = `<p>Error: ${error.message}</p>`;
        }
    }
    
    boton.addEventListener("click", buscarPokemon);
});
