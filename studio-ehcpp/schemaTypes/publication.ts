import { defineField, defineType } from 'sanity'

export const publicationType = defineType({
  name: 'publication',
  title: 'Research & Policy Publications',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Publication Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'publicationType',
      title: 'Type',
      type: 'string',
      options: {
        list: [
          { title: 'Policy Brief', value: 'policy-brief' },
          { title: 'Working Paper', value: 'working-paper' },
          { title: 'Special Report', value: 'special-report' },
          { title: 'Commentary', value: 'commentary' },
        ],
      },
      initialValue: 'policy-brief',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'authors',
      title: 'Authors / Contributors',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'author' }] }],
    }),
    defineField({
      name: 'category',
      title: 'Topic / Pillar',
      type: 'reference',
      to: [{ type: 'category' }],
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published Date',
      type: 'date',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'coverImage',
      title: 'Cover Image',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'abstract',
      title: 'Executive Summary / Abstract',
      type: 'text',
      rows: 4,
    }),
    defineField({
      name: 'file',
      title: 'PDF Document File',
      type: 'file',
      description: 'Upload the downloadable PDF version of this report or policy brief.',
      options: {
        accept: '.pdf',
      },
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'publicationType',
      media: 'coverImage',
    },
  },
})
