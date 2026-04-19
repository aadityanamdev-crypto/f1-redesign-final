export interface Driver {
  id: string;
  name: string;
  number: number;
  country: string;
  image: string;
}

export interface Team {
  id: string;
  name: string;
  logo: string;
  carImage: string;
  engine: string;
  sponsors: string[];
  drivers: Driver[];
  color: string;
}

export interface Race {
  id: string;
  name: string;
  country: string;
  flag: string;
  trackImage: string;
  circuitLayout: string;
  lapCount: number;
  keyCorners: string[];
  info: string;
}

export interface Flag {
  id: string;
  name: string;
  color: string;
  meaning: string;
  detail: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}
