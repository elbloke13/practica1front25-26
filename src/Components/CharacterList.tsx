import type { Character } from "../types/Character"
import { CharacterCard } from "./CharacterCard";


export type CharacterListProps = {

    characters: Character[];
}



export function CharacterList(args: CharacterListProps){

    const characters: Character[] = args.characters;

    return(
        <div className="grid">
            {characters.map((c) => 
            <CharacterCard key= {c.name} character={c}/>)}
        </div>
    )

}