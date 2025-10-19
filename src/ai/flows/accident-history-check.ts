'use server';

/**
 * @fileOverview A flow to check for reported accidents or insurance claims associated with a vehicle.
 *
 * - accidentHistoryCheck - A function that handles the accident history check process.
 * - AccidentHistoryCheckInput - The input type for the accidentHistoryCheck function.
 * - AccidentHistoryCheckOutput - The return type for the accidentHistoryCheck function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AccidentHistoryCheckInputSchema = z.object({
  licensePlate: z.string().describe('The license plate number of the vehicle.'),
  vin: z.string().optional().describe('The Vehicle Identification Number (VIN) of the vehicle.'),
});
export type AccidentHistoryCheckInput = z.infer<typeof AccidentHistoryCheckInputSchema>;

const AccidentHistoryCheckOutputSchema = z.object({
  hasAccidentHistory: z.boolean().describe('Whether or not the vehicle has a reported accident history.'),
  accidentDetails: z.string().optional().describe('Details of the accident history, if available.'),
  sourceReliability: z.string().optional().describe('An assessment of the reliability of the source providing the accident history information.'),
});
export type AccidentHistoryCheckOutput = z.infer<typeof AccidentHistoryCheckOutputSchema>;

export async function accidentHistoryCheck(input: AccidentHistoryCheckInput): Promise<AccidentHistoryCheckOutput> {
  return accidentHistoryCheckFlow(input);
}

const prompt = ai.definePrompt({
  name: 'accidentHistoryCheckPrompt',
  input: {schema: AccidentHistoryCheckInputSchema},
  output: {schema: AccidentHistoryCheckOutputSchema},
  prompt: `You are an expert in vehicle history checks. Your goal is to determine if a vehicle has a reported accident history.

  Consider the following information about the vehicle:
  License Plate: {{{licensePlate}}}
  VIN (if available): {{{vin}}}

  Make the best determination you can about the accident history, and provide details if available. Also, assess the reliability of the source you are using.
  Reasoning:
  - Determine if the VIN is present. If present, use the VIN as the primary identifier. Otherwise use the license plate.
  - Check for reported accidents or insurance claims associated with the vehicle.
  - Assess the reliability of the data source.

  Output:
  - hasAccidentHistory: true if the vehicle has a reported accident history, false otherwise.
  - accidentDetails: Details of the accident history, if available. Otherwise should be null.
  - sourceReliability: An assessment of the reliability of the source providing the accident history information. Otherwise should be null.
`,
});

const accidentHistoryCheckFlow = ai.defineFlow(
  {
    name: 'accidentHistoryCheckFlow',
    inputSchema: AccidentHistoryCheckInputSchema,
    outputSchema: AccidentHistoryCheckOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
