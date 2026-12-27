import NotFoundComponent from "../components/shared/NotFound";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Article Not Found | Sumeet Vishwakarma",
  description: "The requested article could not be found on legendsumeet.in.",
  path: "/blog/not-found",
  noindex: true,
});

export default function PostNotFound() {
  return (
    <NotFoundComponent
      title="Post Not Found"
      description="You've managed to navigate to a post that probably does not exist or has never existed on this site. Kindly go back home or read the featured posts below."
    />
  );
}
