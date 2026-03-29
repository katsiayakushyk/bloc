import Image from 'next/image';
import Link from 'next/link';
import { useTranslation } from 'next-i18next';
import { Community } from '@/types';

interface CommunityCardProps {
  community: Community;
}

export default function CommunityCard({ community }: CommunityCardProps) {
  const { t } = useTranslation('common');

  return (
    <Link href={`/community/${community.slug}`} className="card group block">
      <div className="relative h-48 overflow-hidden">
        <Image
          src={community.coverImage}
          alt={community.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-bold text-off-black text-base leading-snug">
            {community.name}
          </h3>
          <span className="tag shrink-0">{t(`categories.${community.category}`)}</span>
        </div>

        <p className="text-sm text-[#6B6B6B] leading-relaxed mb-4 line-clamp-2">
          {community.shortDescription}
        </p>

        <div className="flex items-center gap-1.5 text-xs text-[#A0A0A0]">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span>
            <span className="font-medium text-off-black">{t('card.next_meeting')}:</span>{' '}
            {community.nextMeeting}
          </span>
        </div>

        <div className="flex items-center gap-1.5 text-xs text-[#A0A0A0] mt-1.5">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span>{community.neighborhood}</span>
        </div>
      </div>
    </Link>
  );
}
