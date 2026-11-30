import {authorType} from './author'
import {categoryType} from './category'
import {eventType} from './event'
import {initiativeType} from './initiative'
import {insightType} from './insight'
import {blockContentType} from './objects/blockContent'
import {seoType} from './objects/seo'
import {socialLinksType} from './objects/socialLinks'
import {partnerType} from './partner'
import {publicationType} from './publication'
import {aboutPageType} from './singletons/aboutPage'
import {homePageType} from './singletons/homePage'
import {siteSettingsType} from './singletons/siteSettings'
import {teamMemberType} from './teamMember'

export const schemaTypes = [
  // Singletons (Global & Core Pages)
  homePageType,
  aboutPageType,
  siteSettingsType,

  // Collections
  insightType,
  publicationType,
  initiativeType,
  eventType,
  teamMemberType,
  authorType,
  categoryType,
  partnerType,

  // Shared Objects
  blockContentType,
  seoType,
  socialLinksType,
]
