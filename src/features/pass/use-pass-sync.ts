import { useEffect } from 'react';

import { useAuthSession } from '@/features/auth/use-auth-session';
import { passOn, usePassStore } from './access';
import { fetchPassAccess } from './billing';

/** Asks the server what this account owns when the app opens or the account changes. */
export function usePassSync() {
  const { loading, session } = useAuthSession();
  const userId = session && !session.user.is_anonymous ? session.user.id : undefined;
  useEffect(() => {
    if (!passOn || loading) return;
    const { save } = usePassStore.getState();
    if (usePassStore.getState().userId !== userId) save(userId);
    // Without a connection the last answer stands.
    if (userId) void fetchPassAccess(userId).catch(() => undefined);
  }, [loading, userId]);
}
