import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import GalleryGrid from "@/components/GalleryGrid";
import { Camera, Filter } from "lucide-react";
import galleryImage from "@assets/generated_images/Career_fair_gallery_image_9a878381.png";

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  // Mock gallery data //todo: remove mock functionality
  const galleryImages = [
    {
      id: "1",
      src: galleryImage,
      alt: "Career Fair 2024",
      title: "Annual Career Fair",
      event: "Career Fair 2024",
      date: "Feb 15, 2024",
      category: "Career Fair"
    },
    {
      id: "2",
      src: galleryImage,
      alt: "Workshop Session",
      title: "Resume Building Workshop",
      event: "Professional Development",
      date: "Jan 20, 2024",
      category: "Workshop"
    },
    {
      id: "3",
      src: galleryImage,
      alt: "Guest Lecture",
      title: "Industry Expert Talk",
      event: "Leadership Series",
      date: "Dec 10, 2023",
      category: "Guest Lecture"
    },
    {
      id: "4",
      src: galleryImage,
      alt: "Team Building",
      title: "Club Team Building",
      event: "Internal Event",
      date: "Nov 25, 2023",
      category: "Team Building"
    },
    {
      id: "5",
      src: galleryImage,
      alt: "Networking Event",
      title: "Alumni Meet & Greet",
      event: "Networking Session",
      date: "Oct 18, 2023",
      category: "Networking"
    },
    {
      id: "6",
      src: galleryImage,
      alt: "Award Ceremony",
      title: "Excellence Awards 2023",
      event: "Annual Awards",
      date: "Sep 30, 2023",
      category: "Awards"
    },
    {
      id: "7",
      src: galleryImage,
      alt: "Technical Workshop",
      title: "AI/ML Workshop",
      event: "Tech Series",
      date: "Sep 15, 2023",
      category: "Workshop"
    },
    {
      id: "8",
      src: galleryImage,
      alt: "Panel Discussion",
      title: "Future of Work Panel",
      event: "Discussion Forum",
      date: "Aug 22, 2023",
      category: "Panel Discussion"
    },
    {
      id: "9",
      src: galleryImage,
      alt: "Orientation Program",
      title: "New Member Orientation",
      event: "Club Orientation",
      date: "Aug 5, 2023",
      category: "Orientation"
    },
    {
      id: "10",
      src: galleryImage,
      alt: "Mock Interview",
      title: "Mock Interview Session",
      event: "Interview Prep",
      date: "Jul 28, 2023",
      category: "Interview Prep"
    },
    {
      id: "11",
      src: galleryImage,
      alt: "Startup Pitch",
      title: "Startup Pitch Competition",
      event: "Entrepreneurship Event",
      date: "Jul 10, 2023",
      category: "Competition"
    },
    {
      id: "12",
      src: galleryImage,
      alt: "Graduation Celebration",
      title: "Successful Graduates Celebration",
      event: "Graduation Event",
      date: "Jun 15, 2023",
      category: "Celebration"
    }
  ];

  const categories = ["all", "Career Fair", "Workshop", "Guest Lecture", "Networking", "Team Building", "Awards", "Panel Discussion", "Competition", "Celebration"];

  const filteredImages = selectedCategory === "all" 
    ? galleryImages 
    : galleryImages.filter(image => image.category === selectedCategory);

  return (
    <div className="min-h-screen bg-background py-8" data-testid="page-gallery">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6" data-testid="text-gallery-title">
            Event Gallery
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto" data-testid="text-gallery-subtitle">
            Explore the vibrant moments from our events and activities. From career fairs to workshops, 
            see how our club brings together students and professionals for meaningful connections.
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-primary/5 rounded-lg p-6 text-center" data-testid="stat-total-photos">
            <Camera className="h-8 w-8 text-primary mx-auto mb-2" />
            <h3 className="text-2xl font-bold text-primary">{galleryImages.length}</h3>
            <p className="text-muted-foreground">Total Photos</p>
          </div>
          <div className="bg-primary/5 rounded-lg p-6 text-center" data-testid="stat-events-covered">
            <h3 className="text-2xl font-bold text-primary">15+</h3>
            <p className="text-muted-foreground">Events Covered</p>
          </div>
          <div className="bg-primary/5 rounded-lg p-6 text-center" data-testid="stat-academic-year">
            <h3 className="text-2xl font-bold text-primary">2023-24</h3>
            <p className="text-muted-foreground">Academic Year</p>
          </div>
          <div className="bg-primary/5 rounded-lg p-6 text-center" data-testid="stat-memories">
            <h3 className="text-2xl font-bold text-primary">∞</h3>
            <p className="text-muted-foreground">Memories Created</p>
          </div>
        </div>

        {/* Filter Section */}
        <div className="mb-8" data-testid="section-filters">
          <div className="flex items-center space-x-2 mb-4">
            <Filter className="h-5 w-5 text-muted-foreground" />
            <h3 className="text-lg font-semibold">Filter by Category</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                data-testid={`button-filter-${category.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {category === "all" ? "All Photos" : category}
              </Button>
            ))}
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6" data-testid="section-results">
          <p className="text-muted-foreground">
            Showing {filteredImages.length} {filteredImages.length === 1 ? 'photo' : 'photos'}
            {selectedCategory !== "all" && ` in ${selectedCategory}`}
          </p>
        </div>

        {/* Gallery Grid */}
        <GalleryGrid images={filteredImages} />

        {/* No Images Message */}
        {filteredImages.length === 0 && (
          <div className="text-center py-16" data-testid="message-no-images">
            <Camera className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">No photos found</h3>
            <p className="text-muted-foreground">
              No photos match the selected category. Try selecting a different filter.
            </p>
          </div>
        )}

        {/* Call to Action */}
        <div className="text-center mt-16 bg-primary/5 rounded-lg p-8" data-testid="section-cta">
          <h3 className="text-2xl font-bold mb-4">Want to be part of our next event?</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Join our upcoming events and be featured in our gallery. Every event is an opportunity 
            to learn, network, and create memories that last a lifetime.
          </p>
          <div className="space-x-4">
            <Button size="lg" data-testid="button-view-events">
              View Upcoming Events
            </Button>
            <Button variant="outline" size="lg" data-testid="button-join-club">
              Join Our Club
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}