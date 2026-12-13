import { SITE_HREFS } from '../../../_components/site-links/site-links.constants';
import type { BlogPost } from './home-blog.types';

export const BLOG_POSTS: BlogPost[] = [
  { id: 'fir', href: '/blogs/what-is-an-fir', imageSrc: '/home/blog-fir.webp' },
  { id: 'tax', href: '/blogs/income-tax-slabs', imageSrc: '/home/blog-tax.webp' },
  { id: 'gratuity', href: '/blogs/gratuity-in-pakistan', imageSrc: '/home/blog-gratuity.webp' },
  { id: 'mehr', href: '/blogs/haq-mehr', imageSrc: '/home/blog-mehr.webp' },
  { id: 'nikahsample', href: '/blogs/nikah-nama-sample', imageSrc: '/home/blog-nikahsample.webp' },
];

export const BLOGS_HREF = SITE_HREFS.blogs;
