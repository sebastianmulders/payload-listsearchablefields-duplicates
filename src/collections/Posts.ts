import type { CollectionConfig } from 'payload'
import { MetaTitleField } from '@payloadcms/plugin-seo/fields';

export const Posts: CollectionConfig = {
  slug: 'posts',
  access: {
    read: () => true,
  },
  admin: {
    useAsTitle: 'title',
    listSearchableFields: ['title'],
  },
  fields: [
    {
      name: 'title',
      type: 'text',
    },
    {
      type: 'tabs',
      tabs: [
        {
          name: 'meta',
          label: 'Content',
          fields: [
            {
              name: 'title',
              type: 'text',
            },
          ],
        },
        // Or, when using MetaTitleField like:
        {
          name: 'seo',
          label: 'SEO',
          fields: [
            MetaTitleField({
              hasGenerateFn: true,
            }),
          ],
        },
      ],
    },
  ],
};