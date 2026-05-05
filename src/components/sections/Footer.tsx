import { Link } from "react-router-dom";
import {
  Laptop,
  Instagram,
  Twitter,
  Facebook,
  CheckCircle2,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="pt-20 pb-10 px-4 md:px-6 border-t border-white/5 bg-black text-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-20">
          {/* Brand Section */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-6 md:mb-8">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-green-500 rounded-xl flex items-center justify-center">
                <Laptop className="text-black w-6 h-6 md:w-7 md:h-7" />
              </div>
              <span className="text-2xl md:text-3xl font-black italic tracking-tighter uppercase">
                Smart<span className="text-green-500">Sport</span>
              </span>
            </div>
            <p className="text-gray-500 text-sm md:text-lg max-w-sm mb-8 italic leading-relaxed">
              Sport texnologiyalarining yangi davrini biz bilan birga quring.
              Kelajak endi qo'lingizda.
            </p>
            <div className="flex gap-4">
              {[Instagram, Twitter, Facebook].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-green-500 hover:text-black transition-all"
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Links Section */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {[
              {
                label: "Mahsulot",
                links: [
                  { name: "Xizmatlar", path: "/tournament" },
                  { name: "AI Tahlil", path: "/ranking" },
                  { name: "Xavfsizlik", path: "/privacy" },
                ],
              },
              {
                label: "Kompaniya",
                links: [
                  { name: "Biz haqimizda", path: "/support" },
                  { name: "Blog", path: "/news" },
                  { name: "Aloqa", path: "/contact" },
                ],
              },
              {
                label: "Huquqiy",
                links: [
                  { name: "Maxfiylik", path: "/privacy" },
                  { name: "Shartlar", path: "/terms" },
                ],
              },
            ].map((col, i) => (
              <div key={i}>
                <h4 className="text-white font-black uppercase text-[10px] md:text-xs tracking-[0.2em] mb-6 italic underline decoration-green-500 underline-offset-4">
                  {col.label}
                </h4>
                <ul className="space-y-4">
                  {col.links.map((link) => (
                    <li key={link.name}>
                      <Link
                        to={link.path}
                        className="text-gray-500 hover:text-green-400 text-xs md:text-sm font-bold uppercase transition-colors"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Section */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 text-[8px] md:text-[10px] font-bold uppercase tracking-widest text-gray-600">
            <CheckCircle2 size={12} className="text-green-500" /> Tizimlar
            onlayn v4.0.2
          </div>
          <p className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.3em] text-gray-600 text-center">
            © 2026 SMART SPORT WORLDWIDE. Samarkand, UZ.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
