import UseCaseHub from "./_components/use-case-hub";
import { caseHubMetadata, getUseCaseHub } from "./_content/audience.utils";

export const metadata = caseHubMetadata();

const UseCasesPage = () => <UseCaseHub content={getUseCaseHub()} />;

export default UseCasesPage;
