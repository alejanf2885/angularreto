import { ActivatedRoute } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import { Jugador } from '../../models/Jugador';
import serviceJugadores from '../../service/service.jugadores';

@Component({
  selector: 'app-jugador-component',
  standalone: false,
  templateUrl: './jugador-component.html',
  styleUrl: './jugador-component.css',
})
export class JugadorComponent implements OnInit {

  public jugadores! : Array<Jugador>;

  constructor(private _serviceJugador: serviceJugadores, private route: ActivatedRoute) {}


  ngOnInit(): void {

    this.route.paramMap.subscribe((params) => {
      const nameJugador = params.get('name');
      if (!nameJugador) return;
      this._serviceJugador.loadJugadorByName(nameJugador).then((jugadores) => {
        this.jugadores = jugadores;
      });
    });


  }
    
}
