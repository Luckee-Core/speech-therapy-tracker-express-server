import type {
  SpeechTherapyConsumption,
  SpeechTherapyConsumptionType,
} from '../../model/speech-therapy-consumption';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Increments or creates a consumption row for a given type and date.
 */
export const incrementSpeechTherapyConsumption = async (
  client: CanonicalDataClient,
  consumptionType: SpeechTherapyConsumptionType,
  logDate: string,
  delta: number,
): Promise<SpeechTherapyConsumption> =>
  invokeCanonicalDataOperation<SpeechTherapyConsumption>(client, 'incrementSpeechTherapyConsumption', [consumptionType, logDate, delta]);
