/**
 * مدیریت خطاهای InTrack SDK
 */

// انواع خطاهای شناخته شده
export const INTRACK_ERROR_TYPES = {
  NETWORK_TIMEOUT: 'tx_ack_timeout',
  MESSAGING_INIT_FAILED: 'Failed to initialize messaging',
  SDK_NOT_READY: 'SDK not ready',
};

// تابع برای تشخیص نوع خطا
export const detectErrorType = (error) => {
  if (!error) return null;

  const errorMessage = error.message || error.toString();
  const errorString = errorMessage.toLowerCase();

  if (errorString.includes(INTRACK_ERROR_TYPES.NETWORK_TIMEOUT.toLowerCase())) {
    return INTRACK_ERROR_TYPES.NETWORK_TIMEOUT;
  }

  if (
    errorString.includes(
      INTRACK_ERROR_TYPES.MESSAGING_INIT_FAILED.toLowerCase(),
    )
  ) {
    return INTRACK_ERROR_TYPES.MESSAGING_INIT_FAILED;
  }

  return 'UNKNOWN';
};

// تابع برای مدیریت خطاها
export const handleIntrackError = (error, method, retryCount = 0) => {
  const errorType = detectErrorType(error);
  const maxRetries = 3;

  console.group(`🚨 InTrack Error (${method})`);
  console.error('Error:', error);
  console.log('Error Type:', errorType);
  console.log('Retry Count:', retryCount);

  switch (errorType) {
    case INTRACK_ERROR_TYPES.NETWORK_TIMEOUT:
      if (retryCount < maxRetries) {
        const delay = Math.pow(2, retryCount) * 1000;
        console.log(`🔄 Retrying in ${delay}ms...`);
        console.groupEnd();
        return {
          shouldRetry: true,
          delay,
          retryCount: retryCount + 1,
        };
      } else {
        console.log('❌ Max retries exceeded');
        console.groupEnd();
        return {
          shouldRetry: false,
          error: 'Max retries exceeded for network timeout',
        };
      }

    case INTRACK_ERROR_TYPES.MESSAGING_INIT_FAILED:
      console.log(
        '⚠️ Messaging initialization failed, continuing without messaging',
      );
      console.groupEnd();
      return {
        shouldRetry: false,
        error: 'Messaging initialization failed',
        canContinue: true,
      };

    default:
      console.log('❓ Unknown error type');
      console.groupEnd();
      return {
        shouldRetry: false,
        error: 'Unknown error',
      };
  }
};

// تابع برای بررسی وضعیت شبکه
export const checkNetworkStatus = () => {
  if (typeof navigator !== 'undefined' && navigator.onLine !== undefined) {
    return navigator.onLine;
  }
  return true;
};

// تابع برای انتظار تا بهبود وضعیت شبکه
export const waitForNetwork = (maxWaitTime = 10000) => {
  return new Promise((resolve, reject) => {
    if (checkNetworkStatus()) {
      resolve();
      return;
    }

    const startTime = Date.now();
    const checkNetwork = () => {
      if (checkNetworkStatus()) {
        resolve();
      } else if (Date.now() - startTime > maxWaitTime) {
        reject(new Error('Network timeout'));
      } else {
        setTimeout(checkNetwork, 1000);
      }
    };

    checkNetwork();
  });
};

// تابع برای فراخوانی ایمن با retry
export const safeCallWithRetry = async (
  callFunction,
  method,
  params,
  maxRetries = 3,
) => {
  let retryCount = 0;

  while (retryCount <= maxRetries) {
    try {
      // بررسی وضعیت شبکه
      if (!checkNetworkStatus()) {
        console.warn('Network is offline, waiting...');
        await waitForNetwork();
      }

      const result = await callFunction(method, params);
      return result;
    } catch (error) {
      const errorHandler = handleIntrackError(error, method, retryCount);

      if (errorHandler.shouldRetry) {
        retryCount = errorHandler.retryCount;
        await new Promise((resolve) => setTimeout(resolve, errorHandler.delay));
        continue;
      } else if (errorHandler.canContinue) {
        console.warn('Continuing without this feature');
        return false;
      } else {
        throw new Error(errorHandler.error);
      }
    }
  }

  throw new Error('Max retries exceeded');
};
