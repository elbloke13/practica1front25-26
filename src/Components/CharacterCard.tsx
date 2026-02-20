import type { Character } from "../types/Character"



type CharacterProps = {
    character: Character;
}


export function CharacterCard(args: CharacterProps){

    const character: Character= args.character;

    return(
        <div className = {"card"} >
            <p>Nombre: {character.name}</p>
            <p>Género: {character.gender}</p>
            <p>Año de nacimiento: {character.birth_year}</p>
        </div>
    )
}