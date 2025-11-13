import { Component, OnInit } from '@angular/core';
import { DatosEquipo } from '../../models/DatosEquipo';
import serviceJugadores from '../../service/service.jugadores';
import { ActivatedRoute } from '@angular/router';
import { Equipo } from '../../models/Equipo';

@Component({
  selector: 'app-jugadores',
  standalone: false,
  templateUrl: './jugadores-component.html',
  styleUrl: './jugadores-component.css',
})
export class JugadoresComponent implements OnInit {
  public datosEquipo!: DatosEquipo;
  public loading: boolean = true;

  constructor(private _serviceJugadores: serviceJugadores, private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const equipoId = Number(params.get('id'));
      if (!equipoId) return;

      this.loading = true; 

      const equipoPromise = this._serviceJugadores.loadEquipo(equipoId);
      const jugadoresPromise = this._serviceJugadores.loadJugadores(equipoId);

      Promise.all([equipoPromise, jugadoresPromise])
        .then(([equipo, jugadores]) => {
          this.datosEquipo = { equipo, jugadores };
        })
        .catch((error) => {
          console.error(error);
        })
        .finally(() => {
          this.loading = false;
        });
    });
  }
}
