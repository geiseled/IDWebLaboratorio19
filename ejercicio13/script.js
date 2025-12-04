// Autor: Pacheco Medina Geisel Reymar
// Ejercicio 13: mostrar stats principales de un pokemon en una tabla

document.addEventListener("DOMContentLoaded", () => {

    const input = document.getElementById("inputPokemon");
    const boton = document.getElementById("btnBuscar");
    const resultado = document.getElementById("resultado");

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

            // lista de stats a mostrar
            const statsNecesarios = [
                "hp",
                "attack",
                "defense",
                "speed",
                "special-attack",
                "special-defense"
            ];

            // obtener stats filtrados
            let filas = "";
            for (const stat of data.stats) {
                const nombre = stat.stat.name;
                const valorStat = stat.base_stat;

                if (statsNecesarios.includes(nombre)) {
                    filas += `
                        <tr>
                            <td>${nombre}</td>
                            <td>${valorStat}</td>
                        </tr>
                    `;
                }
            }

            // mostrar tabla
            resultado.innerHTML = `
                <table class="stats-table">
                    <tr>
                        <th>Stat</th>
                        <th>Valor</th>
                    </tr>
                    ${filas}
                </table>
            `;

        } catch (error) {
            resultado.innerHTML = `<p>Error: ${error.message}</p>`;
        }
    }

    boton.addEventListener("click", buscarPokemon);
});
