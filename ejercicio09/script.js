// Autor: Pacheco Medina Geisel Reymar
// Ejercicio 9: buscador visual de pokemon usando HTML + JS

document.addEventListener("DOMContentLoaded", () => {
    const boton = document.getElementById("btnCargar"); // boton para iniciar la busqueda
    
    boton.addEventListener("click", () => {
        const id = document.getElementById("inputID").value; // id ingresado por el usuario
        if (id === "") {
            alert("Ingrese un ID valido");
            return;
        }

        fetch("https://pokeapi.co/api/v2/pokemon/" + id) // solicitud a la API
            .then(res => {
                if (!res.ok) { // validar error HTTP
                    throw new Error("No se encontro el pokemon. Codigo HTTP -> " + res.status);
                }
                return res.json(); // convertir respuesta a JSON
            })
            .then(data => {
                // eliminar un resultado previo si existe
                const previo = document.querySelector(".resultado-box");
                if (previo) previo.remove();
                // habilidades del pokemon
                const habilidades = data.abilities.map(h => h.ability.name);
                // crear el div dinamico con los datos
                const div = document.createElement("div");
                div.classList.add("resultado-box");
                div.innerHTML = `
                    <img src="${data.sprites.front_default}" alt="pokemon">
                    <p><strong>Nombre:</strong> ${data.name}</p>
                    <p><strong>ID:</strong> ${data.id}</p>
                    <p><strong>Peso:</strong> ${data.weight}</p>
                    <p><strong>Altura:</strong> ${data.height}</p>
                    <p><strong>Habilidades:</strong></p>
                    <ul>
                        ${habilidades.map(h => `<li>${h}</li>`).join("")}
                    </ul>
                `;
                document.body.appendChild(div); // agregar al HTML
            })
            .catch(err => {
                console.error("Error:", err.message); // mostrar error en consola
                alert("No se encontro el pokemon");
            });
    });
});
