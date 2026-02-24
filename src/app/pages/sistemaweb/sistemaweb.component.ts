import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { DataService } from '../../services/data.service';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-paginas-webs',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, FormsModule],
  templateUrl: './sistemaweb.component.html',
  styleUrl: './sistemaweb.component.css'
})

export class PaginasWebsComponent implements OnInit {
  isPaginasWebExpanded = true;

  togglePaginasWeb() {
    this.isPaginasWebExpanded = !this.isPaginasWebExpanded;
  }


  datosTabla: any[] = [];
  datosFiltrados: any[] = []; 
  textoBusqueda: string = '';
  imagenes: any[] = [];

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.dataService.getPaginasWeb().subscribe({
      next: (res) => {
        this.datosTabla = res;
        console.log('Datos cargados:', this.datosTabla);
      },
      error: (err) => console.error('Error al cargar datos:', err)
    });

    this.dataService.getPaginasWeb().subscribe(res => {
      this.datosTabla = res;
      this.datosFiltrados = res;
    });
    // 1. Cargar tus datos del JSON como ya hacías
    this.dataService.getPaginasWeb().subscribe(res => {
      this.datosTabla = res;
      this.datosFiltrados = res;
      
      // 2. Cargar las imágenes de la API Externa
      this.dataService.getImagenesExternas().subscribe(fotos => {
        this.imagenes = fotos;
        // Opcional: Asignar una foto de la API a cada item de tu tabla
        this.datosFiltrados.forEach((item, index) => {
          item.imagenReal = fotos[index]?.download_url; 
        });
      });
    });
  }


  // Controla el estado del sidebar
  isCollapsed = true; 

  toggleSidebar() {
    this.isCollapsed = !this.isCollapsed;
  }

  
  
  // 3. LA FUNCIÓN MÁGICA
  buscar(): void {
    const termino = this.textoBusqueda.toLowerCase();
    this.datosFiltrados = this.datosTabla.filter(item => 
      item.categoria.toLowerCase().includes(termino) || 
      item.descripcion.toLowerCase().includes(termino)
    );
  }
}