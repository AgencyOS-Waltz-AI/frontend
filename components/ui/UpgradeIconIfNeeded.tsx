import { useSubscription } from '@/context/subscription-context/SubscriptionContext';
import Image from 'next/image';

export function UpgradeIconIfNeeded({ title }: { title: string }) {
  const { plan } = useSubscription();
  const isPro = plan && plan.toLowerCase().includes('pro');
  if (!isPro && (title === 'Journeys' || title === 'Custom Fields')) {
    return <Image src='/images/proplan/upgrade.svg' alt='Upgrade' width={18} height={18} className='ml-auto' />;
  }
  return null;
}
