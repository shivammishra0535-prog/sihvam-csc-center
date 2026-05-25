import React, { useState, useEffect } from 'react';
import { Trash2, Plus, Globe, Clock } from 'lucide-react';

const MultiTimezoneClock = () => {
  const [timezones, setTimezones] = useState([
    { id: 1, name: 'New York', timezone: 'America/New_York', color: '#3B82F6' },
    { id: 2, name: 'London', timezone: 'Europe/London', color: '#EF4444' },
    { id: 3, name: 'Tokyo', timezone: 'Asia/Tokyo', color: '#10B981' },
    { id: 4, name: 'Sydney', timezone: 'Australia/Sydney', color: '#F59E0B' },
  ]);
  
  const [times, setTimes] = useState({});
  const [newTimezoneName, setNewTimezoneName] = useState('');
  const [newTimezoneValue, setNewTimezoneValue] = useState('UTC');
  const [showAddForm, setShowAddForm] = useState(false);

  // List of available timezones
  const availableTimezones = [
    { value: 'UTC', label: 'UTC' },
    { value: 'America/New_York', label: 'New York (EST/EDT)' },
    { value: 'America/Chicago', label: 'Chicago (CST/CDT)' },
    { value: 'America/Denver', label: 'Denver (MST/MDT)' },
    { value: 'America/Los_Angeles', label: 'Los Angeles (PST/PDT)' },
    { value: 'America/Anchorage', label: 'Anchorage (AKST/AKDT)' },
    { value: 'Pacific/Honolulu', label: 'Honolulu (HST)' },
    { value: 'Europe/London', label: 'London (GMT/BST)' },
    { value: 'Europe/Paris', label: 'Paris (CET/CEST)' },
    { value: 'Europe/Berlin', label: 'Berlin (CET/CEST)' },
    { value: 'Europe/Moscow', label: 'Moscow (MSK)' },
    { value: 'Asia/Dubai', label: 'Dubai (GST)' },
    { value: 'Asia/Kolkata', label: 'India (IST)' },
    { value: 'Asia/Bangkok', label: 'Bangkok (ICT)' },
    { value: 'Asia/Hong_Kong', label: 'Hong Kong (HKT)' },
    { value: 'Asia/Shanghai', label: 'Shanghai (CST)' },
    { value: 'Asia/Tokyo', label: 'Tokyo (JST)' },
    { value: 'Asia/Seoul', label: 'Seoul (KST)' },
    { value: 'Australia/Sydney', label: 'Sydney (AEDT/AEST)' },
    { value: 'Australia/Melbourne', label: 'Melbourne (AEDT/AEST)' },
    { value: 'Pacific/Auckland', label: 'Auckland (NZDT/NZST)' },
    { value: 'Africa/Cairo', label: 'Cairo (EET)' },
    { value: 'Africa/Johannesburg', label: 'Johannesburg (SAST)' },
    { value: 'America/Toronto', label: 'Toronto (EST/EDT)' },
    { value: 'America/Mexico_City', label: 'Mexico City (CST/CDT)' },
    { value: 'America/Buenos_Aires', label: 'Buenos Aires (ART)' },
    { value: 'America/Sao_Paulo', label: 'São Paulo (BRT)' },
  ];

  // Update time for all timezones
  useEffect(() => {
    const updateTimes = () => {
      const newTimes = {};
      timezones.forEach(tz => {
        const now = new Date();
        const formatter = new Intl.DateTimeFormat('en-US', {
          timeZone: tz.timezone,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        });
        newTimes[tz.id] = formatter.format(now);
      });
      setTimes(newTimes);
    };

    updateTimes();
    const interval = setInterval(updateTimes, 1000);
    return () => clearInterval(interval);
  }, [timezones]);

  const addTimezone = () => {
    if (newTimezoneName.trim() && newTimezoneValue) {
      const colors = ['#8B5CF6', '#EC4899', '#14B8A6', '#F97316', '#6366F1'];
      const newId = Math.max(...timezones.map(t => t.id), 0) + 1;
      
      setTimezones([
        ...timezones,
        {
          id: newId,
          name: newTimezoneName,
          timezone: newTimezoneValue,
          color: colors[timezones.length % colors.length],
        },
      ]);
      
      setNewTimezoneName('');
      setNewTimezoneValue('UTC');
      setShowAddForm(false);
    }
  };

  const removeTimezone = (id) => {
    if (timezones.length > 1) {
      setTimezones(timezones.filter(t => t.id !== id));
    }
  };

  const getDateInfo = (timezone) => {
    const date = new Date();
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: timezone,
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
    return formatter.format(date);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Clock className="w-10 h-10 text-blue-400" />
            <h1 className="text-5xl font-bold text-white">World Clock</h1>
            <Globe className="w-10 h-10 text-blue-400" />
          </div>
          <p className="text-blue-200 text-lg">Keep track of time across the globe</p>
        </div>

        {/* Add Timezone Button */}
        <div className="mb-8 flex justify-center">
          {!showAddForm ? (
            <button
              onClick={() => setShowAddForm(true)}
              className="flex items-center gap-2 px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              <Plus className="w-5 h-5" />
              Add Timezone
            </button>
          ) : (
            <div className="bg-slate-800 border border-blue-500 rounded-lg p-6 w-full max-w-md">
              <div className="space-y-4">
                <div>
                  <label className="block text-white text-sm font-medium mb-2">City/Region Name</label>
                  <input
                    type="text"
                    value={newTimezoneName}
                    onChange={(e) => setNewTimezoneName(e.target.value)}
                    placeholder="e.g., Singapore"
                    className="w-full px-4 py-2 bg-slate-700 text-white border border-slate-600 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-white text-sm font-medium mb-2">Timezone</label>
                  <select
                    value={newTimezoneValue}
                    onChange={(e) => setNewTimezoneValue(e.target.value)}
                    className="w-full px-4 py-2 bg-slate-700 text-white border border-slate-600 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
                  >
                    {availableTimezones.map(tz => (
                      <option key={tz.value} value={tz.value}>{tz.label}</option>
                    ))}
                  </select>
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={addTimezone}
                    className="flex-1 px-4 py-2 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg transition-all duration-300"
                  >
                    Add
                  </button>
                  <button
                    onClick={() => setShowAddForm(false)}
                    className="flex-1 px-4 py-2 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-lg transition-all duration-300"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Clock Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {timezones.map(tz => (
            <div
              key={tz.id}
              className="relative group"
            >
              {/* Card */}
              <div
                className="bg-slate-800 border-2 rounded-xl p-8 shadow-2xl transition-all duration-300 hover:shadow-blue-500/30 hover:shadow-2xl"
                style={{
                  borderColor: tz.color,
                  backgroundColor: 'rgba(15, 23, 42, 0.8)',
                }}
              >
                {/* Delete Button */}
                <button
                  onClick={() => removeTimezone(tz.id)}
                  disabled={timezones.length === 1}
                  className="absolute top-4 right-4 p-2 rounded-lg bg-red-500/20 hover:bg-red-500/40 text-red-400 transition-all duration-300 opacity-0 group-hover:opacity-100 disabled:opacity-50 disabled:cursor-not-allowed"
                  title={timezones.length === 1 ? 'Cannot remove last timezone' : 'Remove timezone'}
                >
                  <Trash2 className="w-4 h-4" />
                </button>

                {/* Location Name */}
                <div className="mb-6">
                  <h2 className="text-3xl font-bold text-white mb-1">{tz.name}</h2>
                  <p className="text-slate-400 text-sm font-medium">{tz.timezone}</p>
                </div>

                {/* Digital Time Display */}
                <div className="mb-6 p-6 bg-black/40 rounded-lg border border-slate-700">
                  <div
                    className="text-6xl font-mono font-bold mb-2"
                    style={{ color: tz.color }}
                  >
                    {times[tz.id] || '--:--:--'}
                  </div>
                  <div className="text-slate-400 text-sm font-medium">
                    {getDateInfo(tz.timezone)}
                  </div>
                </div>

                {/* Analog-style info */}
                <div className="flex justify-between text-xs text-slate-400">
                  <span>🕐 24-Hour Format</span>
                  <span>⏱️ Live Update</span>
                </div>
              </div>

              {/* Glow Effect */}
              <div
                className="absolute inset-0 rounded-xl blur-2xl opacity-0 group-hover:opacity-20 transition-all duration-300 pointer-events-none"
                style={{ backgroundColor: tz.color }}
              ></div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {timezones.length === 0 && (
          <div className="text-center py-16">
            <Globe className="w-16 h-16 text-slate-500 mx-auto mb-4" />
            <p className="text-slate-400 text-lg">No timezones added yet. Add one to get started!</p>
          </div>
        )}

        {/* Footer Info */}
        <div className="mt-12 text-center">
          <p className="text-slate-400 text-sm">
            Total timezones: <span className="text-blue-400 font-semibold">{timezones.length}</span>
          </p>
          <p className="text-slate-500 text-xs mt-2">
            ⏰ Clocks update every second | Times displayed in 24-hour format
          </p>
        </div>
      </div>
    </div>
  );
};

export default MultiTimezoneClock;
