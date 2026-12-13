import { ArrowRight } from "lucide-react";
import Link from "next/link";
import SiteHubHero from "../../../_components/site-kit/site-hub-hero";
import SiteSection from "../../../_components/site-kit/site-section";
import { TOOLS_HUB_COPY } from "../../_content/tools-hub.copy";
import { TOOL_ICONS } from "./tools-hub.constants";

const ToolsHub = () => (
  <>
    <SiteHubHero {...TOOLS_HUB_COPY.hero} />
    <SiteSection className="pt-0 md:pt-0">
      <ul className="grid gap-6 lg:grid-cols-3">
        {TOOLS_HUB_COPY.tools.map((tool) => {
          const Icon = TOOL_ICONS[tool.icon];
          return (
            <li key={tool.href}>
              <Link href={tool.href} className="group flex h-full flex-col justify-between gap-12 rounded-3xl bg-secondary p-8 transition-colors hover:bg-canvas">
                <div className="flex flex-col gap-6">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-background text-primary">
                    <Icon className="h-6 w-6" aria-hidden />
                  </span>
                  <div className="flex flex-col gap-3">
                    <h2 className="text-3xl font-medium tracking-tight text-foreground">{tool.title}</h2>
                    <p className="text-base leading-relaxed text-muted-foreground">{tool.body}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-4 border-t border-border pt-5">
                  <span className="text-sm text-muted-foreground">{tool.law}</span>
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                    {TOOLS_HUB_COPY.openLabel}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                  </span>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </SiteSection>
  </>
);

export default ToolsHub;
