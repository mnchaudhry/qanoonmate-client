import type { RichTextValue } from '../../../_components/site-kit/site-kit.types';

export type HomeFeatureId = 'chat' | 'library' | 'drafting' | 'summarizer' | 'lawyers';

export interface HomeFeatureCopy {
  title: string;
  paragraphs: RichTextValue[];
  label: string;
  imageAlt: string;
}
