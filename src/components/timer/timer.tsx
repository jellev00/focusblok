'use client'
import { useState, useEffect, useRef, useCallback } from 'react';
import { Cog6ToothIcon, PlayIcon, PauseIcon, ArrowUturnLeftIcon } from '@heroicons/react/24/solid';

type TimerSettings = {
  focusDuration: number;
  shortBreak: number;
  longBreak: number;
  sessionsBeforeLongBreak: number;
};

type TimerMode = 'FOCUS' | 'SHORT_BREAK' | 'LONG_BREAK';

type TimerProps = {
  onSessionComplete?: () => void
}

const timer = ({ onSessionComplete }: TimerProps) => {

  const [timeLeft, setTimeLeft] = useState<number>(25 * 60);
  const [isActive, setIsActive] = useState<boolean>(false);
  const [mode, setMode] = useState<TimerMode>('FOCUS');
  const [sessionCount, setSessionCount] = useState<number>(0);
  const [showSettings, setShowSettings] = useState<boolean>(false);
  
  const [settings, setSettings] = useState<TimerSettings>({
    focusDuration: 25,
    shortBreak: 5,
    longBreak: 15,
    sessionsBeforeLongBreak: 4
  });

  const handleTimerComplete = useCallback(() => {
    if (mode === 'FOCUS') {
      const newCount = sessionCount + 1
      setSessionCount(newCount)
      
      if (onSessionComplete) {
        onSessionComplete()
      }
      
      if (newCount % settings.sessionsBeforeLongBreak === 0) {
        setMode('LONG_BREAK')
        setTimeLeft(settings.longBreak * 60)
      } else {
        setMode('SHORT_BREAK')
        setTimeLeft(settings.shortBreak * 60)
      }
    } else {
      setMode('FOCUS')
      setTimeLeft(settings.focusDuration * 60)
    }
  }, [mode, sessionCount, settings, onSessionComplete])

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (isActive && timeLeft === 0) {
      handleTimerComplete();
      setIsActive(true);
    }

    return () => clearInterval(interval);
  }, [isActive, timeLeft, handleTimerComplete]);

  useEffect(() => {
    let animationFrameId: number;
    let lastUpdateTime: number;

    const updateTimer = (timestamp: number) => {
      if (!lastUpdateTime) lastUpdateTime = timestamp;
      const deltaTime = timestamp - lastUpdateTime;

      if (deltaTime >= 1000) {
        setTimeLeft(prev => {
          if (prev <= 0) {
            handleTimerComplete();
            return mode === 'FOCUS' 
              ? settings.focusDuration * 60
              : mode === 'SHORT_BREAK'
                ? settings.shortBreak * 60
                : settings.longBreak * 60;
          }
          return prev - 1;
        });
        lastUpdateTime = timestamp;
      }

      if (isActive) {
        animationFrameId = requestAnimationFrame(updateTimer);
      }
    };

    if (isActive) {
      animationFrameId = requestAnimationFrame(updateTimer);
    }

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [isActive, mode, settings, handleTimerComplete]);

  const calculateProgress = useCallback(() => {
    const totalSeconds = mode === 'FOCUS' 
      ? settings.focusDuration * 60 
      : mode === 'SHORT_BREAK' 
        ? settings.shortBreak * 60 
        : settings.longBreak * 60;
    
    const preciseTimeLeft = timeLeft - (performance.now() % 1000) / 1000;
    return Math.max(0, ((totalSeconds - preciseTimeLeft) / totalSeconds) * 100);
  }, [timeLeft, mode, settings]);

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const toggleTimer = () => setIsActive(!isActive);
  const resetTimer = () => {
    setIsActive(false);
    if (mode === 'FOCUS') {
      setTimeLeft(settings.focusDuration * 60);
    } else if (mode === 'SHORT_BREAK') {
      setTimeLeft(settings.shortBreak * 60);
    } else {
      setTimeLeft(settings.longBreak * 60);
    }
  };

  const applySettings = (newSettings: TimerSettings): void => {
    setSettings(newSettings);
    if (!isActive) {
      if (mode === 'FOCUS') {
        setTimeLeft(newSettings.focusDuration * 60);
      } else if (mode === 'SHORT_BREAK') {
        setTimeLeft(newSettings.shortBreak * 60);
      } else {
        setTimeLeft(newSettings.longBreak * 60);
      }
    }
    setShowSettings(false);
  };

  const getModeEmoji = () => {
    switch(mode) {
      case 'FOCUS': return '🍅';
      case 'SHORT_BREAK': return '☕️';
      case 'LONG_BREAK': return '☕️';
      default: return '🍅';
    }
  };

  const getModeText = () => {
    switch(mode) {
      case 'FOCUS': return 'FOCUS';
      case 'SHORT_BREAK': return 'SHORT BREAK';
      case 'LONG_BREAK': return 'LONG BREAK';
      default: return '';
    }
  };

  const getCircleColor = () => {
    return mode === 'FOCUS' ? '350 100% 70%' : '248 67% 50%';
  };


  return (
    <div className="flex flex-col items-center justify-center p-6 bg-base-200 rounded-xl shadow-lg w-full max-w-md mx-auto">
      {/* Progressiecirkel container */}
      <div className="relative w-64 h-64 mb-8">
        {/* Achtergrondcirkel */}
        <div className="absolute inset-0 rounded-full bg-base-300"></div>
        
        {/* Progressiecirkel */}
        <div 
          className="absolute inset-0 rounded-full transition-all duration-1000 ease-linear"
          style={{
            background: `conic-gradient(
              hsl(${getCircleColor()}) ${calculateProgress()}%,
              transparent 0%
            )`,
            transform: 'rotate(0deg)',
            mask: 'radial-gradient(transparent 55%, black 56%)',
            WebkitMask: 'radial-gradient(transparent 55%, black 56%)'
          }}
        ></div>
        
        {/* Inner circle content */}
        <div className="absolute inset-4 rounded-full bg-base-100 flex flex-col items-center justify-center">
          {/* Emoji */}
          <div className="text-4xl mb-2">{getModeEmoji()}</div>
          
          {/* Timer */}
          <div className="text-5xl font-mono font-bold my-2">
            {formatTime(timeLeft)}
          </div>
          
          {/* Mode text */}
          <div className="text-xl font-semibold mb-2">
            {getModeText()}
          </div>
          
          {/* Session badge */}
          <div className={`badge badge-${mode === 'FOCUS' ? 'secondary' : 'primary'}`}>
            {sessionCount === 0 ? (
              `Session 0/${settings.sessionsBeforeLongBreak}`
            ) : (
              `Session ${sessionCount % settings.sessionsBeforeLongBreak || settings.sessionsBeforeLongBreak}/${settings.sessionsBeforeLongBreak}`
            )}
          </div>
        </div>
      </div>
      
      {/* Controls */}
      <div className="flex gap-4 items-center">
        <button 
          onClick={resetTimer}
          className="btn btn-ghost btn-circle"
        >
          <ArrowUturnLeftIcon className="h-6 w-6" />
        </button>
        <button 
          onClick={toggleTimer} 
          className={`btn ${isActive ? 'btn-error' : 'btn-primary'} gap-2`}
        >
          {isActive ? (
            <>
              <PauseIcon className="h-5 w-5" />
              PAUSE
            </>
          ) : (
            <>
              <PlayIcon className="h-5 w-5" />
              START
            </>
          )}
        </button>
        
        <button 
          onClick={() => setShowSettings(true)}
          className="btn btn-ghost btn-circle"
        >
          <Cog6ToothIcon className="h-6 w-6" />
        </button>
      </div>
      
      {/* Settings Modal */}
      <dialog open={showSettings} className="modal">
        <div className="modal-box">
          <h3 className="font-bold text-lg mb-4">Settings</h3>
          
          <div className="space-y-4">
            <div>
              <label className="label">
                <span className="label-text">Focus Session (minutes)</span>
              </label>
              <input 
                type="number" 
                className="input input-bordered w-full"
                value={settings.focusDuration}
                onChange={(e) => setSettings({...settings, focusDuration: parseInt(e.target.value) || 25})}
              />
            </div>
            
            <div>
              <label className="label">
                <span className="label-text">Short break (minutes)</span>
              </label>
              <input 
                type="number" 
                className="input input-bordered w-full"
                value={settings.shortBreak}
                onChange={(e) => setSettings({...settings, shortBreak: parseInt(e.target.value) || 5})}
              />
            </div>
            
            <div>
              <label className="label">
                <span className="label-text">Long break (minutes)</span>
              </label>
              <input 
                type="number" 
                className="input input-bordered w-full"
                value={settings.longBreak}
                onChange={(e) => setSettings({...settings, longBreak: parseInt(e.target.value) || 15})}
              />
            </div>
            
            <div>
              <label className="label">
                <span className="label-text">Sessions before long break</span>
              </label>
              <input 
                type="number" 
                className="input input-bordered w-full"
                value={settings.sessionsBeforeLongBreak}
                onChange={(e) => setSettings({...settings, sessionsBeforeLongBreak: parseInt(e.target.value) || 4})}
              />
            </div>
          </div>
          
          <div className="modal-action">
            <button className="btn" onClick={() => setShowSettings(false)}>
              Cancel
            </button>
            <button className="btn btn-primary" onClick={() => applySettings(settings)}>
              Save
            </button>
          </div>
        </div>
        
        {/* Click outside to close */}
        <form method="dialog" className="modal-backdrop">
          <button onClick={() => setShowSettings(false)}>close</button>
        </form>
      </dialog>
    </div>
  )
}

export default timer