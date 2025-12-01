// Autor: Pacheco Medina Geisel Reymar
// Ejercicio 4: obtener altura y peso de Pikachu usando .then()

fetch("https://pokeapi.co/api/v2/pokemon/pikachu") // solicitud a la API
    .then(res => res.json()) // convertir respuesta a JSON
    .then(data => {
        console.log("Nombre:", data.name);
        console.log("Altura:", data.height);
        console.log("Peso:", data.weight);
    })
    .catch(err => {
        console.error("Error:", err);
    });
