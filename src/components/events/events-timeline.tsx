"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin } from "lucide-react";

interface Event {
  id: string;
  name: string;
  type: string;
  date: string;
  venue: string | null;
}

interface EventsTimelineProps {
  events: Event[];
  totalGuests: number;
}

export function EventsTimeline({ events, totalGuests }: EventsTimelineProps) {
  const today = new Date();

  if (events.length === 0) return null;

  // Sort events by date (and time if available) - closest to today first
  const sortedEvents = [...events].sort((a, b) => {
    const dateA = new Date(a.date).getTime();
    const dateB = new Date(b.date).getTime();
    return dateA - dateB;
  });

  const lastEvent = sortedEvents[sortedEvents.length - 1];
  const lastEventDate = new Date(lastEvent.date);

  // Calculate total days from today to last event (for milestone markers only)
  const daysUntilLast = Math.max(
    30,
    Math.ceil((lastEventDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
  );

  // Evenly distribute event markers across timeline regardless of actual dates
  // Position is purely based on chronological order, not date accuracy
  // This prevents cramming when multiple events are close together
  const eventCount = sortedEvents.length;
  const usableSpace = 100; // Use full timeline width
  const spacing = eventCount > 1 ? usableSpace / (eventCount + 1) : usableSpace / 2;

  const eventPositions = sortedEvents.map((event, index) => {
    const eventDate = new Date(event.date);
    const daysFromToday = Math.ceil(
      (eventDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
    );

    // Calculate evenly-spaced position based on order
    const position = spacing * (index + 1);

    return {
      event,
      index,
      position: Math.min(position, usableSpace),
      daysFromToday
    };
  });

  return (
    <div className="space-y-4">
      {/* First Event Banner */}
      <Card className="bg-gradient-to-r from-pink-50 to-purple-100 dark:from-pink-950 dark:to-purple-900 border-pink-200 dark:border-pink-800">
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-full bg-gradient-to-br from-pink-500 to-purple-500 flex items-center justify-center shadow-lg">
                <Calendar className="h-6 w-6 text-white" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Next Event</div>
                <div className="text-xl font-semibold">{sortedEvents[0].name}</div>
                <div className="text-sm text-muted-foreground">
                  {new Date(sortedEvents[0].date).toLocaleDateString("en-US", {
                    weekday: "long",
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </div>
              </div>
            </div>
            {eventPositions[0].daysFromToday > 0 && (
              <Badge variant="secondary" className="text-lg px-4 py-2">
                {eventPositions[0].daysFromToday} days away
              </Badge>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Visual Timeline */}
      <Card className="overflow-visible">
        <CardContent className="pt-6">
          <div className="space-y-3">
            {/* Event Stats */}
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Event Timeline</span>
              <span className="text-sm text-muted-foreground">
                {events.length} event{events.length !== 1 ? "s" : ""} • {totalGuests} total guests
              </span>
            </div>

            {/* Timeline Visualization */}
            <div className="mt-6 pt-4 border-t">
              <div className="relative pb-4 flex items-center" style={{ height: "60px" }}>
                {/* Timeline bar - centered */}
                <div className="absolute left-0 right-0 h-2 bg-gradient-to-r from-pink-300 via-purple-300 to-pink-500 rounded-full"
                     style={{ top: "50%", transform: "translateY(-50%)", zIndex: 1 }} />

                {/* TODAY marker - only dot centered */}
                <div className="absolute" style={{ left: "0%", top: "50%", zIndex: 3 }}>
                  <div className="flex flex-col items-center -ml-2">
                    <div className="h-4 w-4 rounded-full bg-blue-500 border-2 border-white shadow-lg" style={{ transform: "translateY(-50%)" }} />
                    <div className="text-xs font-semibold text-blue-600 whitespace-nowrap">
                      TODAY
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {today.toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                      })}
                    </div>
                  </div>
                </div>

                {/* Event markers - evenly spaced by order */}
                {eventPositions.map(({ event, index, position, daysFromToday }) => {
                  const eventDate = new Date(event.date);

                  return (
                    <div
                      key={event.id}
                      className="absolute group"
                      style={{ left: `${position}%`, top: "50%", transform: "translateY(-50%)", zIndex: 30 }}
                    >
                      <div className="flex flex-col items-center -ml-2.5">
                        {/* Days away tooltip - shown on hover above marker */}
                        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-[100]">
                          <div className="whitespace-nowrap px-2 py-1 rounded text-xs text-white shadow-lg bg-blue-600">
                            {daysFromToday > 0 ? `${daysFromToday} days away` : "Today"}
                          </div>
                        </div>

                        {/* Numbered marker */}
                        <div
                          className="h-5 w-5 rounded-full border-2 border-white shadow-lg flex items-center justify-center cursor-pointer hover:scale-125 transition-transform bg-gradient-to-br from-pink-500 to-purple-500"
                        >
                          <span className="text-xs text-white font-bold">{index + 1}</span>
                        </div>

                        {/* Tooltip with full details - shown on hover below marker */}
                        <div className="absolute top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-[100]">
                          <div className="whitespace-nowrap px-3 py-2 rounded-lg text-xs text-white shadow-xl bg-gradient-to-br from-pink-500 to-purple-500 border border-white/20">
                            <div className="font-semibold">{event.name}</div>
                            <div className="text-xs opacity-90 mt-1">
                              {eventDate.toLocaleDateString("en-US", {
                                weekday: "short",
                                month: "short",
                                day: "numeric",
                              })}
                            </div>
                            {event.venue && (
                              <div className="text-xs opacity-90 flex items-center gap-1 mt-1">
                                <MapPin className="h-2 w-2" />
                                {event.venue}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}

              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
