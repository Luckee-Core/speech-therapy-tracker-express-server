import type { CanonicalDataClient } from '../../services/canonical-data-client';
import { getFeedFormulaById } from '../../data/feed-formulas';
import type { FeedFormula } from '../../model/feed-formula';
/**
 * Loads a feed formula or throws when missing.
 */
export const requireFeedFormula = async (
  client: CanonicalDataClient,
  formulaId: string,
): Promise<FeedFormula> => {
  const row = await getFeedFormulaById(client, formulaId);
  if (!row) {
    throw new Error('Feed formula not found');
  }
  return row;
};
