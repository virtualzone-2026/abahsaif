import Image from "next/image";
import Link from "next/link";
import { categoryTitle, formatDate, postHref } from "@/lib/site-content";
import type { PostSummary } from "@/lib/sanity.query";

export default function PostList({ posts }: { posts: PostSummary[] }) {
  return <div className="post-list">
    {posts.map(post => (
      <Link href={postHref(post)} key={post._id} className="post-list-row">
        <div className="post-list-image">
          <Image src={post.image || "/images/placeholder.jpg"} alt={post.title} fill sizes="(max-width: 600px) 100vw, 280px" style={{ objectFit: "cover" }} />
        </div>
        <div className="post-list-copy">
          <h2>{post.title}</h2>
          {post.excerpt && <p>{post.excerpt}</p>}
          <div className="post-list-meta"><span>{categoryTitle(post.category)}</span> {formatDate(post.publishedAt)}</div>
        </div>
      </Link>
    ))}
  </div>;
}
