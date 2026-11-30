import { defineField, defineType } from 'sanity'

export const teamMemberType = defineType({
  name: 'teamMember',
  title: 'Team & Leadership',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Full Name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'designation',
      title: 'Designation / Role',
      type: 'string',
      description: 'e.g., Co-founder & Director, Advisory Board Member, Research Associate',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Section / Group',
      type: 'string',
      options: {
        list: [
          { title: 'Leadership', value: 'leadership' },
          { title: 'Research Team & Fellows', value: 'researchers' },
          { title: 'Advisory Board', value: 'advisory' },
        ],
      },
      initialValue: 'leadership',
    }),
    defineField({
      name: 'photo',
      title: 'Profile Photo',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'bio',
      title: 'Biography',
      type: 'text',
      rows: 4,
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      description: 'Used to sort members on the website team page (e.g., 1, 2, 3...)',
      initialValue: 10,
    }),
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'designation',
      media: 'photo',
    },
  },
})
