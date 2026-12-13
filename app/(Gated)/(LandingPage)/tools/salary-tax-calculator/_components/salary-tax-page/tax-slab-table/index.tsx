import SiteSection from "../../../../../_components/site-kit/site-section";
import { SALARY_TAX_SLABS } from "../salary-tax.constants";
import { SALARY_TAX_COPY } from "../salary-tax.copy";
import { describeSlab, formatRupees } from "../salary-tax.utils";

const TaxSlabTable = () => (
  <SiteSection className="pt-0 md:pt-0">
    <div className="flex flex-col gap-10">
      <h2 className="text-balance text-4xl font-medium leading-tight tracking-tighter text-foreground md:text-5xl">{SALARY_TAX_COPY.slabTitle}</h2>
      <div className="overflow-x-auto rounded-3xl border border-border">
        <table className="w-full min-w-[36rem] border-collapse text-left">
          <thead>
            <tr className="border-b border-border bg-secondary">
              <th scope="col" className="px-6 py-4 text-sm font-medium text-muted-foreground">
                {SALARY_TAX_COPY.slabHeaders.income}
              </th>
              <th scope="col" className="px-6 py-4 text-sm font-medium text-muted-foreground">
                {SALARY_TAX_COPY.slabHeaders.tax}
              </th>
            </tr>
          </thead>
          <tbody>
            {SALARY_TAX_SLABS.map((slab, index) => (
              <tr key={slab.from} className="border-b border-border last:border-b-0">
                <td className="px-6 py-4 text-base text-foreground">
                  {slab.to === null ? `Above ${formatRupees(slab.from)}` : `${index === 0 ? "Up to" : `${formatRupees(slab.from + 1)} to`} ${formatRupees(slab.to)}`}
                </td>
                <td className="px-6 py-4 text-base text-foreground">{describeSlab(index)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </SiteSection>
);

export default TaxSlabTable;
