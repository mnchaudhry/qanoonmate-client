export interface RichTextLink {
  text: string;
  href: string;
}

export type RichTextPart = string | RichTextLink;

export type RichText = RichTextPart[];

export type CoreFeatureId = 'chat' | 'library' | 'drafting' | 'summarizer' | 'lawyers';

export interface CoreFeatureCopy {
  title: string;
  paragraphs: RichText[];
  label: string;
  imageAlt: string;
}
