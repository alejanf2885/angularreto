import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './components/home-component/home-component';
import { JugadoresComponent } from './components/jugadores-component/jugadores-component';
import { JugadorComponent } from './components/jugador-component/jugador-component';

const routes: Routes = [
  {path: '', component: HomeComponent},
  {path: 'equipo/:id', component: JugadoresComponent},
  {path: 'buscar/:name', component: JugadorComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
