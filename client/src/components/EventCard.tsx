import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, MapPin, Users } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

interface EventCardProps {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  capacity: number;
  registered: number;
  thumbnail: string;
  category: string;
}

export default function EventCard({
  id,
  title,
  description,
  date,
  time,
  location,
  capacity,
  registered,
  thumbnail,
  category
}: EventCardProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const registerMutation = useMutation({
    mutationFn: () => apiRequest(`/api/events/${id}/register`, { method: "POST" }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/events"] });
      toast({
        title: "Registration Successful!",
        description: `You have been registered for ${title}`,
      });
    },
    onError: (error: any) => {
      toast({
        title: "Registration Failed",
        description: error.message || "Unable to register for this event. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleRegister = () => {
    registerMutation.mutate();
  };

  return (
    <Card 
      className="group hover-elevate transition-all duration-300 overflow-hidden relative"
      data-testid={`card-event-${id}`}
    >
      {/* Rocket Fire Animation - appears on hover */}
      <div className="absolute bottom-0 left-0 right-0 h-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        <div className="rocket-fire-animation">
          <div className="flame flame-1"></div>
          <div className="flame flame-2"></div>
          <div className="flame flame-3"></div>
        </div>
      </div>

      <CardHeader className="p-0">
        <div className="relative">
          <img 
            src={thumbnail} 
            alt={title}
            className="w-full h-48 object-cover"
            data-testid={`img-event-thumbnail-${id}`}
          />
          <Badge 
            className="absolute top-3 left-3 bg-primary text-primary-foreground"
            data-testid={`badge-category-${id}`}
          >
            {category}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="p-6">
        <h3 className="text-xl font-semibold mb-2" data-testid={`text-event-title-${id}`}>
          {title}
        </h3>
        
        <p className="text-muted-foreground mb-4 line-clamp-2" data-testid={`text-event-description-${id}`}>
          {description}
        </p>

        <div className="space-y-2 mb-4">
          <div className="flex items-center text-sm text-muted-foreground" data-testid={`text-event-datetime-${id}`}>
            <Calendar className="h-4 w-4 mr-2" />
            {date} at {time}
          </div>
          
          <div className="flex items-center text-sm text-muted-foreground" data-testid={`text-event-location-${id}`}>
            <MapPin className="h-4 w-4 mr-2" />
            {location}
          </div>
          
          <div className="flex items-center text-sm text-muted-foreground" data-testid={`text-event-capacity-${id}`}>
            <Users className="h-4 w-4 mr-2" />
            {registered}/{capacity} registered
          </div>
        </div>

        <Button 
          onClick={handleRegister}
          className="w-full"
          disabled={registered >= capacity || registerMutation.isPending}
          data-testid={`button-register-${id}`}
        >
          {registerMutation.isPending 
            ? "Registering..." 
            : registered >= capacity 
              ? "Event Full" 
              : "Register Now"
          }
        </Button>
      </CardContent>

      <style>{`
        .rocket-fire-animation {
          display: flex;
          justify-content: center;
          align-items: flex-end;
          height: 100%;
          gap: 4px;
        }
        
        .flame {
          width: 6px;
          background: linear-gradient(to top, #ff4500, #ff6600, #ff8800);
          border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%;
          animation: flicker 0.6s ease-in-out infinite alternate;
        }
        
        .flame-1 {
          height: 20px;
          animation-delay: 0s;
        }
        
        .flame-2 {
          height: 24px;
          animation-delay: 0.2s;
        }
        
        .flame-3 {
          height: 18px;
          animation-delay: 0.4s;
        }
        
        @keyframes flicker {
          0% {
            transform: rotate(-2deg) scaleY(1);
            opacity: 1;
          }
          100% {
            transform: rotate(2deg) scaleY(1.1);
            opacity: 0.8;
          }
        }
      `}</style>
    </Card>
  );
}