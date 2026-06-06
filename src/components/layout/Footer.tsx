import { ChevronRight, Globe, Mail, MapPin, Phone, Share2, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { IMAGES } from '../../lib/data';

export function Footer() {
  return (
    <footer className="bg-adora-dark text-gray-400">
      <div className="mx-auto max-w-[1140px] px-5 pt-12">
        <div className="grid gap-10 pb-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <h4 className="mb-4 text-base font-bold text-white">About Adora</h4>
            <p className="mb-4 text-sm leading-relaxed">
              Adora is a premium business and portfolio template built with React, TypeScript, and
              Framer Motion. Show off your work with style.
            </p>
            <div className="flex gap-2.5">
              {[Globe, Share2, Users, Mail].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-[#333] text-white transition-all hover:-translate-y-1 hover:bg-adora-red"
                  aria-label="Social link"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-base font-bold text-white">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {[
                { label: 'Home', to: '/' },
                { label: 'Portfolio', to: '/portfolio' },
                { label: 'Blog', to: '/blog' },
                { label: 'Contact', to: '/contact' },
                { label: 'About Us', to: '/sidebar' },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="flex items-center gap-1.5 transition-all hover:pl-1 hover:text-adora-red-hover"
                  >
                    <ChevronRight size={8} />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-base font-bold text-white">Recent Posts</h4>
            {[
              { title: 'Sample blog post title here', date: 'March 5, 2011', img: IMAGES.thumb1 },
              { title: 'Design trends for 2024', date: 'February 18, 2011', img: IMAGES.thumb2 },
            ].map((post) => (
              <div key={post.title} className="mb-4 flex gap-3">
                <img src={post.img} alt="" className="h-[60px] w-[60px] rounded object-cover" width={60} height={60} />
                <div>
                  <Link to="/blog" className="block text-sm font-bold text-white hover:text-adora-red-hover">
                    {post.title}
                  </Link>
                  <span className="text-[11px] text-gray-500">{post.date}</span>
                </div>
              </div>
            ))}
          </div>

          <div>
            <h4 className="mb-4 text-base font-bold text-white">Contact Info</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <MapPin size={14} />
                123 Business Ave, Suite 100
              </li>
              <li>
                <a href="tel:18005552121" className="flex items-center gap-2 hover:text-adora-red-hover">
                  <Phone size={14} />
                  1 (800) 555-2121
                </a>
              </li>
              <li>
                <a href="mailto:info@adora.com" className="flex items-center gap-2 hover:text-adora-red-hover">
                  <Mail size={14} />
                  info@adora.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#333] py-5 text-center text-xs">
          <p>
            &copy; 2024{' '}
            <Link to="/" className="text-adora-red hover:text-adora-red-hover">
              Adora
            </Link>{' '}
            - Premium Business Template. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
