import React, { useState, useEffect } from 'react';

export const WarningOverlay: React.FC = () => {
  const [blink, setBlink] = useState(true);

  // Blinking effect for the "CRITICAL" text
  useEffect(() => {
    const interval = setInterval(() => {
      setBlink((prev) => !prev);
    }, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-8 text-red-500 font-mono tracking-wider z-10 select-none">
      
      {/* Top Header */}
      <div className="flex justify-between items-start">
        <div className="border-l-4 border-red-600 pl-4 bg-black/50 backdrop-blur-sm p-2">
          <h1 className="text-2xl md:text-4xl font-bold text-red-500 drop-shadow-[0_0_10px_rgba(255,0,0,0.8)]">
            UNSTABLE ENERGY DETECTED
          </h1>
          <div className="mt-2 text-sm md:text-base text-red-300">
            SECTOR 7-G // ANOMALY CONTAINMENT
          </div>
        </div>
        
        <div className="text-right hidden md:block">
           <div className="text-xs text-red-800">SYS.UPTIME</div>
           <div className="text-xl">00:00:ERROR</div>
        </div>
      </div>

      {/* Center Reticle (Decorative) */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] md:w-[500px] md:h-[500px] border border-red-900/30 rounded-full flex items-center justify-center pointer-events-none">
        <div className="w-[90%] h-[90%] border border-dashed border-red-900/20 rounded-full animate-spin-slow"></div>
        <div className="absolute top-0 w-1 h-4 bg-red-600"></div>
        <div className="absolute bottom-0 w-1 h-4 bg-red-600"></div>
        <div className="absolute left-0 w-4 h-1 bg-red-600"></div>
        <div className="absolute right-0 w-4 h-1 bg-red-600"></div>
      </div>

      {/* Bottom Status Panel */}
      <div className="flex flex-col md:flex-row justify-between items-end border-t border-red-900/50 pt-4 bg-gradient-to-t from-black/80 to-transparent">
        
        <div className="mb-4 md:mb-0">
          <div className="flex items-center gap-4">
            <div className="text-xl">STATUS:</div>
            <div className={`text-xl md:text-3xl font-bold bg-red-900/20 px-4 py-1 border border-red-500 ${blink ? 'opacity-100 text-red-500 shadow-[0_0_15px_rgba(255,0,0,0.6)]' : 'opacity-50 text-red-800'}`}>
              CRITICAL
            </div>
          </div>
          <div className="mt-2 text-xs text-orange-400">
            /// WARNING: STRUCTURAL INTEGRITY &lt; 5%
          </div>
        </div>

        <div className="text-right">
          <p className="text-sm md:text-base text-green-400 animate-pulse">
            &gt; Drag to rotate containment field
          </p>
          <div className="flex gap-1 justify-end mt-2">
            {[...Array(10)].map((_, i) => (
              <div 
                key={i} 
                className={`w-2 h-4 ${Math.random() > 0.5 ? 'bg-red-600' : 'bg-red-900'}`}
              ></div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .animate-spin-slow {
          animation: spin 10s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};