import mongoose, { Schema, type Model } from "mongoose";

export interface AssignmentDocument {
  vin: string;
  licensePlate: string;
}

export interface AvailablePlateDocument {
  licensePlate: string;
}

export interface CounterDocument {
  _id: string;
  nextIndex: number;
}

const assignmentSchema = new Schema<AssignmentDocument>(
  {
    vin: { type: String, required: true, unique: true, uppercase: true },
    licensePlate: { type: String, required: true, unique: true, uppercase: true },
  },
  { timestamps: true },
);

const availablePlateSchema = new Schema<AvailablePlateDocument>(
  {
    licensePlate: { type: String, required: true, unique: true, uppercase: true },
  },
  { timestamps: true },
);

const counterSchema = new Schema<CounterDocument>({
  _id: { type: String, required: true },
  nextIndex: { type: Number, required: true, default: 0 },
});

export const Assignment: Model<AssignmentDocument> =
  mongoose.models.Assignment ??
  mongoose.model<AssignmentDocument>("Assignment", assignmentSchema);

export const AvailablePlate: Model<AvailablePlateDocument> =
  mongoose.models.AvailablePlate ??
  mongoose.model<AvailablePlateDocument>("AvailablePlate", availablePlateSchema);

export const Counter: Model<CounterDocument> =
  mongoose.models.Counter ?? mongoose.model<CounterDocument>("Counter", counterSchema);

export async function connectDatabase(uri: string): Promise<void> {
  await mongoose.connect(uri);
}

export function isDatabaseConnected(): boolean {
  return mongoose.connection.readyState === 1;
}

export async function disconnectDatabase(): Promise<void> {
  await mongoose.disconnect();
}
