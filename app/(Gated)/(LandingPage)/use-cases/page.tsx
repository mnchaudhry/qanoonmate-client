import SiteBreadcrumbSchema from "../_components/site-kit/site-breadcrumb-schema";
import UseCaseHub from "./_components/use-case-hub";
import { caseHubMetadata, getUseCaseHub } from "./_content/audience.utils";

export const metadata = caseHubMetadata();

const UseCasesPage = () => (
  <>
    <SiteBreadcrumbSchema trail={[{ name: "Use cases", path: "/use-cases" }]} />
    <UseCaseHub content={getUseCaseHub()} />
  </>
);

export default UseCasesPage;
