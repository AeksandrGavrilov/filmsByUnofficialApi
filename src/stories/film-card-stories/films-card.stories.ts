import type { Meta, StoryObj } from '@storybook/angular';
import { FilmsCardComponent } from '../../app/components/films-card/films-card.component';
import { Films } from '../../app/interfaces/interfaces';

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

const meta: Meta<FilmsCardComponent> = {
  title: 'Components/Film Card',
  component: FilmsCardComponent,
  tags: ['autodocs'],
  render: (args) => ({
    props: args,
    template: '<app-films-card [film]="film"></app-films-card>',
  }),
  argTypes: {
    film: {
      control: 'object',
      description: ' Объект фильма для отображения',
    },
  },
};

export default meta;
type Story = StoryObj<FilmsCardComponent>;
export const Default: Story = {
  args: {
    film: {
      ...exampleFilm,
    },
  },
};
