import { defineField, defineType } from 'sanity'

export const categoryType = defineType({
  name: 'category',
  title: 'Topic / Pillar',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Topic Title',
      type: 'string',
      description: 'e.g., Mountain Statecraft, Geopolitics, Ecological Stewardship, Socioeconomic Resilience',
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
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
    }),
  ],
})
