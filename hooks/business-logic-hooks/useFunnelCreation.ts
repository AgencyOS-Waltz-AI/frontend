import { useState } from 'react';
import { syncFunnelData , DEFAULT_FUNNEL_ID } from '@/utils/funnel-utils';

export const useFunnelCreation = () => {
  const [isCreating, setIsCreating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [tempFunnelId, setTempFunnelId] = useState<number | null>(null);

  const createFunnel = async (landingPageId: string) => {
    setIsCreating(true);
    setError(null);

    try {
      const result = await syncFunnelData(landingPageId);
      setTempFunnelId(DEFAULT_FUNNEL_ID);
      return result;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create funnel');
      throw err;
    } finally {
      setIsCreating(false);
    }
  };

  return {
    createFunnel,
    isCreating,
    error,
    tempFunnelId
  };
};

// // hooks/business-logic-hooks/useFunnelCreation.ts
// import { useState } from 'react';
// import { createFunnelPages } from '@/utils/funnel-utils';

// export const useFunnelCreation = () => {
//   const [isCreating, setIsCreating] = useState(false);
//   const [error, setError] = useState<string | null>(null);

//   const createFunnel = async (landingPageId: string) => {
//     setIsCreating(true);
//     setError(null);

//     try {
//       const page = await createFunnelPages(landingPageId);
//       return page;
//     } catch (err) {
//       setError(err instanceof Error ? err.message : 'Failed to create funnel');
//       throw err;
//     } finally {
//       setIsCreating(false);
//     }
//   };

//   return {
//     createFunnel,
//     isCreating,
//     error,
//   };
// };