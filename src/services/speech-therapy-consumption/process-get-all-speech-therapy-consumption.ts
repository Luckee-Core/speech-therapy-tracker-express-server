import type { CanonicalDataClient } from '../canonical-data-client';
import { getAllSpeechTherapyConsumption } from '../../data/speech-therapy-consumption';
import type { SpeechTherapyConsumption } from '../../model/speech-therapy-consumption';

/**
 * Loads all speech therapy consumption rows.
 */
export const processGetAllSpeechTherapyConsumption = async (
  client: CanonicalDataClient,
): Promise<SpeechTherapyConsumption[]> => {
  return getAllSpeechTherapyConsumption(client);
};
