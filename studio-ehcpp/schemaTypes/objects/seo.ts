import {SearchIcon} from '@sanity/icons/Search'
import {defineField, defineType} from 'sanity'

export const seoType = defineType({
  name: 'seo',
  title: 'SEO & Social Sharing',
  type: 'object',
  icon: SearchIcon,
  fields: [
    defineField({
      name: 'metaTitle',
      title: 'SEO Title',
      type: 'string',
      description: 'Overrides the default page title in search engines and browser tabs (ideal: 50–60 characters).',
      validation: (rule) =>
        rule.max(70).warning('Keep SEO titles under 70 characters so they are not truncated in Google results.'),
    }),
    defineField({
      name: 'metaDescription',
      title: 'SEO Description',
      type: 'text',
      rows: 3,
      description: 'Summary displayed in search engine results and social link previews (ideal: 120–160 characters).',
      validation: (rule) =>
        rule
          .max(160)
          .warning('Keep SEO descriptions under 160 characters for optimal search engine display.'),
    }),
    defineField({
      name: 'ogImage',
      title: 'Social Share Image (Open Graph)',
      type: 'image',
      description: 'Recommended size: 1200x630px. Used when sharing links on LinkedIn, X/Twitter, or WhatsApp.',
      options: {hotspot: true},
      fields: [
        defineField({
          name: 'alt',
          title: 'Alternative Text',
          type: 'string',
        }),
      ],
    }),
  ],
})
