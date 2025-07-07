import { useRef, useCallback } from 'react';
import {
  handleIntrackError,
  checkNetworkStatus,
} from '@/utils/intrackErrorHandler';

// تابع کمکی برای فراخوانی ایمن متدهای Intk
const safeIntkCall = (method, params) => {
  if (
    typeof window !== 'undefined' &&
    window.Intk &&
    typeof window.Intk === 'function'
  ) {
    try {
      // برای متدهای حساس به شبکه، retry logic اضافه می‌کنیم
      if (method === 'initOnSiteMessaging' || method === 'InitWebPush') {
        let retryCount = 0;
        const maxRetries = 3;

        const attemptCall = () => {
          try {
            window.Intk(method, params);
            return true;
          } catch (error) {
            retryCount++;
            if (retryCount < maxRetries) {
              console.warn(`Retry ${retryCount} for ${method}...`);
              setTimeout(attemptCall, 1000 * retryCount);
              return false;
            } else {
              console.error(
                `Error calling Intk.${method} after ${maxRetries} retries:`,
                error,
              );
              return false;
            }
          }
        };

        return attemptCall();
      } else {
        window.Intk(method, params);
        return true;
      }
    } catch (error) {
      console.error(`Error calling Intk.${method}:`, error);
      return false;
    }
  } else {
    console.warn(`Intk is not ready yet. Method: ${method}`);
    return false;
  }
};

// تابع کمکی برای انتظار تا آماده شدن Intk
const waitForIntk = (maxWaitTime = 5000) => {
  return new Promise((resolve, reject) => {
    const startTime = Date.now();

    const checkIntk = () => {
      if (
        typeof window !== 'undefined' &&
        window.Intk &&
        typeof window.Intk === 'function'
      ) {
        resolve();
      } else if (Date.now() - startTime > maxWaitTime) {
        reject(new Error('Intk failed to load within timeout'));
      } else {
        setTimeout(checkIntk, 100);
      }
    };

    checkIntk();
  });
};

export const useInTrackSDK = () => {
  const isInitialized = useRef(false);

  // تابع کمکی برای فراخوانی متدهای Intk
  const callIntk = useCallback(async (method, params) => {
    try {
      // بررسی وضعیت شبکه
      if (!checkNetworkStatus()) {
        console.warn('Network is offline, skipping Intk call');
        return false;
      }

      if (!isInitialized.current) {
        await waitForIntk();
        isInitialized.current = true;

        // فراخوانی ایمن initOnSiteMessaging پس از آماده شدن SDK
        if (method !== 'initOnSiteMessaging') {
          try {
            safeIntkCall('initOnSiteMessaging', {});
          } catch (error) {
            console.warn(
              'Failed to initialize messaging, continuing...',
              error,
            );
          }
        }
      }
      return safeIntkCall(method, params);
    } catch (error) {
      console.error(`Failed to call Intk.${method}:`, error);
      return false;
    }
  }, []);

  // تابع کمکی برای فراخوانی متدهای Intk بدون انتظار
  const callIntkSync = useCallback((method, params) => {
    return safeIntkCall(method, params);
  }, []);

  // تابع برای بررسی آماده بودن SDK
  const isReady = useCallback(() => {
    return (
      typeof window !== 'undefined' &&
      window.Intk &&
      typeof window.Intk === 'function'
    );
  }, []);

  // تابع برای انتظار تا آماده شدن SDK
  const waitForReady = useCallback(async () => {
    if (!isInitialized.current) {
      await waitForIntk();
      isInitialized.current = true;
    }
    return true;
  }, []);

  // تابع کمکی برای مدیریت خطاهای شبکه
  const handleNetworkError = useCallback((error) => {
    const errorHandler = handleIntrackError(error, 'unknown', 0);
    return errorHandler.shouldRetry;
  }, []);

  return {
    callIntk,
    callIntkSync,
    isReady,
    waitForReady,
    handleNetworkError,
    isInitialized: isInitialized.current,
  };
};
