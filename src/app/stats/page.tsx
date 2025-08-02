'use client'
import { useEffect, useState } from 'react';

type Stats = {
  totalSessions: number;
  daysStudied: number;
  totalHours: number;
};

const stats = () => {

  const [stats, setStats] = useState({
    totalSessions: 0,
    daysStudied: 0,
    totalHours: 0
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        console.log('Fetching data from API...');
        const response = await fetch('/api/get-study-data', {
          headers: {
            'Content-Type': 'application/json'
          }
        });
        
        console.log('Response status:', response.status);
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        console.log('Received data:', data);
        
        const totalSessions = data.reduce((sum: number, item: any) => sum + (item.sessions || 0), 0);
        const daysStudied = data.length;
        const totalHours = data.reduce((sum: number, item: any) => sum + (item.hours || 0), 0);
        
        setStats({ totalSessions, daysStudied, totalHours });
        setError(null);
      } catch (err) {
        console.error('Fetch error:', err);
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="flex flex-col justify-center items-center mt-20 gap-y-5">
      <div className="max-w-4xl mx-auto p-6 bg-base-200 rounded-xl shadow-lg w-full">
        <h1 className="text-3xl font-bold mb-8">Your Study Progress</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="card bg-base-100 shadow-md p-6">
            <h3 className="text-lg font-semibold mb-2">Total Sessions</h3>
            <p className="text-4xl font-bold">{stats.totalSessions}</p>
          </div>
          
          <div className="card bg-base-100 shadow-md p-6">
            <h3 className="text-lg font-semibold mb-2">Days Studied</h3>
            <p className="text-4xl font-bold">{stats.daysStudied}</p>
          </div>
          
          <div className="card bg-base-100 shadow-md p-6">
            <h3 className="text-lg font-semibold mb-2">Study Hours</h3>
            <p className="text-4xl font-bold">{stats.totalHours.toFixed(1)}</p>
          </div>
        </div>
        
        <div className="card flex justify-center items-center bg-base-100 shadow-md p-6 gap-6">
          <div className="flex justify-center items-center h-15 w-15 rounded-full bg-base-200 shadow-lg text-4xl">🎓</div>
          <h2 className="text-center text-lg font-bold">"I am studying so that I can continue my education - I am doing this for my future."</h2>
          <div className="h-1 w-128 bg-linear-to-r from-cyan-500 to-blue-500 rounded-full"></div>
          <p className="text-stone-300 text-sm">Your daily reminder • Stay focused on your goals</p>
        </div>
      </div>
    </div>
  )
}

export default stats