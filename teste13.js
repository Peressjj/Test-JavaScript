// 03.12.26

// fetch

console.log("teste13.js conectado!");

let id = 493;

async function buscarPokemon(id) {
   const resposta = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
 
   const dados = await resposta.json()

   console.log(dados)
}

buscarPokemon(id)
