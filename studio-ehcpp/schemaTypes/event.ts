import {CalendarIcon} from '@sanity/icons/Calendar'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const eventType = defineType({
  name: 'event',
  title: 'Events & Policy Dialogues',
  type: 'document',
  icon: CalendarIcon,
  groups: [
    {name: 'details', title: 'Event Details', default: true},
    {name: 'program', title: 'Agenda, Speakers & Partners'},
    {name: 'media', title: 'Registration, Video & Gallery'},
    {name: 'seo', title: 'SEO'},
  ],
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      group: 'details',
      description: 'e.g., The Eastern Himalayan Dialogue 2026',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      group: 'details',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'eventType',
      title: 'Event Format',
      type: 'string',
      group: 'details',
      options: {
        list: [
          {title: 'Policy Dialogue', value: 'dialogue'},
          {title: 'Conference / Summit', value: 'conference'},
          {title: 'Roundtable', value: 'roundtable'},
          {title: 'Workshop / Capacity Building', value: 'workshop'},
          {title: 'Public Lecture / Webinar', value: 'webinar'},
        ],
      },
      initialValue: 'dialogue',
    }),
    defineField({
      name: 'attendanceMode',
      title: 'Attendance Mode',
      type: 'string',
      group: 'details',
      options: {
        list: [
          {title: 'In-Person', value: 'in-person'},
          {title: 'Hybrid', value: 'hybrid'},
          {title: 'Online', value: 'online'},
        ],
        layout: 'radio',
      },
      initialValue: 'in-person',
    }),
    defineField({
      name: 'startDate',
      title: 'Start Date & Time',
      type: 'datetime',
      group: 'details',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'endDate',
      title: 'End Date & Time',
      type: 'datetime',
      group: 'details',
      validation: (rule) =>
        rule.custom((endDate, context) => {
          const startDate = context.document?.startDate as string | undefined
          if (startDate && endDate && new Date(endDate) < new Date(startDate)) {
            return 'End date must be on or after the start date.'
          }
          return true
        }),
    }),
    defineField({
      name: 'location',
      title: 'Venue & City',
      type: 'string',
      group: 'details',
      description: 'e.g., Kalimpong, West Bengal / Online via Zoom',
    }),
    defineField({
      name: 'coverImage',
      title: 'Event Banner / Poster',
      type: 'image',
      group: 'details',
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
      name: 'description',
      title: 'Short Summary',
      type: 'text',
      rows: 4,
      group: 'details',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'content',
      title: 'Concept Note / Event Proceedings',
      type: 'blockContent',
      group: 'details',
    }),
    defineField({
      name: 'coConveners',
      title: 'Co-Conveners & Institutional Partners',
      type: 'array',
      group: 'program',
      of: [defineArrayMember({type: 'reference', to: [{type: 'partner'}]})],
      description: 'Link partner institutions (e.g., Chintan Research Foundation).',
      validation: (rule) => rule.unique(),
    }),
    defineField({
      name: 'partners',
      title: 'Additional Partner Names (Text)',
      type: 'string',
      group: 'program',
      description: 'Quick text display of co-conveners if not yet added as Partner documents.',
    }),
    defineField({
      name: 'speakers',
      title: 'Speakers, Panelists & Moderators',
      type: 'array',
      group: 'program',
      of: [
        defineArrayMember({
          name: 'speaker',
          type: 'object',
          fields: [
            defineField({
              name: 'name',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'affiliation',
              title: 'Title & Institution',
              type: 'string',
            }),
            defineField({
              name: 'role',
              title: 'Session Role',
              type: 'string',
              options: {
                list: [
                  {title: 'Keynote Speaker', value: 'keynote'},
                  {title: 'Panelist', value: 'panelist'},
                  {title: 'Chair / Moderator', value: 'moderator'},
                  {title: 'Discussant', value: 'discussant'},
                ],
              },
              initialValue: 'panelist',
            }),
            defineField({
              name: 'photo',
              type: 'image',
              options: {hotspot: true},
            }),
          ],
          preview: {
            select: {
              title: 'name',
              subtitle: 'affiliation',
              media: 'photo',
            },
          },
        }),
      ],
    }),
    defineField({
      name: 'agenda',
      title: 'Program Schedule / Sessions',
      type: 'array',
      group: 'program',
      of: [
        defineArrayMember({
          name: 'agendaItem',
          type: 'object',
          fields: [
            defineField({
              name: 'timeSlot',
              title: 'Time / Day',
              type: 'string',
              description: 'e.g., Day 1 • 10:00 AM – 11:30 AM IST',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'sessionTitle',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'summary',
              type: 'text',
              rows: 3,
            }),
          ],
          preview: {
            select: {
              title: 'sessionTitle',
              subtitle: 'timeSlot',
            },
          },
        }),
      ],
    }),
    defineField({
      name: 'registrationLink',
      title: 'Registration / RSVP URL',
      type: 'url',
      group: 'media',
      validation: (rule) => rule.uri({scheme: ['http', 'https']}),
    }),
    defineField({
      name: 'recordingUrl',
      title: 'Session Recording URL (YouTube / Vimeo)',
      type: 'url',
      group: 'media',
      description: 'Paste a YouTube or Vimeo link for post-event video playback.',
      validation: (rule) => rule.uri({scheme: ['http', 'https']}),
    }),
    defineField({
      name: 'reportDocument',
      title: 'Post-Event Report / Proceedings PDF',
      type: 'file',
      group: 'media',
      options: {accept: '.pdf'},
    }),
    defineField({
      name: 'gallery',
      title: 'Event Photo Gallery',
      type: 'array',
      group: 'media',
      of: [
        defineArrayMember({
          type: 'image',
          options: {hotspot: true},
          fields: [
            defineField({
              name: 'alt',
              title: 'Alternative Text',
              type: 'string',
            }),
            defineField({
              name: 'caption',
              type: 'string',
            }),
          ],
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
  orderings: [
    {
      title: 'Event Date, Newest',
      name: 'startDateDesc',
      by: [{field: 'startDate', direction: 'desc'}],
    },
  ],
  preview: {
    select: {
      title: 'title',
      startDate: 'startDate',
      location: 'location',
      media: 'coverImage',
    },
    prepare({title, startDate, location, media}) {
      const formattedDate = startDate ? new Date(startDate).toLocaleDateString('en-IN') : ''
      const parts = [formattedDate, location].filter(Boolean)
      return {
        title,
        subtitle: parts.join(' • '),
        media,
      }
    },
  },
})
