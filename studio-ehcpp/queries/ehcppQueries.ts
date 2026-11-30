/**
 * Reference GROQ queries for Part 2 (connecting the ehcpp.co.in frontend to Sanity).
 * Copy or import these into your frontend codebase alongside `@sanity/client` or `next-sanity`.
 */

export const SITE_SETTINGS_QUERY = `*[_id == "siteSettings"][0]{
  organizationName,
  shortName,
  tagline,
  logo{asset->{_id, url}, alt},
  email,
  submissionEmail,
  phone,
  address,
  mapEmbedUrl,
  socialLinks,
  footerNote,
  defaultSeo
}`

export const HOME_PAGE_QUERY = `*[_id == "homePage"][0]{
  announcementStatus,
  announcementText,
  announcementLink,
  heroEyebrow,
  heroHeading,
  heroSubheading,
  heroImage{asset->{_id, url}, alt, hotspot, crop},
  primaryCta,
  secondaryCta,
  featuredEvent->{
    _id,
    title,
    "slug": slug.current,
    eventType,
    attendanceMode,
    startDate,
    endDate,
    location,
    description,
    partners,
    coverImage{asset->{_id, url}, alt}
  },
  featuredInsights[]->{
    _id,
    title,
    subtitle,
    "slug": slug.current,
    publishedAt,
    readingTimeMinutes,
    excerpt,
    coverImage{asset->{_id, url}, alt},
    author->{name, role, "slug": slug.current, avatar{asset->{_id, url}, alt}},
    category->{title, "slug": slug.current}
  },
  featuredPublications[]->{
    _id,
    title,
    "slug": slug.current,
    publicationType,
    publishedAt,
    abstract,
    "pdfUrl": file.asset->url,
    coverImage{asset->{_id, url}, alt},
    category->{title, "slug": slug.current}
  },
  corePillars[]->{
    _id,
    title,
    "slug": slug.current,
    description
  },
  missionHeading,
  missionSummary,
  contributionsCallout,
  seo
}`

export const ABOUT_PAGE_QUERY = `*[_id == "aboutPage"][0]{
  heading,
  leadStatement,
  bannerImage{asset->{_id, url}, alt},
  body,
  mission,
  vision,
  principles[]{_key, title, description},
  seo
}`

export const INSIGHTS_LIST_QUERY = `*[_type == "insight" && defined(slug.current)] | order(publishedAt desc){
  _id,
  title,
  subtitle,
  "slug": slug.current,
  publishedAt,
  featuredStatus,
  readingTimeMinutes,
  excerpt,
  tags,
  coverImage{asset->{_id, url}, alt},
  author->{name, role, "slug": slug.current, avatar{asset->{_id, url}, alt}},
  category->{title, "slug": slug.current}
}`

export const INSIGHT_BY_SLUG_QUERY = `*[_type == "insight" && slug.current == $slug][0]{
  _id,
  title,
  subtitle,
  "slug": slug.current,
  publishedAt,
  readingTimeMinutes,
  excerpt,
  tags,
  coverImage{asset->{_id, url}, alt, caption},
  author->{name, role, bio, "slug": slug.current, avatar{asset->{_id, url}, alt}, socialLinks},
  coAuthors[]->{name, role, "slug": slug.current, avatar{asset->{_id, url}, alt}},
  category->{title, "slug": slug.current},
  content[]{
    ...,
    _type == "image" => {
      ...,
      asset->{_id, url, metadata{dimensions, lqip}}
    }
  },
  seo
}`

export const PUBLICATIONS_LIST_QUERY = `*[_type == "publication" && defined(slug.current)] | order(publishedAt desc){
  _id,
  title,
  "slug": slug.current,
  publicationType,
  publishedAt,
  abstract,
  keyTakeaways,
  "pdfUrl": file.asset->url,
  externalUrl,
  coverImage{asset->{_id, url}, alt},
  authors[]->{name, role, "slug": slug.current},
  category->{title, "slug": slug.current}
}`

export const INITIATIVES_LIST_QUERY = `*[_type == "initiative" && defined(slug.current)] | order(order asc){
  _id,
  title,
  "slug": slug.current,
  status,
  summary,
  coverImage{asset->{_id, url}, alt},
  category->{title, "slug": slug.current},
  partners[]->{name, website, logo{asset->{_id, url}, alt}}
}`

export const EVENTS_LIST_QUERY = `*[_type == "event" && defined(slug.current)] | order(startDate desc){
  _id,
  title,
  "slug": slug.current,
  eventType,
  attendanceMode,
  startDate,
  endDate,
  location,
  description,
  partners,
  registrationLink,
  recordingUrl,
  "reportPdfUrl": reportDocument.asset->url,
  coverImage{asset->{_id, url}, alt},
  coConveners[]->{name, website, logo{asset->{_id, url}, alt}}
}`

export const TEAM_MEMBERS_QUERY = `*[_type == "teamMember"] | order(order asc){
  _id,
  name,
  "slug": slug.current,
  designation,
  category,
  bio,
  email,
  socialLinks,
  photo{asset->{_id, url}, alt},
  researchAreas[]->{title, "slug": slug.current}
}`
