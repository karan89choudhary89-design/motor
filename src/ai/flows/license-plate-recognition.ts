'use server';

/**
 * @fileOverview License plate recognition flow.
 *
 * - recognizeLicensePlate - A function that handles the license plate recognition process.
 * - RecognizeLicensePlateInput - The input type for the recognizeLicensePlate function.
 * - RecognizeLicensePlateOutput - The return type for the recognizeLicensePlate function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecognizeLicensePlateInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo containing a license plate, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type RecognizeLicensePlateInput = z.infer<typeof RecognizeLicensePlateInputSchema>;

const RecognizeLicensePlateOutputSchema = z.object({
  licensePlateNumber: z.string().describe('The extracted license plate number.'),
});
export type RecognizeLicensePlateOutput = z.infer<typeof RecognizeLicensePlateOutputSchema>;

export async function recognizeLicensePlate(input: RecognizeLicensePlateInput): Promise<RecognizeLicensePlateOutput> {
  return recognizeLicensePlateFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recognizeLicensePlatePrompt',
  input: {schema: RecognizeLicensePlateInputSchema},
  output: {schema: RecognizeLicensePlateOutputSchema},
  prompt: `You are an expert in optical character recognition (OCR), specializing in identifying license plates in images.

  Given the image, extract the license plate number.

  Image: {{media url=photoDataUri}}`,
});

const recognizeLicensePlateFlow = ai.defineFlow(
  {
    name: 'recognizeLicensePlateFlow',
    inputSchema: RecognizeLicensePlateInputSchema,
    outputSchema: RecognizeLicensePlateOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
