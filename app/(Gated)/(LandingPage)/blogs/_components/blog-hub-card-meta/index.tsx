type BlogHubCardMetaProps = {
  badge: string;
  authorName: string;
};

const BlogHubCardMeta = ({ badge, authorName }: BlogHubCardMetaProps) => (
  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
    <span className="rounded-md bg-primary/10 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-primary">{badge}</span>
    <span className="text-[13px] text-muted-foreground">By {authorName}</span>
  </div>
);

export default BlogHubCardMeta;
