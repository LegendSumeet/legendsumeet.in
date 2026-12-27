import { TableRow } from "@sanity/table";
import { PortableTextBlock } from "sanity";

export interface Table {
  rows?: TableRow[];
  title?: string;
}

export interface TableValueProps {
  table?: Table;
  caption?: string;
}

export interface QuizValueProps {
  _key: string;
  question: string;
  answer: string;
}

export type ProfileType = {
  _id: string;
  _updatedAt?: string;
  fullName: string;
  headline: string;
  profileImage: {
    image: string;
    lqip: string;
    alt: string;
  };
  shortBio: string;
  email: string;
  fullBio: PortableTextBlock[];
  location: string;
  resumeURL: string;
  og: string;
  usage: PortableTextBlock[];
};

export type JobType = {
  _id: string;
  name: string;
  jobTitle: string;
  logo: string;
  url: string;
  description: string;
  startDate: string;
  endDate: string;
};

export type PhotoType = {
  _id: string;
  title: string;
  image: string;
  lqip?: string;
  alt: string;
  caption?: string;
  date?: string;
};

export type CaseStudyCategory =
  | "Product"
  | "Company work"
  | "Regulatory readiness"
  | "Audit readiness"
  | "Submission readiness"
  | "Open source"
  | "System or platform"
  | "Research or technical work";

export type ArchitectureStepKind = "Input" | "Processing" | "Decision" | "Output";

export type CodeSampleLanguage =
  | "python"
  | "typescript"
  | "tsx"
  | "javascript"
  | "json"
  | "sql"
  | "bash"
  | "yaml";

export type ArchitectureStep = {
  title: string;
  kind: ArchitectureStepKind;
  description?: string;
};

export type CaseStudyCodeSample = {
  title: string;
  language: CodeSampleLanguage;
  filename?: string;
  context?: string;
  code: string;
};

export type CaseStudyType = {
  _type: "caseStudy";
  _id: string;
  _createdAt: string;
  _updatedAt?: string;
  title: string;
  slug: string;
  category: CaseStudyCategory;
  organization?: string;
  companyUrl?: string;
  role?: string;
  location?: string;
  /** Sanity date values use YYYY-MM-DD strings. */
  startDate?: string;
  endDate?: string;
  summary: string;
  challenge?: string;
  contribution: PortableTextBlock[];
  architectureFlow?: ArchitectureStep[];
  codeSnippets?: CaseStudyCodeSample[];
  stack?: string[];
  outcomes?: string[];
  coverImage?: { image: string; lqip?: string; alt?: string };
  featured: boolean;
  isPublished: boolean;
  projectUrl?: string;
};

/** Backwards-compatible name used by existing case study components. */
export type WorkType = CaseStudyType;

export type FeaturedCaseStudyType = Pick<
  CaseStudyType,
  "_id" | "title" | "slug" | "category" | "organization" | "role" | "summary" | "coverImage" | "projectUrl"
>;

export type PostType = {
  _id: string;
  _createdAt: string;
  _updatedAt?: string;
  title: string;
  slug: string;
  description: string;
  canonicalLink?: string;
  date?: string;
  coverImage: {
    image: string;
    lqip: string;
    alt: string | null;
  };
  tags: string[];
  author: {
    name: string;
    photo: {
      image: string;
      alt: string;
    };
    twitterUrl: string;
  };
  body: PortableTextBlock[];
  featured: boolean;
  isPublished: boolean;
};

export type HeroeType = {
  _id: string;
  _createdAt: string;
  name: string;
  url: string;
  met: boolean;
};
