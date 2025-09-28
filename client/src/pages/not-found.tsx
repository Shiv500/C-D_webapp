import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center py-8" data-testid="page-not-found">
      <div className="container mx-auto px-4">
        <Card className="max-w-md mx-auto text-center" data-testid="card-not-found">
          <CardContent className="p-8">
            <div className="text-6xl font-bold text-primary mb-4" data-testid="text-404">
              404
            </div>
            <h1 className="text-2xl font-bold mb-4" data-testid="text-not-found-title">
              Page Not Found
            </h1>
            <p className="text-muted-foreground mb-8" data-testid="text-not-found-description">
              The page you're looking for doesn't exist or has been moved.
            </p>
            <div className="space-y-3">
              <Link href="/">
                <Button className="w-full" data-testid="button-go-home">
                  <Home className="mr-2 h-4 w-4" />
                  Go to Homepage
                </Button>
              </Link>
              <Button 
                variant="outline" 
                className="w-full" 
                onClick={() => window.history.back()}
                data-testid="button-go-back"
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Go Back
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
