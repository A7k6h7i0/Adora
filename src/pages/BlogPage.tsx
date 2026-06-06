import { BlogCard } from '../components/blog/BlogCard';
import { Navigation } from '../components/layout/Navigation';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { Sidebar } from '../components/ui/Sidebar';
import { BLOG_POSTS } from '../lib/data';

export function BlogPage() {
  return (
    <>
      <Navigation />
      <Breadcrumb items={[{ label: 'Home', path: '/' }, { label: 'Blog' }]} />
      <section className="bg-adora-light py-9 pb-16">
        <div className="mx-auto max-w-[1140px] px-5">
          <div className="grid gap-10 lg:grid-cols-[1fr_280px]">
            <div>
              {BLOG_POSTS.map((post, i) => (
                <BlogCard key={post.title} {...post} delay={i * 0.1} />
              ))}
            </div>
            <Sidebar />
          </div>
        </div>
      </section>
    </>
  );
}
