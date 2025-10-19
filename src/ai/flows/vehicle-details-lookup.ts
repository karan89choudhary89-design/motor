'use server';

/**
 * @fileOverview Vehicle details lookup flow.
 *
 * - vehicleDetailsLookup - A function that handles the vehicle details lookup process.
 * - VehicleDetailsLookupInput - The input type for the vehicleDetailsLookup function.
 * - VehicleDetailsLookupOutput - The return type for the vehicleDetailsLookup function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const VehicleDetailsLookupInputSchema = z.object({
  licensePlate: z.string().describe('The license plate number of the vehicle.'),
});
export type VehicleDetailsLookupInput = z.infer<typeof VehicleDetailsLookupInputSchema>;

const VehicleDetailsLookupOutputSchema = z.object({
  make: z.string().describe('The make of the vehicle.'),
  model: z.string().describe('The model of the vehicle.'),
  year: z.string().describe('The year of the vehicle.'),
  trim: z.string().describe('The trim of the vehicle.'),
  engine: z.string().describe('The engine specifications of the vehicle.'),
  transmission: z.string().describe('The transmission specifications of the vehicle.'),
  source: z.string().describe('The source of the vehicle details.'),
});
export type VehicleDetailsLookupOutput = z.infer<typeof VehicleDetailsLookupOutputSchema>;

export async function vehicleDetailsLookup(input: VehicleDetailsLookupInput): Promise<VehicleDetailsLookupOutput> {
  return vehicleDetailsLookupFlow(input);
}

const vehicleDetailsLookupPrompt = ai.definePrompt({
  name: 'vehicleDetailsLookupPrompt',
  input: {schema: VehicleDetailsLookupInputSchema},
  output: {schema: VehicleDetailsLookupOutputSchema},
  prompt: `You are an expert vehicle data retrieval specialist. You will use the provided license plate to query vehicle databases and retrieve comprehensive details such as make, model, year, and specifications.

  License Plate: {{{licensePlate}}}

  Return the vehicle details in JSON format.
  Include source information.
  The "source" parameter should have information about where you gathered data to populate other fields.
  The tool should use reasoning to determine if any external source can enhance or corroborate findings.
  If you cannot find some information, leave that field blank.
  `,
});

const vehicleDetailsLookupFlow = ai.defineFlow(
  {
    name: 'vehicleDetailsLookupFlow',
    inputSchema: VehicleDetailsLookupInputSchema,
    outputSchema: VehicleDetailsLookupOutputSchema,
  },
  async input => {
    const {output} = await vehicleDetailsLookupPrompt(input);
    return output!;
  }
);
