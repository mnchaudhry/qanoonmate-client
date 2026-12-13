import CompareHub from "./_components/compare-hub";
import { compareHubMetadata, getCompareHub } from "./_content/compare.utils";

export const metadata = compareHubMetadata();

const ComparePage = () => <CompareHub content={getCompareHub()} />;

export default ComparePage;
