// src/types/index.ts

export interface Name {
  title: string;
  first: string;
  last: string;
}

export interface Picture {
  large: string;
  medium: string;
  thumbnail: string;
}

export interface Location {
  city: string;
  state: string;
  country: string;
  postcode: string | number;
}

export interface User {
  login: {
    uuid: string;
  };
  gender: "male" | "female";
  name: Name;
  location: Location;
  email: string;
  phone: string;
  cell: string;
  dob: {
    date: string;
    age: number;
  };
  picture: Picture;
  nat: string;
}

export interface ApiResponse {
  results: User[];
  info: {
    seed: string;
    results: number;
    page: number;
    version: string;
  };
}