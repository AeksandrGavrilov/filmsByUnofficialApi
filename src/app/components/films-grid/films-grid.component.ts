import { Component, input, Input } from '@angular/core';
import { FilmsCardComponent } from '../films-card/films-card.component';
import { CommonModule } from '@angular/common';
import { Films } from '../../interfaces/interfaces';

@Component({
  selector: 'app-films-grid',
  imports: [FilmsCardComponent, CommonModule],
  templateUrl: './films-grid.component.html',
  styleUrl: './films-grid.component.scss',
  standalone: true,
})
export class FilmsGridComponent {
  films = input.required<Films[]>();
}
