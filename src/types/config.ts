type Destinations = {
  country: string;
  state: string;
  city: string;
  title: string;
};

export interface Article {
  id: string;
  title: string;
  slug: string;
  thumbnail: string;
  content: string;
  location?: string; // We add this dynamically in the flattener
}
export interface City {
  name: string;
  articles: Article[];
}

export interface State {
  name: string;
  cities: Record<string, City>;
  regionArticles?: Article[]; // Articles for the whole state, not just a city
}

export interface Country {
  name: string;
  states: Record<string, State>; // Key is state-slug
  countryArticles?: Article[]; // General articles for the country
  image: string;
}
// The Master Config Type
export type DestinationConfig = Record<string, Country>; // Key is country-slug
