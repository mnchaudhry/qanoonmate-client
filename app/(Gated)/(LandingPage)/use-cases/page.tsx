import FeaturePage from "../_components/site-kit/feature-page";
import { featurePageMetadata } from "../_components/site-kit/feature-page/feature-page.utils";
import { USE_CASES_HUB_PAGE } from "./_content/use-case-pages";

export const metadata = featurePageMetadata(USE_CASES_HUB_PAGE);

const UseCasesPage = () => <FeaturePage page={USE_CASES_HUB_PAGE} />;

export default UseCasesPage;
