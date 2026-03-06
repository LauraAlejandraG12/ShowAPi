export interface Show {
    id: number;
    url: string;
    name: string;
    language: string;
    genres: [];
    runtime: number;
    image:{
        medium: string;
    }
}
