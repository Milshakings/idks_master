
import Image from 'next/image';
import Link from 'next/link'; // Added Link import
import { Heart, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export interface Activity {
  id: string;
  title: string;
  description: string;
  category: string;
  imageUrl: string;
  aiHint?: string;
  ageGroup: string;
  isFavorite?: boolean;
}

interface ActivityCardProps {
  activity: Activity;
  onToggleFavorite?: (id: string) => void;
}

export function ActivityCard({ activity, onToggleFavorite }: ActivityCardProps) {
  return (
    <Card className="overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col h-full">
      <CardHeader className="p-0 relative">
        <Image
          src={activity.imageUrl}
          alt={activity.title}
          width={400}
          height={250}
          className="w-full h-48 object-cover"
          data-ai-hint={activity.aiHint || "abstract illustration"}
        />
        {onToggleFavorite && (
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-2 right-2 bg-background/70 hover:bg-background rounded-full"
            onClick={() => onToggleFavorite(activity.id)}
            aria-label={activity.isFavorite ? "Remove from favorites" : "Add to favorites"}
          >
            <Heart className={activity.isFavorite ? "fill-red-500 text-red-500 h-5 w-5" : "text-muted-foreground h-5 w-5"} />
          </Button>
        )}
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <Badge variant="secondary" className="mb-2 bg-accent/20 text-accent-foreground border-accent/30">{activity.category}</Badge>
        <CardTitle className="text-lg font-headline mb-1 text-primary">{activity.title}</CardTitle>
        <p className="text-sm text-muted-foreground line-clamp-3">{activity.description}</p>
        <p className="text-xs text-muted-foreground mt-2">Age: {activity.ageGroup}</p>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button asChild className="w-full rounded-full bg-primary hover:bg-primary/90 text-primary-foreground">
          <Link href={`/activity/${activity.id}`}>
            <Zap className="mr-2 h-4 w-4" /> Start Activity
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
