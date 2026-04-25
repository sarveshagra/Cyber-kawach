import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-slate-950 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <span className="text-2xl">🛡️</span>
              <span className="text-xl font-bold bg-gradient-to-r from-cyber-accent to-primary-400 bg-clip-text text-transparent">
                साइबर कवच
              </span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              भारत का अग्रणी साइबर सुरक्षा जागरूकता मंच।
              हम हिंदी में सरल भाषा में डिजिटल सुरक्षा की जानकारी प्रदान करते हैं।
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-4">त्वरित लिंक</h4>
            <ul className="space-y-2">
              {[
                { name: "होम", href: "#home" },
                { name: "सुरक्षा टिप्स", href: "#blog" },
                { name: "AI सहायक", href: "#chatbot" },
                { name: "संपर्क करें", href: "#contact" },
              ].map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-500 hover:text-primary-400 text-sm transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Important Links */}
          <div>
            <h4 className="text-white font-bold mb-4">महत्वपूर्ण लिंक</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://cybercrime.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-500 hover:text-primary-400 text-sm transition-colors"
                >
                  राष्ट्रीय साइबर क्राइम पोर्टल
                </a>
              </li>
              <li>
                <span className="text-gray-500 text-sm">हेल्पलाइन: 1930</span>
              </li>
              <li>
                <a
                  href="https://www.cert-in.org.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-500 hover:text-primary-400 text-sm transition-colors"
                >
                  CERT-In
                </a>
              </li>
              <li>
                <a
                  href="https://www.meity.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-500 hover:text-primary-400 text-sm transition-colors"
                >
                  MeitY - इलेक्ट्रॉनिक्स मंत्रालय
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/5 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-600 text-sm">
              © 2026 साइबर कवच (Cyber Kavach)। सर्वाधिकार सुरक्षित।
            </p>
            <p className="text-gray-600 text-sm">
              डिजिटल भारत के लिए सुरक्षित इंटरनेट 🇮🇳
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
