import {DocumentTextIcon} from '@sanity/icons/DocumentText'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const insightType = defineType({
  name: 'insight',
  title: 'Eastern Himalayan Insights',
  type: 'document',
  icon: DocumentTextIcon,
  groups: [
    {name: 'editorial', title: 'Editorial Content', default: true},
    {name: 'metadata', title: 'Metadata & Attribution'},
    {name: 'seo', title: 'SEO'},
  ],
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      group: 'editorial',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'subtitle',
      type: 'string',
      group: 'editorial',
      description: 'Optional deck or secondary headline.',
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      group: 'editorial',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'author',
      title: 'Primary Author',
      type: 'reference',
      group: 'metadata',
      to: [{type: 'author'}],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'coAuthors',
      title: 'Co-Authors',
      type: 'array',
      group: 'metadata',
      of: [defineArrayMember({type: 'reference', to: [{type: 'author'}]})],
      validation: (rule) => rule.unique(),
    }),
    defineField({
      name: 'category',
      title: 'Primary Research Pillar / Topic',
      type: 'reference',
      group: 'metadata',
      to: [{type: 'category'}],
    }),
    defineField({
      name: 'tags',
      type: 'array',
      group: 'metadata',
      of: [defineArrayMember({type: 'string'})],
      options: {layout: 'tags'},
      description: 'Keywords such as Kalimpong, Geopolitics, Hydropower, Connectivity, Darjeeling.',
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published Date',
      type: 'datetime',
      group: 'metadata',
      initialValue: () => new Date().toISOString(),
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'readingTimeMinutes',
      title: 'Estimated Reading Time (minutes)',
      type: 'number',
      group: 'metadata',
      validation: (rule) => rule.min(1).max(60).integer(),
    }),
    defineField({
      name: 'featuredStatus',
      title: 'Placement Priority',
      type: 'string',
      group: 'metadata',
      options: {
        list: [
          {title: 'Standard', value: 'standard'},
          {title: 'Featured Highlight', value: 'featured'},
        ],
        layout: 'radio',
      },
      initialValue: 'standard',
    }),
    defineField({
      name: 'coverImage',
      type: 'image',
      group: 'editorial',
      options: {hotspot: true},
      fields: [
        defineField({
          name: 'alt',
          title: 'Alternative Text',
          type: 'string',
          validation: (rule) => rule.required().warning('Add alt text for accessibility and SEO.'),
        }),
        defineField({
          name: 'caption',
          type: 'string',
        }),
      ],
    }),
    defineField({
      name: 'excerpt',
      title: 'Summary / Excerpt',
      type: 'text',
      rows: 3,
      group: 'editorial',
      description: 'Concise abstract shown on article cards and listing pages.',
      validation: (rule) =>
        rule
          .required()
          .max(300)
          .warning('Keep summaries under 300 characters so cards remain clean and scannable.'),
    }),
    defineField({
      name: 'content',
      type: 'blockContent',
      group: 'editorial',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'seo',
      title: 'SEO',
      type: 'seo',
      group: 'seo',
    }),
  ],
  orderings: [
    {
      title: 'Published Date, Newest',
      name: 'publishedAtDesc',
      by: [{field: 'publishedAt', direction: 'desc'}],
    },
    {
      title: 'Published Date, Oldest',
      name: 'publishedAtAsc',
      by: [{field: 'publishedAt', direction: 'asc'}],
    },
  ],
  preview: {
    select: {
      title: 'title',
      author: 'author.name',
      topic: 'category.title',
      media: 'coverImage',
    },
    prepare({title, author, topic, media}) {
      const parts = [author ? `by ${author}` : null, topic].filter(Boolean)
      return {
        title,
        subtitle: parts.join(' • '),
        media,
      }
    },
  },
})
