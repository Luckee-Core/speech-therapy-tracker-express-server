import type { CanonicalDataClient } from '../canonical-data-client';
import { deleteFeedLogById } from '../../data/feed-logs';

/**
 * Deletes a feed log by id.
 */
export const processDeleteFeedLogById = async (client: CanonicalDataClient, id: string): Promise<void> => {
  const deleted = await deleteFeedLogById(client, id);
  if (!deleted) {
    throw new Error('Feed log not found');
  }
};
