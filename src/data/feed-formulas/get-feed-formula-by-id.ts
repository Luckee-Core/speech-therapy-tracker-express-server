import type { FeedFormula } from '../../model/feed-formula';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Loads a feed formula by id.
 */
export const getFeedFormulaById = async (
  client: CanonicalDataClient,
  id: string,
): Promise<FeedFormula | null> =>
  invokeCanonicalDataOperation<FeedFormula | null>(client, 'getFeedFormulaById', [id]);
