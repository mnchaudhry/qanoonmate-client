import FeaturePage from "../../_components/site-kit/feature-page";
import { featurePageMetadata } from "../../_components/site-kit/feature-page/feature-page.utils";
import { PAKISTAN_PENAL_CODE } from "./_content/pakistan-penal-code.copy";

export const metadata = featurePageMetadata(PAKISTAN_PENAL_CODE);

const PakistanPenalCodePage = () => <FeaturePage page={PAKISTAN_PENAL_CODE} />;

export default PakistanPenalCodePage;
