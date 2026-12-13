"use client";

import { motion } from "framer-motion";
import RichText from "../../rich-text";
import SectionHeading from "../../section-heading";
import { reveal } from "../../site-kit.utils";
import SiteSection from "../../site-section";
import type { ActChaptersProps } from "../act-page.types";
import ActChapterRow from "./act-chapter-row";

const ActChapters = ({ tone = "background", eyebrow, title, description, chapters, footnote }: ActChaptersProps) => {
  const half = Math.ceil(chapters.length / 2);
  const columns = [chapters.slice(0, half), chapters.slice(half)];

  return (
    <SiteSection id="chapters" tone={tone}>
      <SectionHeading eyebrow={eyebrow} title={title} description={description} tone={tone} />
      <motion.div {...reveal()} className="grid overflow-hidden rounded-2xl border border-border bg-background px-5 md:grid-cols-2 md:gap-x-10 md:px-8">
        {columns.map((column, index) => (
          <ol key={column[0]?.number ?? index} className="border-b border-border last:border-b-0 md:border-b-0">
            {column.map((chapter) => (
              <ActChapterRow key={chapter.number} chapter={chapter} />
            ))}
          </ol>
        ))}
      </motion.div>
      {footnote && (
        <motion.p {...reveal()} className="mx-auto mt-8 max-w-2xl text-center text-sm leading-relaxed text-muted-foreground">
          <RichText value={footnote} />
        </motion.p>
      )}
    </SiteSection>
  );
};

export default ActChapters;
