"use server";

import { vehicleDetailsLookup, type VehicleDetailsLookupOutput } from '@/ai/flows/vehicle-details-lookup';
import { accidentHistoryCheck, type AccidentHistoryCheckOutput } from '@/ai/flows/accident-history-check';

export interface VehicleInfo {
  licensePlate: string;
  vehicleDetails: VehicleDetailsLookupOutput;
  accidentHistory: AccidentHistoryCheckOutput;
  theftRecord: { isStolen: boolean };
}

export async function getVehicleInfo(
  licensePlate: string
): Promise<{ data: VehicleInfo | null; error: string | null }> {
  try {
    if (!licensePlate || licensePlate.trim().length < 2) {
      throw new Error('Please enter a valid license plate number.');
    }

    const [vehicleDetails, accidentHistory] = await Promise.all([
      vehicleDetailsLookup({ licensePlate }),
      accidentHistoryCheck({ licensePlate }),
    ]);

    // Simulate theft record check
    const isStolen = Math.random() > 0.95; // 5% chance of being stolen

    const data: VehicleInfo = {
      licensePlate,
      vehicleDetails,
      accidentHistory,
      theftRecord: { isStolen },
    };

    return { data, error: null };
  } catch (error) {
    console.error('Error in getVehicleInfo action:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred during analysis.';
    return { data: null, error: errorMessage };
  }
}
