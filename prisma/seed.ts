import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database with Tanwie Keron profile & real resume data...');

  // 1. Admin User (Allow login with admin@portfolio.io or tanwiekeron99@gmail.com)
  const adminPassword = await bcrypt.hash('admin123', 10);
  await prisma.user.upsert({
    where: { email: 'tanwiekeron99@gmail.com' },
    update: { name: 'Tanwie Keron' },
    create: {
      email: 'tanwiekeron99@gmail.com',
      name: 'Tanwie Keron',
      password: adminPassword,
      role: 'ADMIN',
    },
  });

  await prisma.user.upsert({
    where: { email: 'admin@portfolio.io' },
    update: { name: 'Tanwie Keron' },
    create: {
      email: 'admin@portfolio.io',
      name: 'Tanwie Keron',
      password: adminPassword,
      role: 'ADMIN',
    },
  });

  // 2. Base Profile with Real Contact & Bio
  await prisma.profile.deleteMany();
  await prisma.profile.create({
    data: {
      title: 'Software Engineer & Full-Stack Developer',
      bio: 'Motivated and detail-oriented software engineering student with a strong foundation in programming, problem solving, and system design. Skilled in PHP, SQL, HTML/CSS, C++, and Go, with hands-on experience building school and enterprise projects.',
      seHeroHeadline: 'Engineering Scalable Web Applications & Resilient Systems',
      seHeroSubhead: 'Lead programmer specializing in full-stack web platforms, mobile development with Flutter, database optimization, and server room infrastructure maintenance.',
      dsHeroHeadline: 'Data Systems, AI Automation & Hardware Diagnostics',
      dsHeroSubhead: 'Implementing data-driven solutions, database architectures in SQL/PHP, and cybersecurity penetration testing.',
      githubUrl: 'https://github.com/Tanwiek',
      linkedinUrl: 'https://linkedin.com/in/tanwiekeron',
      kaggleUrl: 'https://kaggle.com/tanwiekeron',
      email: 'tanwiekeron99@gmail.com',
      location: 'Douala, Cameroon',
      seResumeUrl: '/resumes/tanwie-keron-resume.pdf',
      dsResumeUrl: '/resumes/tanwie-keron-resume.pdf',
    },
  });

  // 3. Real Work Experiences from Resume
  await prisma.experience.deleteMany();
  
  await prisma.experience.create({
    data: {
      company: 'IUG (University Institute of Golf of Guinea)',
      position: 'Software Engineering Intern',
      type: 'WORK',
      track: 'SOFTWARE_ENGINEERING',
      startDate: 'Feb 2, 2026',
      endDate: 'Apr 2, 2026',
      isCurrent: false,
      description: 'Learned Flutter and WordPress for mobile & web development. Developed e-learning management system for campus defense.',
      achievements: JSON.stringify([
        'Developed an e-learning management system for school students and faculty.',
        'Installed security camera networks and established inter-campus server room connections.',
        'Built custom web applications for HND student defense projects.',
        'Executed computer hardware maintenance across central processing units and campus network switches.'
      ]),
      techStack: 'Flutter, WordPress, PHP, SQL, HTML/CSS, Networking & Hardware Maintenance'
    }
  });

  await prisma.experience.create({
    data: {
      company: 'IFPSTA (Institut de Formation Professionnelle de Science et Techologie Appliquées)',
      position: 'Informatique Teacher',
      type: 'WORK',
      track: 'SOFTWARE_ENGINEERING',
      startDate: 'Oct 13, 2025',
      endDate: 'Jan 26, 2026',
      isCurrent: false,
      description: 'Instructed students in computer science, hardware maintenance, word processing, and networking.',
      achievements: JSON.stringify([
        'Taught hardware maintenance courses and computer literacy to technical students.',
        'Trained students on network troubleshooting, CPU assembly, and operating system diagnostics.'
      ]),
      techStack: 'Computer Hardware Maintenance, Networking, Technical Instruction'
    }
  });

  await prisma.experience.create({
    data: {
      company: 'SOFTWIFY',
      position: 'Software Engineering Intern (Lead Programmer)',
      type: 'WORK',
      track: 'SOFTWARE_ENGINEERING',
      startDate: 'Jul 1, 2025',
      endDate: 'Aug 31, 2025',
      isCurrent: false,
      description: 'Lead programmer for client web applications including car rental and hospital management systems.',
      achievements: JSON.stringify([
        'Served as lead programmer overseeing project delivery from inception to final deployment.',
        'Developed online car rental application with real-time vehicle booking and payment workflows.',
        'Built online hospital management system for patient records and appointment scheduling.'
      ]),
      techStack: 'PHP, SQL, HTML/CSS, JavaScript, Full-Stack Architecture'
    }
  });

  // 4. Real Education Entries
  await prisma.experience.create({
    data: {
      company: 'University Institute of Golf of Guinea',
      position: 'Bachelor of Technology in Computer Engineering',
      type: 'EDUCATION',
      track: 'SOFTWARE_ENGINEERING',
      startDate: '2025',
      endDate: '2026',
      isCurrent: true,
      description: 'Final year Bachelor of Technology degree program in Computer Engineering & Software Architecture.',
      achievements: JSON.stringify([
        'Specializing in Advanced Software Engineering, Distributed Systems, and Mobile Applications.'
      ]),
      techStack: 'Software Engineering, Go, C++, SQL, Computer Architecture'
    }
  });

  await prisma.experience.create({
    data: {
      company: 'University Institute of Golf of Guinea',
      position: 'Higher National Diploma (HND) - Computer Engineering',
      type: 'EDUCATION',
      track: 'SOFTWARE_ENGINEERING',
      startDate: '2023',
      endDate: '2025',
      isCurrent: false,
      description: 'Completed Higher National Diploma (HND) in Computer Engineering option Software Engineering.',
      achievements: JSON.stringify([
        'Graduated with HND Diploma in Software Engineering option.',
        'GPA: Lower Credit (2.69).'
      ]),
      techStack: 'Software Engineering, C++, PHP, SQL, HTML/CSS'
    }
  });

  // 5. Real Certifications
  await prisma.certificate.deleteMany();
  await prisma.certificate.create({
    data: {
      title: 'Certified Ethical Hacker (Penetration Tester)',
      issuer: 'Cisco Networking Academy',
      issueDate: '2025',
      credentialUrl: 'https://www.netacad.com',
      category: 'SOFTWARE_ENGINEERING',
    }
  });

  await prisma.certificate.create({
    data: {
      title: 'Software Engineer Internship Attestation',
      issuer: 'Softwify Company & IUG',
      issueDate: '2025',
      credentialUrl: 'https://softwify.com',
      category: 'SOFTWARE_ENGINEERING',
    }
  });

  await prisma.certificate.create({
    data: {
      title: 'Higher National Diploma (HND) in Computer Engineering',
      issuer: 'University Institute of Golf of Guinea (IUG)',
      issueDate: '2025',
      credentialUrl: 'https://iug-edu.cm',
      category: 'SOFTWARE_ENGINEERING',
    }
  });

  // 6. Real Skills Matrix
  await prisma.skill.deleteMany();
  const skillsData = [
    { name: 'PHP & Web Backend', category: 'Backend', track: 'SOFTWARE_ENGINEERING', confidenceLevel: 95, yearsOfExperience: 3 },
    { name: 'SQL & Database Architecture', category: 'Database', track: 'SOFTWARE_ENGINEERING', confidenceLevel: 94, yearsOfExperience: 3 },
    { name: 'HTML5 / CSS3 / JavaScript', category: 'Frontend', track: 'SOFTWARE_ENGINEERING', confidenceLevel: 96, yearsOfExperience: 3 },
    { name: 'Go (Golang)', category: 'Backend', track: 'SOFTWARE_ENGINEERING', confidenceLevel: 88, yearsOfExperience: 2 },
    { name: 'C++ Systems Programming', category: 'Systems', track: 'SOFTWARE_ENGINEERING', confidenceLevel: 86, yearsOfExperience: 2 },
    { name: 'Flutter & Mobile Development', category: 'Mobile', track: 'SOFTWARE_ENGINEERING', confidenceLevel: 90, yearsOfExperience: 2 },
    { name: 'WordPress Development', category: 'CMS', track: 'SOFTWARE_ENGINEERING', confidenceLevel: 92, yearsOfExperience: 2.5 },
    { name: 'Hardware Maintenance & Server Rooms', category: 'Infrastructure', track: 'SOFTWARE_ENGINEERING', confidenceLevel: 95, yearsOfExperience: 3 },
    { name: 'Ethical Hacking & Cisco Networking', category: 'Security', track: 'SOFTWARE_ENGINEERING', confidenceLevel: 90, yearsOfExperience: 2 },
    { name: 'Project Management & Leadership', category: 'Management', track: 'SOFTWARE_ENGINEERING', confidenceLevel: 93, yearsOfExperience: 3 },
  ];

  for (let s of skillsData) {
    await prisma.skill.create({ data: s });
  }

  // 7. Real Projects
  await prisma.project.deleteMany();

  await prisma.project.create({
    data: {
      slug: 'softwify-car-rental-platform',
      title: 'Online Car Rental Application',
      subtitle: 'Full-stack web application with vehicle fleet booking, user accounts, and payment tracking',
      category: 'SOFTWARE_ENGINEERING',
      subCategory: 'Web & Mobile Applications',
      summary: 'Developed during Softwify internship as lead programmer. Enables users to browse rental fleets, reserve vehicles, and manage bookings.',
      content: `
# Online Car Rental Application

Developed during internship at Softwify as **Lead Programmer**.

### Key Technical Implementations
- **Fleet Management Module**: Dynamic search and filtering by car type, pricing, and availability.
- **Booking & Reservation Workflow**: Multi-step booking engine with form validation and dynamic cost calculation.
- **Database Architecture**: Optimized SQL schema handling relational queries for users, vehicles, rentals, and payments.
`,
      coverImage: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=80',
      githubUrl: 'https://github.com/Tanwiek',
      techStack: 'PHP, SQL, HTML5, CSS3, JavaScript, MySQL',
      featured: true,
      published: true,
      views: 1280,
    }
  });

  await prisma.project.create({
    data: {
      slug: 'online-hospital-management-system',
      title: 'Online Hospital Management System',
      subtitle: 'Healthcare management portal for patient registration, doctor appointments, and medical records',
      category: 'SOFTWARE_ENGINEERING',
      subCategory: 'Web Applications',
      summary: 'Comprehensive hospital management system developed at Softwify facilitating seamless patient management and appointment scheduling.',
      content: `
# Online Hospital Management System

Designed and programmed to digitize hospital operations.

### Features
- **Patient Portal**: Medical history tracking and appointment requests.
- **Doctor & Staff Dashboard**: View daily schedules, update consultation notes, and manage prescriptions.
- **Role-Based Access Control**: Secure login separation for patients, doctors, and hospital administrators.
`,
      coverImage: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80',
      githubUrl: 'https://github.com/Tanwiek',
      techStack: 'PHP, SQL, JavaScript, HTML5, CSS3',
      featured: true,
      published: true,
      views: 1150,
    }
  });

  await prisma.project.create({
    data: {
      slug: 'iug-elearning-management-system',
      title: 'IUG Campus E-Learning Management System',
      subtitle: 'Web-based educational portal and defense platform for university students',
      category: 'SOFTWARE_ENGINEERING',
      subCategory: 'Web & Educational Software',
      summary: 'Custom e-learning system developed during internship at University Institute of Golf of Guinea for student defense applications.',
      content: `
# Campus E-Learning Management System

Developed for IUG to streamline defense projects and course material distribution.

### Highlights
- Student registration, assignment uploads, and project defense documentation.
- Integrated security camera surveillance monitoring for campus facilities.
`,
      coverImage: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=1200&q=80',
      githubUrl: 'https://github.com/Tanwiek',
      techStack: 'WordPress, PHP, Flutter, SQL, Networking',
      featured: true,
      published: true,
      views: 980,
    }
  });

  console.log('✅ Database successfully seeded with Tanwie Keron resume & links!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
