'use client'
import { useState, useEffect } from 'react';

const Studydaycheckbox = ({ sessionCount }: { sessionCount: number }) => {
  const [isCompleted, setIsCompleted] = useState(false);
  const [hoursStudied, setHoursStudied] = useState(0);
  const [isSaved, setIsSaved] = useState(false);
  const [isValidHours, setIsValidHours] = useState(false);

  // Valideer ingevoerde uren
  useEffect(() => {
    setIsValidHours(hoursStudied > 0 && hoursStudied <= 24);
  }, [hoursStudied]);

  const handleSave = async () => {
    try {
      const response = await fetch('/api/save-study-data', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          date: new Date().toISOString().split('T')[0],
          hours: hoursStudied,
          sessions: sessionCount
        }),
      });

      if (response.ok) {
        setIsSaved(true);
        setIsCompleted(false); // Reset checkbox na opslaan
        setHoursStudied(0); // Reset uren naar 0
        setTimeout(() => setIsSaved(false), 3000);
      }
    } catch (error) {
      console.error('Opslaan mislukt:', error);
    }
  };

  return (
    <div className="card bg-base-200 shadow-md w-full max-w-md p-6 mt-4">
      <div className="flex flex-col space-y-4">
        <div className="flex items-center space-x-4">
          <input
            type="checkbox"
            checked={isCompleted}
            onChange={() => setIsCompleted(!isCompleted)}
            className="checkbox checkbox-primary"
          />
          <span className="text-lg font-medium">
            {isCompleted ? 'Studiedag voltooid!' : 'Markeer als studiedag'}
          </span>
        </div>
        
        {isCompleted && (
          <>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <span className="text-sm">Aantal uren:</span>
                <input
                  type="number"
                  min="0.25"
                  max="24"
                  step="0.25"
                  value={hoursStudied || ''}
                  onChange={(e) => setHoursStudied(parseFloat(e.target.value) || 0)}
                  className="input input-bordered input-sm w-20"
                  placeholder="0.25"
                />
              </div>
              
              <button 
                onClick={handleSave}
                disabled={!isValidHours || isSaved}
                className={`btn btn-sm ${isSaved ? 'btn-success' : 'btn-primary'}`}
              >
                {isSaved ? 'Opgeslagen! ✅' : 'Opslaan'}
              </button>
            </div>
            
            {!isValidHours && hoursStudied > 0 && (
              <div className="text-xs text-error">
                Voer een geldig aantal uren in (max 24)
              </div>
            )}

            <div className="text-sm">
              <p>Sessies vandaag: {sessionCount}</p>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Studydaycheckbox;