import { Injectable } from "@angular/core";
import { environment } from "../environments/environment.development";
import axios from "axios";
import { Equipo } from "../models/Equipo";
import { Jugador } from "../models/Jugador";

@Injectable()
export default class serviceJugadores {

    async loadEquipos(): Promise<Array<Equipo>> {
        let request = 'api/Equipos';
        let url = environment.urlEquipo + request;
        const response = await axios.get(url);
        return response.data;
    }

   async loadJugadores(idEquipo: number): Promise<Array<Jugador>> {
        let request = 'api/Jugadores/JugadoresEquipos/'+ idEquipo;
        let url = environment.urlEquipo + request;
        await new Promise(resolve => setTimeout(resolve, 2000));
        const response = await axios.get(url);
        return response.data;
    }

    async loadEquipo(idEquipo: number): Promise<Equipo> {
        let request = 'api/Equipos/' + idEquipo;
        let url = environment.urlEquipo + request;
        const response = await axios.get(url);
        return response.data;
    }

    async loadJugadorByName(nameJugador: string): Promise<Array<Jugador>> {
        let request = 'api/Jugadores/BuscarJugadores/' + nameJugador;
        let url = environment.urlEquipo + request;
        const response = await axios.get(url);
        return response.data;
    }
}