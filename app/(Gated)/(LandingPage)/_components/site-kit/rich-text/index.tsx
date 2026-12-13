import Link from 'next/link';
import type { RichTextProps } from '../site-kit.types';

const RichText = ({ value }: RichTextProps) => (
  <>
    {value.map((part, index) => (typeof part === 'string' ? (
      <span key={index}>{part}</span>
    ) : (
      <Link key={index} href={part.href} className="font-medium text-foreground underline decoration-primary/40 underline-offset-4 transition-colors hover:decoration-primary">
        {part.text}
      </Link>
    )))}
  </>
);

export default RichText;
