import { Component } from '@angular/core';
import { Header } from '../../header/header';

@Component({
  selector: 'app-user',
    standalone: true,
    imports: [Header],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class User {}
