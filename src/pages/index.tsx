import { useRouter } from 'next/router';
import { GetStaticProps } from 'next';
import Head from 'next/head';
import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import Layout from '@/components/Layout';
import CommunityCard from '@/components/CommunityCard';
import SearchBar from '@/components/SearchBar';
import { communities } from '@/data/communities';
import { Community } from '@/types';
import { useState } from 'react';

interface HomeProps {
  communities: Community[];
}

export default function Home({ communities }: HomeProps) {
  const { t } = useTranslation('common');
  const router = useRouter();
  const [search, setSearch] = useState('');

  const handleSearch = () => {
    if (search.trim()) {
      router.push(`/browse?q=${encodeURIComponent(search.trim())}`);
    }
  };

  const headlineLines = t('hero.headline').split('\n');

  return (
    <Layout>
      <Head>
        <title>Bloc — Find your people in Berlin</title>
        <meta
          name="description"
          content="Discover the best offline communities in Berlin. Run clubs, dinner clubs, book clubs, sports and more."
        />
      </Head>

      {/* Hero */}
      <section className="bg-off-black px-4 sm:px-6 lg:px-8 pt-12 pb-14 sm:pt-16 sm:pb-16">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.05] mb-4">
            {headlineLines.map((line, i) => (
              <span key={i}>
                {line}
                {i < headlineLines.length - 1 && <br />}
              </span>
            ))}
          </h1>
          <p className="text-[#A0A0A0] text-base sm:text-lg mb-8 font-normal">
            {t('hero.subheadline')}
          </p>
          <SearchBar
            value={search}
            onChange={setSearch}
            onSubmit={handleSearch}
            placeholder={t('hero.search_placeholder')}
            className="max-w-lg mx-auto"
          />
        </div>
      </section>

      {/* Communities Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <h2 className="text-2xl font-bold text-off-black mb-8">
          {t('home.all_communities')}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {communities.map((community) => (
            <CommunityCard key={community.slug} community={community} />
          ))}
        </div>
      </section>
    </Layout>
  );
}

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: {
    communities,
    ...(await serverSideTranslations(locale ?? 'en', ['common'])),
  },
});
