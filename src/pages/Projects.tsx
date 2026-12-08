import { StickyScroll } from '@/components/sticky-scroll-reveal'

function Projects() {
const projects = [
  {
    title: "Quexgen",
    description:
      "An AI-powered exam generator aligned with Bloom’s Taxonomy. I built scalable RESTful APIs in Django REST Framework, managed data storage in MySQL, and secured access with JWT. A React.js frontend talks to the API through Axios, and AI-based question generation is tailored to each cognitive level for effective learning assessment.",
    tags: ["django rest framework", "mysql", "jwt", "react"],
    content: "/quexgen/login.png",
    deployed: true,
    preview: "https://quexgen.online/",
  },

  {
    title: "Alumni Tracer System",
    description:
      "An API-based system for tracking alumni, built with two other programmers. I owned the Laravel backend: designing and implementing the database models and relationships for alumni tracking, and building RESTful endpoints that deliver JSON responses to the frontend.",
    tags: ["laravel", "react", "tailwind", "mysql"],
    content: "/alumni-tracer/login-page.png",
    deployed: false,
    preview: [
      { image: "/alumni-tracer/login-page.png", description: "Login Page" },
      { image: "/alumni-tracer/user-dashboard.png", description: "User Dashboard" },
      { image: "/alumni-tracer/update-employment.png", description: "Update Employment" },
      { image: "/alumni-tracer/profile-page.png", description: "Profile Page" },
      { image: "/alumni-tracer/announcement.png", description: "Announcements" },
      { image: "/alumni-tracer/employment-history.png", description: "Employment History" },
      { image: "/alumni-tracer/employment-details.png", description: "Employment Details" },
      { image: "/alumni-tracer/admin-login.png", description: "Admin Login" },
      { image: "/alumni-tracer/admin-dashboard.png", description: "Admin Dashboard" },
      { image: "/alumni-tracer/calendar.png", description: "Calendar" },
      { image: "/alumni-tracer/masterlist.png", description: "Masterlist" },
      { image: "/alumni-tracer/events.png", description: "Events" },
      { image: "/alumni-tracer/analytics.png", description: "Analytics" },
      { image: "/alumni-tracer/programs.png", description: "Programs" },
      { image: "/alumni-tracer/official-list.png", description: "Official List" },
    ],
  },

  {
    title: "Faculty Scheduling System",
    description:
      "Automated class schedule generation and conflict detection for faculty assignments, built on PHP, jQuery, MySQL and Bootstrap, with role-based access for administrators and faculty and a responsive interface for managing schedules and availability.",
    tags: ["php", "mysql", "jquery", "bootstrap"],
    content: "/facultyscheduling/login-page.png",
    deployed: false,
    preview: [
      { image: "/facultyscheduling/login-account.png", description: "Login Account" },
      { image: "/facultyscheduling/register-account.png", description: "Register Account" },
      { image: "/facultyscheduling/user-schedules.png", description: "User Schedules" },
      { image: "/facultyscheduling/schedule an appointment.png", description: "Schedule an Appointment" },
      { image: "/facultyscheduling/user-appointments.png", description: "User Appointments" },
      { image: "/facultyscheduling/faculty-schedules.png", description: "Faculty Schedules" },
      { image: "/facultyscheduling/appointment-requests.png", description: "Appointment Requests" },
      { image: "/facultyscheduling/approved-appointments.png", description: "Approved Appointments" },
      { image: "/facultyscheduling/declined-appointments.png", description: "Declined Appointments" },
      { image: "/facultyscheduling/admin-dashboard.png", description: "Admin Dashboard" },
      { image: "/facultyscheduling/faculty.png", description: "Faculty Management" },
      { image: "/facultyscheduling/users.png", description: "Users Management" },
      { image: "/facultyscheduling/archives.png", description: "Archives" },
    ],
  },

  {
    title: "Crime Reporting System",
    description:
      "A school project for the City of San Carlos built with PHP, Bootstrap and MySQL. Form validation keeps incoming report data clean and secure, and role-based access control manages user permissions.",
    tags: ["php", "mysql", "bootstrap"],
    content: "/ocrs/login-page.png",
    deployed: false,
    preview: [
      { image: "/ocrs/login-page.png", description: "User Login Page" },
      { image: "/ocrs/police-login.png", description: "Police Login" },
      { image: "/ocrs/admin-login.png", description: "Admin Login" },
      { image: "/ocrs/reports.png", description: "Pending Reports" },
      { image: "/ocrs/report-crime.png", description: "Report a Crime" },
      { image: "/ocrs/case-details.png", description: "Case Details" },
      { image: "/ocrs/proof.png", description: "Case Proof" },
      { image: "/ocrs/admin-dashboard.png", description: "Admin Dashboard" },
      { image: "/ocrs/admin-reports.png", description: "Admin Reports" },
      { image: "/ocrs/crime-summary.png", description: "Crime Summary" },
    ],
  },
];


  return (
    <div className=' '>
      <h1 className='text-4xl font-bold mb-5 text-center'>
          MY PROJECTS
      </h1>
      <p className='text-center text-muted-foreground max-w-2xl mx-auto px-4 mb-2'>
        Systems where I designed the data model, validated the data coming in, and served it through APIs.
      </p>
      <div className='max-w-screen'>


      <StickyScroll content={projects}/>
            </div>
    </div>
  )
}

export default Projects
