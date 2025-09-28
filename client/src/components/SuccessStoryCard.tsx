import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building, GraduationCap, Star } from "lucide-react";

interface SuccessStoryCardProps {
  id: string;
  name: string;
  currentRole: string;
  company: string;
  graduationYear: string;
  branch: string;
  story: string;
  image: string;
  achievement: string;
}

export default function SuccessStoryCard({
  id,
  name,
  currentRole,
  company,
  graduationYear,
  branch,
  story,
  image,
  achievement
}: SuccessStoryCardProps) {
  return (
    <Card className="hover-elevate transition-all duration-300" data-testid={`card-story-${id}`}>
      <CardHeader className="text-center pb-4">
        <div className="relative mx-auto mb-4 w-20 h-20 overflow-hidden rounded-full">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover"
            data-testid={`img-story-${id}`}
          />
        </div>
        
        <div className="space-y-2">
          <h3 className="text-xl font-semibold" data-testid={`text-story-name-${id}`}>
            {name}
          </h3>
          
          <div className="flex items-center justify-center space-x-2 text-sm text-muted-foreground">
            <Building className="h-4 w-4" />
            <span data-testid={`text-story-role-${id}`}>{currentRole}</span>
          </div>
          
          <Badge variant="secondary" data-testid={`badge-company-${id}`}>
            {company}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center space-x-1">
            <GraduationCap className="h-4 w-4" />
            <span data-testid={`text-graduation-${id}`}>{branch}, {graduationYear}</span>
          </div>
        </div>

        <div className="bg-primary/5 p-3 rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <Star className="h-4 w-4 text-primary" />
            <span className="font-medium text-sm">Key Achievement</span>
          </div>
          <p className="text-sm" data-testid={`text-achievement-${id}`}>
            {achievement}
          </p>
        </div>

        <div>
          <h4 className="font-medium mb-2">Success Story</h4>
          <p className="text-sm text-muted-foreground line-clamp-4" data-testid={`text-story-content-${id}`}>
            {story}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}