import {BlockContentIcon} from '@sanity/icons/BlockContent'
import {ImageIcon} from '@sanity/icons/Image'
import {InfoOutlineIcon} from '@sanity/icons/InfoOutline'
import {LinkIcon} from '@sanity/icons/Link'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const blockContentType = defineType({
  name: 'blockContent',
  title: 'Rich Content',
  type: 'array',
  icon: BlockContentIcon,
  of: [
    defineArrayMember({
      type: 'block',
      styles: [
        {title: 'Normal', value: 'normal'},
        {title: 'Heading 2', value: 'h2'},
        {title: 'Heading 3', value: 'h3'},
        {title: 'Heading 4', value: 'h4'},
        {title: 'Quote', value: 'blockquote'},
      ],
      lists: [
        {title: 'Bullet', value: 'bullet'},
        {title: 'Numbered', value: 'number'},
      ],
      marks: {
        decorators: [
          {title: 'Strong', value: 'strong'},
          {title: 'Emphasis', value: 'em'},
          {title: 'Underline', value: 'underline'},
        ],
        annotations: [
          {
            name: 'link',
            type: 'object',
            title: 'Link',
            icon: LinkIcon,
            fields: [
              defineField({
                name: 'href',
                title: 'URL',
                type: 'url',
                validation: (rule) =>
                  rule.required().uri({
                    scheme: ['http', 'https', 'mailto', 'tel'],
                    allowRelative: true,
                  }),
              }),
              defineField({
                name: 'openInNewTab',
                title: 'Open in new tab',
                type: 'boolean',
                initialValue: true,
              }),
            ],
          },
        ],
      },
    }),
    defineArrayMember({
      type: 'image',
      icon: ImageIcon,
      options: {hotspot: true},
      fields: [
        defineField({
          name: 'alt',
          title: 'Alternative Text',
          type: 'string',
          description: 'Describe the image for accessibility and search engines.',
          validation: (rule) => rule.required().warning('Alternative text helps screen readers and SEO.'),
        }),
        defineField({
          name: 'caption',
          type: 'string',
        }),
        defineField({
          name: 'credit',
          title: 'Photo Credit / Source',
          type: 'string',
        }),
      ],
    }),
    defineArrayMember({
      name: 'callout',
      title: 'Policy Highlight / Callout Box',
      type: 'object',
      icon: InfoOutlineIcon,
      fields: [
        defineField({
          name: 'heading',
          type: 'string',
          description: 'Optional callout title (e.g., Key Policy Takeaway, Field Note).',
        }),
        defineField({
          name: 'tone',
          type: 'string',
          options: {
            list: [
              {title: 'Policy Insight', value: 'insight'},
              {title: 'Key Data / Statistic', value: 'data'},
              {title: 'Note / Context', value: 'note'},
            ],
            layout: 'radio',
          },
          initialValue: 'insight',
        }),
        defineField({
          name: 'body',
          type: 'text',
          rows: 4,
          validation: (rule) => rule.required(),
        }),
      ],
      preview: {
        select: {
          title: 'heading',
          subtitle: 'body',
        },
        prepare({title, subtitle}) {
          return {
            title: title || 'Policy Highlight',
            subtitle,
          }
        },
      },
    }),
  ],
})
