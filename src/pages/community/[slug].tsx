import Image from 'next/image';
import Link from 'next/link';
import Head from 'next/head';
import { GetStaticPaths, GetStaticProps } from 'next';
import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import Layout from '@/components/Layout';
import { communities } from '@/data/communities';
import { Community } from '@/types';

interface CommunityDetailProps {
  community: Community;
}

export default function CommunityDetail({ community }: CommunityDetailProps) {
  const { t } = useTranslation('common');

  return (
    <Layout>
      <Head>
        <title>{community.name} — Bloc Berlin</title>
        <meta name="description" content={community.shortDescription} />
      </Head>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {/* Back link */}
        <Link
          href="/browse"
          className="inline-flex items-center gap-1.5 text-sm text-[#A0A0A0] hover:text-off-black transition-colors mb-8 group"
        >
          <svg
            className="w-4 h-4 transition-transform group-hover:-translate-x-0.5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          {t('detail.back')}
        </Link>

        {/* Cover image */}
        <div className="relative w-full h-72 sm:h-96 rounded-2xl overflow-hidden mb-8">
          <Image
            src={community.coverImage}
            alt={community.name}
            fill
            priority
            sizes="(max-width: 896px) 100vw, 896px"
            className="object-cover"
          />
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Main */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <span className="tag">{t(`categories.${community.category}`)}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-black text-off-black tracking-tight mb-4">
              {community.name}
            </h1>

            <p className="text-lg text-[#6B6B6B] leading-relaxed mb-8">
              {community.description}
            </p>

            {/* Get in touch */}
            <button className="btn-primary text-base">
              {t('detail.get_in_touch')}
            </button>
          </div>

          {/* Meta sidebar */}
          <aside className="space-y-6">
            <div className="bg-[#F9F9F9] rounded-2xl p-6 space-y-5">
              <MetaItem
                icon={
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                }
                label={t('detail.neighborhood')}
                value={community.neighborhood}
              />

              <MetaItem
                icon={
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                }
                label={t('detail.schedule')}
                value={community.schedule}
              />

              <MetaItem
                icon={
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                }
                label={t('detail.next_meeting')}
                value={community.nextMeeting}
              />

              <div className="border-t border-[#EBEBEB] pt-5">
                <p className="text-xs font-bold uppercase tracking-widest text-[#A0A0A0] mb-2">
                  {t('detail.instagram')}
                </p>
                <p className="text-sm text-[#C0C0C0] italic">
                  {t('detail.instagram_placeholder')}
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </Layout>
  );
}

function MetaItem({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-widest text-[#A0A0A0] mb-1.5">
        {label}
      </p>
      <div className="flex items-start gap-2 text-sm font-medium text-off-black">
        <span className="text-[#A0A0A0] mt-0.5 shrink-0">{icon}</span>
        <span>{value}</span>
      </div>
    </div>
  );
}

export const getStaticPaths: GetStaticPaths = async ({ locales }) => {
  const paths = communities.flatMap((c) =>
    (locales ?? ['en']).map((locale) => ({ params: { slug: c.slug }, locale }))
  );
  return { paths, fallback: false };
};

export const getStaticProps: GetStaticProps = async ({ params, locale }) => {
  const community = communities.find((c) => c.slug === params?.slug);
  if (!community) return { notFound: true };

  return {
    props: {
      community,
      ...(await serverSideTranslations(locale ?? 'en', ['common'])),
    },
  };
};
