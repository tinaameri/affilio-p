/**
 * ابزار دیباگ برای بررسی وضعیت InTrack SDK
 */

export const debugInTrackSDK = () => {
  const results = {
    timestamp: new Date().toISOString(),
    windowObjects: {},
    networkRequests: {},
    errors: [],
    recommendations: [],
  };

  // بررسی اینکه آیا window objects وجود دارند
  if (typeof window !== 'undefined') {
    results.windowObjects = {
      hasInTrack: !!window.InTrack,
      hasIntk: !!window.Intk,
      InTrackType: typeof window.InTrack,
      IntkType: typeof window.Intk,
      InTrackKeys: window.InTrack ? Object.keys(window.InTrack) : [],
      queueLength: window.InTrack?.q?.length || 0,
    };

    // بررسی فانکشن‌های موجود
    if (window.InTrack) {
      results.windowObjects.availableFunctions = [];
      ['init', 'sendEvent', 'updateProfile', 'login'].forEach((func) => {
        if (typeof window.InTrack[func] === 'function') {
          results.windowObjects.availableFunctions.push(func);
        }
      });
    }
  } else {
    results.errors.push('Window object not available (SSR environment)');
  }

  // بررسی network requests (اگر performance API موجود باشد)
  if (typeof window !== 'undefined' && window.performance) {
    const entries = window.performance.getEntriesByType('resource');
    const inTrackEntries = entries.filter(
      (entry) =>
        entry.name.includes('intrack.ir') || entry.name.includes('InTrack'),
    );

    results.networkRequests = {
      totalInTrackRequests: inTrackEntries.length,
      requests: inTrackEntries.map((entry) => ({
        url: entry.name,
        status: entry.responseStatus || 'unknown',
        duration: entry.duration,
        size: entry.transferSize || 0,
      })),
    };
  }

  // تولید توصیه‌ها
  if (!results.windowObjects.hasInTrack) {
    results.recommendations.push(
      'InTrack object not found - check if script is loaded',
    );
  }

  if (!results.windowObjects.hasIntk) {
    results.recommendations.push(
      'Intk function not found - check initialization',
    );
  }

  if (results.windowObjects.queueLength > 10) {
    results.recommendations.push(
      `Large queue size (${results.windowObjects.queueLength}) - check if SDK is properly initialized`,
    );
  }

  if (results.networkRequests.totalInTrackRequests === 0) {
    results.recommendations.push(
      'No InTrack network requests found - check network connectivity',
    );
  }

  return results;
};

// تست سریع SDK
export const quickSDKTest = () => {
  console.group('🔍 InTrack SDK Quick Test');

  const debug = debugInTrackSDK();
  console.log('Debug Results:', debug);

  // تست ارسال یک رویداد تستی
  if (debug.windowObjects.hasIntk) {
    try {
      window.Intk('sendEvent', {
        eventName: 'debug-test',
        eventData: {
          test: true,
          timestamp: Date.now(),
        },
      });
      console.log('✅ Test event sent successfully');
    } catch (error) {
      console.error('❌ Error sending test event:', error);
    }
  } else {
    console.log('❌ Cannot test - Intk function not available');
  }

  console.groupEnd();
  return debug;
};

// نمایش وضعیت SDK به صورت مرتب
export const displaySDKStatus = () => {
  const debug = debugInTrackSDK();

  console.group('📊 InTrack SDK Status');
  console.log(
    `Status: ${
      debug.windowObjects.hasInTrack && debug.windowObjects.hasIntk
        ? '✅ Ready'
        : '❌ Not Ready'
    }`,
  );
  console.log(
    `InTrack Object: ${debug.windowObjects.hasInTrack ? '✅' : '❌'}`,
  );
  console.log(`Intk Function: ${debug.windowObjects.hasIntk ? '✅' : '❌'}`);
  console.log(`Queue Length: ${debug.windowObjects.queueLength}`);
  console.log(
    `Network Requests: ${debug.networkRequests.totalInTrackRequests}`,
  );

  if (debug.recommendations.length > 0) {
    console.group('💡 Recommendations:');
    debug.recommendations.forEach((rec) => console.log(`• ${rec}`));
    console.groupEnd();
  }

  console.groupEnd();

  return debug;
};

// اضافه کردن به window برای دسترسی آسان در console
if (typeof window !== 'undefined') {
  window.debugInTrack = {
    debug: debugInTrackSDK,
    test: quickSDKTest,
    status: displaySDKStatus,
  };
}
