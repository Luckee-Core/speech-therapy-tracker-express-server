import type { CanonicalDataClient } from '../canonical-data-client';
import { getAllFeedLogs } from '../../data/feed-logs';
import type { FeedLog } from '../../model/feed-log';
/**
 * Loads all feed logs.
 */
export const processGetAllFeedLogs = async (client: CanonicalDataClient): Promise<FeedLog[]> => {
  return getAllFeedLogs(client);
};
