import GalleryGrid from '../GalleryGrid';
import galleryImage from '@assets/generated_images/Career_fair_gallery_image_9a878381.png';

export default function GalleryGridExample() {
  // Mock gallery data //todo: remove mock functionality
  const mockImages = [
    {
      id: "1",
      src: galleryImage,
      alt: "Career Fair 2024",
      title: "Annual Career Fair",
      event: "Career Fair 2024",
      date: "Feb 15, 2024"
    },
    {
      id: "2",
      src: galleryImage,
      alt: "Workshop Session",
      title: "Resume Building Workshop",
      event: "Professional Development",
      date: "Jan 20, 2024"
    },
    {
      id: "3",
      src: galleryImage,
      alt: "Guest Lecture",
      title: "Industry Expert Talk",
      event: "Leadership Series",
      date: "Dec 10, 2023"
    },
    {
      id: "4",
      src: galleryImage,
      alt: "Team Building",
      title: "Club Team Building",
      event: "Internal Event",
      date: "Nov 25, 2023"
    }
  ];

  return (
    <div className="max-w-4xl">
      <GalleryGrid images={mockImages} />
    </div>
  );
}