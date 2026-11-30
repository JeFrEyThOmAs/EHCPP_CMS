import {EarthGlobeIcon} from '@sanity/icons/EarthGlobe'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const initiativeType = defineType({
  name: 'initiative',
  title: 'Institutional Initiatives',
  type: 'document',
  icon: EarthGlobeIcon,
  groups: [
    {name: 'overview', title: 'Initiative Overview', default: true},
    {name: 'relations', title: 'Related People, Partners & Outputs'},
    {name: 'seo', title: 'SEO'},
  ],
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      group: 'overview',
      description: 'e.g., Eastern Himalayan Dialogue, Mountain Governance Lab, Eastern Himalayan Insights',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      group: 'overview',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'status',
      type: 'string',
      group: 'overview',
      options: {
        list: [
          {title: 'Active / Ongoing', value: 'active'},
          {title: 'Upcoming', value: 'upcoming'},
          {title: 'Completed', value: 'completed'},
        ],
        layout: 'radio',
      },
      initialValue: 'active',
    }),
    defineField({
      name: 'category',
      title: 'Primary Research Pillar',
      type: 'reference',
      group: 'overview',
      to: [{type: 'category'}],
    }),
    defineField({
      name: 'summary',
      type: 'text',
      rows: 4,
      group: 'overview',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'coverImage',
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
      name: 'content',
      title: 'Detailed Program Description',
      type: 'blockContent',
      group: 'overview',
    }),
    defineField({
      name: 'leads',
      title: 'Program Leads & Researchers',
      type: 'array',
      group: 'relations',
      of: [defineArrayMember({type: 'reference', to: [{type: 'teamMember'}]})],
      validation: (rule) => rule.unique(),
    }),
    defineField({
      name: 'partners',
      title: 'Collaborating Partners',
      type: 'array',
      group: 'relations',
      of: [defineArrayMember({type: 'reference', to: [{type: 'partner'}]})],
      validation: (rule) => rule.unique(),
    }),
    defineField({
      name: 'relatedPublications',
      type: 'array',
      group: 'relations',
      of: [defineArrayMember({type: 'reference', to: [{type: 'publication'}]})],
      validation: (rule) => rule.unique(),
    }),
    defineField({
      name: 'relatedEvents',
      type: 'array',
      group: 'relations',
      of: [defineArrayMember({type: 'reference', to: [{type: 'event'}]})],
      validation: (rule) => rule.unique(),
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      group: 'overview',
      initialValue: 10,
    }),
    defineField({
      name: 'seo',
      title: 'SEO',
      type: 'seo',
      group: 'seo',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      status: 'status',
      media: 'coverImage',
    },
    prepare({title, status, media}) {
      return {
        title,
        subtitle: status ? status.toUpperCase() : undefined,
        media,
      }
    },
  },
})
