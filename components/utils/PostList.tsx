import { getAllPosts } from "@/components/utils/mdx";

interface PostListProps {
  onlyFeatured?: boolean;
}

export async function PostList({ onlyFeatured = false }: PostListProps) {
  let posts = await getAllPosts();

  // If onlyFeatured is true, filter the array down
  if (onlyFeatured) {
    posts = posts.filter(post => post.featured === true);
  }

  return (
    <ul className="text-sm text-zinc-200 font-mono list-disc mt-1 pl-5 space-y-1">
      {posts.map((post) => (
        <li key={post.slug} className="pl-1">
          <a 
            className ="font-mono text-sm text-teal-300 no-underline before:content-['['] after:content-[']'] before:text-pink-400 after:text-pink-400 hover:bg-teal-300 hover:text-zinc-900 focus-visible:bg-teal-300 focus-visible:text-zinc-900"
            href={`/journal/${post.slug}`}
          >
            {post.title}
          </a>
        </li>
      ))}
    </ul>
  );
}