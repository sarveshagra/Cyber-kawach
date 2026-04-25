import React from 'react';
import { scamAlerts } from '../data/content';

const ScamTicker = () => {
  const alertText = scamAlerts.join('    |    ');

  return (
    <div className="fixed top-16 md:top-20 left-0 right-0 z-40 bg-gradient-to-r from-red-900/90 via-red-800/90 to-red-900/90 backdrop-blur-sm border-b border-red-700/50">
      <div className="flex items-center">
        <div className="bg-red-600 px-3 py-2 flex-shrink-0 flex items-center space-x-1 z-10 shadow-lg">
          <span className="animate-pulse text-sm">🔴</span>
          <span className="text-white font-bold text-xs sm:text-sm whitespace-nowrap">
            स्कैम अलर्ट
          </span>
        </div>
        <div className="ticker-wrap flex-1">
          <div className="ticker-content py-2 text-red-100 text-sm">
            {alertText}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScamTicker;
