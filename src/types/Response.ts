import type { Character } from "./Character";


export type Response= {

    count: number;
    next: string | null;
    previous: string | null;
    results: Character[];

}