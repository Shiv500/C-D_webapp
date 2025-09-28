import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { Brain, Clock, Users, Award, ArrowRight, CheckCircle } from "lucide-react";

export default function Quiz() {
  const features = [
    {
      icon: Brain,
      title: "RIASEC Assessment",
      description: "Discover your interests using the scientifically-validated Holland Codes model"
    },
    {
      icon: Users,
      title: "Big Five Personality",
      description: "Understand your personality traits and how they relate to career success"
    },
    {
      icon: Award,
      title: "Personalized Results",
      description: "Get customized career recommendations based on your unique profile"
    },
    {
      icon: CheckCircle,
      title: "Comprehensive Analysis",
      description: "Receive detailed insights into your strengths and potential career paths"
    }
  ];

  const benefits = [
    "Identify careers that match your interests and personality",
    "Understand your natural strengths and work preferences",
    "Discover new career opportunities you may not have considered",
    "Get actionable insights for career planning and development",
    "Access to personalized career guidance resources"
  ];

  return (
    <div className="min-h-screen bg-background py-8" data-testid="page-quiz">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6" data-testid="text-quiz-title">
            Career Guidance Assessment
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto" data-testid="text-quiz-subtitle">
            Discover your ideal career path with our comprehensive assessment. Using scientifically-validated 
            models, we'll help you understand your interests, personality, and how they align with various career opportunities.
          </p>
        </div>

        {/* Quiz Overview Card */}
        <Card className="mb-12 max-w-4xl mx-auto" data-testid="card-quiz-overview">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl mb-4">About the Assessment</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="text-center">
                <Clock className="h-12 w-12 text-primary mx-auto mb-3" />
                <h3 className="font-semibold mb-2">10-15 Minutes</h3>
                <p className="text-muted-foreground text-sm">Complete assessment time</p>
              </div>
              <div className="text-center">
                <Brain className="h-12 w-12 text-primary mx-auto mb-3" />
                <h3 className="font-semibold mb-2">50 Questions</h3>
                <p className="text-muted-foreground text-sm">Carefully designed questions</p>
              </div>
              <div className="text-center">
                <Award className="h-12 w-12 text-primary mx-auto mb-3" />
                <h3 className="font-semibold mb-2">Detailed Results</h3>
                <p className="text-muted-foreground text-sm">Comprehensive career insights</p>
              </div>
            </div>
            
            <div className="text-center">
              <p className="text-muted-foreground mb-6">
                This assessment combines the RIASEC Holland Codes for career interests and the Big Five model 
                for personality traits to provide you with accurate, personalized career recommendations.
              </p>
              
              <div className="flex justify-center space-x-2 mb-6">
                <Badge variant="secondary">RIASEC Model</Badge>
                <Badge variant="secondary">Big Five Personality</Badge>
                <Badge variant="secondary">Career Matching</Badge>
              </div>
              
              <a 
                href="/quiz-assessment" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-block"
                data-testid="link-start-assessment"
              >
                <Button size="lg" className="text-lg px-8 py-4">
                  Start Assessment
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </a>
              
              <p className="text-sm text-muted-foreground mt-4">
                Assessment opens in a new window • Your results will be available immediately
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Features Section */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-center mb-8" data-testid="text-features-title">
            What You'll Discover
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="text-center hover-elevate transition-all duration-300" data-testid={`card-feature-${index}`}>
                <CardContent className="p-6">
                  <feature.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-3" data-testid={`text-feature-title-${index}`}>
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground text-sm" data-testid={`text-feature-description-${index}`}>
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Benefits Section */}
        <Card className="mb-12" data-testid="card-benefits">
          <CardHeader>
            <CardTitle className="text-center text-2xl">Why Take This Assessment?</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-semibold mb-4">You'll Be Able To:</h3>
                <ul className="space-y-3">
                  {benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start space-x-3" data-testid={`benefit-${index}`}>
                      <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="bg-primary/5 rounded-lg p-6">
                <h3 className="text-lg font-semibold mb-4">Assessment Results Include:</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-sm">Your 3-letter Holland Code (RIASEC)</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-sm">Big Five personality profile</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-sm">Top 5 career recommendations</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-sm">Interactive charts and visualizations</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-sm">Printable results for future reference</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Call to Action */}
        <Card className="bg-primary text-primary-foreground" data-testid="section-cta">
          <CardContent className="p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">Ready to Discover Your Career Path?</h3>
            <p className="text-primary-foreground/90 mb-6 max-w-2xl mx-auto">
              Take the first step towards a fulfilling career. Our assessment is designed by experts 
              and used by career counselors worldwide to help students make informed career decisions.
            </p>
            <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex justify-center">
              <a 
                href="/quiz-assessment" 
                target="_blank" 
                rel="noopener noreferrer"
                data-testid="button-start-now"
              >
                <Button 
                  size="lg" 
                  variant="secondary"
                  className="text-lg px-8 py-4"
                >
                  Start Assessment Now
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </a>
              <Link href="/about">
                <Button 
                  size="lg" 
                  variant="outline"
                  className="text-lg px-8 py-4 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                  data-testid="button-learn-more"
                >
                  Learn More About Us
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}