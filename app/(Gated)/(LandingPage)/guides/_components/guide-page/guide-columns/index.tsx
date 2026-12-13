import SiteSection from '../../../../_components/site-kit/site-section';
import type { GuideContent } from '../../../_content/guides.types';

const GuideColumns = ({ guide }: { guide: GuideContent }) => (
  <SiteSection className="pt-0 md:pt-0">
    <div className="flex flex-col gap-10">
      <div className="flex max-w-2xl flex-col gap-4">
        <h2 className="text-balance text-4xl font-medium leading-tight tracking-tighter text-foreground md:text-5xl">{guide.columnsTitle}</h2>
        <p className="text-lg leading-relaxed text-muted-foreground">{guide.columnsIntro}</p>
      </div>
      <ul className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
        {guide.columns.map((column) => (
          <li key={column.number} className="flex flex-col gap-3 bg-background p-6">
            <span className="text-sm font-medium text-primary">Column {column.number}</span>
            <h3 className="text-lg font-medium leading-snug tracking-tight text-foreground">{column.label}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{column.why}</p>
          </li>
        ))}
      </ul>
    </div>
  </SiteSection>
);

export default GuideColumns;
