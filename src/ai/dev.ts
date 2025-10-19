import { config } from 'dotenv';
config();

import '@/ai/flows/license-plate-recognition.ts';
import '@/ai/flows/vehicle-details-lookup.ts';
import '@/ai/flows/accident-history-check.ts';