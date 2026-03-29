import { useTranslation } from 'next-i18next';

export default function Footer() {
  const { t } = useTranslation('common');
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#F0F0F0] mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between">
          <span className="text-sm font-black tracking-tight text-off-black">Bloc</span>
          <span className="text-sm text-[#A0A0A0]">
            {t('footer.copy', { year })}
          </span>
        </div>
      </div>
    </footer>
  );
}
