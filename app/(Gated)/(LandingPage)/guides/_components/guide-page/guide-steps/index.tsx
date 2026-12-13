import SiteSection from "../../../../_components/site-kit/site-section";
import type { GuideContent } from "../../../_content/guides.types";

const GuideSteps = ({ title, steps }: { title: string; steps: GuideContent["steps"] }) => (
  <SiteSection className="pt-0 md:pt-0">
    <div className="grid gap-10 lg:grid-cols-12">
      <h2 className="text-balance text-4xl font-medium leading-tight tracking-tighter text-foreground md:text-5xl lg:sticky lg:top-28 lg:col-span-4 lg:self-start">{title}</h2>
      <ol className="relative flex flex-col gap-10 lg:col-span-8">
        <span aria-hidden className="absolute bottom-6 left-5 top-6 w-px bg-border" />
        {steps.map((step, index) => (
          <li key={step.title} className="relative flex gap-6">
            <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">{index + 1}</span>
            <div className="flex flex-col gap-2 pt-1.5">
              <h3 className="text-2xl font-medium tracking-tight text-foreground">{step.title}</h3>
              <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">{step.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </SiteSection>
);

export default GuideSteps;
