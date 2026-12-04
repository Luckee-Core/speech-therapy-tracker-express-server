import type { CanonicalDataClient } from '../canonical-data-client';
import { deleteFeedFormulaById } from '../../data/feed-formulas';

/**
 * Deletes a feed formula by id.
 */
export const processDeleteFeedFormulaById = async (
  client: CanonicalDataClient,
  id: string,
): Promise<void> => {
  const deleted = await deleteFeedFormulaById(client, id);
  if (!deleted) {
    throw new Error('Feed formula not found');
  }
};
