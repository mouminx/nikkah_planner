"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, MapPin, Target, PartyPopper } from "lucide-react";

interface Subtask {
  id: string;
  completed: boolean;
}

interface Goal {
  id: string;
  name: string;
  color: string;
  dueDate: string | null;
  subtasks: Subtask[];
}

interface Event {
  id: string;
  name: string;
  type: string;
  date: string;
}

interface TimelineHeaderProps {
  weddingDate: string | null;
  totalSubtasks: number;
  completedSubtasks: number;
  goals: Goal[];
  events?: Event[];
}

export function TimelineHeader({
  weddingDate,
  totalSubtasks,
  completedSubtasks,
  goals,
  events = [],
}: TimelineHeaderProps) {
  const [hoveredGoal, setHoveredGoal] = useState<{ id: string; position: number; color: string } | null>(null);
  const [showEvents, setShowEvents] = useState(false);

  const today = new Date();
  const progressPercent =
    totalSubtasks > 0 ? Math.round((completedSubtasks / totalSubtasks) * 100) : 0;

  // Calculate days until wedding
  const weddingDateObj = weddingDate ? new Date(weddingDate) : null;
  const daysUntilWedding = weddingDateObj
    ? Math.ceil((weddingDateObj.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
    : null;

  // Calculate position of today on timeline (0-100%)
  // If wedding is in the future, show timeline from today to wedding
  // If no wedding date, just show current progress
  const getTimelinePosition = (date: Date | null) => {
    if (!date || !weddingDate) return 0;
    const totalDays = Math.max(daysUntilWedding || 365, 30); // At least 30 days
    const daysSinceStart = Math.ceil((date.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    return Math.max(0, Math.min(100, (daysSinceStart / totalDays) * 100));
  };

  return (
    <div className="space-y-4">
      {/* Wedding Date Banner */}
      {weddingDate && (
        <Card className="bg-gradient-to-r from-pink-50 via-orange-50 to-pink-100 dark:from-pink-950 dark:to-orange-900 border-pink-200 dark:border-pink-800">
          <CardContent className="pt-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-gradient-to-br from-pink-500 to-orange-500 flex items-center justify-center shadow-lg">
                  <Calendar className="h-6 w-6 text-white" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Wedding Date</div>
                  <div className="text-xl font-semibold">
                    {weddingDateObj?.toLocaleDateString("en-US", {
                      weekday: "long",
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </div>
                </div>
              </div>
              {daysUntilWedding !== null && daysUntilWedding > 0 && (
                <Badge variant="secondary" className="text-lg px-4 py-2">
                  {daysUntilWedding} days to go
                </Badge>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Visual Timeline */}
      <Card>
        <CardContent className="pt-6">
          <div className="space-y-3">
            {/* Progress Stats */}
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Overall Progress</span>
              <span className="text-sm text-muted-foreground">
                {completedSubtasks} of {totalSubtasks} tasks complete ({progressPercent}%)
              </span>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-secondary rounded-full h-3">
              <div
                className="bg-gradient-to-r from-pink-500 to-orange-500 rounded-full h-3 transition-all shadow-lg"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            {/* Timeline Visualization */}
            {weddingDate && daysUntilWedding !== null && daysUntilWedding > 0 && (
              <div className="mt-6 pt-4 border-t">
                {/* Events Toggle */}
                {events.length > 0 && (
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-muted-foreground">Timeline View</span>
                    <Button
                      variant={showEvents ? "default" : "outline"}
                      size="sm"
                      onClick={() => setShowEvents(!showEvents)}
                      className={showEvents ? "h-8 bg-gradient-to-r from-pink-500 to-orange-500 hover:from-pink-600 hover:to-orange-600" : "h-8"}
                    >
                      <PartyPopper className="h-3 w-3 mr-2" />
                      {showEvents ? "Events Shown" : "Show Events"}
                    </Button>
                  </div>
                )}
                <div className="relative pb-4 timeline-container" style={{ height: showEvents ? '120px' : '80px' }}>
                  {/* Curved line SVG overlay */}
                  {hoveredGoal && (
                    <svg
                      className="absolute inset-0 w-full pointer-events-none transition-opacity duration-300"
                      style={{ height: '80px', zIndex: 2 }}
                    >
                      <defs>
                        <linearGradient id={`lineGradient-${hoveredGoal.id}`} x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.8" />
                          <stop offset="100%" stopColor={hoveredGoal.color} stopOpacity="0.8" />
                        </linearGradient>
                      </defs>
                      <path
                        d={`M 8,24 Q ${(hoveredGoal.position + 8) / 2},-10 ${hoveredGoal.position},24`}
                        stroke={`url(#lineGradient-${hoveredGoal.id})`}
                        strokeWidth="3"
                        fill="none"
                        strokeDasharray={(hoveredGoal.position - 8) * 2}
                        strokeDashoffset="0"
                        strokeLinecap="round"
                        opacity="0.9"
                        style={{
                          filter: "drop-shadow(0 0 4px rgba(59, 130, 246, 0.3))",
                        }}
                      >
                        <animate
                          attributeName="stroke-dashoffset"
                          from={(hoveredGoal.position - 8) * 2}
                          to="0"
                          dur="0.6s"
                          fill="freeze"
                        />
                      </path>
                    </svg>
                  )}

                  {/* Timeline bar */}
                  <div className="absolute top-6 left-0 right-0 h-2 bg-gradient-to-r from-pink-300 via-orange-300 to-pink-500 rounded-full" style={{ zIndex: 1 }} />

                  {/* TODAY marker */}
                  <div className="absolute top-5" style={{ left: "0%", zIndex: 3 }}>
                    <div className="flex flex-col items-center -ml-2">
                      <div className="h-4 w-4 rounded-full bg-blue-500 border-2 border-white shadow-lg" />
                      <div className="mt-2 text-xs font-semibold text-blue-600 whitespace-nowrap">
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

                  {/* Goal markers */}
                  {(goals || [])
                    .filter((goal) => goal.dueDate)
                    .map((goal) => {
                      const goalDate = new Date(goal.dueDate!);
                      const daysFromToday = Math.ceil(
                        (goalDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
                      );
                      const position = Math.max(
                        0,
                        Math.min(100, (daysFromToday / daysUntilWedding) * 100)
                      );
                      const completedCount = goal.subtasks.filter((s) => s.completed).length;
                      const totalCount = goal.subtasks.length;
                      const percentage =
                        totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
                      const daysUntilGoal = Math.ceil(
                        (goalDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
                      );

                      return (
                        <div
                          key={goal.id}
                          className="absolute top-5 group"
                          style={{ left: `${position}%`, zIndex: 3 }}
                          onMouseEnter={() => {
                            const containerWidth = document.querySelector('.timeline-container')?.clientWidth || 1000;
                            const pixelPosition = (position / 100) * containerWidth;
                            setHoveredGoal({ id: goal.id, position: pixelPosition, color: goal.color });
                          }}
                          onMouseLeave={() => setHoveredGoal(null)}
                        >
                          <div className="flex flex-col items-center -ml-3">
                            <div
                              className="h-5 w-5 rounded-full border-2 border-white shadow-lg flex items-center justify-center cursor-pointer hover:scale-125 transition-transform"
                              style={{ backgroundColor: goal.color }}
                            >
                              <Target className="h-3 w-3 text-white" />
                            </div>
                            <div className="mt-2 text-xs text-muted-foreground">
                              {daysUntilGoal > 0 ? `${daysUntilGoal}d` : "Due"}
                            </div>
                            {/* Tooltip */}
                            <div className="absolute top-10 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                              <div
                                className="whitespace-nowrap px-2 py-1 rounded text-xs text-white shadow-lg"
                                style={{ backgroundColor: goal.color }}
                              >
                                <div className="font-semibold">{goal.name}</div>
                                <div>{percentage}% complete</div>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}

                  {/* Event markers (conditionally rendered) */}
                  {showEvents && (events || [])
                    .filter((event) => {
                      const eventDate = new Date(event.date);
                      const daysFromToday = Math.ceil(
                        (eventDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
                      );
                      // Only show events that are between today and wedding day
                      return daysFromToday > 0 && daysFromToday < daysUntilWedding;
                    })
                    .map((event) => {
                      const eventDate = new Date(event.date);
                      const daysFromToday = Math.ceil(
                        (eventDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
                      );
                      const position = Math.max(
                        0,
                        Math.min(100, (daysFromToday / daysUntilWedding) * 100)
                      );
                      const daysUntilEvent = Math.ceil(
                        (eventDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
                      );

                      return (
                        <div
                          key={event.id}
                          className="absolute group"
                          style={{ left: `${position}%`, top: 0, zIndex: 4 }}
                        >
                          <div className="flex flex-col items-center">
                            {/* Vertical line - half height */}
                            <div className="w-0.5 bg-gradient-to-b from-pink-500 via-orange-400 to-pink-500 absolute top-0 opacity-70 group-hover:opacity-100 transition-opacity"
                                 style={{ left: '50%', transform: 'translateX(-50%)', height: '40px' }} />

                            {/* Diamond icon at the top */}
                            <div className="absolute -top-1 left-1/2 z-10" style={{ transform: 'translateX(-50%)' }}>
                              <div className="h-5 w-5 bg-gradient-to-br from-pink-500 to-orange-500 border-2 border-white shadow-lg cursor-pointer hover:scale-125 transition-transform"
                                   style={{ transform: 'rotate(45deg)' }}>
                                <PartyPopper className="h-2 w-2 text-white absolute top-1/2 left-1/2"
                                             style={{ transform: 'translate(-50%, -50%) rotate(-45deg)' }} />
                              </div>
                            </div>

                            {/* Days label below the line */}
                            <div className="absolute left-1/2 -translate-x-1/2 text-xs text-muted-foreground whitespace-nowrap"
                                 style={{ top: '46px' }}>
                              {daysUntilEvent > 0 ? `${daysUntilEvent}d` : "Today"}
                            </div>

                            {/* Tooltip */}
                            <div className="absolute top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20">
                              <div className="whitespace-nowrap px-3 py-2 rounded-lg text-xs text-white shadow-xl bg-gradient-to-br from-pink-500 to-orange-500 border border-white/20">
                                <div className="font-semibold">{event.name}</div>
                                <div className="text-xs opacity-90">
                                  {eventDate.toLocaleDateString("en-US", {
                                    month: "short",
                                    day: "numeric",
                                    year: "numeric",
                                  })}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}

                  {/* Milestone markers (25%, 50%, 75%) */}
                  {[25, 50, 75].map((percent) => {
                    const days = Math.round((daysUntilWedding * percent) / 100);
                    const date = new Date(today.getTime() + days * 24 * 60 * 60 * 1000);
                    return (
                      <div
                        key={percent}
                        className="absolute top-5"
                        style={{ left: `${percent}%` }}
                      >
                        <div className="flex flex-col items-center -ml-6">
                          <div className="h-3 w-0.5 bg-orange-400" />
                          <div className="mt-2 text-xs text-muted-foreground whitespace-nowrap">
                            {date.toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                            })}
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  {/* WEDDING DAY marker */}
                  <div className="absolute top-5" style={{ right: "0%", zIndex: 3 }}>
                    <div className="flex flex-col items-center -mr-2">
                      <div className="h-6 w-6 rounded-full bg-gradient-to-br from-pink-500 to-orange-500 border-2 border-white shadow-lg flex items-center justify-center">
                        <MapPin className="h-3 w-3 text-white" />
                      </div>
                      <div className="mt-2 text-xs font-semibold text-pink-600 whitespace-nowrap">
                        WEDDING
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {weddingDateObj?.toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
