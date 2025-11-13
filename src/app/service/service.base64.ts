import { Injectable } from '@angular/core';
import axios from 'axios';
import { environment } from '../environments/environment.development';

@Injectable()
export default class serviceBase64 {
  convertirArchivoBase64(archivo: File): Promise<string> {
    return new Promise<string>((resolve, reject) => {
      const lector = new FileReader();
      lector.onload = () => {
        const base64String = (lector.result as string).split(',')[1];
        resolve(base64String);
      };
      lector.onerror = (error) => {
        reject(error);
      };
      lector.readAsDataURL(archivo);
    });
  }

  async enviarArchivoBase64(filename: string, base64: string): Promise<void> {
    let request = 'api/TestingFiles';
    let url = environment.url + request;
    let parameters = { fileName: filename, fileContent: base64 };
    const response = axios.post(url, parameters);
    try {
      await response;
    } catch (error) {
      return await Promise.reject(error);
    }
  }
}
