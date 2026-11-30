import {InfoOutlineIcon} from '@sanity/icons/InfoOutline'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const aboutPageType = defineType({
  name: 'aboutPage',
  title: 'About EHCPP',
  type: 'document',
  icon: InfoOutlineIcon,
  groups: [
    {name: 'overview', title: 'Overview & Story', default: true},
    {name: 'vision', title: 'Mission, Vision & Principles'},
    {name: 'seo', title: 'SEO'},
  ],
  fields: [
    defineField({
      name: 'heading',
      type: 'string',
      group: 'overview',
      initialValue: 'About the Eastern Himalayan Center for Public Policy',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'leadStatement',
      title: 'Lead Introduction',
      type: 'text',
      rows: 4,
      group: 'overview',
      initialValue:
        'Based in Kalimpong, West Bengal, EHCPP is an independent public policy institution dedicated to evidence-based research, strategic dialogue, and institutional capacity building across the Eastern Himalayas.',
    }),
    defineField({
      name: 'bannerImage',
      type: 'image',
      group: 'overview',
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
      name: 'body',
      title: 'Institutional Background',
      type: 'blockContent',
      group: 'overview',
    }),
    defineField({
      name: 'mission',
      title: 'Our Mission',
      type: 'text',
      rows: 4,
      group: 'vision',
    }),
    defineField({
      name: 'vision',
      title: 'Our Vision',
      type: 'text',
      rows: 4,
      group: 'vision',
    }),
    defineField({
      name: 'principles',
      title: 'Guiding Principles & Objectives',
      type: 'array',
      group: 'vision',
      of: [
        defineArrayMember({
          name: 'principle',
          type: 'object',
          fields: [
            defineField({
              name: 'title',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'description',
              type: 'text',
              rows: 3,
            }),
          ],
          preview: {
            select: {
              title: 'title',
              subtitle: 'description',
            },
          },
        }),
      ],
    }),
    defineField({
      name: 'seo',
      title: 'SEO',
      type: 'seo',
      group: 'seo',
    }),
  ],
  preview: {
    prepare() {
      return {
        title: 'About EHCPP',
        subtitle: 'Mission, vision, institutional background, and guiding principles',
      }
    },
  },
})
