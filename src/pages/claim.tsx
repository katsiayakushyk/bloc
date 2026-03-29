import { useState } from 'react';
import { GetStaticProps } from 'next';
import Head from 'next/head';
import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import Layout from '@/components/Layout';

export default function Claim() {
  const { t } = useTranslation('common');
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    communityName: '',
    yourName: '',
    email: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <Layout>
      <Head>
        <title>Add Your Community — Bloc Berlin</title>
        <meta name="description" content="Add your Berlin community to Bloc." />
      </Head>

      <div className="min-h-[70vh] flex items-start justify-center pt-20 px-4 sm:px-6">
        <div className="w-full max-w-md">
          {submitted ? (
            <div className="text-center py-10">
              <div className="w-14 h-14 bg-accent rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-7 h-7 text-off-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h1 className="text-3xl font-black text-off-black tracking-tight mb-3">
                {t('claim.success_title')}
              </h1>
              <p className="text-[#6B6B6B]">{t('claim.success_message')}</p>
            </div>
          ) : (
            <>
              <h1 className="text-4xl font-black text-off-black tracking-tight mb-3">
                {t('claim.title')}
              </h1>
              <p className="text-[#6B6B6B] mb-10">{t('claim.subtitle')}</p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-off-black mb-2">
                    {t('claim.community_name')}
                  </label>
                  <input
                    type="text"
                    required
                    value={form.communityName}
                    onChange={(e) => setForm({ ...form, communityName: e.target.value })}
                    className="input-base"
                    placeholder="e.g. Mitte Morning Runners"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-off-black mb-2">
                    {t('claim.your_name')}
                  </label>
                  <input
                    type="text"
                    required
                    value={form.yourName}
                    onChange={(e) => setForm({ ...form, yourName: e.target.value })}
                    className="input-base"
                    placeholder="e.g. Anna Müller"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-off-black mb-2">
                    {t('claim.email')}
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="input-base"
                    placeholder="you@example.com"
                  />
                </div>

                <div className="pt-2">
                  <button type="submit" className="btn-primary w-full text-base">
                    {t('claim.submit')}
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </Layout>
  );
}

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale ?? 'en', ['common'])),
  },
});
