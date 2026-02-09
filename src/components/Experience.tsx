import { Briefcase, Calendar } from 'lucide-react';

const experiences = [
  {
    title: 'Front-End Developer Intern (React)',
    company: 'Trainvest',
    location: 'Marrakech, Morocco',
    period: 'July 2025 - September 2025',
    description: 'Water consumption management application development',
    achievements: [
      'Designed and developed dynamic web interface with React.js for water consumption visualization and tracking',
      'Integrated APIs for real-time data retrieval and updates',
      'Created reusable components and state management with React Hooks',
      'Optimized application performance and UX/UI',
      'Collaborated with technical team to implement secure authentication system'
    ],
    color: 'blue'
  },
  {
    title: 'Laravel Developer / IT Technician Intern',
    company: 'CT CONNECT',
    location: 'Tiznit, Morocco',
    period: 'July 2024 - August 2024',
    description: 'Student management application development',
    achievements: [
      'Developed student management application (Laravel, Bootstrap, PHP)',
      'Designed relational models and UML diagrams',
      'Technical assistance and workstation administration'
    ],
    color: 'green'
  },
  {
    title: 'IT Intern',
    company: 'Direction Provinciale de l\'Éducation',
    location: 'Tiznit, Morocco',
    period: 'March 2023 - April 2023',
    achievements: [
      'IT infrastructure maintenance and technical support'
    ],
    color: 'orange'
  },
  {
    title: 'Database Management Intern',
    company: 'Conseil Provincial',
    location: 'Tiznit, Morocco',
    period: 'April 2021 - May 2021',
    achievements: [
      'Interface creation and database management (Microsoft Access)'
    ],
    color: 'cyan'
  }
];

const colorClasses = {
  blue: 'from-blue-500 to-cyan-500',
  green: 'from-green-500 to-emerald-500',
  orange: 'from-orange-500 to-amber-500',
  cyan: 'from-cyan-500 to-teal-500'
};

export default function Experience() {
  return (
    <section id="experience" className="py-20 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Professional Experience</h2>
          <div className="w-20 h-1 bg-blue-500 mx-auto"></div>
        </div>

        <div className="relative">
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-slate-300 hidden md:block"></div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div key={index} className="relative md:ml-20">
                <div className={`absolute -left-[4.5rem] top-6 hidden md:block w-12 h-12 rounded-full bg-gradient-to-br ${colorClasses[exp.color as keyof typeof colorClasses]} shadow-lg flex items-center justify-center`}>
                  <Briefcase className="w-6 h-6 text-white" />
                </div>

                <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-slate-900 mb-2">{exp.title}</h3>
                      <p className="text-lg font-semibold text-blue-600 mb-1">{exp.company}</p>
                      <p className="text-slate-600">{exp.location}</p>
                    </div>
                    <div className="flex items-center gap-2 text-slate-600 bg-slate-100 px-4 py-2 rounded-full">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm font-medium">{exp.period}</span>
                    </div>
                  </div>

                  {exp.description && (
                    <p className="text-slate-700 mb-4 italic">{exp.description}</p>
                  )}

                  <ul className="space-y-2">
                    {exp.achievements.map((achievement, i) => (
                      <li key={i} className="flex items-start gap-3 text-slate-700">
                        <span className="text-blue-500 mt-1.5">•</span>
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
