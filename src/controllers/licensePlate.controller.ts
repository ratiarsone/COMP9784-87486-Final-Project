import type { Request, Response } from "express";
import { isValidLicensePlate, isValidVin } from "../utils/validators.js";
import {
  assignLicensePlate,
  findAssignmentByLicensePlate,
  findAssignmentByVin,
  revokeLicensePlate,
} from "../repositories/licensePlate.repository.js";

function routeParam(value: string | string[] | undefined): string {
  if (Array.isArray(value)) {
    return value[0] ?? "";
  }
  return value ?? "";
}

export async function assignPlate(req: Request, res: Response): Promise<void> {
  const vin = routeParam(req.params.vin);

  if (!isValidVin(vin)) {
    res.status(400).json({ message: `Vin: ${vin} is invalid.` });
    return;
  }

  const result = await assignLicensePlate(vin);
  if (!result) {
    res.status(503).json({ message: "Service is unavailble, please try again." });
    return;
  }

  if (result.alreadyAssigned) {
    res.status(200).json({
      message: `License Plate: ${result.licensePlate} is already assigned to Vin: ${vin}.`,
    });
    return;
  }

  res.status(200).json({
    message: `License Plate: ${result.licensePlate} is assigned to Vin: ${vin}.`,
  });
}

export async function revokePlate(req: Request, res: Response): Promise<void> {
  const vin = routeParam(req.params.vin);

  if (!isValidVin(vin)) {
    res.status(400).json({ message: `Vin: ${vin} is invalid.` });
    return;
  }

  const result = await revokeLicensePlate(vin);
  if (!result) {
    res.status(200).json({ message: `Vin: ${vin} is not assigned a license plate.` });
    return;
  }

  res.status(200).json({
    message: `License Plate: ${result.licensePlate} is revoked for Vin: ${vin}.`,
  });
}

export async function verifyVin(req: Request, res: Response): Promise<void> {
  const vin = routeParam(req.params.vin);

  if (!isValidVin(vin)) {
    res.status(400).json({ message: `Vin: ${vin} is invalid.` });
    return;
  }

  const assignment = await findAssignmentByVin(vin);
  if (assignment) {
    res.status(200).json({
      message: `Vin: ${vin} is assigned to License Plate: ${assignment.licensePlate}.`,
    });
    return;
  }

  res.status(200).json({ message: `Vin: ${vin} is not assigned a license.` });
}

export async function verifyLicensePlate(req: Request, res: Response): Promise<void> {
  const licensePlate = routeParam(req.params.licensePlate);

  if (!isValidLicensePlate(licensePlate)) {
    res.status(400).json({ message: `License Plate: ${licensePlate} is invalid.` });
    return;
  }

  const assignment = await findAssignmentByLicensePlate(licensePlate);
  if (assignment) {
    res.status(200).json({
      message: `License Plate: ${licensePlate} is assigned to Vin: ${assignment.vin}.`,
    });
    return;
  }

  res.status(200).json({ message: `License Plate: ${licensePlate} is not assigned a vin.` });
}
