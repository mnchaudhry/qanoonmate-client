import StructuredData from "@/components/structured-data";
import { siteBreadcrumb } from "@/lib/site-metadata";
import type { SiteBreadcrumbStep } from "@/lib/site-metadata.types";

const SiteBreadcrumbSchema = ({ trail }: { trail: SiteBreadcrumbStep[] }) => <StructuredData data={siteBreadcrumb(trail)} />;

export default SiteBreadcrumbSchema;
