const listaPokemon = document.querySelector("#listaPokemon");
const botonesHeader = document.querySelectorAll(".btn-header");
const URL = "https://pokeapi.co/api/v2/pokemon/";
const CANTIDAD_POKEMON = 151; 

let todosPokemon = [];

async function cargarTodosPokemon() {
    try {
        for (let i = 1; i <= CANTIDAD_POKEMON; i++) {
            const response = await fetch(URL + i);
            const data = await response.json();
            todosPokemon.push(data); 
        }
        mostrarPokemones(todosPokemon);
    } catch (error) {
        console.error("Error al cargar los Pokémon:", error);
    }
}

function mostrarPokemones(listaPoke) {
    listaPokemon.innerHTML = "";
    
    listaPoke.forEach(poke => {
        const div = crearTarjetaPokemon(poke);
        listaPokemon.append(div);
    });
}

function crearTarjetaPokemon(poke) {
    let tipos = poke.types.map((type) => `<p class="${type.type.name} tipo">${type.type.name}</p>`);
    tipos = tipos.join('');

    let pokeId = String(poke.id).padStart(3, '0');

    const div = document.createElement("div");
    div.classList.add("pokemon");
    
    div.innerHTML = `
        <p class="pokemon-id-back">#${pokeId}</p>
        <div class="pokemon-imagen">
            <img src="${poke.sprites.other["official-artwork"].front_default}" alt="${poke.name}">
        </div>
        <div class="pokemon-info">
            <div class="nombre-contenedor">
                <p class="pokemon-id">#${pokeId}</p>
                <h2 class="pokemon-nombre">${poke.name}</h2>
            </div>
            <div class="pokemon-tipos">
                ${tipos}
            </div>
            <div class="pokemon-stats">
                <p class="stat">${poke.height}m</p>
                <p class="stat">${poke.weight}kg</p>
            </div>
        </div>
    `;
    return div;
}

botonesHeader.forEach(boton => {
    boton.addEventListener("click", (event) => {
        const botonId = event.currentTarget.id;
        
        if (botonId === "ver-todos") {
            mostrarPokemones(todosPokemon);
        } else {
            const pokemonFiltrados = todosPokemon.filter(poke => {
                const tipos = poke.types.map(type => type.type.name);
                return tipos.includes(botonId);
            });
            mostrarPokemones(pokemonFiltrados);
        }
    });
});

cargarTodosPokemon();