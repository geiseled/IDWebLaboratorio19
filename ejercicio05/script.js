// Autor: Pacheco Medina Geisel Reymar
// Ejercicio 5: obtener altura y peso de un pokemon usando async/await

async function obtenerDatos() {

    const id = prompt("Ingrese el ID del pokemon: "); // id ingresado por el usuario
    console.log("ID ingresado por prompt:" + id); // mostrar id ingresado

    try {
        const res = await fetch("https://pokeapi.co/api/v2/pokemon/" + id); // solicitud a la API
        if (!res.ok) { // validar error HTTP
            throw new Error("No se encontro el pokemon. Codigo HTTP -> " + res.status);
        }
        const data = await res.json(); // convertir respuesta a JSON
        // mostrar datos solicitados
        console.log("Nombre:", data.name);
        console.log("Altura:", data.height);
        console.log("Peso:", data.weight);
    } catch (error) {
        console.error("Error:", error.message); // mostrar error en consola
    }
}
obtenerDatos(); // ejecutar la funcion
