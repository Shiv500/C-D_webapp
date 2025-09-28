import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import SuccessStoryCard from "@/components/SuccessStoryCard";
import { TrendingUp, Users, Award, Filter } from "lucide-react";
import storyImage from "@assets/generated_images/Success_story_portrait_64277e5d.png";

export default function Stories() {
  const [selectedFilter, setSelectedFilter] = useState<string>("all");

  // Mock success stories data //todo: remove mock functionality
  const successStories = [
    {
      id: "1",
      name: "Priya Sharma",
      currentRole: "Software Engineer",
      company: "Google",
      graduationYear: "2022",
      branch: "Computer Science",
      story: "During my time at NIT AP, the Career and Guidance Club helped me identify my passion for technology and provided mentorship that was crucial for my success. Through their workshops and networking events, I was able to secure internships that eventually led to my dream job at Google. The career assessment quiz opened my eyes to opportunities I never considered before.",
      image: storyImage,
      achievement: "Secured a position at Google within 6 months of graduation with a package of 45 LPA",
      industry: "Technology"
    },
    {
      id: "2",
      name: "Rajesh Kumar",
      currentRole: "Investment Banker",
      company: "Goldman Sachs",
      graduationYear: "2021",
      branch: "Mechanical Engineering",
      story: "I never thought someone from mechanical engineering could break into finance, but the Career Club's guidance changed everything. They connected me with alumni working in finance and helped me prepare for the competitive recruitment process. The mock interviews and networking sessions were game-changers.",
      image: storyImage,
      achievement: "Transitioned from engineering to finance and now works at a top investment bank",
      industry: "Finance"
    },
    {
      id: "3",
      name: "Anita Patel",
      currentRole: "Product Manager",
      company: "Microsoft",
      graduationYear: "2020",
      branch: "Electronics Engineering",
      story: "The club taught me that engineering skills can be applied beyond traditional engineering roles. Through their product management workshop series, I discovered my passion for building products that impact millions of users. The mentorship program paired me with a Microsoft PM who guided my career transition.",
      image: storyImage,
      achievement: "Leading product development for Microsoft Teams with over 250M users",
      industry: "Technology"
    },
    {
      id: "4",
      name: "Vikram Singh",
      currentRole: "Founder & CEO",
      company: "EcoTech Solutions",
      graduationYear: "2019",
      branch: "Civil Engineering",
      story: "The entrepreneurship sessions organized by the club inspired me to start my own venture. The club connected me with successful entrepreneurs who became my mentors. Today, my startup focuses on sustainable construction technologies and has received Series A funding of $5M.",
      image: storyImage,
      achievement: "Built a $10M revenue sustainable tech company serving 50+ cities",
      industry: "Entrepreneurship"
    },
    {
      id: "5",
      name: "Meera Reddy",
      currentRole: "Research Scientist",
      company: "MIT",
      graduationYear: "2021",
      branch: "Chemical Engineering",
      story: "The club's research and academia panel opened my eyes to the possibilities in research. They helped me connect with professors and guided me through the graduate school application process. Now I'm pursuing cutting-edge research in renewable energy at one of the world's top institutions.",
      image: storyImage,
      achievement: "Pursuing PhD at MIT with 3 published papers in top-tier journals",
      industry: "Academia"
    },
    {
      id: "6",
      name: "Arjun Gupta",
      currentRole: "Consultant",
      company: "McKinsey & Company",
      graduationYear: "2022",
      branch: "Electrical Engineering",
      story: "The consulting workshops and case study practice sessions were invaluable. The club taught me how to think strategically and communicate effectively - skills that are essential in consulting. The alumni network helped me understand what top consulting firms look for in candidates.",
      image: storyImage,
      achievement: "Youngest consultant in his McKinsey batch, working on Fortune 500 client projects",
      industry: "Consulting"
    }
  ];

  const industries = ["all", "Technology", "Finance", "Entrepreneurship", "Academia", "Consulting"];

  const filteredStories = selectedFilter === "all" 
    ? successStories 
    : successStories.filter(story => story.industry === selectedFilter);

  const stats = {
    totalGraduates: 500,
    placementRate: 95,
    averagePackage: 18,
    topPackage: 45
  };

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
        {filteredStories.length === 0 && (
          <div className="text-center py-16" data-testid="message-no-stories">
            <Award className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">No stories found</h3>
            <p className="text-muted-foreground">
              No success stories match the selected industry filter. Try selecting a different category.
            </p>
          </div>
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