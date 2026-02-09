import { Award, ExternalLink } from 'lucide-react';

const certifications = [
  {
    name: 'Virtual Networks in Azure',
    provider: 'Microsoft via Coursera',
    category: 'Cloud Computing'
  },
  {
    name: 'Introduction to Cloud Computing',
    provider: 'IBM via Coursera',
    category: 'Cloud Computing'
  },
  {
    name: 'Containers with Docker & Kubernetes',
    provider: 'IBM via Coursera',
    category: 'DevOps'
  },
  {
    name: 'Java & Object-Oriented Programming',
    provider: 'University of Pennsylvania via Coursera',
    category: 'Programming'
  },
  {
    name: 'React Basics',
    provider: 'Meta via Coursera',
    category: 'Web Development'
  },
  {
    name: 'Advanced Styling with Responsive Design',
    provider: 'University of Michigan via Coursera',
    category: 'Web Development'
  },
  {
    name: 'JavaScript Programming',
    provider: 'Coursera',
    category: 'Programming'
  },
  {
    name: 'Object-Oriented Programming in C++',
    provider: 'Coursera',
    category: 'Programming'
  }
];

const categories = ['All', 'Cloud Computing', 'DevOps', 'Programming', 'Web Development'];

export default function Certifications() {
  return (
    <section id="certifications" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Certifications</h2>
          <div className="w-20 h-1 bg-blue-500 mx-auto mb-6"></div>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Continuously expanding my knowledge through professional certifications and online courses
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="group bg-gradient-to-br from-slate-50 to-blue-50 rounded-xl p-6 border border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg shrink-0 group-hover:scale-110 transition-transform">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {cert.name}
                  </h3>
                  <p className="text-slate-700 mb-2">{cert.provider}</p>
                  <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-sm font-medium rounded-full">
                    {cert.category}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="https://www.coursera.org"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all"
          >
            <span>View More on Coursera</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
