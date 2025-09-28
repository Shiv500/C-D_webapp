import EventCard from '../EventCard';
import eventThumbnail from '@assets/generated_images/Event_workshop_thumbnail_9ec225a1.png';

export default function EventCardExample() {
  const mockEvent = {
    id: "1",
    title: "Career Planning Workshop",
    description: "Learn essential skills for planning your career path with industry experts. This comprehensive workshop covers resume building, interview preparation, and networking strategies.",
    date: "March 15, 2024",
    time: "2:00 PM",
    location: "Main Auditorium, NIT AP",
    capacity: 100,
    registered: 67,
    thumbnail: eventThumbnail,
    category: "Workshop"
  };

  return (
    <div className="max-w-md">
      <EventCard {...mockEvent} />
    </div>
  );
}