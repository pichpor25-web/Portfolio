import { FaFacebook, FaTelegram, FaFacebookMessenger, FaTwitter } from "react-icons/fa";
import { MdAddIcCall, MdEmail } from "react-icons/md";
import { contact } from "../data/projects.js";

const footerLinks = ["Home", "About", "Experience", "Resume", "Contact"];

const socialLinks = [
  { 
    Icon: FaFacebook, 
    link: "https://web.facebook.com/?_rdc=1&_rdr#", 
    label: "Facebook" 
  },
  { 
    Icon: FaTelegram, 
    link: "https://t.me/pechpor", 
    label: "Telegram" 
  },
  { 
    Icon: FaFacebookMessenger, 
    link: "https://www.messenger.com/t/24242525865351434/", 
    label: "Messenger" 
  },
  { 
    Icon: FaTwitter, 
    link: "https://twitter.com/yourprofile", 
    label: "Twitter" 
  },
];

export default function Footer() {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="w-full bg-slate-950 border-t border-slate-800/80 text-slate-200 px-4 sm:px-6 md:px-8 lg:px-10 py-8 sm:py-10 md:py-12">
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 md:gap-10">
        
        {/* Stay Connected */}
        <div>
          <h2 className="text-base sm:text-lg md:text-xl font-semibold text-slate-100">
            Stay Connected
          </h2>
          <div className="w-8 h-1 sm:w-10 sm:h-1 bg-amber-400 my-1.5 sm:my-2 md:my-3 rounded-full" />
          <p className="text-slate-400 text-xs sm:text-sm md:text-base leading-relaxed">
            Open to opportunities and collaborations. Feel free to reach out!
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-base sm:text-lg md:text-xl font-semibold text-slate-100">
            Quick Links
          </h2>
          <div className="w-8 h-1 sm:w-10 sm:h-1 bg-amber-400 my-1.5 sm:my-2 md:my-3 rounded-full" />
          <ul className="space-y-1.5 sm:space-y-2 text-slate-400 text-xs sm:text-sm md:text-base">
            {footerLinks.map((item) => (
              <li key={item}>
                <button
                  onClick={() => {
                    const id = item.toLowerCase();
                    if (id === "home") {
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    } else {
                      scrollToSection(id);
                    }
                  }}
                  className="hover:text-amber-400 transition-colors duration-200 text-left w-full"
                >
                  {item}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h2 className="text-base sm:text-lg md:text-xl font-semibold text-slate-100">
            Contact
          </h2>
          <div className="w-8 h-1 sm:w-10 sm:h-1 bg-amber-400 my-1.5 sm:my-2 md:my-3 rounded-full" />
          <div className="text-slate-400 text-xs sm:text-sm md:text-base space-y-2">
            <p>{contact.location}</p>
            <div className="flex items-center gap-2">
              <MdAddIcCall className="text-amber-400 text-sm sm:text-base flex-shrink-0" />
              <span>{contact.phone}</span>
            </div>
            <div className="flex items-center gap-2">
              <MdEmail className="text-amber-400 text-sm sm:text-base flex-shrink-0" />
              <span>{contact.email}</span>
            </div>
          </div>
        </div>

        {/* Social */}
        <div>
          <h2 className="text-base sm:text-lg md:text-xl font-semibold text-slate-100">
            Social
          </h2>
          <div className="w-8 h-1 sm:w-10 sm:h-1 bg-amber-400 my-1.5 sm:my-2 md:my-3 rounded-full" />
          <div className="flex gap-2 sm:gap-3 md:gap-4">
            {socialLinks.map((social, i) => (
              <a
                key={i}
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 sm:p-2.5 md:p-3 rounded-full bg-slate-800 hover:bg-amber-400 hover:text-slate-950 transition-all duration-300 hover:scale-110 transform"
                aria-label={social.label}
              >
                <social.Icon className="text-sm sm:text-base md:text-lg" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800/80 mt-6 sm:mt-8 md:mt-10 pt-4 sm:pt-5 text-center text-slate-500 text-xs sm:text-sm">
        <p>
          © {new Date().getFullYear()}{" "}
          <span className="text-amber-400 font-medium">Pech Por</span>. 
          Built with React &amp; Tailwind CSS.
        </p>
      </div>
    </footer>
  );
}