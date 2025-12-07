import type { Meta, StoryObj } from '@storybook/angular';
import { PaginationComponent } from '../../app/components/pagination/pagination.component';

const meta: Meta<PaginationComponent> = {
  title: 'Components/Pagination',
  component: PaginationComponent,
  tags: ['autodocs'],
  render: (args) => ({
    props: args,
    template: `<app-pagination 
        [currentPage]="currentPage" 
        [totalPages]="totalPages"
        (pageChanged)="onPageChange($event)">
      </app-pagination>`,
  }),
  argTypes: {
    currentPage: {
      control: { type: 'number', min: 1 },
      description: 'Текущая страница',
    },
    totalPages: {
      control: { type: 'number', min: 1 },
      description: 'Всего страниц',
    },
  },
};

export default meta;
type Story = StoryObj<PaginationComponent>;

export const FirstPage: Story = {
  args: {
    currentPage: 1,
    totalPages: 10,
  },
};

export const LastPage: Story = {
  args: {
    currentPage: 10,
    totalPages: 10,
  },
};

export const MiddlePage: Story = {
  args: {
    currentPage: 5,
    totalPages: 10,
  },
};

export const ManyPages: Story = {
  args: {
    currentPage: 1,
    totalPages: 25,
  },
};
