import { useEffect, useState } from 'react'
import './App.css'
import type { Character } from './types/Character'
import axios from 'axios';
import type { Response } from './types/Response';
import { Error } from './Components/Error';
import { CharacterList } from './Components/CharacterList';
import { Loader } from './Components/Loader';


const url = "https://swapi.dev/api/people";

function App() {
  
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loader, setLoader] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [next, setNext] = useState<string | null>(url);


  useEffect( function() {
    fetch(url);
  },[])

  async function fetch(url: string) {


    setLoader(true);
    setError(null);

    try{

      const response = await axios.get<Response>(url);

      setCharacters(characters.concat(response.data.results));
      setNext(response.data.next);

    }catch (e){

      setError("Error al cargar personajes");
    }finally{
      setLoader(false);
    }
  }

  return(
      <div>
        <h1>Personajes de Star Wars</h1>
        {error !== null && <Error text = {error} />}
        {characters.length > 0 && <CharacterList characters={characters}/>}
        {loader && <Loader />}
        <button onClick={function() { fetch(next as string)}}  disabled = {next === null || loader} >{next !== null ? "Ver más" : "No hay más"}</button>
      </div>
    )

}

export default App
