import NotFoundComponent from "./components/shared/NotFound";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Page Not Found | Sumeet Vishwakarma",
  description: "The requested page could not be found on legendsumeet.in.",
  path: "/404",
  noindex: true,
});

export default function NotFound() {
  return (
    <NotFoundComponent
      title="Error 404!"
      description="Oopsies! This page does not exist on legendsumeet. While you're here, you can read some featured post below."
    />
  );
}
