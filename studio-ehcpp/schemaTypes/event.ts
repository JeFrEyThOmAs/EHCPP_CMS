import { defineField, defineType } from 'sanity'

export const eventType = defineType({
  name: 'event',
  title: 'Events & Policy Dialogues',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Event Title',
      type: 'string',
      description: 'e.g., The Eastern Himalayan Dialogue 2026',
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
      name: 'eventType',
      title: 'Format',
      type: 'string',
      options: {
        list: [
          { title: 'Policy Dialogue', value: 'dialogue' },
          { title: 'Roundtable', value: 'roundtable' },
          { title: 'Workshop / Training', value: 'workshop' },
          { title: 'Public Lecture / Webinar', value: 'webinar' },
        ],
      },
      initialValue: 'dialogue',
    }),
    defineField({
      name: 'startDate',
      title: 'Start Date & Time',
      type: 'datetime',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'endDate',
      title: 'End Date & Time',
      type: 'datetime',
    }),
    defineField({
      name: 'location',
      title: 'Venue / Location',
      type: 'string',
      description: 'e.g., Kalimpong, West Bengal / Hybrid / Online',
    }),
    defineField({
      name: 'coverImage',
      title: 'Banner / Poster Image',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'description',
      title: 'Event Overview',
      type: 'text',
      rows: 4,
    }),
    defineField({
      name: 'partners',
      title: 'Co-conveners & Partners',
      type: 'string',
      description: 'e.g., Chintan Research Foundation',
    }),
    defineField({
      name: 'registrationLink',
      title: 'Registration / RSVP Link',
      type: 'url',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'startDate',
      media: 'coverImage',
    },
  },
})
