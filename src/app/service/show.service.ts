import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Episodes } from '../interface/episodes';
import { Show } from '../interface/show';

@Injectable({
  providedIn: 'root'
})
export class ShowService {
  url:string;
  urlShow: string;
  urlEpisodes: string;

  constructor(private http: HttpClient) { 
    this.url = 'https://api.tvmaze.com';
    this.urlShow = 'https://api.tvmaze.com/shows/35352';
    this.urlEpisodes = 'https://api.tvmaze.com/shows/35352/episodes'
  }

  getShow(){
    return this.http.get<Show>(this.urlShow);
  }
  getEpisodes(){
    return this.http.get<Episodes[]>(this.urlEpisodes);
  }
}
