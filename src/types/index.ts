export type Category = 'Run Club' | 'Dinner Club' | 'Book Club' | 'Sports';

export type Neighborhood =
  | 'Mitte'
  | 'Prenzlauer Berg'
  | 'Kreuzberg'
  | 'Friedrichshain'
  | 'Neukölln'
  | 'Charlottenburg';

export type DayOfWeek =
  | 'Monday'
  | 'Tuesday'
  | 'Wednesday'
  | 'Thursday'
  | 'Friday'
  | 'Saturday'
  | 'Sunday';

export interface Community {
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  category: Category;
  neighborhood: Neighborhood;
  days: DayOfWeek[];
  schedule: string;
  nextMeeting: string;
  coverImage: string;
  instagramHandle: string | null;
}
