import React, { useState, useEffect } from 'react';

export default function DigitalClock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const timeZones = [
    { name: 'New York', zone: 'America/New_York' },
    { name: 'London', zone: 'Europe/London' },
    { name: 'Tokyo', zone: 'Asia/Tokyo' },
    { name: 'Sydney', zone: 'Australia/Sydney' },
    { name: 'Dubai', zone: 'Asia/Dubai' },
    { name: 'Los Angeles', zone: 'America/Los_Angeles' },
    { name: 'Singapore', zone: 'Asia/Singapore' },
    { name: 'São Paulo', zone: 'America/Sao_Paulo' },
  ];

  const formatTime = (date, timeZone) => {
    const formatter = new Intl.DateTimeFormat('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
      timeZone: timeZone,
    });
    return formatter.format(date);
  };

  const formatDate = (date, timeZone) => {
    const formatter = new Intl.DateTimeFormat('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      timeZone: timeZone,
    });
    return formatter.format(date);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-6xl font-black mb-2 tracking-wider">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              WORLD CLOCK
            </span>
          </h1>
          <p className="text-gray-300 text-lg">
            Real-time across the globe
          </p>
        </div>

        {/* Main Clock Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {timeZones.map((tz, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 border border-purple-500 border-opacity-30 hover:border-opacity-100 transition-all duration-300 shadow-2xl hover:shadow-purple-500/20"
            >
              {/* City Name */}
              <h2 className="text-xl font-bold mb-4 text-cyan-300">
                {tz.name}
              </h2>

              {/* Time Display */}
              <div className="bg-black rounded-lg p-4 mb-3 border border-purple-400 border-opacity-50">
                <div className="font-mono text-4xl font-bold text-green-400 tracking-wider">
                  {formatTime(time, tz.zone)}
                </div>
              </div>

              {/* Date Display */}
              <div className="text-center text-gray-400 text-sm font-mono">
                {formatDate(time, tz.zone)}
              </div>
            </div>
          ))}
        </div>

        {/* Current User Time */}
        <div className="bg-gradient-to-r from-purple-600 to-cyan-600 rounded-3xl p-1 mb-8">
          <div className="bg-slate-900 rounded-3xl p-8 text-center">
            <p className="text-gray-400 text-sm mb-2">YOUR LOCAL TIME</p>
            <div className="font-mono text-5xl font-bold text-transparent bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text mb-3">
              {time.toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
                hour12: true,
              })}
            </div>
            <p className="text-gray-400">
              {time.toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </p>
          </div>
        </div>

        {/* Time Zone Info */}
        <div className="bg-slate-800 bg-opacity-50 rounded-2xl p-6 border border-purple-500 border-opacity-20">
          <h3 className="text-lg font-bold text-cyan-300 mb-3">Time Zone Reference</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            {timeZones.map((tz, index) => (
              <div key={index} className="text-gray-300">
                <span className="text-purple-400 font-semibold">{tz.name}</span>
                <br />
                <span className="text-gray-500 text-xs">{tz.zone}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}