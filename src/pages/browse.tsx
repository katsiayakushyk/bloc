import { useState, useEffect } from 'react';
import { GetStaticProps } from 'next';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import Layout from '@/components/Layout';
import CommunityCard from '@/components/CommunityCard';
import SearchBar from '@/components/SearchBar';
import FilterSidebar, { Filters } from '@/components/FilterSidebar';
import { communities } from '@/data/communities';
import { Community } from '@/types';

interface BrowseProps {
  communities: Community[];
}

const EMPTY_FILTERS: Filters = {
  categories: [],
  days: [],
  neighborhoods: [],
};

export default function Browse({ communities }: BrowseProps) {
  const { t } = useTranslation('common');
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState<Filters>(EMPTY_FILTERS);
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => {
    const q = router.query.q;
    if (typeof q === 'string' && q) {
      setSearch(q);
    }
  }, [router.query.q]);

  const filtered = communities.filter((c) => {
    const q = search.toLowerCase();
    const matchesSearch =
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.shortDescription.toLowerCase().includes(q) ||
      c.neighborhood.toLowerCase().includes(q) ||
      c.category.toLowerCase().includes(q);

    const matchesCategory =
      filters.categories.length === 0 || filters.categories.includes(c.category);

    const matchesDay =
      filters.days.length === 0 || c.days.some((d) => filters.days.includes(d));

    const matchesNeighborhood =
      filters.neighborhoods.length === 0 || filters.neighborhoods.includes(c.neighborhood);

    return matchesSearch && matchesCategory && matchesDay && matchesNeighborhood;
  });

  const activeFilterCount =
    filters.categories.length + filters.days.length + filters.neighborhoods.length;

  return (
    <Layout>
      <Head>
        <title>Browse Communities — Bloc Berlin</title>
        <meta
          name="description"
          content="Browse all offline communities in Berlin. Filter by category, day, and neighbourhood."
        />
      </Head>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-black text-off-black tracking-tight mb-6">
            {t('browse.title')}
          </h1>
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder={t('browse.search_placeholder')}
            className="max-w-xl"
          />
        </div>

        {/* Mobile filter toggle */}
        <div className="lg:hidden mb-6">
          <button
            onClick={() => setFiltersOpen((o) => !o)}
            className="flex items-center gap-2 text-sm font-semibold border border-[#E5E5E5] rounded-full px-4 py-2.5 hover:border-off-black transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L13 13.414V19a1 1 0 01-.553.894l-4 2A1 1 0 017 21v-7.586L3.293 6.707A1 1 0 013 6V4z" />
            </svg>
            {t('browse.filters')}
            {activeFilterCount > 0 && (
              <span className="bg-accent text-off-black text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {activeFilterCount}
              </span>
            )}
          </button>

          {filtersOpen && (
            <div className="mt-4 p-5 border border-[#E5E5E5] rounded-2xl">
              <FilterSidebar filters={filters} onChange={setFilters} />
            </div>
          )}
        </div>

        <div className="flex gap-10">
          {/* Desktop sidebar */}
          <aside className="hidden lg:block w-56 shrink-0">
            <div className="sticky top-24">
              <FilterSidebar filters={filters} onChange={setFilters} />
            </div>
          </aside>

          {/* Results */}
          <div className="flex-1 min-w-0">
            <p className="text-sm text-[#A0A0A0] mb-6">
              {t(filtered.length === 1 ? 'browse.results_one' : 'browse.results_other', {
                count: filtered.length,
              })}
            </p>

            {filtered.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filtered.map((community) => (
                  <CommunityCard key={community.slug} community={community} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 text-[#A0A0A0]">
                <p className="text-lg mb-3">{t('browse.no_results')}</p>
                <button
                  onClick={() => {
                    setSearch('');
                    setFilters(EMPTY_FILTERS);
                  }}
                  className="text-sm underline hover:text-off-black transition-colors"
                >
                  {t('browse.clear_filters')}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: {
    communities,
    ...(await serverSideTranslations(locale ?? 'en', ['common'])),
  },
});
