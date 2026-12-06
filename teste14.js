// 03.12.26

// tratamento de erro

console.log("teste14.js conectado!");

let id = 493;

async function buscarPokemon(id) {
   try {
      const resposta = await fetch("https://pokeapi.co/api/v2/pokemon/pikachu")
      
      if (!resposta.ok) {
         throw new Error("Pokémon não encontrado!")
      }

      const dados = await resposta.json()

      console.log(dados)
      
   } catch (erro) {
      console.log("Ocorreu um erro:", erro.message)
   }
}

buscarPokemon(id);
