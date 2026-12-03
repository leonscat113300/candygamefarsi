import React, { useMemo, useState } from 'react';
import { GameGrid } from '../../components/shared/GameGrid';
import { SEOHead } from '../../components/shared/SEOHead';
import { SearchInput } from '../../components/ui/SearchInput';
import { useContent } from '../../hooks/useContent';

export const Games: React.FC = () => {
  const { store } = useContent();
  const [search, setSearch] = useState('');

  const page = store?.pages.games;

  const filteredGames = useMemo(() => {
    const games = (store?.games || [])
      .filter((g) => g.status === 'published')
      .sort((a, b) => a.displayOrder - b.displayOrder);

    const q = search.trim().toLowerCase();
    return games.filter((game) => {
      return (
        !q ||
        game.name.toLowerCase().includes(q) ||
        game.slug.toLowerCase().includes(q) ||
        game.shortDescription.toLowerCase().includes(q) ||
        game.platform.some((p) => p.toLowerCase().includes(q))
      );
    });
  }, [store?.games, search]);

  if (!store || !page) return null;

  const gamesJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: 'فهرست بازی‌های اندروید کندی گیم',
        url: 'https://candygame.bond/games.html',
        description:
          store.seo.pages.games?.description ||
          'بازی‌های رسمی اندروید ساخته استودیو کندی گیم را ببینید.',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'خانه',
            item: 'https://candygame.bond/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'بازی‌ها',
            item: 'https://candygame.bond/games.html',
          },
        ],
      },
      {
        '@type': 'ItemList',
        itemListElement: filteredGames.map((g, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          item: {
            '@type': 'MobileApplication',
            name: g.name,
            applicationCategory: 'GameApplication',
            operatingSystem: g.platform.join(', ') || 'Android',
            url: `https://candygame.bond/${g.slug}.html`,
            description: g.shortDescription,
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'USD',
            },
          },
        })),
      },
    ],
  };

  return (
    <>
      <SEOHead seo={store.seo.pages.games || page.seo} jsonLd={gamesJsonLd} />

      <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 pt-14 pb-20 space-y-10">
        <div className="space-y-4 max-w-3xl">
          {page.hero.subheading ? (
            <p className="text-xs font-semibold text-[#BDA7FF]">
              {page.hero.subheading}
            </p>
          ) : null}
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white">
            {page.hero.heading}
          </h1>
          <p className="text-base sm:text-lg text-[#cbc3d6] leading-relaxed">
            {page.hero.body}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-3xl bg-[#1d192c] border border-[#BDA7FF]/12">
          <p className="text-sm font-medium text-[#cbc3d6] px-2 tabular-nums">
            نمایش {new Intl.NumberFormat('fa-IR').format(filteredGames.length)} بازی
          </p>

          <div className="w-full sm:w-80">
            <SearchInput
              value={search}
              onChange={setSearch}
              placeholder="جستجو در بازی‌ها..."
            />
          </div>
        </div>

        <GameGrid
          games={filteredGames}
          categories={store.categories}
          emptyMessage="هیچ بازی منتشرشده‌ای با عبارت جستجوی شما مطابقت ندارد."
        />
      </section>
    </>
  );
};
