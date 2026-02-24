import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BaseChartDirective } from 'ng2-charts';
import { Chart, registerables, ChartConfiguration, ChartOptions } from 'chart.js';
import { RouterLink, RouterLinkActive } from '@angular/router'; // Importa estos dos
import { DataService } from '../../services/data.service';

// Registro manual de componentes de Chart.js
Chart.register(...registerables);

@Component({
 selector: 'app-principal',
  standalone: true,
  imports: [CommonModule, BaseChartDirective, RouterLink, RouterLinkActive],
  templateUrl: './principal.component.html',
  styleUrl: './principal.component.css'
})
export class PrincipalComponent implements OnInit {

  stats: any[] = [];
  
  constructor(private dataService: DataService) {}
  
  ngOnInit(): void {
    this.dataService.getStats().subscribe({
      next: (data) => {
        this.stats = data;
        console.log('Stats del Dashboard cargadas:', data);
      },
      error: (err) => console.error('Error en Dashboard:', err)
    });
  }

  // --- Gráfico de Líneas (Historial de Ventas) ---
  public lineChartData: ChartConfiguration<'line'>['data'] = {
    labels: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'],
    datasets: [{
      data: [40, 35, 55, 30, 65, 25, 45],
      label: 'Ventas',
      fill: true,
      tension: 0.4,
      borderColor: '#34c38f',
      backgroundColor: 'rgba(52, 195, 143, 0.1)',
      pointRadius: 0,
      borderWidth: 3
    }]
  };

  public lineChartOptions: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: { display: true, grid: { display: false } },
      x: { grid: { display: false } }
    },
    plugins: { legend: { display: false } }
  };

  // --- Gráfico de Dona ---
  public doughnutChartData: ChartConfiguration<'doughnut'>['data'] = {
    labels: ['Anual', 'Mensual', 'Semanal', 'Diario'],
    datasets: [{
      data: [100, 60, 20, 30],
      backgroundColor: ['#556ee6', '#34c38f', '#f1b44c', '#f46a6a'],
      borderWidth: 0
    }]
  };

  public doughnutChartOptions: ChartOptions<'doughnut'> = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '75%',
    plugins: { legend: { display: false } }
  };
}