/** VIN: 17 alphanumeric chars, excluding I, O, Q */
export const VIN_REGEX = /^[A-HJ-NPR-Z0-9]{17}$/i;

/** Ontario plate: 4 uppercase letters + 3 digits */
export const LICENSE_PLATE_REGEX = /^[A-Z]{4}[0-9]{3}$/;

const MIN_PLATE_INDEX = 0;
const MAX_PLATE_INDEX = 26 ** 4 * 1000 - 1;

export function isValidVin(vin: string): boolean {
  return VIN_REGEX.test(vin);
}

export function isValidLicensePlate(licensePlate: string): boolean {
  if (!LICENSE_PLATE_REGEX.test(licensePlate)) {
    return false;
  }
  return plateToIndex(licensePlate) !== null;
}

export function plateToIndex(plate: string): number | null {
  const letters = plate.slice(0, 4);
  const numbers = plate.slice(4);
  const numPart = parseInt(numbers, 10);
  if (Number.isNaN(numPart) || numPart < 0 || numPart > 999) {
    return null;
  }

  let letterIdx = 0;
  for (let i = 0; i < 4; i++) {
    const code = letters.charCodeAt(i) - 65;
    if (code < 0 || code > 25) {
      return null;
    }
    letterIdx = letterIdx * 26 + code;
  }

  const index = letterIdx * 1000 + numPart;
  if (index < MIN_PLATE_INDEX || index > MAX_PLATE_INDEX) {
    return null;
  }
  return index;
}

export function indexToPlate(index: number): string | null {
  if (index < MIN_PLATE_INDEX || index > MAX_PLATE_INDEX) {
    return null;
  }

  const numPart = index % 1000;
  let letterIdx = Math.floor(index / 1000);
  const chars: string[] = [];

  for (let i = 0; i < 4; i++) {
    chars.unshift(String.fromCharCode(65 + (letterIdx % 26)));
    letterIdx = Math.floor(letterIdx / 26);
  }

  return `${chars.join("")}${String(numPart).padStart(3, "0")}`;
}
