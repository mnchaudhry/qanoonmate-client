export type BlogPostId = 'fir' | 'tax' | 'gratuity' | 'mehr' | 'nikahsample';

export interface BlogPost {
  id: BlogPostId;
  href: string;
  imageSrc: string;
}

export interface BlogPostCopy {
  topic: string;
  title: string;
  excerpt: string;
  imageAlt: string;
}

export interface GuideLink {
  label: string;
  href: string;
}

export interface BlogPostCardProps {
  post: BlogPost;
  featured?: boolean;
}
