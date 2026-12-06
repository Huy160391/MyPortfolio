import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Briefcase, Heart } from 'lucide-react';
import { DarkModeToggle } from './DarkModeToggle';

export type PortfolioPage = 'work' | 'life';

interface NavigationProps {
  activePage: PortfolioPage;
  onPageChange: (page: PortfolioPage) => void;
}

export function Navigation({ activePage, onPageChange }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const pageSwitcher = (
    <div
      className="portfolio-page-switcher flex items-center rounded-full bg-gray-100 dark:bg-gray-800 p-1"
      role="group"
      aria-label="Portfolio pages"
    >
      <button
        type="button"
        aria-current={activePage === 'work' ? 'page' : undefined}
        onClick={() => onPageChange('work')}
        className={`portfolio-page-option flex items-center gap-2 rounded-full px-4 py-2 transition-all duration-300 ${
          activePage === 'work'
            ? 'bg-white dark:bg-gray-700 text-[#00A86B] shadow-sm'
            : 'text-gray-600 dark:text-gray-300 hover:text-[#00A86B]'
        }`}
      >
        <Briefcase className="h-4 w-4" />
        My Work
      </button>
      <button
        type="button"
        aria-current={activePage === 'life' ? 'page' : undefined}
        onClick={() => onPageChange('life')}
        className={`portfolio-page-option flex items-center gap-2 rounded-full px-4 py-2 transition-all duration-300 ${
          activePage === 'life'
            ? 'bg-white dark:bg-gray-700 text-[#00A86B] shadow-sm'
            : 'text-gray-600 dark:text-gray-300 hover:text-[#00A86B]'
        }`}
      >
        <Heart className="h-4 w-4" />
        My Life
      </button>
    </div>
  );

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white dark:bg-gray-900 shadow-lg py-4'
            : 'bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm py-6'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between">
            <div className="h-8 w-8 overflow-hidden rounded-full ring-2 ring-[#00A86B]">
              <img
                src="/img/avatar.jpg"
                alt="Nguyễn Quang Huy"
                className="h-full w-full object-cover"
              />
            </div>

            {pageSwitcher}

            <DarkModeToggle />
          </div>
        </div>
      </motion.nav>
    </>
  );
}
