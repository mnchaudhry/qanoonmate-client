import FeaturePage from "../_components/site-kit/feature-page";
import { featurePageMetadata } from "../_components/site-kit/feature-page/feature-page.utils";
import { COMPARE_HUB_PAGE } from "./_content/compare-pages";

export const metadata = featurePageMetadata(COMPARE_HUB_PAGE);

const ComparePage = () => <FeaturePage page={COMPARE_HUB_PAGE} />;

export default ComparePage;
