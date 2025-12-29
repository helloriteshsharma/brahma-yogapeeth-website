import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer
      className="bg-gradient-to-r from-blue-200 via-white to-blue-100
                 text-gray-900 pt-16"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-16 grid md:grid-cols-4 gap-10">

        {/* Logo & About */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-blue-600">BRAHMA YOGAPEETH</h2>
          <p className="text-gray-700">
            At the heart of Rishikesh, India, Brahma Yogapeeth stands as a beacon for genuine yogic wisdom. 
            We specialize in bringing the authentic, profound teachings of yoga to life, offering a transformative journey.
          </p>
        </div>

        {/* Quick Links */}
        <div className="space-y-3">
          <h3 className="font-semibold text-blue-600">Quick Links</h3>
          <ul className="space-y-2">
            {["Home","About Us","Choose Us","Gallery","Contact Us","FAQ","T & C","Privacy Policy"].map((item, idx) => (
              <li key={idx}>
                <Link
                  to={item === "Home" ? "/" : `/${item.toLowerCase().replace(/ /g,"-")}`}
                  className="relative hover:text-blue-600 transition-colors after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-blue-600 after:transition-all after:duration-300 hover:after:w-full"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Useful Links */}
        <div className="space-y-3">
          <h3 className="font-semibold text-blue-600">Useful Links</h3>
          <ul className="space-y-2">
            {[
              { name: "TTC in Rishikesh", path: "/ttc-rishikesh" },
              { name: "TTC in Bali", path: "/ttc-bali" },
              { name: "TTC Online", path: "/ttc-online" },
              { name: "Yoga Retreats in Rishikesh", path: "/yoga-retreats" },
              { name: "Best Yoga School in Rishikesh", path: "/best-yoga-school" },
            ].map((link, idx) => (
              <li key={idx}>
                <Link
                  to={link.path}
                  className="relative hover:text-blue-600 transition-colors after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-blue-600 after:transition-all after:duration-300 hover:after:w-full"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div className="">
          <h3 className="font-semibold text-blue-600">Registered Office</h3>
          <p className="text-gray-700">
            Wellness Retreat By Brahma Yogapeeth LLP<br/>
            Jonk gao near swarg Asharam Ram jhuala <br/> Rishikesh 
          </p>
          <p className="text-gray-700">📞 +91 9368979367</p>
          <p className="text-gray-700">✉ brahmayogapeeth.foundation@gmail.com</p>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="mt-12 border-t border-gray-300 pt-6 text-center text-gray-500 text-sm">
        © 2025 Brahma Yogapeeth. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
