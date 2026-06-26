import { indexToPlate, plateToIndex } from "../utils/validators.js";
import {
  Assignment,
  AvailablePlate,
  Counter,
  type AssignmentDocument,
} from "../db/mongo.js";

export async function findAssignmentByVin(vin: string): Promise<AssignmentDocument | null> {
  return Assignment.findOne({ vin: vin.toUpperCase() }).lean();
}

export async function findAssignmentByLicensePlate(
  licensePlate: string,
): Promise<AssignmentDocument | null> {
  return Assignment.findOne({ licensePlate: licensePlate.toUpperCase() }).lean();
}

async function reserveNextPlateIndex(): Promise<number | null> {
  const recycled = await AvailablePlate.findOne().sort({ licensePlate: 1 }).lean();
  if (recycled) {
    const index = plateToIndex(recycled.licensePlate);
    await AvailablePlate.deleteOne({ licensePlate: recycled.licensePlate });
    if (index !== null) {
      return index;
    }
  }

  const counter = await Counter.findOneAndUpdate(
    { _id: "plateCounter" },
    { $setOnInsert: { nextIndex: 0 } },
    { upsert: true, new: true },
  ).lean();

  let index = counter?.nextIndex ?? 0;
  while (indexToPlate(index) === null) {
    return null;
  }

  await Counter.updateOne({ _id: "plateCounter" }, { $set: { nextIndex: index + 1 } });
  return index;
}

export async function assignLicensePlate(
  vin: string,
): Promise<{ licensePlate: string; alreadyAssigned: boolean } | null> {
  const normalizedVin = vin.toUpperCase();
  const existing = await findAssignmentByVin(normalizedVin);
  if (existing) {
    return { licensePlate: existing.licensePlate, alreadyAssigned: true };
  }

  const nextIndex = await reserveNextPlateIndex();
  if (nextIndex === null) {
    return null;
  }

  const licensePlate = indexToPlate(nextIndex);
  if (!licensePlate) {
    return null;
  }

  await Assignment.create({ vin: normalizedVin, licensePlate });
  return { licensePlate, alreadyAssigned: false };
}

export async function revokeLicensePlate(
  vin: string,
): Promise<{ licensePlate: string } | null> {
  const normalizedVin = vin.toUpperCase();
  const existing = await findAssignmentByVin(normalizedVin);
  if (!existing) {
    return null;
  }

  await Assignment.deleteOne({ vin: normalizedVin });
  await AvailablePlate.updateOne(
    { licensePlate: existing.licensePlate },
    { $set: { licensePlate: existing.licensePlate } },
    { upsert: true },
  );

  return { licensePlate: existing.licensePlate };
}
