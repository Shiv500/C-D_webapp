import { db } from "./db";
import { events, members, successStories, galleryImages } from "@shared/schema";

async function seed() {
  console.log("🌱 Seeding database...");

  // Sample events
  const sampleEvents = [
    {
      title: "Career Planning Workshop",
      description: "Learn essential skills for planning your career path with industry experts. This comprehensive workshop covers resume building, interview preparation, and networking strategies.",
      date: "March 15, 2024",
      time: "2:00 PM",
      location: "Main Auditorium, NIT AP",
      capacity: 100,
      registered: 67,
      category: "Workshop"
    },
    {
      title: "Tech Industry Networking Meet",
      description: "Connect with professionals from leading tech companies. An excellent opportunity to build your professional network and learn about industry trends.",
      date: "March 22, 2024",
      time: "6:00 PM",
      location: "Conference Hall, NIT AP",
      capacity: 80,
      registered: 45,
      category: "Networking"
    },
    {
      title: "Mock Interview Session",
      description: "Practice your interview skills with experienced professionals. Get personalized feedback and tips to ace your next interview.",
      date: "March 28, 2024",
      time: "10:00 AM",
      location: "Seminar Room 1, NIT AP",
      capacity: 50,
      registered: 38,
      category: "Interview Prep"
    },
    {
      title: "Entrepreneurship Summit",
      description: "Discover the world of entrepreneurship with successful startup founders and investors. Learn about building your own venture.",
      date: "April 5, 2024",
      time: "9:00 AM",
      location: "Innovation Center, NIT AP",
      capacity: 150,
      registered: 92,
      category: "Entrepreneurship"
    },
    {
      title: "Finance Career Guidance",
      description: "Explore opportunities in the finance sector including banking, investment, and fintech. Meet professionals from top financial institutions.",
      date: "April 12, 2024",
      time: "3:00 PM",
      location: "Lecture Hall 2, NIT AP",
      capacity: 75,
      registered: 28,
      category: "Finance"
    },
    {
      title: "Research & Academia Panel",
      description: "Learn about pursuing higher studies and research opportunities. Panel discussion with PhD scholars and professors.",
      date: "April 18, 2024",
      time: "11:00 AM",
      location: "Research Center, NIT AP",
      capacity: 60,
      registered: 60,
      category: "Academia"
    }
  ];

  // Sample team members
  const sampleMembers = [
    {
      name: "Dr. Rajesh Kumar",
      role: "Faculty Coordinator",
      department: "Computer Science",
      email: "rajesh.kumar@nitap.ac.in",
      linkedin: "https://linkedin.com/in/rajeshkumar",
      bio: "Professor with 15+ years in academia and industry mentorship.",
      roleCategory: "faculty",
      order: 1
    },
    {
      name: "Priya Sharma",
      role: "Secretary",
      department: "Electronics & Communication",
      email: "priya.sharma@student.nitap.ac.in",
      linkedin: "https://linkedin.com/in/priyasharma",
      bio: "Final year student passionate about career development and student welfare.",
      roleCategory: "secretary",
      order: 1
    },
    {
      name: "Arjun Reddy",
      role: "Co-Secretary",
      department: "Mechanical Engineering",
      email: "arjun.reddy@student.nitap.ac.in",
      linkedin: "https://linkedin.com/in/arjunreddy",
      bio: "Third year student with expertise in event management and operations.",
      roleCategory: "co-sec",
      order: 1
    },
    {
      name: "Sneha Patel",
      role: "Joint Secretary - Technical",
      department: "Information Technology",
      email: "sneha.patel@student.nitap.ac.in",
      linkedin: "https://linkedin.com/in/snehapatel",
      bio: "Tech enthusiast managing club's digital presence and technical events.",
      roleCategory: "joint-sec",
      order: 1
    },
    {
      name: "Rahul Gupta",
      role: "Joint Secretary - Public Relations",
      department: "Civil Engineering",
      email: "rahul.gupta@student.nitap.ac.in",
      linkedin: "https://linkedin.com/in/rahulgupta",
      bio: "Expert in communications and external partnerships.",
      roleCategory: "joint-sec",
      order: 2
    },
    {
      name: "Anita Singh",
      role: "Executive Member",
      department: "Chemical Engineering",
      email: "anita.singh@student.nitap.ac.in",
      linkedin: "https://linkedin.com/in/anitasingh",
      bio: "Manages finance and budget planning for club activities.",
      roleCategory: "executive",
      order: 1
    },
    {
      name: "Vikram Joshi",
      role: "Executive Member",
      department: "Biotechnology",
      email: "vikram.joshi@student.nitap.ac.in",
      linkedin: "https://linkedin.com/in/vikramjoshi",
      bio: "Coordinates with alumni network and industry professionals.",
      roleCategory: "executive",
      order: 2
    },
    {
      name: "Kavya Nair",
      role: "Volunteer",
      department: "Electrical Engineering",
      email: "kavya.nair@student.nitap.ac.in",
      linkedin: "https://linkedin.com/in/kavyanair",
      bio: "Active volunteer helping with event coordination and student outreach.",
      roleCategory: "volunteer",
      order: 1
    }
  ];

  // Sample success stories
  const sampleStories = [
    {
      name: "Amit Sharma",
      currentRole: "Software Engineer",
      company: "Google",
      graduationYear: "2022",
      branch: "Computer Science",
      story: "The Career and Guidance club at NIT AP helped me understand the tech industry landscape. Through their workshops and mentorship programs, I gained the skills needed to land my dream job at Google. The mock interviews were particularly helpful in building my confidence.",
      achievement: "Secured position at Google with 45 LPA package",
      industry: "Technology"
    },
    {
      name: "Priya Patel",
      currentRole: "Investment Banking Analyst",
      company: "Goldman Sachs",
      graduationYear: "2023",
      branch: "Electrical Engineering",
      story: "Despite being from a non-finance background, the club's career guidance sessions opened my eyes to opportunities in finance. They connected me with alumni working in investment banking, and their preparation resources helped me transition successfully into this field.",
      achievement: "Career transition from engineering to finance",
      industry: "Finance"
    },
    {
      name: "Rajesh Kumar",
      currentRole: "Product Manager",
      company: "Microsoft",
      graduationYear: "2021",
      branch: "Mechanical Engineering",
      story: "The entrepreneurship workshops organized by the club gave me insights into product thinking and business strategy. These skills, combined with my engineering background, helped me secure a product management role at Microsoft. The club's network was invaluable.",
      achievement: "Successful career pivot to product management",
      industry: "Technology"
    },
    {
      name: "Sneha Reddy",
      currentRole: "Data Scientist",
      company: "Flipkart",
      graduationYear: "2022",
      branch: "Information Technology",
      story: "The club's focus on emerging technologies and career trends helped me identify data science as my passion. Through their industry connect sessions, I learned about the skills required and prepared accordingly. Today, I'm working on exciting ML projects at Flipkart.",
      achievement: "Built expertise in ML and data science",
      industry: "E-commerce"
    }
  ];

  // Sample gallery images
  const sampleGallery = [
    {
      src: "/api/placeholder/400/300",
      alt: "Career Workshop 2023",
      title: "Annual Career Planning Workshop",
      event: "Career Planning Workshop",
      date: "September 15, 2023",
      category: "Workshop"
    },
    {
      src: "/api/placeholder/400/300",
      alt: "Industry Meet 2023",
      title: "Tech Industry Networking Event",
      event: "Industry Networking Meet",
      date: "October 20, 2023",
      category: "Networking"
    },
    {
      src: "/api/placeholder/400/300",
      alt: "Alumni Talk 2023",
      title: "Alumni Success Stories Session",
      event: "Alumni Panel Discussion",
      date: "November 10, 2023",
      category: "Talk"
    }
  ];

  try {
    // Insert events
    console.log("Inserting events...");
    await db.insert(events).values(sampleEvents);

    // Insert members
    console.log("Inserting members...");
    await db.insert(members).values(sampleMembers);

    // Insert success stories
    console.log("Inserting success stories...");
    await db.insert(successStories).values(sampleStories);

    // Insert gallery images
    console.log("Inserting gallery images...");
    await db.insert(galleryImages).values(sampleGallery);

    console.log("✅ Database seeded successfully!");
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    throw error;
  }
}

// Run if called directly
if (import.meta.url === `file://${process.argv[1]}`) {
  seed()
    .then(() => process.exit(0))
    .catch((error) => {
      console.error(error);
      process.exit(1);
    });
}

export { seed };