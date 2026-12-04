import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Deletes a feed formula by id.
 */
export const deleteFeedFormulaById = async (
  client: CanonicalDataClient,
  id: string,
): Promise<boolean> =>
  invokeCanonicalDataOperation<boolean>(client, 'deleteFeedFormulaById', [id]);
