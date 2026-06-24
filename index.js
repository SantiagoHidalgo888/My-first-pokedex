

// const btnBusqueda = document.getElementById("busquedaBtn")
// btnBusqueda.addEventListener('click',getAllPokemons)
const contenedor1 = document.createElement("div")
contenedor1.id="contenedor1"
document.body.appendChild(contenedor1)
document.body.insertAdjacentHTML("beforeend", `
    <div id="buscador">
        <button id="atras">atras</button>
        <button id="adelante">siguiente</button>
    </div>`)

document.getElementById("adelante").addEventListener("click", function() {
    construyeCardsPokemons();
})
document.getElementById("pokeimagen").addEventListener("click", function(){
    contador=0
    construyeCardsPokemons();

})
document.getElementById("atras").addEventListener("click", function() {
    if ((contador-100)>=0){
        contador-=100;
        construyeCardsPokemons();}
    else {
        contador=0
        window.alert("Ya estás en la pagina de inicio")
        construyeCardsPokemons();

     }
})
document.getElementById("cerrarModal").addEventListener("click", function(){
    document.getElementById("modal").classList.remove("show");
})
function getInputValue() {
    // Select the input element by its ID
    const inputElement = document.getElementById("buscadorpokemon");
    // Get the text value
    const text = inputElement.value;
    return text
}
let listadecartas=[]
document.getElementById("busquedaBtn").addEventListener("click",async function(){
    let i=getInputValue()
    listadecartas=[]
    let pokemons_data = pokemons
    let longitud=i.length
    for(let a of pokemons.results){
        console.log(a.name +" "+ a.name.slice(0,longitud))
        if (i==((a.name).slice(0,longitud))){
            console.log(a)
            console.log(a.name)
            listadecartas.push(a)
        }
        else{
            continue
        }
    }
    await construyeCardsbusqueda()
})

window.addEventListener('load',construyeCardsPokemons)



function crearcaja(){
    let x= document.createElement("div")
    x.id="cc"
    x.className="cartas"
  return contenedor1.appendChild(x);
}
function crearCartaPokemon(nombre, tipo, hp, ataque, defensa, imagen,id,imagen2) {
    const carta = document.createElement("div");
    carta.className = 'pokemon';
    carta.id = "cartas";

    carta.innerHTML = `
        <div class="caja">
            <h2 id="nombre1">${nombre}</h2>
            <p>⚡ Tipo: ${tipo}</p>
            <p>❤️ HP: ${hp}</p>
            <p>⚔️ Ataque: ${ataque}</p>
            <p>🛡️ Defensa: ${defensa}</p>
        </div>

        <div class="cajita">
            <img src="${imagen}" alt="${nombre}" class="im1">
            <img src="${imagen2}" alt="${nombre}" class="im2" >
            <button class="botoni" id="mas_info" onclick="verDetalle(${id})">Más información</button>
        </div>
    `;

    return carta;
}
let contador= 0
let c2=0
let pokemons = {}

async function verDetalle(idPokemon){
    let poke = await getPokemon(idPokemon)
    abrirModal(poke.name,poke.types[0].type.name,poke.stats[0].base_stat,poke.height, poke.weight, poke.order, poke.stats[3].base_stat,poke.base_experience,poke.sprites.other["official-artwork"].front_shiny,poke.sprites.other["official-artwork"].front_default)
}

function abrirModal(nombre, tipo, hp, altura, peso, orden, ataque, experienciabase,imagend,imagena) {
    document.getElementById("modalNombre").textContent = nombre;
    document.getElementById("modalTipo").textContent = `Tipo: ${tipo}`;
    document.getElementById("modalHP").textContent = `HP: ${hp}`;
    document.getElementById("modalAltura").textContent = `altura: ${altura}`;
    document.getElementById("modalPeso").textContent = `peso: ${peso}`;
    document.getElementById("modalOrden").textContent = `orden: ${orden}`;
    document.getElementById("modalAtaque").textContent = `ataque: ${ataque}`;
    document.getElementById("modalxp").textContent = `experiencia base: ${experienciabase}`;
    document.getElementById("foto_e").setAttribute("src", imagend);
    document.getElementById("foto_e").style.width="150px";
    document.getElementById("foto_e").style.height="auto";
    document.getElementById("foto_a").setAttribute("src", imagena);
    document.getElementById("foto_a").style.width="150px"
    document.getElementById("foto_a").style.height="auto";
    document.getElementById("modal").classList.add("show");
    const m= document.getElementById("modal")
    const mcontent=document.getElementById("modal-content")
    const t=document.getElementById("titre")
    console.log(tipo)
    if (tipo==="flying" || tipo==="dragon"){
        m.style.backgroundImage = 'url("https://png.pngtree.com/thumb_back/fh260/background/20240522/pngtree-a-beautiful-white-cloud-in-a-blue-sunny-sky-heavenly-background-image_15668162.jpg")';
        mcontent.style.backgroundColor="AliceBlue"
        t.style.backgroundColor="AliceBlue"
    }
    if (tipo==="poison"){
        m.style.backgroundImage = 'url("https://img.freepik.com/fotos-premium/caldero-brujas-burbujeando-pocion-magica_198067-1169891.jpg?semt=ais_hybrid&w=740&q=80")';
        mcontent.style.backgroundColor="DarkOrchid"
        t.style.backgroundColor="DarkOrchid"
    }
    if (tipo==="rock"){
        
        m.style.backgroundImage = 'url("https://biblioteca.acropolis.org/wp-content/uploads/2023/07/caverna.jpg")';
        m.style.backgroundColor="Black"
        mcontent.style.backgroundColor="Gray"
        t.style.backgroundColor="Gray"
    }
    if (tipo==="ghost" || tipo==="dark"){
        m.style.backgroundImage = 'url("https://img.rtve.es/n/16479030/?w=1600")';
        mcontent.style.backgroundColor="DarkOrchid"
        t.style.backgroundColor="DarkOrchid"
    }
    if (tipo==="steel"){
        m.style.backgroundImage = 'url("https://diaco.com.co/wp-content/uploads/2025/01/hierro-o-acero.jpg")';
        mcontent.style.backgroundColor="Gray"
        t.style.backgroundColor="Gray"
    }
    if (tipo==="fire"){
        m.style.backgroundImage = 'url("https://cdn.pixabay.com/animation/2024/05/07/23/28/23-28-45-140_512.gif")';
        mcontent.style.backgroundColor="OrangeRed"
        t.style.backgroundColor="OrangeRed"
        m.style.backgroundColor="Black"
    }
    if (tipo==="water"){
        m.style.backgroundImage = 'url("https://cdn.pixabay.com/animation/2025/09/06/09/17/09-17-31-120_512.gif")';
            mcontent.style.backgroundColor="PaleTurquoise"
            t.style.backgroundColor="PaleTurquoise"
    }
    if (tipo==="grass" || tipo==="bug"){
        m.style.backgroundImage = 'url("https://i.pinimg.com/originals/d6/e5/d8/d6e5d8d206679a5d4c4036c7458f9586.gif")';
        mcontent.style.backgroundColor="PaleGreen"
        t.style.backgroundColor="PaleGreen"
    }
    if (tipo==="electric"){
        m.style.backgroundImage = 'url("https://media.giphy.com/media/MdSkCCObvFLNv7jsgE/giphy.gif")';
        mcontent.style.backgroundColor="Yellow"
        t.style.backgroundColor="Yellow"
    }
    if (tipo==="psychic"){
        m.style.backgroundImage = 'url("https://i.pinimg.com/originals/fb/d6/82/fbd68276a8a6df467833af95668ca0c7.gif")';
        mcontent.style.backgroundColor="LawnGreen"
        t.style.backgroundColor="LawnGreen"
    }
    if (tipo==="ice"){
        m.style.backgroundImage = 'url("https://thumbs.dreamstime.com/b/animaci%C3%B3n-helada-de-la-pantalla-desde-los-bordes-hasta-el-centro-con-alfa-congelaci%C3%B3n-hielo-representaci%C3%B3n-d-175235386.jpg")';
        mcontent.style.backgroundColor="LightBlue"
        t.style.backgroundColor="LightBlue"
    }
    if (tipo==="fairy"){
        m.style.backgroundImage = 'url("https://static.vecteezy.com/system/resources/thumbnails/047/903/017/small/enchanted-forest-scene-with-magical-lights-photo.jpg")';
        mcontent.style.backgroundColor="LightGreen"
        t.style.backgroundColor="LightGreen"
    }
    if (tipo==="ground"){
        m.style.backgroundImage = 'url("https://definicion.de/wp-content/uploads/2009/01/tierra-1.jpg")';
        mcontent.style.backgroundColor="Brown"
        t.style.backgroundColor="Brown"
    }
    if (tipo==="normal"){
        m.style.backgroundImage = 'url("https://img.magnific.com/vector-gratis/efecto-zoom-fondo-gradiente_23-2149751055.jpg?semt=ais_hybrid&w=740&q=80")';
        mcontent.style.backgroundColor="Blue"
        t.style.backgroundColor="Blue"
}
   if (tipo==="fighting"){
        m.style.backgroundImage = 'url("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQX9rXU6epgnBeWlypy1mAv0iFua7AQFwBrLLjOxWIaQmqw9FCwkoVqjg_B&s=10")';
        mcontent.style.backgroundColor="Red"
        t.style.backgroundColor="Red"
}
}
async function construyeCardsPokemons(){
    contenedor1.innerHTML = ""
    pokemons = await getAllPokemons();
        let i=1
        let a=0
        while (i<=10){
            a=0
           let rectangulo= crearcaja()
            while(a<5){
                let pokemon_object = await getPokemon(pokemons.results[contador].name)
                let name = pokemon_object.name
                let type = pokemon_object.types[0].type.name
                let HP = pokemon_object.stats[0].base_stat
                let attack = pokemon_object.stats[1].base_stat
                let defense = pokemon_object.stats[2].base_stat
                let imagen = pokemon_object.sprites.front_default
                let imagen2= `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/${pokemon_object.id}.gif`;
                let id = pokemon_object.id
                let cartaPokemon=crearCartaPokemon(name, type, HP, attack, defense,imagen,id,imagen2)
                rectangulo.appendChild(cartaPokemon)
                a++ 
                contador++
                console.log(contador)
        }i++
        }
}

async function construyeCardsbusqueda() {
    contenedor1.innerHTML = "";
    let rectangulo=crearcaja();
    let contador = 5;
    for (let pokemon of listadecartas){
        if (contador===5){

            rectangulo = crearcaja();
            contador=0

        }
            let pokemon_object= await getPokemon(pokemon.name)
            let name = pokemon_object.name
            let type = pokemon_object.types[0].type.name
            let HP = pokemon_object.stats[0].base_stat
            let attack = pokemon_object.stats[1].base_stat
            let defense = pokemon_object.stats[2].base_stat
            let imagen = pokemon_object.sprites.front_default
            let imagen2= `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/${pokemon_object.id}.gif`;
            let id = pokemon_object.id
            let cartaPokemon=crearCartaPokemon(name, type, HP, attack, defense,imagen,id,imagen2)
            rectangulo.appendChild(cartaPokemon)
contador++
    }
}
async function getAllPokemons(){
    const url = `https://pokeapi.co/api/v2/pokemon?limit=1008&offset=0`
    try {
        const response = await fetch(url);
        if (!response.ok){
            throw new Error(`Response status: ${response.status}`);
        }
        const result = await response.json();
        return result;
    } catch (error) {
        console.error(error.message);
        return error
    }
}

async function getPokemon(item){
    const url = `https://pokeapi.co/api/v2/pokemon/${item}`
    try {
        const response = await fetch(url);
        if (!response.ok){
            throw new Error(`Response status: ${response.status}`);
        }
        const result = await response.json();
        return result;
    } catch (error) {
        console.error(error.message);
        return error
    }
}
function encontrarpokemon(nombre){

}
async function mas_info(){

}