import type { FeedLog } from '../../model/feed-log';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Loads all feed logs newest first.
 */
export const getAllFeedLogs = async (
  client: CanonicalDataClient,
): Promise<FeedLog[]> =>
  invokeCanonicalDataOperation<FeedLog[]>(client, 'getAllFeedLogs', []);
