import { useEffect, useState, useCallback } from 'react';

export const useInTrackSDK = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);
  const [error, setError] = useState(null);

  // تابع برای بررسی وضعیت SDK
  const checkSDKStatus = useCallback(() => {
    return {
      isLoaded: typeof window !== 'undefined' && window.InTrack,
      isIntk: typeof window !== 'undefined' && window.Intk,
      isReady: typeof window !== 'undefined' && window.InTrack && window.Intk,
    };
  }, []);

  // تابع برای ارسال رویداد
  const sendEvent = useCallback(
    (eventName, eventData = {}) => {
      if (!isInitialized || typeof window === 'undefined' || !window.Intk) {
        console.warn('InTrack SDK not ready for sending events');
        return false;
      }

      try {
        window.Intk('sendEvent', {
          eventName,
          eventData: {
            ...eventData,
            source: 'affilio',
            timestamp: new Date().toISOString(),
          },
        });
        return true;
      } catch (err) {
        console.error('Error sending InTrack event:', err);
        setError(err);
        return false;
      }
    },
    [isInitialized],
  );

  // تابع برای به‌روزرسانی پروفایل کاربر
  const updateProfile = useCallback(
    (userDetails) => {
      if (!isInitialized || typeof window === 'undefined' || !window.Intk) {
        console.warn('InTrack SDK not ready for profile update');
        return false;
      }

      try {
        window.Intk('updateProfile', userDetails);
        return true;
      } catch (err) {
        console.error('Error updating InTrack profile:', err);
        setError(err);
        return false;
      }
    },
    [isInitialized],
  );

  // تابع برای ورود کاربر
  const login = useCallback(
    (userDetails) => {
      if (!isInitialized || typeof window === 'undefined' || !window.Intk) {
        console.warn('InTrack SDK not ready for login');
        return false;
      }

      try {
        window.Intk('login', userDetails);
        return true;
      } catch (err) {
        console.error('Error with InTrack login:', err);
        setError(err);
        return false;
      }
    },
    [isInitialized],
  );

  // مانیتور کردن وضعیت SDK
  useEffect(() => {
    const checkInterval = setInterval(() => {
      const status = checkSDKStatus();

      if (status.isReady && !isLoaded) {
        setIsLoaded(true);
        setIsInitialized(true);
        console.log('InTrack SDK is ready');
        clearInterval(checkInterval);
      }
    }, 100);

    // تمیز کردن interval بعد از 10 ثانیه
    const timeout = setTimeout(() => {
      clearInterval(checkInterval);
      if (!isLoaded) {
        setError(new Error('InTrack SDK failed to load within timeout'));
      }
    }, 10000);

    return () => {
      clearInterval(checkInterval);
      clearTimeout(timeout);
    };
  }, [isLoaded, checkSDKStatus]);

  return {
    isLoaded,
    isInitialized,
    error,
    sendEvent,
    updateProfile,
    login,
    checkSDKStatus,
  };
};
