import {BookIcon} from '@sanity/icons/Book'
import {CalendarIcon} from '@sanity/icons/Calendar'
import {CaseIcon} from '@sanity/icons/Case'
import {CogIcon} from '@sanity/icons/Cog'
import {DocumentTextIcon} from '@sanity/icons/DocumentText'
import {EarthGlobeIcon} from '@sanity/icons/EarthGlobe'
import {HomeIcon} from '@sanity/icons/Home'
import {InfoOutlineIcon} from '@sanity/icons/InfoOutline'
import {TagIcon} from '@sanity/icons/Tag'
import {UserIcon} from '@sanity/icons/User'
import {UsersIcon} from '@sanity/icons/Users'
import type {ComponentType} from 'react'
import type {StructureBuilder, StructureResolver} from 'sanity/structure'

export const SINGLETON_TYPES = new Set(['homePage', 'aboutPage', 'siteSettings'])

export const SINGLETON_ACTIONS = new Set(['publish', 'discardChanges', 'restore'])

function createSingleton(
  S: StructureBuilder,
  typeName: string,
  title: string,
  icon?: ComponentType,
) {
  return S.listItem()
    .title(title)
    .id(typeName)
    .icon(icon)
    .child(S.document().schemaType(typeName).documentId(typeName).title(title))
}

const MANAGED_TYPES = new Set([
  ...SINGLETON_TYPES,
  'insight',
  'publication',
  'initiative',
  'category',
  'event',
  'partner',
  'teamMember',
  'author',
])

export const structure: StructureResolver = (S) =>
  S.list()
    .title('EHCPP Content Studio')
    .items([
      // 1. Pages & Global Settings (Singletons)
      createSingleton(S, 'homePage', 'Home Page', HomeIcon),
      createSingleton(S, 'aboutPage', 'About EHCPP', InfoOutlineIcon),
      createSingleton(S, 'siteSettings', 'Site Settings & Contact', CogIcon),

      S.divider(),

      // 2. Research & Editorial
      S.documentTypeListItem('insight')
        .title('Eastern Himalayan Insights')
        .icon(DocumentTextIcon),
      S.documentTypeListItem('publication')
        .title('Publications & Policy Briefs')
        .icon(BookIcon),
      S.documentTypeListItem('initiative')
        .title('Institutional Initiatives')
        .icon(EarthGlobeIcon),
      S.documentTypeListItem('category')
        .title('Research Pillars & Topics')
        .icon(TagIcon),

      S.divider(),

      // 3. Convenings & Partners
      S.documentTypeListItem('event')
        .title('Events & Policy Dialogues')
        .icon(CalendarIcon),
      S.documentTypeListItem('partner')
        .title('Institutional Partners')
        .icon(CaseIcon),

      S.divider(),

      // 4. People
      S.documentTypeListItem('teamMember')
        .title('Team, Fellows & Board')
        .icon(UsersIcon),
      S.documentTypeListItem('author')
        .title('Authors & Contributors')
        .icon(UserIcon),

      // Catch-all for any future document types
      ...S.documentTypeListItems().filter(
        (listItem) => !MANAGED_TYPES.has(listItem.getId() as string),
      ),
    ])
