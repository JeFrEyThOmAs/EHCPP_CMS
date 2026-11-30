import {HomeIcon} from '@sanity/icons/Home'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const homePageType = defineType({
  name: 'homePage',
  title: 'Home Page',
  type: 'document',
  icon: HomeIcon,
  groups: [
    {name: 'hero', title: 'Hero & Announcement', default: true},
    {name: 'highlights', title: 'Featured Content'},
    {name: 'mission', title: 'Mission & Call to Action'},
    {name: 'seo', title: 'SEO'},
  ],
  fields: [
    defineField({
      name: 'announcementStatus',
      title: 'Top Announcement Banner',
      type: 'string',
      group: 'hero',
      options: {
        list: [
          {title: 'Hidden', value: 'hidden'},
          {title: 'Visible', value: 'visible'},
        ],
        layout: 'radio',
      },
      initialValue: 'hidden',
    }),
    defineField({
      name: 'announcementText',
      type: 'string',
      group: 'hero',
      description: 'e.g., Registration open for The Eastern Himalayan Dialogue 2026',
      hidden: ({document}) => document?.announcementStatus !== 'visible',
    }),
    defineField({
      name: 'announcementLink',
      title: 'Announcement URL',
      type: 'url',
      group: 'hero',
      validation: (rule) => rule.uri({scheme: ['http', 'https'], allowRelative: true}),
      hidden: ({document}) => document?.announcementStatus !== 'visible',
    }),
    defineField({
      name: 'heroEyebrow',
      title: 'Hero Eyebrow / Kicker',
      type: 'string',
      group: 'hero',
      initialValue: 'Eastern Himalayan Center for Public Policy',
    }),
    defineField({
      name: 'heroHeading',
      type: 'string',
      group: 'hero',
      initialValue:
        'Fostering Strategic Dialogue, Ecological Stewardship, and Socioeconomic Resilience across the Eastern Himalayas',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'heroSubheading',
      type: 'text',
      rows: 3,
      group: 'hero',
      initialValue:
        'An independent public policy institution based in Kalimpong conducting evidence-based research, structured dialogues, and institutional capacity building.',
    }),
    defineField({
      name: 'heroImage',
      type: 'image',
      group: 'hero',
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
      name: 'primaryCta',
      title: 'Primary Button',
      type: 'object',
      group: 'hero',
      fields: [
        defineField({name: 'label', type: 'string', initialValue: 'Explore Our Research'}),
        defineField({
          name: 'href',
          title: 'Link Path or URL',
          type: 'string',
          initialValue: '/publications',
        }),
      ],
    }),
    defineField({
      name: 'secondaryCta',
      title: 'Secondary Button',
      type: 'object',
      group: 'hero',
      fields: [
        defineField({name: 'label', type: 'string', initialValue: 'Eastern Himalayan Dialogue'}),
        defineField({
          name: 'href',
          title: 'Link Path or URL',
          type: 'string',
          initialValue: '/events',
        }),
      ],
    }),
    defineField({
      name: 'featuredEvent',
      title: 'Spotlight Event / Flagship Dialogue',
      type: 'reference',
      group: 'highlights',
      to: [{type: 'event'}],
      description: 'Pin a major convening (such as The Eastern Himalayan Dialogue) on the home page.',
    }),
    defineField({
      name: 'featuredInsights',
      title: 'Featured Eastern Himalayan Insights',
      type: 'array',
      group: 'highlights',
      of: [defineArrayMember({type: 'reference', to: [{type: 'insight'}]})],
      validation: (rule) => rule.max(6).unique(),
    }),
    defineField({
      name: 'featuredPublications',
      title: 'Featured Publications & Policy Briefs',
      type: 'array',
      group: 'highlights',
      of: [defineArrayMember({type: 'reference', to: [{type: 'publication'}]})],
      validation: (rule) => rule.max(4).unique(),
    }),
    defineField({
      name: 'corePillars',
      title: 'Core Strategic Pillars',
      type: 'array',
      group: 'highlights',
      of: [defineArrayMember({type: 'reference', to: [{type: 'category'}]})],
      validation: (rule) => rule.max(6).unique(),
    }),
    defineField({
      name: 'missionHeading',
      type: 'string',
      group: 'mission',
      initialValue: 'Bridging Local Realities and Policy Frameworks',
    }),
    defineField({
      name: 'missionSummary',
      type: 'text',
      rows: 4,
      group: 'mission',
    }),
    defineField({
      name: 'contributionsCallout',
      title: 'Write for Eastern Himalayan Insights CTA',
      type: 'object',
      group: 'mission',
      fields: [
        defineField({
          name: 'heading',
          type: 'string',
          initialValue: 'Contribute to Eastern Himalayan Insights',
        }),
        defineField({
          name: 'description',
          type: 'text',
          rows: 3,
          initialValue:
            'EHCPP invites scholars, practitioners, and domain specialists to submit analytical commentaries and policy briefs on the Eastern Himalayan region.',
        }),
        defineField({
          name: 'buttonLabel',
          type: 'string',
          initialValue: 'Submit a Pitch',
        }),
        defineField({
          name: 'buttonHref',
          title: 'Submission URL or mailto link',
          type: 'string',
          initialValue: 'mailto:info@ehcpp.co.in',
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
        title: 'Home Page',
        subtitle: 'Hero, featured dialogues, insights, and strategic pillars',
      }
    },
  },
})
