import { Component, OnInit } from '@angular/core';
import { Equipo } from '../../models/Equipo';
import serviceJugadores from '../../service/service.jugadores';
import { Router } from '@angular/router';

@Component({
  selector: 'app-menu',
  standalone: false,
  templateUrl: './menu-component.html',
  styleUrl: './menu-component.css',
})
export class MenuComponent implements OnInit {
  public equipos!: Array<Equipo>;
  public nameJugador: string = '';

  constructor(private _juadoresService: serviceJugadores, private router: Router) {}

  ngOnInit(): void {
    this._juadoresService.loadEquipos().then((equipos) => {
      this.equipos = equipos;
    });
  }

  onChange(event: Event): void {
    const selectElement = event.target as HTMLSelectElement;
    const equipoId = selectElement.value;
    if (equipoId) {
      this.router.navigate(['/equipo', equipoId]);
    }
  }

  onSearch(): void {
    if (this.nameJugador.trim()) {
      this.router.navigate(['/buscar', this.nameJugador.trim()]);
    } 
  }

  
    
}
