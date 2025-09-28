import SuccessStoryCard from '../SuccessStoryCard';
import storyImage from '@assets/generated_images/Success_story_portrait_64277e5d.png';

export default function SuccessStoryCardExample() {
  const mockStory = {
    id: "1",
    name: "Priya Sharma",
    currentRole: "Software Engineer",
    company: "Google",
    graduationYear: "2022",
    branch: "Computer Science",
    story: "During my time at NIT AP, the Career and Guidance Club helped me identify my passion for technology and provided mentorship that was crucial for my success. Through their workshops and networking events, I was able to secure internships that eventually led to my dream job at Google. The career assessment quiz opened my eyes to opportunities I never considered before.",
    image: storyImage,
    achievement: "Secured a position at Google within 6 months of graduation with a package of 45 LPA"
  };

  return (
    <div className="max-w-md">
      <SuccessStoryCard {...mockStory} />
    </div>
  );
}