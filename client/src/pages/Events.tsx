import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import EventCard from "@/components/EventCard";
import { Calendar, Filter, Loader2 } from "lucide-react";
import eventThumbnail from "@assets/generated_images/Event_workshop_thumbnail_9ec225a1.png";
import type { Event } from "@shared/schema";

export default function Events() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const { data: events = [], isLoading, error } = useQuery<Event[]>({
    queryKey: ["/api/events"],
  });

  // Get unique categories from events
  const categories = ["all", ...Array.from(new Set(events.map(event => event.category)))];

  const filteredEvents = selectedCategory === "all" 
    ? events 
    : events.filter(event => event.category === selectedCategory);

  // Format events for EventCard component
  const formattedEvents = filteredEvents.map(event => ({
    ...event,
    thumbnail: event.thumbnail || eventThumbnail,
  }));

  if (error) {
    return (
      <div className="min-h-screen bg-background py-8" data-testid="page-events">
        <div className="container mx-auto px-4">
          <div className="text-center py-16">
            <h1 className="text-2xl font-bold mb-4">Error Loading Events</h1>
            <p className="text-muted-foreground">Please try again later.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-8" data-testid="page-events">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6" data-testid="text-events-title">
            Upcoming Events
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto" data-testid="text-events-subtitle">
            Join our exciting events designed to boost your career prospects and professional development. 
            From workshops to networking sessions, we have something for everyone.
          </p>
        </div>

        {isLoading ? (
          <div className="flex justify-center items-center py-16">
            <Loader2 className="h-8 w-8 animate-spin" />
            <span className="ml-2">Loading events...</span>
          </div>
        ) : (
          <>
            {/* Filters */}
            <Card className="mb-8" data-testid="card-filters">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Filter className="h-5 w-5" />
                  <span>Filter Events</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <Button
                      key={category}
                      variant={selectedCategory === category ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedCategory(category)}
                      data-testid={`button-filter-${category.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {category === "all" ? "All Events" : category}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Events Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" data-testid="grid-events">
              {formattedEvents.map((event) => (
                <EventCard key={event.id} {...event} />
              ))}
            </div>

            {/* No Events Message */}
            {formattedEvents.length === 0 && !isLoading && (
              <div className="text-center py-16" data-testid="message-no-events">
                <Calendar className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">No events found</h3>
                <p className="text-muted-foreground">
                  {selectedCategory === "all" 
                    ? "No events are currently scheduled." 
                    : "No events match the selected category. Try selecting a different filter."
                  }
                </p>
              </div>
            )}

            {/* Upcoming Events Stats */}
            {events.length > 0 && (
              <Card className="mt-12" data-testid="card-stats">
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                    <div>
                      <h3 className="text-2xl font-bold text-primary" data-testid="text-total-events">
                        {events.length}
                      </h3>
                      <p className="text-muted-foreground">Upcoming Events</p>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-primary" data-testid="text-total-registrations">
                        {events.reduce((sum, event) => sum + event.registered, 0)}
                      </h3>
                      <p className="text-muted-foreground">Total Registrations</p>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-primary" data-testid="text-available-spots">
                        {events.reduce((sum, event) => sum + (event.capacity - event.registered), 0)}
                      </h3>
                      <p className="text-muted-foreground">Available Spots</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </>
        )}
      </div>
    </div>
  );
}