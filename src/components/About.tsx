import { Briefcase, GraduationCap, Target, Globe } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">About Me</h2>
          <div className="w-20 h-1 bg-blue-500 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-lg text-slate-700 leading-relaxed">
              I'm a passionate Computer Science & Networks Engineering student at EMSI,
              specializing in full-stack web development and artificial intelligence.
              With hands-on experience in React, Laravel, and modern web technologies,
              I create efficient and user-friendly applications.
            </p>
            <p className="text-lg text-slate-700 leading-relaxed">
              Currently seeking a PFE internship opportunity starting February 2026 to apply
              my skills in web development and AI, while contributing to innovative projects
              that make a real impact.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <div className="flex items-center gap-2 text-slate-600">
                <Globe className="w-5 h-5 text-blue-500" />
                <span className="font-medium">English (Fluent)</span>
              </div>
              <div className="flex items-center gap-2 text-slate-600">
                <Globe className="w-5 h-5 text-blue-500" />
                <span className="font-medium">French (Intermediate)</span>
              </div>
              <div className="flex items-center gap-2 text-slate-600">
                <Globe className="w-5 h-5 text-blue-500" />
                <span className="font-medium">Arabic (Native)</span>
              </div>
            </div>
          </div>

          <div className="grid gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-blue-500 rounded-lg">
                  <GraduationCap className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-2">Education</h3>
                  <p className="text-slate-700">Engineering Degree in Computer Science & Networks</p>
                  <p className="text-sm text-slate-600 mt-1">EMSI, 2023-2026</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-green-500 rounded-lg">
                  <Briefcase className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-2">Experience</h3>
                  <p className="text-slate-700">Front-End Developer Intern (React)</p>
                  <p className="text-sm text-slate-600 mt-1">Trainvest, July-Sept 2025</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-amber-50 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-orange-500 rounded-lg">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-2">Goal</h3>
                  <p className="text-slate-700">PFE Internship in Web Dev & AI</p>
                  <p className="text-sm text-slate-600 mt-1">Starting February 2026 (4-6 months)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
