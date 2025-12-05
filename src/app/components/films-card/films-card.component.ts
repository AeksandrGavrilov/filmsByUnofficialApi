import { CommonModule } from '@angular/common';
import { Component, Input, input } from '@angular/core';
import { Films } from '../../interfaces/interfaces';

@Component({
  selector: 'app-films-card',
  imports: [CommonModule],
  templateUrl: './films-card.component.html',
  styleUrl: './films-card.component.scss',
  standalone: true,
})
export class FilmsCardComponent {
  film = input.required<Films>();
}
