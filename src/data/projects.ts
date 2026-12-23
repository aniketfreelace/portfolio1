import type { Project } from '../types'

/**
 * ───────────────────────────────────────────────────────────
 *  Projects — the single source of truth for project cards
 *  and the /projects/:slug detail pages.
 *
 *  • Screenshots: drop files into /public/projects/ and set
 *    `media: { desktop: '/projects/gym-desktop.webp', mobile: '/projects/gym-mobile.webp' }`.
 *    Until then a coded interface preview is shown.
 *  • Links: `liveUrl` / `repoUrl` buttons render ONLY when set.
 *  • Keep claims factual — no invented metrics or usage numbers.
 * ───────────────────────────────────────────────────────────
 */
export const projects: Project[] = [
  {
    slug: 'gymconnect',
    name: 'GymConnect',
    category: 'Gym Management Platform',
    summary:
      'A comprehensive gym management platform designed to simplify gym operations and improve member experiences.',
    description:
      'GymConnect brings the day-to-day running of a gym into one system. Owners manage members, memberships, trainers and branches from a web dashboard, while members check in with a QR code and track their membership from a mobile app.',
    objective:
      'Replace scattered registers, spreadsheets and chat threads with a single platform that handles gym operations for owners and gives members a smooth, self-service experience.',
    problems: [
      'Attendance recorded by hand is slow at peak hours and hard to audit later.',
      'Membership renewals and expiries are easy to miss without a central record.',
      'Personal-training sessions and trainer assignments are difficult to track accurately.',
      'Gyms with more than one location need a consolidated view across branches.',
    ],
    features: [
      { title: 'Gym owner dashboard', description: 'A central overview of members, memberships, check-ins and branches.' },
      { title: 'Member management', description: 'Profiles, plans, history and status for every member in one place.' },
      { title: 'QR-based check-in', description: 'Members scan in at the front desk; attendance is recorded instantly.' },
      { title: 'Membership tracking', description: 'Plans, start and end dates, renewals and expiries.' },
      { title: 'Trainer management', description: 'Trainer profiles and their assigned members.' },
      { title: 'Personal training credits', description: 'Session credits tracked per member and deducted as sessions are used.' },
      { title: 'Branch management', description: 'Run multiple locations from a single account.' },
      { title: 'Member mobile application', description: 'Check-in, membership status and training details on the phone.' },
    ],
    tech: ['Node.js', 'Express.js', 'PostgreSQL', 'Prisma', 'Flutter', 'React', 'TypeScript', 'Docker'],
    platforms: ['Owner web dashboard', 'Member mobile app', 'REST API'],
    approach: [
      {
        title: 'Domain modelling',
        description:
          'Mapped gyms, branches, members, memberships, trainers and PT credits into a relational PostgreSQL schema managed with Prisma.',
      },
      {
        title: 'API layer',
        description:
          'Built a Node.js and Express REST API shared by the owner dashboard and the member app, with role-based access for owners and members.',
      },
      {
        title: 'Check-in flow',
        description:
          'Designed QR check-in so a scan validates the member and their active membership before attendance is recorded.',
      },
      {
        title: 'Mobile experience',
        description: 'Built the member application in Flutter for a single codebase across Android and iOS.',
      },
    ],
    preview: { desktop: 'gym-dashboard', mobile: 'gym-app' },
    media: { mobile: '/projects/gymconnect-app-explore.jpg' },
  },
  {
    slug: 'class-management-system',
    name: 'Class Management System',
    category: 'Education Management Platform',
    summary:
      'A complete digital management solution for coaching institutes and educational organizations.',
    description:
      'The Class Management System digitises how a coaching institute runs: administration, students, teachers, attendance and fees, plus dedicated applications for parents, students and teachers and a public website for the institute.',
    objective:
      'Give coaching institutes one connected system for administration and communication, so staff spend less time on paperwork and parents and students stay informed.',
    problems: [
      'Attendance and fee records kept on paper or in spreadsheets are hard to keep accurate.',
      'Parents have limited visibility into attendance and fee status.',
      'Teachers need a quick way to mark attendance without going through the office.',
      'Institutes need an online presence that connects to their actual operations.',
    ],
    features: [
      { title: 'Institute administration', description: 'Batches, classes, staff and institute-wide settings.' },
      { title: 'Student management', description: 'Admissions, profiles, batches and academic records.' },
      { title: 'Teacher management', description: 'Teacher profiles, subjects and batch assignments.' },
      { title: 'Attendance tracking', description: 'Daily attendance by batch with per-student history.' },
      { title: 'Fee management', description: 'Fee structures, payments, dues and receipts.' },
      { title: 'Parent & student apps', description: 'Attendance, fees and updates available on the phone.' },
      { title: 'Teacher mobile application', description: 'Mark attendance and manage batches from the classroom.' },
      { title: 'Institute website', description: 'A public website for the institute to present its courses.' },
    ],
    tech: ['React', 'TypeScript', 'Node.js', 'Express.js', 'PostgreSQL', 'Prisma', 'Flutter', 'Docker'],
    platforms: ['Admin web panel', 'Parent & student app', 'Teacher app', 'Institute website'],
    approach: [
      {
        title: 'Role-based structure',
        description:
          'Separated the product by audience — administrators, teachers, parents and students — each with the access and screens they need.',
      },
      {
        title: 'Shared data model',
        description:
          'Modelled students, batches, attendance and fees once so every application works from the same records.',
      },
      {
        title: 'Classroom-first mobile flows',
        description: 'Kept the teacher app focused on fast, few-tap attendance marking.',
      },
      {
        title: 'Connected website',
        description: 'Built the institute website as part of the same product rather than a separate brochure site.',
      },
    ],
    preview: { desktop: 'class-dashboard', mobile: 'class-app' },
  },
  {
    slug: 'roadmal',
    name: 'Roadma(L)',
    category: 'Engineering Student Learning Platform',
    summary:
      'An educational platform designed to help engineering students improve their technical skills and learning experience.',
    description:
      'Roadma(L) brings the things an engineering student needs to build technical skills into one place: coding practice with in-browser code execution, technical notes, learning resources, video lectures and an ATS-friendly resume builder.',
    objective:
      'Help engineering students learn and practise technical skills in one focused platform instead of jumping between many disconnected tools.',
    problems: [
      'Learning material for engineering students is scattered across many sites and formats.',
      'Practising code usually requires setting up a local environment first.',
      'Students often struggle to write resumes that pass applicant tracking systems.',
    ],
    features: [
      { title: 'Coding practice', description: 'Problems to practise programming and problem-solving skills.' },
      { title: 'Online code execution', description: 'Write and run code directly in the browser.' },
      { title: 'Technical notes', description: 'Structured notes on core technical subjects.' },
      { title: 'Learning resources', description: 'Curated resources organised by topic.' },
      { title: 'Video lectures', description: 'Lecture content alongside notes and practice.' },
      { title: 'ATS resume builder', description: 'Build clean, ATS-friendly resumes from structured inputs.' },
    ],
    tech: ['React', 'TypeScript', 'NestJS', 'PostgreSQL', 'Prisma', 'Redis', 'Docker'],
    platforms: ['Web platform'],
    approach: [
      {
        title: 'Learning-first structure',
        description: 'Organised notes, resources, lectures and practice around topics so students can move between them.',
      },
      {
        title: 'In-browser execution',
        description: 'Integrated an online code runner so students can practise without installing anything.',
      },
      {
        title: 'Career tooling',
        description: 'Added an ATS resume builder so the platform supports students beyond study.',
      },
    ],
    preview: { desktop: 'roadmal-editor', mobile: 'roadmal-app' },
  },
]

export const getProject = (slug: string) => projects.find((p) => p.slug === slug)
