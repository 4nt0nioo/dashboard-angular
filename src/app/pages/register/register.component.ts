import { Component } from '@angular/core';
import { DataService } from '../../services/data.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';



@Component({
  selector: 'app-register',
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})

export class RegisterComponent {

  usuario = {
    nombre: '',
    email: '',
    password: ''
  };

  constructor(private dataService: DataService, private router: Router) {}

  onSubmit() {
    console.log('Datos a enviar:', this.usuario);
    this.dataService.registrarUsuario(this.usuario).subscribe({
      next: (res) => {
        alert('¡Registro exitoso en la DB!');
        this.router.navigate(['/principal']);
      },
      error: (err) => alert('Error: Asegúrate de que json-server esté corriendo')
    });
  }
}

