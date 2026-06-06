import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { ContactForm } from '../components/contact/ContactForm';
import { Navigation } from '../components/layout/Navigation';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { IMAGES } from '../lib/data';

export function ContactPage() {
  return (
    <>
      <Navigation />
      <Breadcrumb items={[{ label: 'Home', path: '/' }, { label: 'Contact' }]} />
      <section className="bg-adora-light py-9 pb-16">
        <div className="mx-auto max-w-[1140px] px-5">
          <h1 className="mb-4 text-[28px] font-bold text-adora-red">Contact Us</h1>
          <p className="mb-8 max-w-2xl leading-relaxed text-adora-muted">
            We&apos;d love to hear from you. Fill out the form below and our team will get back to
            you within 24 hours.
          </p>

          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <h3 className="mb-4 text-lg font-bold text-adora-red">Get In Touch</h3>
              <p className="mb-6 leading-relaxed text-adora-muted">
                Whether you have a question about features, pricing, or need a demo — our team is
                ready to answer all your questions.
              </p>
              <ul className="mb-6 space-y-3 text-sm text-adora-muted">
                {[
                  { icon: MapPin, text: '123 Business Avenue, Suite 100, New York, NY 10001' },
                  { icon: Phone, text: '1 (800) 555-2121', href: 'tel:18005552121' },
                  { icon: Mail, text: 'info@adora.com', href: 'mailto:info@adora.com' },
                  { icon: Clock, text: 'Mon - Fri: 9:00 AM - 6:00 PM' },
                ].map(({ icon: Icon, text, href }) => (
                  <li key={text} className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-adora-red text-white">
                      <Icon size={14} />
                    </span>
                    {href ? (
                      <a href={href} className="hover:text-adora-red">{text}</a>
                    ) : (
                      text
                    )}
                  </li>
                ))}
              </ul>
              <div className="overflow-hidden rounded shadow-md">
                <img
                  src={IMAGES.map}
                  alt="City map aerial view"
                  className="h-[200px] w-full object-cover"
                  width={500}
                  height={200}
                />
              </div>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
