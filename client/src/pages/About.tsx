import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import ProfileCard from "@/components/ProfileCard";
import { Users, Target, Award, Heart } from "lucide-react";
import profileImage from "@assets/generated_images/Success_story_portrait_64277e5d.png";

export default function About() {
  // Mock team data organized by hierarchy //todo: remove mock functionality
  const teamMembers = {
    faculty: [
      {
        id: "faculty-1",
        name: "Dr. Rajesh Kumar",
        role: "Faculty Coordinator",
        department: "Computer Science & Engineering",
        email: "rajesh.kumar@nitandhra.ac.in",
        linkedin: "https://linkedin.com/in/rajeshkumar",
        image: profileImage,
        bio: "Dr. Kumar has over 15 years of experience in academia and industry mentorship. He specializes in career guidance and has helped hundreds of students find their ideal career paths.",
        roleCategory: "faculty" as const
      }
    ],
    secretary: [
      {
        id: "secretary-1",
        name: "Arjun Patel",
        role: "Secretary",
        department: "Electronics & Communication Engineering",
        email: "arjun.patel@student.nitandhra.ac.in",
        linkedin: "https://linkedin.com/in/arjunpatel",
        image: profileImage,
        bio: "Final year ECE student passionate about leadership and community building. Leads strategic planning and coordinates all club activities.",
        roleCategory: "secretary" as const
      }
    ],
    coSecretaries: [
      {
        id: "cosec-1",
        name: "Priya Sharma",
        role: "Co-Secretary (Events)",
        department: "Mechanical Engineering",
        email: "priya.sharma@student.nitandhra.ac.in",
        linkedin: "https://linkedin.com/in/priyasharma",
        image: profileImage,
        bio: "Specializes in event planning and execution. Has successfully organized 20+ workshops and networking events.",
        roleCategory: "co-sec" as const
      },
      {
        id: "cosec-2",
        name: "Vikram Singh",
        role: "Co-Secretary (Operations)",
        department: "Civil Engineering",
        email: "vikram.singh@student.nitandhra.ac.in",
        linkedin: "https://linkedin.com/in/vikramsingh",
        image: profileImage,
        bio: "Handles day-to-day operations and logistics. Expert in process optimization and team coordination.",
        roleCategory: "co-sec" as const
      }
    ],
    jointSecretaries: [
      {
        id: "jointsec-1",
        name: "Meera Reddy",
        role: "Joint Secretary (Content)",
        department: "Chemical Engineering",
        email: "meera.reddy@student.nitandhra.ac.in",
        image: profileImage,
        bio: "Creates engaging content for workshops and social media. Passionate about career counseling and content creation.",
        roleCategory: "joint-sec" as const
      },
      {
        id: "jointsec-2",
        name: "Karthik Nair",
        role: "Joint Secretary (Outreach)",
        department: "Electrical Engineering",
        email: "karthik.nair@student.nitandhra.ac.in",
        image: profileImage,
        bio: "Builds relationships with industry partners and alumni. Expert in networking and partnership development.",
        roleCategory: "joint-sec" as const
      }
    ],
    executives: [
      {
        id: "exec-1",
        name: "Anita Gupta",
        role: "Executive Member",
        department: "Information Technology",
        email: "anita.gupta@student.nitandhra.ac.in",
        image: profileImage,
        bio: "Focuses on digital initiatives and technology integration for club activities.",
        roleCategory: "executive" as const
      },
      {
        id: "exec-2",
        name: "Rohit Kumar",
        role: "Executive Member",
        department: "Metallurgical Engineering",
        email: "rohit.kumar@student.nitandhra.ac.in",
        image: profileImage,
        bio: "Specializes in industry liaison and corporate partnership development.",
        roleCategory: "executive" as const
      },
      {
        id: "exec-3",
        name: "Shruti Agarwal",
        role: "Executive Member",
        department: "Chemical Engineering",
        email: "shruti.agarwal@student.nitandhra.ac.in",
        image: profileImage,
        bio: "Handles workshop coordination and student engagement initiatives.",
        roleCategory: "executive" as const
      }
    ],
    volunteers: [
      {
        id: "vol-1",
        name: "Rahul Mishra",
        role: "Volunteer",
        department: "Computer Science Engineering",
        email: "rahul.mishra@student.nitandhra.ac.in",
        image: profileImage,
        bio: "Enthusiastic second-year student supporting event management and student outreach.",
        roleCategory: "volunteer" as const
      },
      {
        id: "vol-2",
        name: "Sneha Joshi",
        role: "Volunteer",
        department: "Electronics Engineering",
        email: "sneha.joshi@student.nitandhra.ac.in",
        image: profileImage,
        bio: "Active in social media management and peer mentoring programs.",
        roleCategory: "volunteer" as const
      },
      {
        id: "vol-3",
        name: "Amit Verma",
        role: "Volunteer",
        department: "Mechanical Engineering",
        email: "amit.verma@student.nitandhra.ac.in",
        image: profileImage,
        bio: "Assists with logistics and helps new students navigate career planning resources.",
        roleCategory: "volunteer" as const
      },
      {
        id: "vol-4",
        name: "Kavya Iyer",
        role: "Volunteer",
        department: "Civil Engineering",
        email: "kavya.iyer@student.nitandhra.ac.in",
        image: profileImage,
        bio: "Passionate about design and visual communication for club promotional materials.",
        roleCategory: "volunteer" as const
      }
    ]
  };

  const clubValues = [
    {
      icon: Target,
      title: "Mission-Driven",
      description: "We are committed to helping every student discover and achieve their career aspirations through personalized guidance and support."
    },
    {
      icon: Users,
      title: "Community-Focused",
      description: "We believe in the power of community and peer support to create lasting professional relationships and opportunities."
    },
    {
      icon: Award,
      title: "Excellence-Oriented",
      description: "We strive for excellence in all our programs and initiatives, ensuring high-quality experiences for our members."
    },
    {
      icon: Heart,
      title: "Student-Centric",
      description: "Every decision we make prioritizes student success and creates value for their professional development journey."
    }
  ];

  return (
    <div className="min-h-screen bg-background py-8" data-testid="page-about">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6" data-testid="text-about-title">
            About Our Team
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto" data-testid="text-about-subtitle">
            Meet the dedicated individuals who make the Career and Guidance Club a thriving community. 
            Our diverse team of faculty, students, and volunteers work together to create opportunities 
            that transform careers and lives.
          </p>
        </div>

        {/* Club Values */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-8" data-testid="text-values-title">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {clubValues.map((value, index) => (
              <Card key={index} className="text-center hover-elevate transition-all duration-300" data-testid={`card-value-${index}`}>
                <CardContent className="p-6">
                  <value.icon className="h-10 w-10 text-primary mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-3" data-testid={`text-value-title-${index}`}>
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground text-sm" data-testid={`text-value-description-${index}`}>
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Faculty Coordinator */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-center mb-8" data-testid="text-faculty-title">Faculty Coordinator</h2>
          <div className="flex justify-center">
            <div className="max-w-sm">
              <ProfileCard {...teamMembers.faculty[0]} />
            </div>
          </div>
        </div>

        {/* Secretary */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-center mb-8" data-testid="text-secretary-title">Secretary</h2>
          <div className="flex justify-center">
            <div className="max-w-sm">
              <ProfileCard {...teamMembers.secretary[0]} />
            </div>
          </div>
        </div>

        {/* Co-Secretaries */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-center mb-8" data-testid="text-co-secretaries-title">Co-Secretaries</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {teamMembers.coSecretaries.map((member) => (
              <ProfileCard key={member.id} {...member} />
            ))}
          </div>
        </div>

        {/* Joint Secretaries */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-center mb-8" data-testid="text-joint-secretaries-title">Joint Secretaries</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {teamMembers.jointSecretaries.map((member) => (
              <ProfileCard key={member.id} {...member} />
            ))}
          </div>
        </div>

        {/* Executive Members */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-center mb-8" data-testid="text-executives-title">Executive Members</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {teamMembers.executives.map((member) => (
              <ProfileCard key={member.id} {...member} />
            ))}
          </div>
        </div>

        {/* Volunteers */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-center mb-8" data-testid="text-volunteers-title">Volunteers</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.volunteers.map((member) => (
              <ProfileCard key={member.id} {...member} />
            ))}
          </div>
        </div>

        {/* Join Us Section */}
        <Card className="bg-primary text-primary-foreground" data-testid="section-join-us">
          <CardHeader>
            <CardTitle className="text-center text-2xl">Join Our Team</CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-primary-foreground/90 mb-6 max-w-2xl mx-auto">
              Are you passionate about helping fellow students achieve their career goals? 
              Join our team and make a meaningful impact in the lives of your peers.
            </p>
            <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex justify-center">
              <button 
                className="bg-primary-foreground text-primary px-6 py-3 rounded-lg font-semibold hover:bg-primary-foreground/90 transition-colors"
                data-testid="button-apply-volunteer"
              >
                Apply as Volunteer
              </button>
              <button 
                className="border border-primary-foreground text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:bg-primary-foreground hover:text-primary transition-colors"
                data-testid="button-learn-more"
              >
                Learn More
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}