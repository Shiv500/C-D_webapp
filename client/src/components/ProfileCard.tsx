import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Mail, Linkedin } from "lucide-react";

interface ProfileCardProps {
  id: string;
  name: string;
  role: string;
  department: string;
  email: string;
  linkedin?: string;
  image: string;
  bio: string;
  roleCategory: 'faculty' | 'secretary' | 'co-sec' | 'joint-sec' | 'executive' | 'volunteer';
}

const roleColors = {
  faculty: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
  secretary: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  'co-sec': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  'joint-sec': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
  executive: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
  volunteer: 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
};

export default function ProfileCard({
  id,
  name,
  role,
  department,
  email,
  linkedin,
  image,
  bio,
  roleCategory
}: ProfileCardProps) {
  const handleEmailClick = () => {
    window.location.href = `mailto:${email}`;
  };

  const handleLinkedinClick = () => {
    if (linkedin) {
      window.open(linkedin, '_blank');
    }
  };

  return (
    <Card className="hover-elevate transition-all duration-300" data-testid={`card-profile-${id}`}>
      <CardContent className="p-6 text-center">
        {/* Egg-shaped profile image */}
        <div className="relative mx-auto mb-4 w-24 h-32 overflow-hidden">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover"
            style={{
              borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%',
              clipPath: 'ellipse(50% 65% at 50% 45%)'
            }}
            data-testid={`img-profile-${id}`}
          />
        </div>

        <div className="mb-2">
          <Badge className={roleColors[roleCategory]} data-testid={`badge-role-${id}`}>
            {role}
          </Badge>
        </div>

        <h3 className="text-lg font-semibold mb-1" data-testid={`text-name-${id}`}>
          {name}
        </h3>
        
        <p className="text-muted-foreground text-sm mb-3" data-testid={`text-department-${id}`}>
          {department}
        </p>

        <p className="text-sm mb-4 line-clamp-3" data-testid={`text-bio-${id}`}>
          {bio}
        </p>

        <div className="flex justify-center space-x-3">
          <button
            onClick={handleEmailClick}
            className="p-2 rounded-full bg-muted hover:bg-muted/80 transition-colors"
            data-testid={`button-email-${id}`}
          >
            <Mail className="h-4 w-4" />
          </button>
          
          {linkedin && (
            <button
              onClick={handleLinkedinClick}
              className="p-2 rounded-full bg-muted hover:bg-muted/80 transition-colors"
              data-testid={`button-linkedin-${id}`}
            >
              <Linkedin className="h-4 w-4" />
            </button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}