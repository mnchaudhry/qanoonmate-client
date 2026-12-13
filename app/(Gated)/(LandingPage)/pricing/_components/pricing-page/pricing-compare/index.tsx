import { Fragment } from 'react';
import SiteSection from '../../../../_components/site-kit/site-section';
import { PRICING_COMPARE, PRICING_COMPARE_COPY } from '../pricing-page.copy';
import CompareCell from './compare-cell';

const PricingCompare = () => (
  <SiteSection id="compare" className="pt-0 md:pt-0">
    <div className="flex flex-col gap-12 md:gap-16">
      <h2 className="text-balance text-4xl font-medium leading-tight tracking-tighter text-foreground md:text-5xl">{PRICING_COMPARE_COPY.title}</h2>
      <div className="overflow-x-auto rounded-3xl border border-border">
        <table className="w-full min-w-[36rem] border-collapse text-left">
          <thead>
            <tr className="border-b border-border bg-secondary">
              <th scope="col" className="w-2/5 px-6 py-4 text-sm font-medium text-muted-foreground">{PRICING_COMPARE_COPY.featureHeader}</th>
              {PRICING_COMPARE_COPY.planHeaders.map((name) => (
                <th key={name} scope="col" className="px-6 py-4 text-center text-lg font-medium text-foreground">{name}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {PRICING_COMPARE.map((group) => (
              <Fragment key={group.title}>
                <tr className="border-b border-border">
                  <th scope="colgroup" colSpan={4} className="px-6 pb-3 pt-8 text-sm font-semibold text-foreground">{group.title}</th>
                </tr>
                {group.rows.map((row) => (
                  <tr key={row.feature} className="border-b border-border last:border-b-0">
                    <th scope="row" className="px-6 py-4 text-base font-normal text-foreground">{row.feature}</th>
                    {row.values.map((value, index) => (
                      <CompareCell key={`${row.feature}-${PRICING_COMPARE_COPY.planHeaders[index]}`} value={value} />
                    ))}
                  </tr>
                ))}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </SiteSection>
);

export default PricingCompare;
