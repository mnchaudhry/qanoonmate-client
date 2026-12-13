import StructuredData from '@/components/structured-data';
import SiteFaq from '../../../_components/site-kit/site-faq';
import { toFaqStructuredData } from '../../../_components/site-kit/site-faq/site-faq.utils';
import type { UseCaseContent } from '../../_content/use-cases.types';
import UseCaseHero from './use-case-hero';
import UseCaseJoin from './use-case-join';
import UseCaseTasks from './use-case-tasks';

const UseCasePage = ({ content }: { content: UseCaseContent }) => (
  <>
    <StructuredData data={toFaqStructuredData(content.faqs)} />
    <UseCaseHero hero={content.hero} />
    <UseCaseTasks title={content.tasksTitle} tasks={content.tasks} />
    <UseCaseJoin join={content.join} />
    <SiteFaq tone="background" title={content.faqTitle} items={content.faqs} />
  </>
);

export default UseCasePage;
