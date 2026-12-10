import { collection, fields } from '@keystatic/core'
import { postBlocks } from './blocks'
import { optionalText } from './fields'
import { insertedPictureName } from './prepareUpload'

/**
 * content/blog-km/<slug>.md: the Khmer versions of blog posts, shown at /km/blog/<slug>. The file name is the English
 * post's web address, which is how the website knows which article it translates; the date, author, category and cover
 * picture come from that post. Every field below is also listed in KHMER_FIELDS (lib/khmerPostParse.ts);
 * tests/e2e/blog-schema.logic.spec.ts keeps the two equal.
 */
export const postsKm = collection({
  label: 'Blog posts in Khmer',
  slugField: 'title',
  path: 'content/blog-km/*',
  format: { contentField: 'content' },
  entryLayout: 'content',
  columns: ['checkedByNativeSpeaker'],
  schema: {
    title: fields.slug({
      name: { label: 'Title in Khmer', validation: { isRequired: true } },
      slug: {
        label: 'Web address of the English post',
        description:
          'Copy it exactly from the English post (its box "Web address of the post"), for example benefits-of-taekwondo-for-children.',
        // Never made up from the Khmer title: it has to be the English post's.
        generate: () => '',
        validation: {
          pattern: { regex: /^[a-z0-9]+(-[a-z0-9]+)*$/, message: 'Copy the web address of the English post: lowercase letters, numbers and dashes' },
        },
      },
    }),
    checkedByNativeSpeaker: fields.checkbox({
      label: 'Checked by a native Khmer speaker',
      description:
        'Tick this only after someone whose first language is Khmer has read the whole article. Until it is ticked, the Khmer version is not on the live website.',
    }),
    description: fields.text({
      label: 'Short summary in Khmer',
      description: 'One or two sentences, shown under the title and in Google. Aim for 110 to 160 characters.',
      multiline: true,
      validation: { isRequired: true, length: { max: 300 } },
    }),
    updated: fields.date({ label: 'Last updated (optional)', description: 'Fill in when you change a Khmer article that is already published.' }),
    coverAlt: optionalText('Cover picture description in Khmer (optional)', {
      description: 'The cover picture is the one on the English post. Leave empty to use the Khmer title.',
    }),
    coverCaption: optionalText('Cover picture caption in Khmer (optional)'),
    seoTitle: optionalText('Title for Google in Khmer (optional)', { description: 'Leave empty to use the title.' }),
    seoDescription: optionalText('Description for Google in Khmer (optional)', {
      description: 'Leave empty to use the short summary.',
      multiline: true,
    }),
    content: fields.markdoc({
      label: 'Article in Khmer',
      extension: 'md',
      components: postBlocks,
      options: {
        heading: [2, 3],
        codeBlock: false,
        image: {
          // A folder of its own: saving an entry tidies that entry's picture folder, which must not be the English post's.
          directory: 'public/uploads/blog-km',
          publicPath: '/uploads/blog-km/',
          transformFilename: (original) => insertedPictureName(original),
          schema: {
            alt: fields.text({ label: 'Picture description', description: 'Says what is in the picture, for people who cannot see it.' }),
            title: fields.text({ label: 'Caption (optional)', description: 'Shown in small text under the picture.' }),
          },
        },
      },
    }),
  },
})
