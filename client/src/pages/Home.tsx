import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { ArrowRight, Target, Users, Award, BookOpen } from "lucide-react";
import QuoteCard from "@/components/QuoteCard";
import heroImage from "@assets/generated_images/Career_guidance_hero_background_ff36596a.png";

export default function Home() {
  const motivationalQuotes = [
    {
      quote: "The future depends on what you do today.",
      author: "Mahatma Gandhi"
    },
    {
      quote: "Success is not the key to happiness. Happiness is the key to success.",
      author: "Albert Schweitzer"
    },
    {
      quote: "Choose a job you love, and you will never have to work a day in your life.",
      author: "Confucius"
    }
  ];

  const features = [
    {
      icon: Target,
      title: "Career Assessment",
      description: "Discover your ideal career path with our comprehensive assessment tool"
    },
    {
      icon: Users,
      title: "Expert Mentorship",
      description: "Connect with industry experts and alumni for personalized guidance"
    },
    {
      icon: Award,
      title: "Skill Development",
      description: "Enhance your professional skills through workshops and training"
    },
    {
      icon: BookOpen,
      title: "Learning Resources",
      description: "Access curated resources to support your career journey"
    }
  ];

  return (
    <div className="min-h-screen" data-testid="page-home">
      {/* Hero Section */}
      <section 
        className="relative bg-cover bg-center bg-no-repeat py-20 lg:py-32"
        style={{
          backgroundImage: `linear-gradient(rgba(30, 64, 175, 0.8), rgba(30, 64, 175, 0.6)), url(${heroImage})`
        }}
        data-testid="section-hero"
      >
        <div className="container mx-auto px-4 text-center text-white">
          <h1 className="text-4xl lg:text-6xl font-bold mb-6" data-testid="text-hero-title">
            Welcome to Your Future
          </h1>
          <p className="text-xl lg:text-2xl mb-8 max-w-3xl mx-auto opacity-90" data-testid="text-hero-subtitle">
            Discover your career path with NIT Andhra Pradesh's Career & Guidance Club
          </p>
          <Link href="/quiz">
            <Button 
              size="lg" 
              variant="secondary"
              className="text-lg px-8 py-4 bg-white text-primary hover:bg-white/90"
              data-testid="button-start-quiz"
            >
              Start a Quiz!
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Our Vision Section */}
      <section className="py-16 bg-background" data-testid="section-vision">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6" data-testid="text-vision-title">
              Our Vision
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed" data-testid="text-vision-description">
              The Career and Guidance Club at NIT Andhra Pradesh is dedicated to empowering students 
              with the knowledge, skills, and connections needed to build successful careers. We believe 
              that every student has unique potential, and our mission is to help them discover and 
              realize their professional aspirations through comprehensive guidance and support.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed" data-testid="text-vision-mission">
              Through interactive workshops, one-on-one mentoring, career assessments, and networking 
              opportunities, we create a supportive ecosystem where students can explore various career 
              paths, develop essential skills, and connect with industry professionals who can guide 
              them towards their goals.
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-muted/30" data-testid="section-features">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl lg:text-4xl font-bold text-center mb-12" data-testid="text-features-title">
            How We Help You Succeed
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center hover-elevate transition-all duration-300" data-testid={`card-feature-${index}`}>
                <CardContent className="p-6">
                  <feature.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-3" data-testid={`text-feature-title-${index}`}>
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground" data-testid={`text-feature-description-${index}`}>
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Motivational Quotes Section */}
      <section className="py-16 bg-background" data-testid="section-quotes">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl lg:text-4xl font-bold text-center mb-12" data-testid="text-quotes-title">
            Words of Inspiration
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {motivationalQuotes.map((quote, index) => (
              <QuoteCard 
                key={index}
                quote={quote.quote}
                author={quote.author}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-16 bg-primary text-primary-foreground" data-testid="section-cta">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6" data-testid="text-cta-title">
            Ready to Shape Your Future?
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto" data-testid="text-cta-description">
            Join thousands of students who have discovered their career paths through our guidance and support.
          </p>
          <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex justify-center">
            <Link href="/quiz">
              <Button 
                size="lg" 
                variant="secondary"
                className="text-lg px-8 py-4"
                data-testid="button-take-assessment"
              >
                Take Career Assessment
              </Button>
            </Link>
            <Link href="/events">
              <Button 
                size="lg" 
                variant="outline"
                className="text-lg px-8 py-4 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                data-testid="button-explore-events"
              >
                Explore Events
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}