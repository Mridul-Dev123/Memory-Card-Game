 let data=[
 {
  "name": "elephant"
},
{
  "name": "whisper"
},
{
  "name": "forest"
},
{
  "name": "ocean"
},
{
  "name": "thunder"
},
{
  "name": "velvet"
}
,
{
  "name": "midnight"
},
{
  "name": "puzzle"

},
{
  "name": "garden"
},
{
  "name": "crystal"
},

];


const getRandomIds=(cnt)=>{
  const ids=[];
  const mySet=new Set();
 let i=0;

   while(i<cnt){
    let x=Math.floor(Math.random()* 650)+1;
    if(mySet.has(x))continue;
    ids.push(x);
    mySet.add(x);
    i++;
    }

  
  return ids;
}


const fetchPokemonData=async (id)=>{
  try{
    const response=await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
    const pokemon=await response.json();
    return {
      name:pokemon.name,
      image: pokemon.sprites.front_shiny,
      click:false
    }
  }
  catch(error)
  {
    console.error("Error");
    return null;
  }
}

async function rndPok(cnt=10){
  const randomIds=getRandomIds(cnt);
  const pokemons=randomIds.map(id=>fetchPokemonData(id));


  try{
    const pokemonList=await Promise.all(pokemons);
     return pokemonList.filter(pokemon => pokemon !== null);
  }
  catch (error) {
    console.error('Error getting random Pokemon:', error);
    return [];
}

}





export default rndPok;