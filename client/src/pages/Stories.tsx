import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import SuccessStoryCard from "@/components/SuccessStoryCard";
import { TrendingUp, Users, Award, Filter, Loader2 } from "lucide-react";
import storyImage from "@assets/generated_images/Success_story_portrait_64277e5d.png";
import type { SuccessStory } from "@shared/schema";

export default function Stories() {
  const [selectedFilter, setSelectedFilter] = useState<string>("all");

  const { data: successStories = [], isLoading, error } = useQuery<SuccessStory[]>({
    queryKey: ["/api/stories"],
  });

  // Format stories with default image if none provided
  const formattedStories = successStories.map(story => ({
    ...story,
    image: story.image || storyImage,
  }));

  // Get unique industries from stories
  const industries = ["all", ...Array.from(new Set(successStories.map(story => story.industry)))];

  const filteredStories = selectedFilter === "all" 
    ? formattedStories 
    : formattedStories.filter(story => story.industry === selectedFilter);

  const stats = {
    totalGraduates: 500,
    placementRate: 95,
    averagePackage: 18,
    topPackage: 45
  };

  if (error) {
    return (
      <div className="min-h-screen bg-background py-8" data-testid="page-stories">
        <div className="container mx-auto px-4">
          <div className="text-center py-16">
            <h1 className="text-2xl font-bold mb-4">Error Loading Stories</h1>
            <p className="text-muted-foreground">Please try again later.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-8" data-testid="page-stories">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6" data-testid="text-stories-title">
            Success Stories
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto" data-testid="text-stories-subtitle">
            Discover how our alumni have transformed their careers with guidance from the Career and Guidance Club. 
            Their journeys inspire and show what's possible with the right mentorship and determination.
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <Card className="text-center hover-elevate transition-all duration-300" data-testid="stat-graduates">
            <CardContent className="p-6">
              <TrendingUp className="h-8 w-8 text-primary mx-auto mb-2" />
              <h3 className="text-3xl font-bold text-primary">{stats.totalGraduates}+</h3>
              <p className="text-muted-foreground">Successful Graduates</p>
            </CardContent>
          </Card>

          <Card className="text-center hover-elevate transition-all duration-300" data-testid="stat-placement">
            <CardContent className="p-6">
              <Users className="h-8 w-8 text-primary mx-auto mb-2" />
              <h3 className="text-3xl font-bold text-primary">{stats.placementRate}%</h3>
              <p className="text-muted-foreground">Placement Rate</p>
            </CardContent>
          </Card>

          <Card className="text-center hover-elevate transition-all duration-300" data-testid="stat-average-package">
            <CardContent className="p-6">
              <Award className="h-8 w-8 text-primary mx-auto mb-2" />
              <h3 className="text-3xl font-bold text-primary">{stats.averagePackage} LPA</h3>
              <p className="text-muted-foreground">Average Package</p>
            </CardContent>
          </Card>

          <Card className="text-center hover-elevate transition-all duration-300" data-testid="stat-highest-package">
            <CardContent className="p-6">
              <TrendingUp className="h-8 w-8 text-primary mx-auto mb-2" />
              <h3 className="text-3xl font-bold text-primary">{stats.topPackage} LPA</h3>
              <p className="text-muted-foreground">Highest Package</p>
            </CardContent>
          </Card>
        </div>

        {isLoading ? (
          <div className="flex justify-center items-center py-16">
            <Loader2 className="h-8 w-8 animate-spin" />
            <span className="ml-2">Loading success stories...</span>
          </div>
        ) : (
          <>
            {/* Filter Section */}
            <Card className="mb-8" data-testid="card-filters">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Filter className="h-5 w-5" />
                  <span>Filter by Industry</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {industries.map((industry) => (
                    <Button
                      key={industry}
                      variant={selectedFilter === industry ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedFilter(industry)}
                      data-testid={`button-filter-${industry.toLowerCase()}`}
                    >
                      {industry === "all" ? "All Industries" : industry}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Results Count */}
            <div className="mb-6" data-testid="section-results">
              <p className="text-muted-foreground">
                Showing {filteredStories.length} {filteredStories.length === 1 ? 'story' : 'stories'}
                {selectedFilter !== "all" && ` in ${selectedFilter}`}
              </p>
            </div>

            {/* Success Stories Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12" data-testid="grid-stories">
              {filteredStories.map((story) => (
                <SuccessStoryCard key={story.id} {...story} />
              ))}
            </div>

            {/* No Stories Message */}
            {filteredStories.length === 0 && !isLoading && (
              <div className="text-center py-16" data-testid="message-no-stories">
                <Award className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">No stories found</h3>
                <p className="text-muted-foreground">
                  {selectedFilter === "all" 
                    ? "No success stories are currently available." 
                    : "No success stories match the selected industry filter. Try selecting a different category."
                  }
                </p>
              </div>
            )}
          </>
        )}

        {/* Call to Action */}
        <Card className="bg-primary text-primary-foreground" data-testid="section-cta">
          <CardContent className="p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">Your Success Story Awaits</h3>
            <p className="text-primary-foreground/90 mb-6 max-w-2xl mx-auto">
              Join the Career and Guidance Club today and start your journey towards a successful career. 
              With our guidance and your determination, you could be our next success story.
            </p>
            <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex justify-center">
              <Button 
                size="lg" 
                variant="secondary"
                className="text-lg px-8 py-4"
                data-testid="button-join-club"
              >
                Join Our Club
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="text-lg px-8 py-4 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                data-testid="button-get-mentorship"
              >
                Get Mentorship
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}