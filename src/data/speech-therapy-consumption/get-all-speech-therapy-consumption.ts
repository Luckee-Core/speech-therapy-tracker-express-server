import type { SpeechTherapyConsumption } from '../../model/speech-therapy-consumption';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Loads all speech therapy consumption rows newest first.
 */
export const getAllSpeechTherapyConsumption = async (
  client: CanonicalDataClient,
): Promise<SpeechTherapyConsumption[]> =>
  invokeCanonicalDataOperation<SpeechTherapyConsumption[]>(client, 'getAllSpeechTherapyConsumption', []);
