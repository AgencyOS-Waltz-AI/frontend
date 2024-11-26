'use client'
import { useEffect } from 'react'

declare global {
  interface Window {
    _paq: any[]
  }
}

export default function Analytics() {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    let maxScroll = 0;
    const startTime = Date.now();
    const triggeredEvents = new Set<string>();
    const thresholds = [
      { scroll: 15, time: 10, event: 'scroll_15_percent' },
      { scroll: 50, time: 25, event: 'scroll_50_percent' },
      { scroll: 75, time: 45, event: 'scroll_75_percent' },
      { scroll: 99, time: 60, event: 'scroll_100_percent' },
    ];

    const trackEvent = (category: string, action: string, label: string) => {
      if (window._paq) {
        window._paq.push(['trackEvent', category, action, label]);
      }
    };

    const checkEvents = () => {
      const timeSpent = (Date.now() - startTime) / 1000;

      if (timeSpent >= 2 && !triggeredEvents.has('initial')) {
        trackEvent('Engagement', 'Initial', 'initial_engagement');
        triggeredEvents.add('initial');
      }

      for (const { scroll, time, event } of thresholds) {
        if (!triggeredEvents.has(event) && maxScroll >= scroll && timeSpent >= time) {
          trackEvent('Engagement', 'Scroll', event);
          triggeredEvents.add(event);

          if (event === 'scroll_100_percent') {
            trackEvent('Engagement', 'Complete', 'complete_engagement');
          }
        }
      }
    };

    const handleScroll = () => {
      const percent = Math.min(
        ((window.scrollY + window.innerHeight) / document.documentElement.scrollHeight) * 100,
        100
      );
      maxScroll = Math.max(maxScroll, percent);
    };

    const intervalId = setInterval(checkEvents, 1000);
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(intervalId);
    };
  }, []);

  return null;
}
