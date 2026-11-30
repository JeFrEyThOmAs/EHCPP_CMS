import {UsersIcon} from '@sanity/icons/Users'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const teamMemberType = defineType({
  name: 'teamMember',
  title: 'Team, Fellows & Board',
  type: 'document',
  icon: UsersIcon,
  groups: [
    {name: 'profile', title: 'Profile & Role', default: true},
    {name: 'contact', title: 'Expertise & Links'},
  ],
  fields: [
    defineField({
      name: 'name',
      title: 'Full Name',
      type: 'string',
      group: 'profile',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      group: 'profile',
      options: {
        source: 'name',
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'designation',
      title: 'Designation / Role',
      type: 'string',
      group: 'profile',
      description: 'e.g., Co-founder & Director, Advisory Board Member, Senior Research Fellow',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Institutional Group',
      type: 'string',
      group: 'profile',
      options: {
        list: [
          {title: 'Leadership & Founding Team', value: 'leadership'},
          {title: 'Research Team & Fellows', value: 'researchers'},
          {title: 'Visiting Scholars', value: 'visiting-scholars'},
          {title: 'Advisory Board', value: 'advisory'},
        ],
      },
      initialValue: 'leadership',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'photo',
      title: 'Portrait Photo',
      type: 'image',
      group: 'profile',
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
      name: 'bio',
      title: 'Short Biography',
      type: 'text',
      rows: 4,
      group: 'profile',
    }),
    defineField({
      name: 'fullBio',
      title: 'Detailed Profile (Optional)',
      type: 'blockContent',
      group: 'profile',
    }),
    defineField({
      name: 'researchAreas',
      title: 'Areas of Expertise',
      type: 'array',
      group: 'contact',
      of: [defineArrayMember({type: 'reference', to: [{type: 'category'}]})],
      validation: (rule) => rule.unique(),
    }),
    defineField({
      name: 'email',
      type: 'string',
      group: 'contact',
      validation: (rule) => rule.email(),
    }),
    defineField({
      name: 'socialLinks',
      type: 'socialLinks',
      group: 'contact',
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      group: 'profile',
      description: 'Lower numbers appear first on the People page (e.g., 1, 2, 3...).',
      initialValue: 10,
    }),
  ],
  orderings: [
    {
      title: 'Display Order',
      name: 'orderAsc',
      by: [{field: 'order', direction: 'asc'}],
    },
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'designation',
      media: 'photo',
    },
  },
})
