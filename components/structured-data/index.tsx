import type React from "react";
import type { Organization, WebSite, LegalService, Article, Lawyer } from "./structured-data.types";
import { legalServiceStructuredData, organizationStructuredData, websiteStructuredData } from "./structured-data.constants";
export { legalServiceStructuredData, organizationStructuredData, websiteStructuredData };













interface StructuredDataProps {
  data: Organization | WebSite | LegalService | Article | Lawyer | any;
}

const StructuredData: React.FC<StructuredDataProps> = ({ data }) => {
  const structuredData = { "@context": "https://schema.org", ...data };

  return <script type="application/ld+json">{JSON.stringify(structuredData)}</script>;
};

export default StructuredData;
