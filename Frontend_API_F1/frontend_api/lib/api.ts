import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000/api';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface Driver {
  id: number;
  name: string;
  team: string;
  country: string;
  championships: number;
  race_wins: number;
}

export interface Team {
  id: number;
  name: string;
  base: string;
  team_chief: string;
  championships: number;
  race_wins: number;
  active: boolean;
  founded: number;
  logo_url?: string;
}

export interface Circuit {
  id: number;
  name: string;
  location: string;
  country: string;
  length: number;
  laps: number;
  lap_record: string;
  lap_record_holder: string;
  lap_record_year: number;
  first_grand_prix: number;
  image_url?: string;
  active: boolean;
}

export interface Race {
  id: number;
  name: string;
  year: number;
  round: number;
  date: string;
  circuit: Circuit;
  circuit_id: number;
  poster_url?: string;
  status: string;
  winner?: string;
  winning_team?: string;
  duration?: string;
  laps_completed?: number;
  weather?: string;
}

export const apiService = {
  // Drivers
  getDrivers: () => api.get<Driver[]>('/drivers'),
  getDriver: (id: number) => api.get<Driver>(`/drivers/${id}`),
  createDriver: (driver: Omit<Driver, 'id'>) => api.post<Driver>('/drivers', driver),
  updateDriver: (id: number, driver: Partial<Driver>) => api.put<Driver>(`/drivers/${id}`, driver),
  deleteDriver: (id: number) => api.delete(`/drivers/${id}`),
  
  // Teams
  getTeams: () => api.get<Team[]>('/teams'),
  getTeam: (id: number) => api.get<Team>(`/teams/${id}`),
  createTeam: (team: Omit<Team, 'id'>) => api.post<Team>('/teams', team),
  
  // Circuits
  getCircuits: () => api.get<Circuit[]>('/circuits'),
  getCircuit: (id: number) => api.get<Circuit>(`/circuits/${id}`),
  createCircuit: (circuit: Omit<Circuit, 'id'>) => api.post<Circuit>('/circuits', circuit),
  
  // Races
  getRaces: (year?: number) => api.get<Race[]>(year ? `/races?year=${year}` : '/races'),
  getUpcomingRaces: () => api.get<Race[]>('/races/upcoming'),
  getRace: (id: number) => api.get<Race>(`/races/${id}`),
  createRace: (race: Omit<Race, 'id'>) => api.post<Race>('/races', race),
};