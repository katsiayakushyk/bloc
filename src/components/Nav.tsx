import Link from 'next/link';
import { useRouter } from 'next/router';
import { useTranslation } from 'next-i18next';

export default function Nav() {
  const { t } = useTranslation('common');
  const router = useRouter();

  const isActive = (path: string) => router.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-[#F0F0F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link
            href="/"
            className="text-off-black font-black text-xl tracking-tight hover:opacity-70 transition-opacity"
          >
            Bloc
          </Link>

          <div className="flex items-center gap-1 sm:gap-2">
            <Link
              href="/browse"
              className={`text-sm font-medium px-4 py-2 rounded-full transition-all duration-200 ${
                isActive('/browse')
                  ? 'bg-off-black text-white'
                  : 'text-off-black hover:bg-[#F5F5F5]'
              }`}
            >
              {t('nav.browse')}
            </Link>
            <Link
              href="/claim"
              className={`text-sm font-medium px-4 py-2 rounded-full transition-all duration-200 ${
                isActive('/claim')
                  ? 'bg-off-black text-white'
                  : 'text-off-black hover:bg-[#F5F5F5]'
              }`}
            >
              {t('nav.claim')}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
