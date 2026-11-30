import {CogIcon} from '@sanity/icons/Cog'
import {defineField, defineType} from 'sanity'

export const siteSettingsType = defineType({
  name: 'siteSettings',
  title: 'Site Settings & Contact',
  type: 'document',
  icon: CogIcon,
  groups: [
    {name: 'general', title: 'General Branding', default: true},
    {name: 'contact', title: 'Contact & Location'},
    {name: 'social', title: 'Social Media'},
    {name: 'seo', title: 'Default SEO'},
  ],
  fields: [
    defineField({
      name: 'organizationName',
      type: 'string',
      group: 'general',
      initialValue: 'Eastern Himalayan Center for Public Policy',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'shortName',
      title: 'Acronym / Short Name',
      type: 'string',
      group: 'general',
      initialValue: 'EHCPP',
    }),
    defineField({
      name: 'tagline',
      type: 'string',
      group: 'general',
      initialValue:
        'Independent public policy think tank dedicated to strategic dialogue, ecological stewardship, and socioeconomic resilience across the Eastern Himalayas.',
    }),
    defineField({
      name: 'logo',
      type: 'image',
      group: 'general',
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
      name: 'email',
      title: 'Primary Contact Email',
      type: 'string',
      group: 'contact',
      initialValue: 'info@ehcpp.co.in',
      validation: (rule) => rule.email().required(),
    }),
    defineField({
      name: 'submissionEmail',
      title: 'Editorial / Submissions Email',
      type: 'string',
      group: 'contact',
      description: 'Email for Eastern Himalayan Insights pitches or research submissions.',
      validation: (rule) => rule.email(),
    }),
    defineField({
      name: 'phone',
      title: 'Phone Number',
      type: 'string',
      group: 'contact',
      initialValue: '+91 81013 91616',
    }),
    defineField({
      name: 'address',
      title: 'Headquarters Location / Address',
      type: 'text',
      rows: 3,
      group: 'contact',
      initialValue: 'Kalimpong, West Bengal, India',
    }),
    defineField({
      name: 'mapEmbedUrl',
      title: 'Google Maps Link / Embed URL',
      type: 'url',
      group: 'contact',
      validation: (rule) => rule.uri({scheme: ['http', 'https']}),
    }),
    defineField({
      name: 'socialLinks',
      type: 'socialLinks',
      group: 'social',
    }),
    defineField({
      name: 'footerNote',
      title: 'Footer Institutional Statement',
      type: 'text',
      rows: 2,
      group: 'general',
      initialValue:
        'Eastern Himalayan Center for Public Policy (EHCPP) is an independent policy research institution based in Kalimpong, West Bengal.',
    }),
    defineField({
      name: 'defaultSeo',
      title: 'Default SEO',
      type: 'seo',
      group: 'seo',
    }),
  ],
  preview: {
    select: {
      title: 'organizationName',
      subtitle: 'email',
      media: 'logo',
    },
  },
})
