import { Code2, Database, Wrench, Cloud, Users, Lightbulb } from 'lucide-react';

const skillCategories = [
  {
    title: 'Programming Languages',
    icon: Code2,
    color: 'from-blue-500 to-cyan-500',
    skills: ['PHP', 'Java', 'JavaScript', 'C++', 'HTML5', 'CSS3', 'Python']
  },
  {
    title: 'Frameworks & Libraries',
    icon: Wrench,
    color: 'from-green-500 to-emerald-500',
    skills: ['React.js', 'Node.js', 'Express.js', 'Laravel', 'Spring Boot', 'Bootstrap', 'TailwindCSS']
  },
  {
    title: 'Databases',
    icon: Database,
    color: 'from-orange-500 to-amber-500',
    skills: ['MySQL', 'MongoDB', 'Microsoft Access', 'Database Design', 'SQL']
  },
  {
    title: 'Tools & Technologies',
    icon: Cloud,
    color: 'from-purple-500 to-pink-500',
    skills: ['Git/GitHub', 'Docker', 'Kubernetes', 'Postman', 'VS Code', 'Azure', 'UML']
  },
  {
    title: 'AI & Machine Learning',
    icon: Lightbulb,
    color: 'from-cyan-500 to-teal-500',
    skills: ['TensorFlow', 'Keras', 'OpenCV', 'Deep Learning', 'Computer Vision', 'Neural Networks']
  },
  {
    title: 'Soft Skills',
    icon: Users,
    color: 'from-rose-500 to-red-500',
    skills: ['Problem Solving', 'Adaptability', 'Teamwork', 'Communication', 'Project Management']
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Skills & Expertise</h2>
          <div className="w-20 h-1 bg-blue-500 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6 border border-slate-100 hover:border-blue-200"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className={`p-3 rounded-lg bg-gradient-to-br ${category.color}`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">{category.title}</h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="px-4 py-2 bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-700 text-sm font-medium rounded-lg transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-8 border border-blue-100">
          <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">Additional Competencies</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">Full-Stack</div>
              <p className="text-slate-700">Web Development</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">Cloud</div>
              <p className="text-slate-700">Computing (Azure)</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600 mb-2">System</div>
              <p className="text-slate-700">Administration</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
