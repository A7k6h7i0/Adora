import { Link } from 'react-router-dom';

interface BreadcrumbProps {
  items: { label: string; path?: string }[];
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <div className="border-b border-gray-200 bg-white py-2.5 text-xs text-gray-400">
      <div className="mx-auto max-w-[1140px] px-5">
        {items.map((item, i) => (
          <span key={item.label}>
            {i > 0 && <span className="mx-1.5">&gt;</span>}
            {item.path ? (
              <Link to={item.path} className="text-adora-muted hover:text-adora-red">
                {item.label}
              </Link>
            ) : (
              <span>{item.label}</span>
            )}
          </span>
        ))}
      </div>
    </div>
  );
}
