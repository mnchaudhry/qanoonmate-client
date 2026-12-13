import Link from "next/link";
import type { ActChapter } from "../../act-page.types";

const ActChapterRow = ({ chapter }: { chapter: ActChapter }) => (
  <li className="flex items-start gap-4 border-b border-border py-4 last:border-b-0">
    <span className="mt-0.5 flex h-8 min-w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 px-2 text-xs font-semibold text-primary">{chapter.number}</span>
    <div className="flex min-w-0 flex-1 flex-col gap-1.5">
      <p className="text-base font-medium leading-snug text-foreground">{chapter.title}</p>
      <p className="text-sm text-muted-foreground">{chapter.range}</p>
      {chapter.keySections && (
        <ul className="flex flex-wrap gap-1.5 pt-1">
          {chapter.keySections.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="inline-flex rounded-full border border-primary/20 px-2.5 py-0.5 text-xs font-medium text-primary transition-colors hover:bg-primary/5">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  </li>
);

export default ActChapterRow;
