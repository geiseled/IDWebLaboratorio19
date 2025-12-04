// Autor: Pacheco Medina Geisel Reymar
// Ejercicio 7: listar los primeros 20 pokemons usando limit=20

fetch("https://pokeapi.co/api/v2/pokemon?limit=20") // solicitud a la API
    .then(res => res.json()) // convertir a JSON
    .then(data => {
        console.log("Listado de los primeros 20 pokemon:");
        data.results.forEach(pokemon => {
            console.log("Nombre:", pokemon.name); // mostrar nombre del pokemon
        });
    })
    .catch(err => {
        console.error("Error:", err); // mostrar error en consola
    });
