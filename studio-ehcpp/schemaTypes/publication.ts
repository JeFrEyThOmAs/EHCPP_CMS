import {BookIcon} from '@sanity/icons/Book'
import {defineArrayMember, defineField, defineType} from 'sanity'

const PUBLICATION_TYPES: Record<string, string> = {
  'policy-brief': 'Policy Brief',
  'working-paper': 'Working Paper',
  'special-report': 'Special Report',
  'issue-brief': 'Issue Brief',
  monograph: 'Monograph',
  commentary: 'Commentary',
}

export const publicationType = defineType({
  name: 'publication',
  title: 'Research & Policy Publications',
  type: 'document',
  icon: BookIcon,
  groups: [
    {name: 'details', title: 'Publication Details', default: true},
    {name: 'files', title: 'Document & Online Text'},
    {name: 'seo', title: 'SEO'},
  ],
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      group: 'details',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      group: 'details',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'publicationType',
      title: 'Publication Format',
      type: 'string',
      group: 'details',
      options: {
        list: [
          {title: 'Policy Brief', value: 'policy-brief'},
          {title: 'Working Paper', value: 'working-paper'},
          {title: 'Special Report', value: 'special-report'},
          {title: 'Issue Brief', value: 'issue-brief'},
          {title: 'Monograph', value: 'monograph'},
          {title: 'Commentary', value: 'commentary'},
        ],
      },
      initialValue: 'policy-brief',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'authors',
      title: 'Authors & Researchers',
      type: 'array',
      group: 'details',
      of: [defineArrayMember({type: 'reference', to: [{type: 'author'}]})],
      validation: (rule) => rule.min(1).unique().warning('Link at least one author or contributor.'),
    }),
    defineField({
      name: 'category',
      title: 'Research Pillar / Topic',
      type: 'reference',
      group: 'details',
      to: [{type: 'category'}],
    }),
    defineField({
      name: 'publishedAt',
      title: 'Publication Date',
      type: 'date',
      group: 'details',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'coverImage',
      type: 'image',
      group: 'details',
      options: {hotspot: true},
      fields: [
        defineField({
          name: 'alt',
          title: 'Alternative Text',
          type: 'string',
        }),
      ],
    }),
    defineField({
      name: 'abstract',
      title: 'Executive Summary / Abstract',
      type: 'text',
      rows: 5,
      group: 'details',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'keyTakeaways',
      title: 'Key Policy Recommendations / Findings',
      type: 'array',
      group: 'details',
      of: [defineArrayMember({type: 'string'})],
      description: 'Bullet-point highlights displayed at the top of the publication page.',
    }),
    defineField({
      name: 'file',
      title: 'Downloadable PDF Report',
      type: 'file',
      group: 'files',
      description: 'Upload the official PDF version of this publication.',
      options: {
        accept: '.pdf',
      },
    }),
    defineField({
      name: 'body',
      title: 'Online Full Text (Optional)',
      type: 'blockContent',
      group: 'files',
      description: 'Optional web-readable body if the publication can also be read directly on the site.',
    }),
    defineField({
      name: 'citation',
      title: 'Suggested Citation',
      type: 'text',
      rows: 2,
      group: 'files',
      description: 'Standard academic/policy citation string readers can copy.',
    }),
    defineField({
      name: 'externalUrl',
      title: 'External DOI / Partner Publication Link',
      type: 'url',
      group: 'files',
      validation: (rule) => rule.uri({scheme: ['http', 'https']}),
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
      title: 'Publication Date, Newest',
      name: 'publishedAtDesc',
      by: [{field: 'publishedAt', direction: 'desc'}],
    },
  ],
  preview: {
    select: {
      title: 'title',
      type: 'publicationType',
      date: 'publishedAt',
      media: 'coverImage',
    },
    prepare({title, type, date, media}) {
      const label = type ? PUBLICATION_TYPES[type] || type : 'Publication'
      return {
        title,
        subtitle: date ? `${label} • ${date}` : label,
        media,
      }
    },
  },
})
