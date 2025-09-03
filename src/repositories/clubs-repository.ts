import { ClubModel } from "../models/club-model";

const database: ClubModel[] = [
  {
    id: 1,
    name: "Paris Saint-Germain",
    country: "France",
    stadium: "Parc des Princes",
    coach: "Luis Enrique",
  },
  {
    id: 2,
    name: "Manchester City",
    country: "England",
    stadium: "Etihad Stadium",
    coach: "Pep Guardiola",
  },
  {
    id: 3,
    name: "Real Madrid",
    country: "Spain",
    stadium: "Santiago Bernabéu",
    coach: "Carlo Ancelotti",
  },
  {
    id: 4,
    name: "Bayern Munich",
    country: "Germany",
    stadium: "Allianz Arena",
    coach: "Thomas Tuchel",
  },
  {
    id: 5,
    name: "Liverpool",
    country: "England",
    stadium: "Anfield",
    coach: "Jürgen Klopp",
  },
  {
    id: 6,
    name: "FC Barcelona",
    country: "Spain",
    stadium: "Spotify Camp Nou",
    coach: "Xavi Hernández",
  },
  {
    id: 7,
    name: "Juventus",
    country: "Italy",
    stadium: "Allianz Stadium",
    coach: "Massimiliano Allegri",
  },
  {
    id: 8,
    name: "Chelsea",
    country: "England",
    stadium: "Stamford Bridge",
    coach: "Mauricio Pochettino",
  },
];

export const findAllClubs = async (): Promise<ClubModel[]> => {
  return database;
};
