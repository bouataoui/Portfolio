import { Github, Linkedin, Mail, MapPin, Phone, Download } from 'lucide-react';
import profileImg from "../img/cv1.jpg";

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 text-white">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iIzIyMiIgc3Ryb2tlLXdpZHRoPSIwLjUiIG9wYWNpdHk9IjAuMSIvPjwvZz48L3N2Zz4=')] opacity-20"></div>

      <div className="relative max-w-6xl mx-auto px-6 py-24 md:py-32">
        <div className="text-center space-y-6">
          <div className="inline-block">
            <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-blue-400 to-cyan-400 p-1 shadow-2xl">
              <div className="w-full h-full rounded-full bg-slate-800 flex items-center justify-center text-5xl font-bold">
                <img src={profileImg} alt="Profile" className="w-full h-full object-cover rounded-full" />
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
              Mohamed Reda Bouataoui
            </h1>
            <p className="text-2xl md:text-3xl text-blue-300 font-light">
              Web Developer & AI Engineer
            </p>
            <p className="text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Computer Science & Networks Engineering Student | Looking for PFE Internship in Web Development & AI
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-6 pt-6">
            <a href="tel:+212696391929" className="flex items-center gap-2 text-slate-300 hover:text-blue-400 transition-colors">
              <Phone className="w-5 h-5" />
              <span>+212 696-391929</span>
            </a>
            <a href="mailto:bouataoui09@gmail.com" className="flex items-center gap-2 text-slate-300 hover:text-blue-400 transition-colors">
              <Mail className="w-5 h-5" />
              <span>bouataoui09@gmail.com</span>
            </a>
            <div className="flex items-center gap-2 text-slate-300">
              <MapPin className="w-5 h-5" />
              <span>Marrakech, Morocco</span>
            </div>
          </div>

          <div className="flex justify-center gap-4 pt-4">
            <a
              href="https://www.linkedin.com/in/bouataoui"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-white/10 hover:bg-white/20 rounded-full backdrop-blur-sm transition-all hover:scale-110"
            >
              <Linkedin className="w-6 h-6" />
            </a>
            <a
              href="https://github.com/bouataoui"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-white/10 hover:bg-white/20 rounded-full backdrop-blur-sm transition-all hover:scale-110"
            >
              <Github className="w-6 h-6" />
            </a>
          </div>

          <div className="pt-8 flex flex-wrap justify-center gap-4">
              <a
                href="#contact"
                className="inline-block px-8 py-4 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105"
              >
                Get In Touch
              </a>
             <a
                href="/CV_Mohamed_Reda.pdf"  // path to your PDF
                download  // triggers direct download
                className="inline-flex items-center gap-2 px-8 py-4 bg-cyan-500 hover:bg-cyan-600 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105"
              >
                <Download className="w-5 h-5" />
                Download CV
              </a>
            </div>


        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-400 to-transparent"></div>
    </section>
  );
}
