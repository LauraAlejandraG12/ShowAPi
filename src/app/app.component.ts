import { Component, OnDestroy, OnInit } from '@angular/core';
import { Episodes } from './interface/episodes';
import { Show } from './interface/show';
import { map, Subscription } from 'rxjs';
import { ShowService } from './service/show.service';


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit, OnDestroy {

  show: Show;
  MostrarEpisodes = false;
  episodes: Episodes[] = [];
  private subscription: Subscription;
  private subscription2: Subscription;

  constructor(private showService: ShowService) { }

  ngOnInit(): void {
    this.subscription = this.showService
      .getShow()
      .subscribe({
        next: (data) => {
          this.show = data;
          console.log('Show cargado');
        },
        error: (error) =>{
          console.log(error);
        },
        complete: () => {
          console.log('Proceso completado');
        }
      });

     this.subscription2 = this.showService
      .getEpisodes()
      .pipe(
        map((episodes) => {
          return episodes.map((episode) =>{
            return {
              id: episode.id,
              url: episode.url,
              name: episode.name,
              season: episode.season,
              number: episode.number,
              airdate: episode.airdate,
              airtime: episode.airtime,
              runtime: episode.runtime,
              image: episode.image,
              summary: episode.summary

            };
          });
        }),
      )
      .subscribe({
        next: (data) => {
          this.episodes = data;
          console.log('Episodio cargado');
        },
        error: (error) => {
          console.log(error);
        },
        complete: () => {
          console.log('Proceso completado')
        },
      });
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
    this.subscription2.unsubscribe();
  }

  verEpisodios(){
    this.MostrarEpisodes = true;
  }

}
