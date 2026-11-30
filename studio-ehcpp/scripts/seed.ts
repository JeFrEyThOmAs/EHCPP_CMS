import {getCliClient} from 'sanity/cli'

const client = getCliClient({apiVersion: '2025-02-19'})

async function ensureBySlug<T extends {_type: string; slug: {_type: 'slug'; current: string}}>(
  doc: T,
): Promise<string> {
  const existingId = await client.fetch<string | null>(
    `*[_type == $type && slug.current == $slug][0]._id`,
    {type: doc._type, slug: doc.slug.current},
  )

  if (existingId) {
    console.log(`✓ Exists [${doc._type}]: ${doc.slug.current} (${existingId})`)
    return existingId
  }

  const created = await client.create(doc)
  console.log(`+ Created [${doc._type}]: ${doc.slug.current} (${created._id})`)
  return created._id
}

async function seed() {
  console.log('Seeding initial EHCPP content into Sanity...')

  // 1. Singleton: Site Settings
  await client.createIfNotExists({
    _id: 'siteSettings',
    _type: 'siteSettings',
    organizationName: 'Eastern Himalayan Center for Public Policy',
    shortName: 'EHCPP',
    tagline:
      'Independent public policy think tank dedicated to strategic dialogue, ecological stewardship, and socioeconomic resilience across the Eastern Himalayas.',
    email: 'info@ehcpp.co.in',
    phone: '+91 81013 91616',
    address: 'Kalimpong, West Bengal, India',
    footerNote:
      'Eastern Himalayan Center for Public Policy (EHCPP) is an independent policy research institution based in Kalimpong, West Bengal.',
  })
  console.log('✓ Ensured singleton: siteSettings')

  // 2. Singleton: About EHCPP
  await client.createIfNotExists({
    _id: 'aboutPage',
    _type: 'aboutPage',
    heading: 'About the Eastern Himalayan Center for Public Policy',
    leadStatement:
      'Based in Kalimpong, West Bengal, EHCPP is an independent public policy institution dedicated to evidence-based research, strategic dialogue, and institutional capacity building across the Eastern Himalayas.',
    mission:
      'To advance rigorous, context-grounded public policy research and inclusive dialogue that strengthen governance, ecological stewardship, and socioeconomic resilience across the Eastern Himalayan region.',
    vision:
      'A strategic, resilient, and sustainable future for the Eastern Himalayas shaped by local realities, indigenous knowledge systems, and evidence-based policy frameworks.',
    principles: [
      {
        _key: 'principle-evidence',
        title: 'Evidence-Based Inquiry',
        description:
          'Ground policy recommendations in rigorous field research, regional data, and lived Himalayan realities.',
      },
      {
        _key: 'principle-dialogue',
        title: 'Inclusive Strategic Dialogue',
        description:
          'Convene policymakers, scholars, civil society leaders, and practitioners across institutional boundaries.',
      },
      {
        _key: 'principle-stewardship',
        title: 'Ecological & Institutional Resilience',
        description:
          'Align economic connectivity and governance reforms with long-term mountain ecosystem stewardship.',
      },
    ],
  })
  console.log('✓ Ensured singleton: aboutPage')

  // 3. Research Pillars & Topics (Categories)
  const geopoliticsId = await ensureBySlug({
    _type: 'category',
    title: 'Geopolitics & Mountain Statecraft',
    slug: {_type: 'slug', current: 'geopolitics-and-mountain-statecraft'},
    description:
      'Strategic shifts, frontier connectivity, regional security, and transboundary engagement in the Eastern Himalayas.',
    order: 1,
  })

  const ecologyId = await ensureBySlug({
    _type: 'category',
    title: 'Ecological Stewardship & Climate Resilience',
    slug: {_type: 'slug', current: 'ecological-stewardship'},
    description:
      'Biodiversity conservation, watershed governance, climate adaptation, and sustainable mountain ecosystems.',
    order: 2,
  })

  const economyId = await ensureBySlug({
    _type: 'category',
    title: 'Socioeconomic Resilience & Livelihoods',
    slug: {_type: 'slug', current: 'socioeconomic-resilience'},
    description:
      'Regional economy, youth employment, agrarian transitions, sustainable tourism, and infrastructure.',
    order: 3,
  })

  const governanceId = await ensureBySlug({
    _type: 'category',
    title: 'Governance & Institutional Capacity',
    slug: {_type: 'slug', current: 'governance-and-institutions'},
    description:
      'Decentralized mountain governance, public administration, civic participation, and policy implementation.',
    order: 4,
  })

  // 4. Institutional Partner
  const crfPartnerId = await ensureBySlug({
    _type: 'partner',
    name: 'Chintan Research Foundation',
    slug: {_type: 'slug', current: 'chintan-research-foundation'},
    description:
      'Co-convenor of the inaugural Eastern Himalayan Dialogue in Kalimpong alongside EHCPP.',
    order: 1,
  })

  // 5. Leadership & Author Profile
  const directorAuthorId = await ensureBySlug({
    _type: 'author',
    name: 'Prayash Chhetri',
    slug: {_type: 'slug', current: 'prayash-chhetri'},
    role: 'Co-founder & Director, EHCPP',
    bio: 'Co-founder and Director at the Eastern Himalayan Center for Public Policy, focusing on regional governance, strategic dialogue, and institutional resilience in the Eastern Himalayas.',
  })

  const directorTeamId = await ensureBySlug({
    _type: 'teamMember',
    name: 'Prayash Chhetri',
    slug: {_type: 'slug', current: 'prayash-chhetri'},
    designation: 'Co-founder & Director',
    category: 'leadership',
    bio: 'Co-founder and Director of the Eastern Himalayan Center for Public Policy (EHCPP), Kalimpong.',
    researchAreas: [
      {_key: 'area-geo', _type: 'reference', _ref: geopoliticsId},
      {_key: 'area-gov', _type: 'reference', _ref: governanceId},
    ],
    order: 1,
  })

  // 6. Flagship Event: The Eastern Himalayan Dialogue 2026
  const dialogueEventId = await ensureBySlug({
    _type: 'event',
    title: 'The Eastern Himalayan Dialogue 2026',
    slug: {_type: 'slug', current: 'eastern-himalayan-dialogue-2026'},
    eventType: 'dialogue',
    attendanceMode: 'in-person',
    startDate: '2026-04-15T09:30:00.000Z',
    endDate: '2026-04-16T17:30:00.000Z',
    location: 'Kalimpong, West Bengal, India',
    description:
      'Flagship policy forum co-convened by EHCPP and the Chintan Research Foundation bringing together policymakers, scholars, practitioners, and civil society leaders to chart a strategic, resilient, and inclusive future for the Eastern Himalayas.',
    coConveners: [{_key: 'convener-crf', _type: 'reference', _ref: crfPartnerId}],
    partners: 'Chintan Research Foundation',
  })

  // 7. Sample Institutional Initiative
  await ensureBySlug({
    _type: 'initiative',
    title: 'Eastern Himalayan Insights',
    slug: {_type: 'slug', current: 'eastern-himalayan-insights'},
    status: 'active',
    category: {_type: 'reference', _ref: governanceId},
    summary:
      'EHCPP’s flagship analytical platform publishing evidence-based commentaries, policy dispatches, and field perspectives from scholars and practitioners across the Eastern Himalayas.',
    leads: [{_key: 'lead-director', _type: 'reference', _ref: directorTeamId}],
    relatedEvents: [{_key: 'event-ehd', _type: 'reference', _ref: dialogueEventId}],
    order: 1,
  })

  // 8. Sample Eastern Himalayan Insight Article
  const sampleInsightId = await ensureBySlug({
    _type: 'insight',
    title: 'Strategic Shifts in a Changing World Order: Geopolitics of the Eastern Himalayas',
    slug: {_type: 'slug', current: 'strategic-shifts-geopolitics-eastern-himalayas'},
    author: {_type: 'reference', _ref: directorAuthorId},
    category: {_type: 'reference', _ref: geopoliticsId},
    publishedAt: new Date().toISOString(),
    featuredStatus: 'featured',
    readingTimeMinutes: 6,
    tags: ['Eastern Himalayas', 'Geopolitics', 'Mountain Statecraft', 'Kalimpong'],
    excerpt:
      'Exploring global power transitions, mountain statecraft, frontier connectivity, and the imperative for grounded policy frameworks across the Eastern Himalayan region.',
    content: [
      {
        _key: 'block-1',
        _type: 'block',
        style: 'normal',
        markDefs: [],
        children: [
          {
            _key: 'span-1',
            _type: 'span',
            marks: [],
            text: 'The Eastern Himalayas stand at the intersection of ecological fragility, cultural plurality, and shifting regional geopolitics. Sustained policy attention requires bridging local community realities with national and transboundary strategic frameworks.',
          },
        ],
      },
      {
        _key: 'callout-1',
        _type: 'callout',
        heading: 'Key Policy Takeaway',
        tone: 'insight',
        body: 'Mountain statecraft must integrate ecological stewardship, infrastructure resilience, and institutional capacity at the local level.',
      },
    ],
  })

  // 9. Singleton: Home Page (linked to seeded pillars, flagship event, and insight)
  await client.createIfNotExists({
    _id: 'homePage',
    _type: 'homePage',
    announcementStatus: 'visible',
    announcementText: 'Explore proceedings and updates from The Eastern Himalayan Dialogue',
    announcementLink: '/events/eastern-himalayan-dialogue-2026',
    heroEyebrow: 'Eastern Himalayan Center for Public Policy',
    heroHeading:
      'Fostering Strategic Dialogue, Ecological Stewardship, and Socioeconomic Resilience across the Eastern Himalayas',
    heroSubheading:
      'An independent public policy institution based in Kalimpong conducting evidence-based research, structured dialogues, and institutional capacity building.',
    featuredEvent: {_type: 'reference', _ref: dialogueEventId},
    featuredInsights: [{_key: 'feat-insight-1', _type: 'reference', _ref: sampleInsightId}],
    corePillars: [
      {_key: 'pillar-1', _type: 'reference', _ref: geopoliticsId},
      {_key: 'pillar-2', _type: 'reference', _ref: ecologyId},
      {_key: 'pillar-3', _type: 'reference', _ref: economyId},
      {_key: 'pillar-4', _type: 'reference', _ref: governanceId},
    ],
    missionHeading: 'Bridging Local Realities and Policy Frameworks',
    missionSummary:
      'EHCPP brings together researchers, practitioners, and communities to produce actionable research on economy, governance, frontier connectivity, and environmental sustainability.',
  })
  console.log('✓ Ensured singleton: homePage')

  console.log('\n🎉 Seed complete! Open Sanity Studio to view and edit all EHCPP content.')
}

seed().catch((err) => {
  console.error('Seed failed:', err)
  throw err
})
