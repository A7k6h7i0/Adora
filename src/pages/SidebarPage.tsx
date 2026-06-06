import { Navigation } from '../components/layout/Navigation';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { Sidebar } from '../components/ui/Sidebar';
import { IMAGES } from '../lib/data';
import { ScrollReveal } from '../components/ui/ScrollReveal';

export function SidebarPage() {
  return (
    <>
      <Navigation />
      <Breadcrumb items={[{ label: 'Home', path: '/' }, { label: 'Right sidebar' }]} />
      <section className="bg-adora-light py-9 pb-16">
        <div className="mx-auto max-w-[1140px] px-5">
          <div className="grid gap-10 lg:grid-cols-[1fr_280px]">
            <div>
              <h1 className="mb-4 text-[28px] font-bold text-adora-red">Right sidebar</h1>
              <p className="mb-8 max-w-2xl leading-relaxed text-adora-muted">
                This page demonstrates the right sidebar layout available in the Adora template.
                The sidebar can contain a secondary menu, widgets, and additional content.
              </p>

              <div className="grid gap-8 md:grid-cols-2">
                {[
                  {
                    title: '1/2',
                    text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
                  },
                  {
                    title: '1/2',
                    text: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt.',
                  },
                ].map((col) => (
                  <div key={col.title}>
                    <h3 className="mb-2.5 text-base font-bold text-adora-red">{col.title}</h3>
                    <p className="text-[13px] leading-relaxed text-adora-muted">{col.text}</p>
                  </div>
                ))}
              </div>

              <ScrollReveal className="mt-8">
                <img
                  src={IMAGES.team}
                  alt="Team meeting in modern conference room"
                  className="h-[350px] w-full rounded object-cover shadow-md"
                  width={700}
                  height={350}
                />
              </ScrollReveal>

              <div className="mt-8 grid gap-8 md:grid-cols-2">
                <div>
                  <h3 className="mb-2.5 text-base font-bold text-adora-red">Our Mission</h3>
                  <p className="text-[13px] leading-relaxed text-adora-muted">
                    We believe in creating exceptional digital experiences that help businesses grow.
                    Our team works tirelessly to deliver solutions that exceed expectations.
                  </p>
                </div>
                <div>
                  <h3 className="mb-2.5 text-base font-bold text-adora-red">Our Vision</h3>
                  <p className="text-[13px] leading-relaxed text-adora-muted">
                    To be the leading provider of premium web solutions, empowering businesses of all
                    sizes to establish a powerful online presence.
                  </p>
                </div>
              </div>
            </div>
            <Sidebar />
          </div>
        </div>
      </section>
    </>
  );
}
