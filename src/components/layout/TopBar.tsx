import { Mail, Phone } from 'lucide-react';

export function TopBar() {
  return (
    <div className="bg-adora-topbar py-1.5 text-xs text-white">
      <div className="mx-auto flex max-w-[1140px] justify-end gap-6 px-5">
        <a href="mailto:info@adora.com" className="flex items-center gap-1.5 transition-colors hover:text-adora-red-hover">
          <Mail size={12} />
          E-mail
        </a>
        <a href="tel:18005552121" className="flex items-center gap-1.5 transition-colors hover:text-adora-red-hover">
          <Phone size={12} />
          1 (800) 555-2121
        </a>
      </div>
    </div>
  );
}
