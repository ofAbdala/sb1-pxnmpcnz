import { useEffect } from 'react';

export const useEngagementTracking = () => {
  useEffect(() => {
    let isActive = true;
    let startTime = Date.now();
    let lastActivityTime = Date.now();

    const checkEngagement = () => {
      if (!isActive) return;

      const currentTime = Date.now();
      const timeSinceLastActivity = currentTime - lastActivityTime;

      if (timeSinceLastActivity > 30000) {
        isActive = false;
      }
    };

    const handleActivity = () => {
      lastActivityTime = Date.now();
      isActive = true;
    };

    const events = ['mousedown', 'keydown', 'scroll', 'touchstart'];
    events.forEach(event => {
      window.addEventListener(event, handleActivity, { passive: true });
    });

    const engagementInterval = setInterval(checkEngagement, 5000);

    return () => {
      events.forEach(event => {
        window.removeEventListener(event, handleActivity);
      });
      clearInterval(engagementInterval);

      if (isActive) {
        const totalTime = Math.floor((Date.now() - startTime) / 1000);
        console.log(`User engaged for ${totalTime} seconds`);
      }
    };
  }, []);
};
