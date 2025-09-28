import ProfileCard from '../ProfileCard';
import profileImage from '@assets/generated_images/Success_story_portrait_64277e5d.png';

export default function ProfileCardExample() {
  const mockProfile = {
    id: "1",
    name: "Dr. Rajesh Kumar",
    role: "Faculty Coordinator",
    department: "Computer Science & Engineering",
    email: "rajesh.kumar@nitandhra.ac.in",
    linkedin: "https://linkedin.com/in/rajeshkumar",
    image: profileImage,
    bio: "Dr. Kumar has over 15 years of experience in academia and industry mentorship. He specializes in career guidance and has helped hundreds of students find their ideal career paths.",
    roleCategory: "faculty" as const
  };

  return (
    <div className="max-w-sm">
      <ProfileCard {...mockProfile} />
    </div>
  );
}