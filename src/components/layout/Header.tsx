import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export function Header() {
  return (
    <header className="relative z-50 bg-gradient-to-b from-[#2d2d2d] to-adora-dark">
      <div className="mx-auto max-w-[1140px] px-5">
        <Link to="/">
          <motion.div
            className="inline-block rounded-b-md bg-adora-dark px-7 pb-5 pt-4"
            whileHover={{ y: -2 }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            <h1 className="flex items-center gap-2 text-[32px] font-bold tracking-tight text-white">
              <span className="inline-block h-2.5 w-2.5 shrink-0 bg-adora-red" />
              Adora
            </h1>
            <span className="mt-0.5 block text-[11px] tracking-wide text-gray-400">
              Premium Business Template
            </span>
          </motion.div>
        </Link>
      </div>
    </header>
  );
}
