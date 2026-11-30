import {ShareIcon} from '@sanity/icons/Share'
import {defineField, defineType} from 'sanity'

export const socialLinksType = defineType({
  name: 'socialLinks',
  type: 'object',
  icon: ShareIcon,
  fields: [
    defineField({
      name: 'linkedin',
      title: 'LinkedIn URL',
      type: 'url',
      validation: (rule) => rule.uri({scheme: ['http', 'https']}),
    }),
    defineField({
      name: 'twitter',
      title: 'X (Twitter) URL',
      type: 'url',
      validation: (rule) => rule.uri({scheme: ['http', 'https']}),
    }),
    defineField({
      name: 'website',
      title: 'Personal / Institutional Website',
      type: 'url',
      validation: (rule) => rule.uri({scheme: ['http', 'https']}),
    }),
    defineField({
      name: 'googleScholar',
      title: 'Google Scholar / ORCID URL',
      type: 'url',
      validation: (rule) => rule.uri({scheme: ['http', 'https']}),
    }),
    defineField({
      name: 'youtube',
      title: 'YouTube URL',
      type: 'url',
      validation: (rule) => rule.uri({scheme: ['http', 'https']}),
    }),
  ],
})
