// Autor: Pacheco Medina Geisel Reymar
// Ejercicio 3: pedir al usuario un ID de pokemon y mostrar en consola su nombre

const id = prompt("Ingrese un ID de pokemon: ");

fetch("https://pokeapi.co/api/v2/pokemon/" + id) // solicitud a la API
    .then(res => res.json()) // convertir respuesta a json
    .then(data => {
        console.log("Nombre del pokemon:", data.name); // mostrar nombre
    })
    .catch(err => {
        console.error("Error:", err); // manejar error
    });
