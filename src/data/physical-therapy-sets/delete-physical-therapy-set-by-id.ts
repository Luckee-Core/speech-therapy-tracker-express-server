import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Deletes a physical therapy set by id.
 */
export const deletePhysicalTherapySetById = async (
  client: CanonicalDataClient,
  id: string,
): Promise<boolean> =>
  invokeCanonicalDataOperation<boolean>(client, 'deletePhysicalTherapySetById', [id]);
