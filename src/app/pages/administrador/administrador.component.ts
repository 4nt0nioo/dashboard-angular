import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-administrador',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './administrador.component.html',
  styleUrl: './administrador.component.css'
})
export class AdministradorComponent {
  isPaginasWebExpanded = true; // El menú inicia abierto como en tu imagen

  togglePaginasWeb() {
    this.isPaginasWebExpanded = !this.isPaginasWebExpanded;
  }
}