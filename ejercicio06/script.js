// Autor: Pacheco Medina Geisel Reymar
// Ejercicio 6: mostrar la URL de sprites.front_default de Charizard

fetch("https://pokeapi.co/api/v2/pokemon/charizard") // solicitud a la API
    .then(res => res.json()) // convertir respuesta a JSON
    .then(data => {
        const url = data.sprites.front_default; // obtener la URL del sprite
        console.log("URL del sprite front_default de Charizard:", url); // mostrar en consola
    })
    .catch(err => {
        console.error("Error:", err); // mostrar error en consola
    });
