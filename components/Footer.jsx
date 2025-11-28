import { Facebook, Twitter, Instagram, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-gray-300 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* About */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex flex-col leading-none mb-4">
              <span className="text-[9px] tracking-[0.4em] text-gray-500 uppercase">
                HINDUSTAN
              </span>
              <span className="text-2xl font-black tracking-tight text-white">
                TIMES
              </span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              India&apos;s leading news source delivering latest breaking news,
              analysis and in-depth coverage.
            </p>
          </div>

          {/* Sections */}
          <div>
            <h3 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">
              Sections
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a 
                  href="#" 
                  className="text-gray-400 hover:text-white hover:translate-x-1 inline-block transition-all duration-200 ease-in-out"
                >
                  → India News
                </a>
              </li>
              <li>
                <a 
                  href="#" 
                  className="text-gray-400 hover:text-white hover:translate-x-1 inline-block transition-all duration-200 ease-in-out"
                >
                  → World News
                </a>
              </li>
              <li>
                <a 
                  href="#" 
                  className="text-gray-400 hover:text-white hover:translate-x-1 inline-block transition-all duration-200 ease-in-out"
                >
                  → Business
                </a>
              </li>
              <li>
                <a 
                  href="#" 
                  className="text-gray-400 hover:text-white hover:translate-x-1 inline-block transition-all duration-200 ease-in-out"
                >
                  → Technology
                </a>
              </li>
              <li>
                <a 
                  href="#" 
                  className="text-gray-400 hover:text-white hover:translate-x-1 inline-block transition-all duration-200 ease-in-out"
                >
                  → Sports
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">
              Company
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a 
                  href="#" 
                  className="text-gray-400 hover:text-white hover:translate-x-1 inline-block transition-all duration-200 ease-in-out"
                >
                  → About Us
                </a>
              </li>
              <li>
                <a 
                  href="#" 
                  className="text-gray-400 hover:text-white hover:translate-x-1 inline-block transition-all duration-200 ease-in-out"
                >
                  → Contact Us
                </a>
              </li>
              <li>
                <a 
                  href="#" 
                  className="text-gray-400 hover:text-white hover:translate-x-1 inline-block transition-all duration-200 ease-in-out"
                >
                  → Advertise
                </a>
              </li>
              <li>
                <a 
                  href="#" 
                  className="text-gray-400 hover:text-white hover:translate-x-1 inline-block transition-all duration-200 ease-in-out"
                >
                  → Careers
                </a>
              </li>
              <li>
                <a 
                  href="#" 
                  className="text-gray-400 hover:text-white hover:translate-x-1 inline-block transition-all duration-200 ease-in-out"
                >
                  → Terms of Use
                </a>
              </li>
            </ul>
          </div>

          {/* Follow us */}
          <div>
            <h3 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">
              Follow Us
            </h3>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-800 hover:bg-blue-600 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-800 hover:bg-blue-400 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-800 hover:bg-pink-600 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-800 hover:bg-red-600 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg"
                aria-label="YouTube"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 gap-4">
            <p>© 2025 Hindustan Times. All rights reserved.</p>
            <div className="flex gap-6 text-xs">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms & Conditions</a>
              <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
