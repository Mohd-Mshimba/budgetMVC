import { Component, AfterViewInit } from '@angular/core';
import { Chart } from 'chart.js/auto';
import { Header } from '../../header/header';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [Header],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})

export class Home implements AfterViewInit {

  ngAfterViewInit() {
    new Chart("salesChart", {
      type: 'line',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
        datasets: [
          {
            label: 'Sales',
            data: [30, 50, 40, 20, 80, 30, 90],
            borderColor: '#0d6efd',
            backgroundColor: 'rgba(13,110,253,0.2)',
            fill: true,
            tension: 0.4
          }
        ]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { display: true }
        }
      }
    });
  }
}