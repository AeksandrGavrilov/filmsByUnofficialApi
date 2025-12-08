import { Component, input, Input } from '@angular/core';
import { FilmsGridComponent } from '../../app/components/films-grid/films-grid.component';
import { Films } from '../../app/interfaces/interfaces';
import { Meta, StoryObj } from '@storybook/angular';

@Component({
  selector: 'app-films-grid-story',
  template: `
    <div style="width: 1600px; margin: 0 auto; padding: 20px; overflow: auto;">
      <app-films-grid [films]="films()"></app-films-grid>
    </div>
  `,
  standalone: true,
  imports: [FilmsGridComponent],
})
class FilmsGridStoryComponent {
  films = input<Films[]>();
}
const exampleFilm: Films = {
  kinopoiskId: 1,
  imdbId: 'tt0111161',
  nameRu: 'Побег из Шоушенка',
  nameEn: 'The Shawshank Redemption',
  nameOriginal: 'The Shawshank Redemption',
  countries: [{ country: 'США' }],
  genres: [{ genre: 'драма' }],
  ratingKinopoisk: 9.1,
  ratingImdb: 9.3,
  year: 1994,
  type: 'FILM',
  posterUrl: 'https://kinopoiskapiunofficial.tech/images/posters/kp/326.jpg',
  posterUrlPreview:
    'https://kinopoiskapiunofficial.tech/images/posters/kp_small/326.jpg',
  ratingAgeLimits: '16+',
};

const generateFilms = (count: number): Films[] => {
  const films: Films[] = [];

  for (let i = 1; i <= count; i++) {
    films.push({
      ...exampleFilm,
    });
  }
  return films;
};
const meta: Meta<FilmsGridStoryComponent> = {
  title: 'Componetns/Films Grid',
  component: FilmsGridStoryComponent,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    option: {
      showPanel: true,
    },
  },
};
export default meta;
type Story = StoryObj<FilmsGridStoryComponent>;

export const Default: Story = {
  name: 'шесть фильмов в сетке',
  args: { films: generateFilms(6) },
  argTypes: {
    films: {
      control: false,
    },
  },
};

export const MaxFilms: Story = {
  name: 'Максимальное число фильмов в сетке',
  args: { films: generateFilms(20) },
};
