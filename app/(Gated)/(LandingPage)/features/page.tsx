import FeaturePage from "../_components/site-kit/feature-page";
import { featurePageMetadata } from "../_components/site-kit/feature-page/feature-page.utils";
import { FEATURES_HUB_PAGE } from "./_content/feature-pages";

export const metadata = featurePageMetadata(FEATURES_HUB_PAGE);

const FeaturesPage = () => <FeaturePage page={FEATURES_HUB_PAGE} />;

export default FeaturesPage;
