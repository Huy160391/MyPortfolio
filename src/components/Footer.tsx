import { Mail, Linkedin, Phone, Heart } from 'lucide-react';
import type { PortfolioPage } from './Navigation';

interface FooterProps {
  onPageChange: (page: PortfolioPage) => void;
}

export function Footer({ onPageChange }: FooterProps) {
  return (
    <footer className="bg-black dark:bg-gray-950 text-white py-12">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="h-10 w-10 overflow-hidden rounded-full ring-2 ring-[#00A86B]">
                <img src="/img/avatar.jpg" alt="" className="h-full w-full object-cover" />
              </div>
              <span>Nguyễn Quang Huy</span>
            </div>
            <p className="text-gray-400 dark:text-gray-500">
              Game Tester
              <br />
              Ensuring quality through precision and automation.
            </p>
          </div>

          <div>
            <h4 className="mb-4">Quick Links</h4>
            <div className="flex flex-col items-start gap-2">
              <button
                type="button"
                onClick={() => onPageChange('work')}
                className="text-gray-400 dark:text-gray-500 hover:text-[#00A86B] transition-colors"
              >
                My Work
              </button>
              <button
                type="button"
                onClick={() => onPageChange('life')}
                className="text-gray-400 dark:text-gray-500 hover:text-[#00A86B] transition-colors"
              >
                My Life
              </button>
            </div>
          </div>

          <div>
            <h4 className="mb-4">Connect</h4>
            <div className="space-y-3">
              <a
                href="mailto:huyqnse160391@gmail.com"
                className="flex items-center gap-2 text-gray-400 dark:text-gray-500 hover:text-[#00A86B] transition-colors"
              >
                <Mail className="h-5 w-5" />
                huyqnse160391@gmail.com
              </a>
              <a
                href="tel:0335412500"
                className="flex items-center gap-2 text-gray-400 dark:text-gray-500 hover:text-[#00A86B] transition-colors"
              >
                <Phone className="h-5 w-5" />
                0335412500
              </a>
              <a
                href="https://linkedin.com/in/nguyen-huy-shrike1002"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-400 dark:text-gray-500 hover:text-[#00A86B] transition-colors"
              >
                <Linkedin className="h-5 w-5" />
                LinkedIn Profile
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-800 dark:border-gray-900 text-center">
          <p className="text-gray-400 dark:text-gray-500 flex items-center justify-center gap-2">
            © {new Date().getFullYear()} Nguyễn Quang Huy. Made with <Heart className="h-4 w-4 text-[#00A86B]" /> and precision
          </p>
        </div>
      </div>
    </footer>
  );
}
