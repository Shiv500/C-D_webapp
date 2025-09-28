import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Construction, ArrowRight } from "lucide-react";

export default function Opportunities() {
  return (
    <div className="min-h-screen bg-background py-8" data-testid="page-opportunities">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6" data-testid="text-opportunities-title">
            Career Opportunities
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto" data-testid="text-opportunities-subtitle">
            Explore comprehensive information about career paths, industry insights, and professional development opportunities.
          </p>
        </div>

        {/* Under Construction */}
        <Card className="max-w-2xl mx-auto text-center" data-testid="card-under-construction">
          <CardContent className="p-12">
            <Construction className="h-16 w-16 text-muted-foreground mx-auto mb-6" />
            <h2 className="text-2xl font-bold mb-4" data-testid="text-construction-title">
              Coming Soon
            </h2>
            <p className="text-muted-foreground mb-8" data-testid="text-construction-description">
              We're working hard to bring you comprehensive career opportunity information, including:
            </p>
            
            <div className="text-left space-y-3 mb-8">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span>Industry-wise career roadmaps and flow diagrams</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span>Detailed job market analysis and trends</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span>Skill requirements for different career paths</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span>Salary benchmarks and growth projections</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span>Educational pathway recommendations</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span>Company profiles and recruitment insights</span>
              </div>
            </div>

            <p className="text-sm text-muted-foreground mb-6">
              This section will be updated soon with comprehensive career guidance resources.
            </p>

            <div className="space-y-4">
              <Button size="lg" data-testid="button-get-notified">
                Get Notified When Available
              </Button>
              
              <div className="text-sm text-muted-foreground">
                Or explore our other resources in the meantime:
              </div>
              
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button variant="outline" size="sm" data-testid="button-take-quiz">
                  Take Career Quiz
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button variant="outline" size="sm" data-testid="button-view-events">
                  View Events
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button variant="outline" size="sm" data-testid="button-read-stories">
                  Success Stories
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Temporary Resources */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-center mb-8" data-testid="text-resources-title">
            Available Resources
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="hover-elevate transition-all duration-300" data-testid="card-career-assessment">
              <CardHeader>
                <CardTitle className="text-lg">Career Assessment</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm mb-4">
                  Take our comprehensive quiz to discover career paths that match your interests and personality.
                </p>
                <Button size="sm" className="w-full" data-testid="button-start-assessment">
                  Start Assessment
                </Button>
              </CardContent>
            </Card>

            <Card className="hover-elevate transition-all duration-300" data-testid="card-events-workshops">
              <CardHeader>
                <CardTitle className="text-lg">Events & Workshops</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm mb-4">
                  Join our upcoming events to learn from industry experts and network with professionals.
                </p>
                <Button size="sm" className="w-full" data-testid="button-view-events-resources">
                  View Events
                </Button>
              </CardContent>
            </Card>

            <Card className="hover-elevate transition-all duration-300" data-testid="card-mentorship">
              <CardHeader>
                <CardTitle className="text-lg">Mentorship Program</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm mb-4">
                  Connect with our experienced alumni and faculty for personalized career guidance.
                </p>
                <Button size="sm" className="w-full" data-testid="button-get-mentorship">
                  Get Mentorship
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}