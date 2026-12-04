import type { FeedLog } from '../../model/feed-log';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Inserts or updates the pump snapshot for a calendar date.
 */
export const upsertFeedLogByDate = async (
  client: CanonicalDataClient,
  input: {
    log_date: string;
    formula_id: string;
    intermittent_rate_ml_per_hr: number;
    feed_left_ml: number;
    total_fed_ml: number;
    pump_reset: boolean;
    calories_per_1000_ml: number;
    notes: string | null;
  },
): Promise<FeedLog> =>
  invokeCanonicalDataOperation<FeedLog>(client, 'upsertFeedLogByDate', [input]);
