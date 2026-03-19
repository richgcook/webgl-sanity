import { defineField, defineType } from 'sanity';

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Site Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Site Description',
      type: 'text',
      rows: 2,
    }),
    defineField({
      name: 'heroTitle',
      title: 'Hero Title',
      type: 'string',
      description: 'Large heading shown in the hero section (e.g. your name)',
    }),
    defineField({
      name: 'heroSubtitle',
      title: 'Hero Subtitle',
      type: 'string',
      description: 'Subtitle shown under the hero title',
    }),
    defineField({
      name: 'heroCta',
      title: 'Hero Call-to-Action Text',
      type: 'string',
      initialValue: 'View My Work',
    }),
    defineField({
      name: 'contactHeading',
      title: 'Contact Section Heading',
      type: 'string',
      initialValue: "Let's Work Together",
    }),
    defineField({
      name: 'contactSubtext',
      title: 'Contact Subtext',
      type: 'text',
      rows: 2,
      initialValue: "Have a project in mind? I'd love to hear from you.",
    }),
  ],
  preview: {
    select: { title: 'title' },
  },
});
