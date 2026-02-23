'use client';

import { useState } from 'react';

interface Event {
  id: number;
  dateLabel: string;
  time: string;
  title: string;
  description: string;
  bgGradient: string;
  accentColor: string;
  icon: string;
}

const events: Event[] = [
  {
    id: 1,
    dateLabel: 'TODAY',
    time: '17:00',
    title: 'Bergen International Film Festival',
    description: 'Films from all over the world gather at film enthusiasts for unique moments at the Bergen International Film Festival.',
    bgGradient: 'from-blue-600 to-blue-700',
    accentColor: 'text-blue-600',
    icon: '🎬',
  },
  {
    id: 2,
    dateLabel: '22 - 31 OCT',
    time: '10:00',
    title: 'Wool week',
    description: 'ULVBERA 2021 will be held for the eighth time in the period 22 - 31 October 2021, and will take place in the entire Bergen region.',
    bgGradient: 'from-purple-600 to-purple-700',
    accentColor: 'text-purple-600',
    icon: '🧵',
  },
  {
    id: 3,
    dateLabel: '22 - 31 OCT',
    time: '19:00',
    title: 'Light park at Bergenhus Fortress',
    description: 'LUMAGICA - a magical experience for young and old at Bergenhus Fortress, 12 November to 19 December 2021.',
    bgGradient: 'from-amber-500 to-orange-600',
    accentColor: 'text-orange-600',
    icon: '✨',
  },
  {
    id: 4,
    dateLabel: '13 - 31 DEC',
    time: '10:00',
    title: 'Gingerbread City 2021',
    description: 'The world\'s largest Gingerbread Town can be found in the Xhibition shopping center, right in the center of Bergen.',
    bgGradient: 'from-emerald-600 to-green-700',
    accentColor: 'text-green-600',
    icon: '🍪',
  },
];

export default function Events() {
  const [addedEvents, setAddedEvents] = useState<number[]>([]);

  const handleAddToCalendar = (eventId: number, eventTitle: string) => {
    setAddedEvents((prev) => {
      if (prev.includes(eventId)) {
        return prev.filter((id) => id !== eventId);
      }
      return [...prev, eventId];
    });

    const message = addedEvents.includes(eventId) 
      ? `Removed from calendar`
      : `Added "${eventTitle}" to calendar`;
    
    // Feedback visual
    const btn = event?.currentTarget as HTMLButtonElement;
    if (btn) {
      btn.classList.add('scale-110');
      setTimeout(() => btn.classList.remove('scale-110'), 200);
    }
  };

  return (
    <section className="relative w-full min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-24 px-6 overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="relative max-w-6xl mx-auto z-10">
        {/* Section Header */}
        <div className="mb-20 text-center">
          <div className="inline-block mb-4">
            <span className="px-4 py-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30 rounded-full text-sm font-semibold text-blue-300 backdrop-blur-sm">
              Upcoming Events
            </span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-white via-blue-200 to-white bg-clip-text text-transparent">
            Events
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Discover amazing experiences and cultural events happening near you. Mark your calendar and don't miss out.
          </p>
        </div>

        {/* Events Grid */}
        <div className="grid gap-6 md:gap-8">
          {events.map((event, index) => (
            <div
              key={event.id}
              className="group relative bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl border border-slate-700/50 overflow-hidden hover:border-slate-600 transition-all duration-500 hover:shadow-2xl hover:shadow-slate-950/50"
              style={{
                animationDelay: `${index * 100}ms`,
              }}
            >
              {/* Gradient overlay on hover */}
              <div className={`absolute inset-0 bg-gradient-to-r ${event.bgGradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>

              <div className="relative flex flex-col md:flex-row items-stretch gap-0">
                {/* Left Block - Date & Time */}
                <div
                  className={`flex flex-col items-center justify-center py-8 md:py-6 px-8 md:px-6 w-full md:w-32 flex-shrink-0 bg-gradient-to-br ${event.bgGradient} relative overflow-hidden group/date`}
                >
                  {/* Animated background element */}
                  <div className="absolute inset-0 bg-white opacity-0 group-hover/date:opacity-10 transition-opacity duration-500"></div>
                  
                  <div className="relative z-10">
                    <p className="text-xs font-bold tracking-widest text-white/90 uppercase mb-3">
                      {event.dateLabel}
                    </p>
                    <p className="text-3xl md:text-2xl font-black text-white tabular-nums">
                      {event.time}
                    </p>
                  </div>
                </div>

                {/* Center Block - Content */}
                <div className="flex-1 py-6 md:py-6 px-6 md:px-8 flex flex-col justify-center bg-slate-800/50">
                  <div className="flex items-start gap-3 mb-3">
                    <span className="text-2xl flex-shrink-0">{event.icon}</span>
                    <h3 className="text-xl md:text-lg font-bold text-white leading-tight group-hover:text-blue-300 transition-colors duration-300">
                      {event.title}
                    </h3>
                  </div>
                  <p className="text-slate-400 text-sm leading-relaxed line-clamp-2 group-hover:text-slate-300 transition-colors duration-300">
                    {event.description}
                  </p>
                </div>

                {/* Right Block - Action */}
                <div className="flex items-center justify-center py-6 px-6 md:px-8 flex-shrink-0">
                  <button
                    onClick={(e) => handleAddToCalendar(event.id, event.title)}
                    className={`relative px-4 md:px-3 py-3 rounded-xl font-semibold text-sm transition-all duration-300 transform hover:scale-105 active:scale-100 flex items-center gap-2 whitespace-nowrap group/btn ${
                      addedEvents.includes(event.id)
                        ? `bg-gradient-to-r ${event.bgGradient} text-white shadow-lg`
                        : 'bg-slate-700/50 hover:bg-slate-600 text-slate-300 hover:text-white border border-slate-600/50 hover:border-slate-500'
                    }`}
                    aria-label={`Add ${event.title} to calendar`}
                  >
                    <span className="text-lg transition-transform duration-300 group-hover/btn:rotate-90">
                      {addedEvents.includes(event.id) ? '✓' : '+'}
                    </span>
                    <span className="hidden md:inline text-xs">
                      {addedEvents.includes(event.id) ? 'Added' : 'Add'}
                    </span>
                  </button>
                </div>
              </div>

              {/* Bottom accent line */}
              <div className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r ${event.bgGradient} scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`}></div>
            </div>
          ))}
        </div>

        {/* Footer Message */}
        <div className="mt-16 text-center">
          <p className="text-slate-400 text-sm">
            {addedEvents.length > 0 ? (
              <span className="text-blue-400">
                You have {addedEvents.length} event{addedEvents.length !== 1 ? 's' : ''} added to your calendar ✓
              </span>
            ) : (
              'Add events to your calendar to stay updated'
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
