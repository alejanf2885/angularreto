import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { HomeComponent } from './components/home-component/home-component';
import serviceBase64 from './service/service.base64';
import { FormsModule } from '@angular/forms';
import { JugadoresComponent } from './components/jugadores-component/jugadores-component';
import serviceJugadores from './service/service.jugadores';
import { MenuComponent } from './components/menu-component/menu-component';
import { JugadorComponent } from './components/jugador-component/jugador-component';

@NgModule({
  declarations: [App, HomeComponent, JugadoresComponent, MenuComponent, JugadorComponent],
  imports: [BrowserModule, AppRoutingModule, FormsModule],
  providers: [serviceBase64,serviceJugadores, provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
