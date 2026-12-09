import type { Train } from "./train.model.ts";


const loadAlltrains = async( ):Promise<Train[]>=>{
    return fakeTrains;
}

type fakeTrains = Pick<
  Train,
  | "name"
  | "number"
  | "origin"
  | "destination"
  | "departureTime"
  | "arrivalTime"
  | "timezone"
  | "fare"
  | "capacity"
  | "confirmedCount"
>;

export default {
    loadAlltrains
};


const fakeTrains: fakeTrains[] = [
  {
    name: "Dhaka Express",
    number: "EX-101",
    origin: "Dhaka",
    destination: "Chattogram",
    departureTime: "08:30",
    arrivalTime: "17:45",
    timezone: "Asia/Dhaka",
    fare: {
      amountMinor: 85000,
      currency: "BDT",
    },
    capacity: 100,
    confirmedCount: 37,
  },
  {
    name: "Padma Express",
    number: "EX-102",
    origin: "Dhaka",
    destination: "Rajshahi",
    departureTime: "22:15",
    arrivalTime: "04:30",
    timezone: "Asia/Dhaka",
    fare: {
      amountMinor: 55000,
      currency: "BDT",
    },
    capacity: 100,
    confirmedCount: 62,
  },
  {
    name: "Sundarban Express",
    number: "EX-103",
    origin: "Khulna",
    destination: "Dhaka",
    departureTime: "21:45",
    arrivalTime: "07:00",
    timezone: "Asia/Dhaka",
    fare: {
      amountMinor: 70000,
      currency: "BDT",
    },
    capacity: 100,
    confirmedCount: 24,
  },
];

