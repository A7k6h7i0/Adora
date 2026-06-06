import { ArrowRight, MessageCircle } from 'lucide-react';
import { ScrollReveal } from '../ui/ScrollReveal';

interface BlogCardProps {
  title: string;
  comments: number;
  author: string;
  category: string;
  date: string;
  image: string;
  excerpt: readonly string[];
  delay?: number;
}

export function BlogCard({
  title,
  comments,
  author,
  category,
  date,
  image,
  excerpt,
  delay = 0,
}: BlogCardProps) {
  return (
    <ScrollReveal delay={delay}>
      <article className="mb-8 rounded bg-white p-8 shadow-md">
        <div className="mb-4 flex items-start justify-between gap-4">
          <h2 className="flex-1 text-xl font-bold text-adora-red hover:text-adora-red-dark">
            <a href="#">{title}</a>
          </h2>
          <span className="flex shrink-0 items-center gap-1 rounded-full bg-adora-light px-3 py-1 text-xs text-gray-400">
            <MessageCircle size={12} />
            {comments}
          </span>
        </div>
        <p className="mb-5 text-xs text-gray-400">
          Posted by <a href="#" className="text-adora-red">{author}</a> in{' '}
          <a href="#" className="text-adora-red">{category}</a> | {date}
        </p>
        <div className="mb-5 border-[3px] border-white shadow-md">
          <img src={image} alt={title} className="h-[300px] w-full object-cover" width={800} height={300} />
        </div>
        {excerpt.map((p) => (
          <p key={p.slice(0, 20)} className="mb-4 leading-relaxed text-adora-muted">
            {p}
          </p>
        ))}
        <a href="#" className="inline-flex items-center gap-1 text-sm font-bold text-adora-red transition-all hover:gap-2">
          Read More <ArrowRight size={14} />
        </a>
      </article>
    </ScrollReveal>
  );
}
