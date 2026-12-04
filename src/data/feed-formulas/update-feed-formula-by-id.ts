import type { FeedFormula, UpdateFeedFormulaInput } from '../../model/feed-formula';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Updates a feed formula by id.
 */
export const updateFeedFormulaById = async (
  client: CanonicalDataClient,
  id: string,
  input: UpdateFeedFormulaInput,
): Promise<FeedFormula | null> =>
  invokeCanonicalDataOperation<FeedFormula | null>(client, 'updateFeedFormulaById', [id, input]);
