import { ChevronRight, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { IMAGES, SIDEBAR_LINKS } from '../../lib/data';

export function Sidebar() {
  return (
    <aside className="space-y-8">
      <div>
        <h3 className="mb-4 border-b-2 border-adora-red pb-2.5 text-base font-bold text-adora-red">
          Secondary Menu
        </h3>
        <ul>
          {SIDEBAR_LINKS.map((link) => {
            const className =
              'flex items-center gap-2 py-2.5 text-[13px] text-adora-muted transition-all hover:pl-2 hover:text-adora-red';
            return (
              <li key={link} className="border-b border-gray-200">
                {link === 'Get in touch' ? (
                  <Link to="/contact" className={className}>
                    <ChevronRight size={10} className="text-gray-300" />
                    {link}
                  </Link>
                ) : (
                  <a href="#" className={className}>
                    <ChevronRight size={10} className="text-gray-300" />
                    {link}
                  </a>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      <div>
        <h3 className="mb-4 border-b-2 border-adora-red pb-2.5 text-base font-bold text-adora-red">
          About Us
        </h3>
        <img
          src={IMAGES.office}
          alt="Modern office workspace"
          className="mb-3 rounded object-cover shadow-md"
          width={280}
          height={160}
        />
        <p className="text-[13px] leading-relaxed text-adora-muted">
          Adora is a premium business template crafted for professionals who demand excellence.
          Built with React, TypeScript, and Framer Motion.
        </p>
      </div>

      <div>
        <h3 className="mb-4 border-b-2 border-adora-red pb-2.5 text-base font-bold text-adora-red">
          Quick Contact
        </h3>
        <ul className="space-y-1 text-[13px] text-adora-muted">
          <li>
            <a href="tel:18005552121" className="flex items-center gap-2 py-2 hover:text-adora-red">
              <Phone size={12} /> 1 (800) 555-2121
            </a>
          </li>
          <li>
            <a href="mailto:info@adora.com" className="flex items-center gap-2 py-2 hover:text-adora-red">
              <Mail size={12} /> info@adora.com
            </a>
          </li>
          <li className="flex items-center gap-2 py-2">
            <MapPin size={12} /> New York, NY
          </li>
        </ul>
      </div>
    </aside>
  );
}
