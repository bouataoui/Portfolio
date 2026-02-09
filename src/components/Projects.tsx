import { Brain, Briefcase, Bus, ExternalLink } from 'lucide-react';

const projects = [
  {
    title: 'SmartFace',
    subtitle: 'Facial Recognition System',
    description: 'AI-powered facial recognition application for secure authentication using image processing and machine learning algorithms.',
    technologies: ['Python', 'OpenCV', 'TensorFlow', 'Keras', 'Haar Cascades'],
    results: [
      '92% accuracy on LFW (Labeled Faces in the Wild) dataset',
      'Detection time optimized to less than 0.5s per image'
    ],
    icon: Brain,
    color: 'from-purple-500 to-pink-500'
  },
  {
    title: 'SmartCV & EMSI Portal Job',
    subtitle: 'AI-Powered Employment Platform',
    description: 'AI applications for employment including profile analysis and job recommendations to match candidates with opportunities.',
    technologies: ['React.js', 'Node.js', 'MongoDB'],
    results: [
      'Intelligent profile matching algorithm',
      'Automated job recommendations based on skills'
    ],
    icon: Briefcase,
    color: 'from-blue-500 to-cyan-500'
  },
  {
    title: 'Real-Time Transport Management',
    subtitle: 'Spring Boot API System',
    description: 'RESTful API developed with Spring Boot for processing real-time transport data including schedules, GPS positions, and delays.',
    technologies: ['Spring Boot', 'Java', 'REST API', 'Dijkstra/A* Algorithms'],
    results: [
      'Real-time data integration with SNCF/RATP APIs',
      'Route optimization using advanced algorithms',
      'Accurate waiting time calculations'
    ],
    icon: Bus,
    color: 'from-green-500 to-emerald-500'
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Academic Projects</h2>
          <div className="w-20 h-1 bg-blue-500 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <div
                key={index}
                className="group bg-white rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden border border-slate-100 hover:border-blue-200"
              >
                <div className={`h-2 bg-gradient-to-r ${project.color}`}></div>

                <div className="p-6">
                  <div className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${project.color} mb-4`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm font-semibold text-slate-600 mb-3">{project.subtitle}</p>
                  <p className="text-slate-700 mb-4 leading-relaxed">{project.description}</p>

                  <div className="mb-4">
                    <p className="text-sm font-semibold text-slate-900 mb-2">Technologies:</p>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-slate-100 text-slate-700 text-xs font-medium rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-slate-900 mb-2">Results:</p>
                    <ul className="space-y-1">
                      {project.results.map((result, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                          <span className="text-blue-500 mt-1">•</span>
                          <span>{result}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
