// Autor: Pacheco Medina Geisel Reymar
// Ejercicio 8: obtener un pokemon aleatorio entre 1 y 898

const numeroAleatorio = Math.floor(Math.random() * 898) + 1; // generar numero aleatorio, floor redondea hacia abajo, sumamos 1
console.log("Numero aleatorio generado:", numeroAleatorio); // mostrar numero generado

fetch("https://pokeapi.co/api/v2/pokemon/" + numeroAleatorio) // solicitud a la API
    .then(res => res.json()) // convertir a JSON
    .then(data => {
        console.log("Nombre:", data.name); // mostrar nombre
        console.log("ID:", data.id); // mostrar id
        console.log("Altura:", data.height); // mostrar altura
        console.log("Peso:", data.weight); // mostrar peso
    })
    .catch(err => {
        console.error("Error:", err); // mostrar error en consola
    });
