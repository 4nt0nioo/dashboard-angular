import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private jsonUrl = 'assets/data/db.json'; 
  private imagesApiUrl = 'https://picsum.photos/v2/list?page=1&limit=10';
  
  constructor(private http: HttpClient) {}

  registrarUsuario(usuario: any): Observable<any> {
    const urlReal = 'http://localhost:3000/usuarios'; 
    return this.http.post<any>(urlReal, usuario);
  }

  getImagenesExternas(): Observable<any[]> {
    return this.http.get<any[]>(this.imagesApiUrl);
  }

  getPaginasWeb(): Observable<any[]> {
    return this.http.get<any>(this.jsonUrl).pipe(
      map(response => response.paginasWeb)
    );
  }

    getStats(): Observable<any[]> {
    return this.http.get<any>(this.jsonUrl).pipe(
      map(response => response.dashboard.stats)
    );
  }
}