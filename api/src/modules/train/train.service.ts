import { trainCollection, type Train } from "./train.model.ts";


const loadAlltrains = async( ):Promise<Train[]>=>{
    const cursor = trainCollection.find();
    
    return cursor.toArray();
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



