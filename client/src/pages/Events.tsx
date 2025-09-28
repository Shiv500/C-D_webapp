import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import EventCard from "@/components/EventCard";
import { Calendar, Filter } from "lucide-react";
import eventThumbnail from "@assets/generated_images/Event_workshop_thumbnail_9ec225a1.png";

export default function Events() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  // Mock events data //todo: remove mock functionality
  const events = [
    {
      id: "1",
      title: "Career Planning Workshop",
      description: "Learn essential skills for planning your career path with industry experts. This comprehensive workshop covers resume building, interview preparation, and networking strategies.",
      date: "March 15, 2024",
      time: "2:00 PM",
      location: "Main Auditorium, NIT AP",
      capacity: 100,
      registered: 67,
      thumbnail: eventThumbnail,
      category: "Workshop"
    },
    {
      id: "2",
      title: "Tech Industry Networking Meet",
      description: "Connect with professionals from leading tech companies. An excellent opportunity to build your professional network and learn about industry trends.",
      date: "March 22, 2024",
      time: "6:00 PM",
      location: "Conference Hall, NIT AP",
      capacity: 80,
      registered: 45,
      thumbnail: eventThumbnail,
      category: "Networking"
    },
    {
      id: "3",
      title: "Mock Interview Session",
      description: "Practice your interview skills with experienced professionals. Get personalized feedback and tips to ace your next interview.",
      date: "March 28, 2024",
      time: "10:00 AM",
      location: "Seminar Room 1, NIT AP",
      capacity: 50,
      registered: 38,
      thumbnail: eventThumbnail,
      category: "Interview Prep"
    },
    {
      id: "4",
      title: "Entrepreneurship Summit",
      description: "Discover the world of entrepreneurship with successful startup founders and investors. Learn about building your own venture.",
      date: "April 5, 2024",
      time: "9:00 AM",
      location: "Innovation Center, NIT AP",
      capacity: 150,
      registered: 92,
      thumbnail: eventThumbnail,
      category: "Entrepreneurship"
    },
    {
      id: "5",
      title: "Finance Career Guidance",
      description: "Explore opportunities in the finance sector including banking, investment, and fintech. Meet professionals from top financial institutions.",
      date: "April 12, 2024",
      time: "3:00 PM",
      location: "Lecture Hall 2, NIT AP",
      capacity: 75,
      registered: 28,
      thumbnail: eventThumbnail,
      category: "Finance"
    },
    {
      id: "6",
      title: "Research & Academia Panel",
      description: "Learn about pursuing higher studies and research opportunities. Panel discussion with PhD scholars and professors.",
      date: "April 18, 2024",
      time: "11:00 AM",
      location: "Research Center, NIT AP",
      capacity: 60,
      registered: 60,
      thumbnail: eventThumbnail,
      category: "Academia"
    }
  ];

  const categories = ["all", "Workshop", "Networking", "Interview Prep", "Entrepreneurship", "Finance", "Academia"];

  const filteredEvents = selectedCategory === "all" 
    ? events 
    : events.filter(event => event.category === selectedCategory);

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
          {filteredEvents.map((event) => (
            <EventCard key={event.id} {...event} />
          ))}
        </div>

        {/* No Events Message */}
        {filteredEvents.length === 0 && (
          <div className="text-center py-16" data-testid="message-no-events">
            <Calendar className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">No events found</h3>
            <p className="text-muted-foreground">
              No events match the selected category. Try selecting a different filter.
            </p>
          </div>
        )}

        {/* Upcoming Events Stats */}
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
      </div>
    </div>
  );
}