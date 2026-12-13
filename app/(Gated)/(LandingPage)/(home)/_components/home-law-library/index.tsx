'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { LIBRARY_COLLECTIONS } from './home-law-library.constants';
import { LAW_LIBRARY_COPY, LIBRARY_COLLECTION_COPY } from './home-law-library.copy';
import LibraryCard from './library-card';
import LibraryNav from './library-nav';
import { useHomeLawLibrary } from './use-home-law-library';

const HomeLawLibrary = () => {
  const { active, activeId, setCardRef, scrollToCollection, onLinkClick } = useHomeLawLibrary();
  const activeCopy = LIBRARY_COLLECTION_COPY[active.id];

  return (
    <section className="bg-background px-4 py-16 md:px-6 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,22rem)_1fr] lg:gap-16">
        <div className="flex flex-col gap-8 self-start lg:sticky lg:top-28">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="flex flex-col gap-4"
          >
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">{LAW_LIBRARY_COPY.eyebrow}</span>
            <h2 className="text-balance text-3xl font-semibold tracking-tight text-foreground md:text-4xl lg:text-5xl">
              {LAW_LIBRARY_COPY.titleStart} <span className="text-primary">{LAW_LIBRARY_COPY.titleAccent}</span>
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground md:text-lg">{LAW_LIBRARY_COPY.description}</p>
          </motion.div>

          <LibraryNav activeId={activeId} onSelect={scrollToCollection} />

          <div className="hidden lg:block">
            <Button variant="outline" asChild>
              <Link href={active.href} onClick={() => onLinkClick(active.id, activeCopy.browse, active.href)}>
                {LAW_LIBRARY_COPY.open} {activeCopy.navLabel.toLowerCase()}
                <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>

        <div className="flex flex-col gap-6 lg:gap-[18vh] lg:py-[12vh]">
          {LIBRARY_COLLECTIONS.map((collection, index) => (
            <LibraryCard
              key={collection.id}
              collection={collection}
              index={index}
              total={LIBRARY_COLLECTIONS.length}
              cardRef={setCardRef(collection.id)}
              onLinkClick={onLinkClick}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeLawLibrary;
