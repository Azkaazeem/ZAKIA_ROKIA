import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, X } from 'lucide-react';
import { BLOG_ARTICLES, BlogArticle, IMAGES } from '../data/salonData';
import { LuxuryImage } from '../components/LuxuryImage';

interface BlogPageProps {
  initialArticleId?: string;
  onOpenBookingModal: (serviceId?: string) => void;
}

const JOURNAL_TAGS = ['All Notes', 'Bridal Skincare', 'Makeup Guide', 'Hair Care'] as const;

const SIMPLE_BLOG_CARDS: Record<string, { shortTitle: string; shortDesc: string }> = {
  'blog-1': {
    shortTitle: 'Pre-Wedding Skin Care',
    shortDesc: 'Easy facial steps before your big day for a natural bridal glow.',
  },
  'blog-2': {
    shortTitle: 'Bridal Makeup Guide',
    shortDesc: 'How to pick between soft dewy HD makeup and classic bridal coverage.',
  },
  'blog-3': {
    shortTitle: 'Keratin Hair Care',
    shortDesc: 'Simple wash and styling habits to keep hair smooth and frizz-free.',
  },
};

export const BlogPage: React.FC<BlogPageProps> = ({ initialArticleId, onOpenBookingModal }) => {
  const [selectedTag, setSelectedTag] = useState<string>('All Notes');
  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  useEffect(() => {
    if (initialArticleId) {
      const found = BLOG_ARTICLES.find((a) => a.id === initialArticleId);
      if (found) {
        setActiveArticle(found);
      }
    }
  }, [initialArticleId]);

  const filteredArticles =
    selectedTag === 'All Notes'
      ? BLOG_ARTICLES
      : BLOG_ARTICLES.filter((a) => a.tag === selectedTag);

  return (
    <div className="space-y-20 lg:space-y-24 pb-24">
      {/* Animated Luxury Header Banner */}
      <section className="relative bg-[#15100D] text-[#FAF7F2] py-20 lg:py-26 px-6 overflow-hidden border-b border-[#2E251F]">
        <div className="absolute inset-0 opacity-28 pointer-events-none">
          <img
            src={IMAGES.hydraGlowFacial}
            alt=""
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(18, 13, 9, 0.95) 0%, rgba(18, 13, 9, 0.78) 55%, rgba(18, 13, 9, 0.88) 100%)',
            }}
          />
        </div>

        <div className="max-w-[1240px] mx-auto relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-4 max-w-2xl"
          >
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.26em] text-[#DFC39D] font-semibold">
              <span className="w-10 h-[1.5px] bg-[#DFC39D] inline-block" aria-hidden="true" />
              <span>Beauty &amp; Bridal Tips</span>
            </div>

            <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-normal text-[#FAF7F2] leading-[1.05]">
              Simple Guides for{' '}
              <span className="italic font-semibold text-[#DFC39D]">Glowing Skin &amp; Hair</span>
            </h1>

            <p className="text-base text-[#D8CBB8] leading-relaxed max-w-xl">
              Helpful bridal skin prep, makeup advice, and hair care tips from our senior salon
              artists.
            </p>
          </motion.div>

          {/* Rotating Gold ZR Seal */}
          <motion.div
            aria-hidden="true"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="hidden sm:flex w-24 h-24 rounded-full bg-[#18120E] border border-[#DFC39D]/65 items-center justify-center p-2 shadow-2xl shrink-0"
          >
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <defs>
                <path
                  id="blogSealPath"
                  d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                />
              </defs>
              <text fill="#DFC39D" fontSize="8.2" fontWeight="600" letterSpacing="2">
                <textPath href="#blogSealPath" startOffset="0%">
                  BEAUTY TIPS · ZAKIA RUKIA ·
                </textPath>
              </text>
              <text
                x="50"
                y="55"
                textAnchor="middle"
                fill="#FAF3E8"
                fontFamily="'Cormorant Garamond', Georgia, serif"
                fontStyle="italic"
                fontWeight="700"
                fontSize="20"
              >
                ZR
              </text>
            </svg>
          </motion.div>
        </div>
      </section>

      <div className="max-w-[1240px] mx-auto px-6 space-y-14">
        {/* Clean Tag Filter */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[#E5DEC9]">
          <div
            role="tablist"
            aria-label="Journal Categories"
            className="flex flex-wrap items-center gap-2 p-2 bg-[#EFE9DF] rounded-2xl"
          >
            {JOURNAL_TAGS.map((tag) => {
              const active = selectedTag === tag;
              return (
                <button
                  key={tag}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setSelectedTag(tag)}
                  className={`px-5 py-2.5 text-xs font-semibold rounded-xl transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#18120E] text-[#FAF7F2] shadow-md'
                      : 'text-[#5A5047] hover:text-[#1C1815]'
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </div>

        {/* Balanced Responsive 1 -> 2 -> 3 Column Article Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredArticles.map((article, idx) => {
            const isHovered = hoveredId === article.id;
            const copy = SIMPLE_BLOG_CARDS[article.id] || {
              shortTitle: article.title,
              shortDesc: article.excerpt,
            };

            return (
              <motion.article
                key={article.id}
                initial={{ opacity: 0, y: 28, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                onMouseEnter={() => setHoveredId(article.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => setActiveArticle(article)}
                className="group relative rounded-2xl bg-[#FAF7F2] border border-[#E5DEC9] hover:border-[#C8A97E] overflow-hidden flex flex-col justify-between transition-all duration-500 hover:-translate-y-1.5 hover:shadow-xl cursor-pointer"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#1D1510]">
                    <LuxuryImage
                      src={article.image}
                      alt={copy.shortTitle}
                      containerClassName="relative w-full h-full overflow-hidden"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                      hoverZoom={true}
                    />

                    {/* Shimmer Sweep on Hover */}
                    <motion.div
                      aria-hidden="true"
                      initial={{ left: '-45%', opacity: 0 }}
                      animate={{
                        left: isHovered ? '130%' : '-45%',
                        opacity: isHovered ? [0, 0.85, 0] : 0,
                      }}
                      transition={{ duration: 0.95, ease: 'easeInOut' }}
                      className="pointer-events-none absolute inset-y-0 w-24 -skew-x-24 z-10"
                      style={{
                        background:
                          'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,244,224,0.38) 50%, rgba(255,255,255,0) 100%)',
                      }}
                    />

                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#140E0A]/50 via-transparent to-transparent" />
                  </div>

                  <div className="p-5 sm:p-6 space-y-2">
                    <p className="text-[11px] text-[#8C6239] font-semibold uppercase tracking-[0.18em]">
                      {article.tag}
                    </p>

                    <h2 className="font-serif-display text-xl lg:text-2xl font-semibold text-[#1C1815] group-hover:text-[#8C6239] transition-colors leading-snug">
                      {copy.shortTitle}
                    </h2>

                    <p className="text-sm text-[#5A5047] leading-relaxed line-clamp-2">
                      {copy.shortDesc}
                    </p>
                  </div>
                </div>

                <div className="relative px-5 sm:px-6 py-4 border-t border-[#ECE4D7] flex items-center justify-between bg-[#FAF7F2]">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#1C1815] group-hover:text-[#8C6239] transition-colors">
                    <span>Read Guide</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>

                  <div className="pointer-events-none absolute bottom-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#C8A97E] via-[#8C6239] to-[#E13748] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Luxury Dark Espresso & Champagne-Gold Reader Modal */}
        {activeArticle && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-labelledby="article-reader-title"
            onClick={() => setActiveArticle(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl rounded-3xl bg-[#16110E] border border-[#DFC39D]/55 text-[#FAF5EE] overflow-hidden shadow-2xl my-8 max-h-[88vh] flex flex-col"
            >
              {/* Image Header Banner Inside Modal */}
              <div className="relative h-52 sm:h-60 bg-[#1C1410] shrink-0 overflow-hidden">
                <motion.img
                  src={activeArticle.image}
                  alt={activeArticle.title}
                  initial={{ scale: 1.12 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#16110E] via-[#16110E]/45 to-transparent" />

                <button
                  type="button"
                  aria-label="Close article reader"
                  onClick={() => setActiveArticle(null)}
                  className="absolute top-5 right-5 w-10 h-10 rounded-full bg-[#16100C]/85 border border-[#DFC39D]/55 text-[#FAF5EE] hover:bg-[#DFC39D] hover:text-[#16100C] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="absolute bottom-5 inset-x-8 space-y-1">
                  <p className="text-xs text-[#DFC39D] font-semibold uppercase tracking-[0.24em]">
                    {activeArticle.tag}
                  </p>
                  <h2
                    id="article-reader-title"
                    className="font-serif-display text-3xl sm:text-4xl font-normal text-[#FAF7F2]"
                  >
                    {SIMPLE_BLOG_CARDS[activeArticle.id]?.shortTitle || activeArticle.title}
                  </h2>
                </div>
              </div>

              <div className="p-8 sm:p-10 overflow-y-auto space-y-6">
                <div className="p-6 sm:p-7 rounded-2xl bg-[#211914] border border-[#DFC39D]/35 space-y-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#DFC39D]">
                    Easy Steps to Follow
                  </p>
                  <ul className="space-y-3.5">
                    {activeArticle.keyTakeaways.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-sm sm:text-base text-[#EAE0D5] leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#DFC39D] shrink-0 mt-1" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#DFC39D]/20 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <p className="text-sm text-[#C4B7A6]">
                    Want personalized advice from our senior salon artists?
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveArticle(null);
                      onOpenBookingModal();
                    }}
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#16110E] bg-gradient-to-r from-[#DFC39D] via-[#F2E2C8] to-[#C8A97E] rounded-full hover:brightness-105 transition-all whitespace-nowrap shrink-0 cursor-pointer shadow-lg"
                  >
                    <span>Book Now</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
};
