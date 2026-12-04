import type { CreateFeedFormulaInput, FeedFormula } from '../../model/feed-formula';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Creates a feed formula catalog row.
 */
export const createFeedFormula = async (
  client: CanonicalDataClient,
  input: CreateFeedFormulaInput,
): Promise<FeedFormula> =>
  invokeCanonicalDataOperation<FeedFormula>(client, 'createFeedFormula', [input]);
