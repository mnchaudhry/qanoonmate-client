import SiteBreadcrumbSchema from "../_components/site-kit/site-breadcrumb-schema";
import CompareHub from "./_components/compare-hub";
import { compareHubMetadata, getCompareHub } from "./_content/compare.utils";

export const metadata = compareHubMetadata();

const ComparePage = () => (
  <>
    <SiteBreadcrumbSchema trail={[{ name: "Compare", path: "/compare" }]} />
    <CompareHub content={getCompareHub()} />
  </>
);

export default ComparePage;
