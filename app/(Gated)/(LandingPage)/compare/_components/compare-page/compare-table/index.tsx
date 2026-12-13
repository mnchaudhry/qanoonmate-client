import { cn } from "@/lib/utils";
import SiteSection from "../../../../_components/site-kit/site-section";
import type { CompareContent } from "../../../_content/compare.types";
import { COMPARE_MARKS } from "./compare-table.constants";

const CompareTable = ({ content }: { content: CompareContent }) => (
  <SiteSection className="pt-0 md:pt-0">
    <div className="mx-auto flex max-w-4xl flex-col gap-10">
      <h2 className="text-balance text-4xl font-medium leading-tight tracking-tighter text-foreground md:text-5xl">{content.tableTitle}</h2>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[40rem] border-collapse text-left">
          <thead>
            <tr className="border-b border-border">
              <th scope="col" className="w-1/3 py-4 pr-6 text-sm font-medium text-muted-foreground">
                Feature
              </th>
              <th scope="col" className="w-1/3 py-4 pr-6 text-base font-semibold text-primary">
                QanoonMate
              </th>
              <th scope="col" className="w-1/3 py-4 text-base font-semibold text-foreground">
                {content.competitor}
              </th>
            </tr>
          </thead>
          <tbody>
            {content.rows.map((row) => (
              <tr key={row.feature} className="border-b border-border">
                <th scope="row" className="py-5 pr-6 align-top text-base font-medium text-foreground">
                  {row.feature}
                </th>
                {[row.ours, row.theirs].map((cell, index) => {
                  const mark = COMPARE_MARKS[cell.mark];
                  const Icon = mark.icon;
                  return (
                    <td key={`${row.feature}-${index === 0 ? "ours" : "theirs"}`} className="py-5 pr-6 align-top">
                      <span className="flex items-start gap-3">
                        <span className={cn("flex h-6 w-6 shrink-0 items-center justify-center rounded-full", mark.className)}>
                          <Icon className="h-3.5 w-3.5" aria-label={mark.label} />
                        </span>
                        <span className="text-base leading-snug text-foreground">{cell.note}</span>
                      </span>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </SiteSection>
);

export default CompareTable;
