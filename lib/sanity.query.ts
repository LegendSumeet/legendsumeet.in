import { groq } from "next-sanity";

// Reusable post fields
const postField = groq`
  _id,
  _createdAt,
  title,
  "slug": slug.current,
  description,
  coverImage {
    "image": asset->url,
    "lqip": asset->metadata.lqip,
    alt,
  },
  featured,
  isPublished
`;

export const profileQuery = groq`*[_type == "profile"][0]{
  _id,
  _updatedAt,
  fullName,
  headline,
  profileImage {
    "image": asset->url,
    "lqip": asset->metadata.lqip,
    alt,
  },
  shortBio,
  location,
  fullBio,
  email,
  "resumeURL": resumeURL.asset->url,
  socialLinks,
  usage
}`;

export const jobQuery = groq`*[_type == "job"] | order(_createdAt desc){
  _id,
  name,
  jobTitle,
  "logo": logo.asset->url,
  url,
  description,
  startDate,
  endDate,
}`;

export const photosQuery = groq`*[_type == "photo" && defined(image.asset)] | order(date desc, _createdAt desc){
  _id,
  title,
  "image": image.asset->url,
  "lqip": image.asset->metadata.lqip,
  "alt": image.alt,
  caption,
  date
}`;

const caseStudyFields = groq`
  _type,
  _id,
  _createdAt,
  _updatedAt,
  title,
  "slug": slug.current,
  category,
  organization,
  role,
  location,
  startDate,
  endDate,
  summary,
  challenge,
  contribution,
  architectureFlow[]{title, kind, description},
  codeSnippets[]{title, language, filename, context, code},
  stack,
  outcomes,
  featured,
  projectUrl,
  companyUrl,
  coverImage { "image": asset->url, "lqip": asset->metadata.lqip, alt }
`;

export const caseStudiesQuery = groq`*[
  _type == "caseStudy" && isPublished == true && defined(slug.current)
] | order(_createdAt desc)[0...30]{
  ${caseStudyFields}
}`;

export const featuredCaseStudiesQuery = groq`*[
  _type == "caseStudy" && isPublished == true && featured == true && defined(slug.current)
] | order(_createdAt desc)[0...3]{
  _id,
  title,
  "slug": slug.current,
  category,
  organization,
  role,
  summary,
  projectUrl,
  coverImage { "image": asset->url, "lqip": asset->metadata.lqip, alt }
}`;

export const singleCaseStudyQuery = groq`*[
  _type == "caseStudy" && isPublished == true && slug.current == $slug
][0]{
  ${caseStudyFields}
}`;

export const sitemapCaseStudiesQuery = groq`*[
  _type == "caseStudy" && isPublished == true && defined(slug.current)
] | order(_updatedAt desc){ "slug": slug.current, _updatedAt }`;

export const postsQuery = groq`*[_type == "Post"] | order(_createdAt desc){
  ${postField},
  date,
  "author": author-> {
    name, 
    photo, 
    twitterUrl
  },
  body,
}`;

export const featuredPostsQuery = groq`*[_type == "Post" && featured == true] | order(_createdAt desc) {
  ${postField}
}`;

export const singlePostQuery = groq`*[_type == "Post" && slug.current == $slug && isPublished == true][0]{
  ${postField},
  _updatedAt,
  canonicalLink,
  date,
  tags,
  "author": author-> {
    name, 
    photo {
      "image": asset->url,
      alt
    }, 
    twitterUrl
  },
  body,
}`;

export const sitemapPostsQuery = groq`*[_type == "Post" && isPublished == true && defined(slug.current)] | order(_updatedAt desc){
  "slug": slug.current,
  _updatedAt,
  _createdAt,
  date
}`;

export const sitemapProfileQuery = groq`*[_type == "profile"][0]{ _updatedAt }`;

export const heroesQuery = groq`*[_type == "heroe"] | order(_createdAt asc) { _id, _createdAt, name, url, met }`;
