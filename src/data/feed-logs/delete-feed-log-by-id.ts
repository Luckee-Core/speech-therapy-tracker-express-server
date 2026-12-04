import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Deletes a feed log by id.
 */
export const deleteFeedLogById = async (
  client: CanonicalDataClient,
  id: string,
): Promise<boolean> =>
  invokeCanonicalDataOperation<boolean>(client, 'deleteFeedLogById', [id]);
