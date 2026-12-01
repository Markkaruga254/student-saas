export type Language = 'en' | 'sw';
export type AudienceRole = 'parent' | 'school' | 'driver';

export interface TranslationSchema {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    community: string;
    journey: string;
    howItWorks: string;
    trust: string;
    cta: string;
    menuOpen: string;
    menuClose: string;
  };
  hero: {
    regionLine: string;
    audienceLine: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    imageAlt: string;
    languageLabel: string;
  };
  theme: {
    label: string;
    light: string;
    dark: string;
  };
  community: {
    eyebrow: string;
    heading: string;
    intro: string;
    pathways: {
      role: AudienceRole;
      kicker: string;
      title: string;
      description: string;
      participation: string;
      honestNote: string;
      cta: string;
      image: string;
      imageAlt: string;
    }[];
  };
  problemOpportunity: {
    eyebrow: string;
    heading: string;
    intro: string;
    switchLabel: string;
    todayKicker: string;
    shiftKicker: string;
    perspectives: {
      role: AudienceRole;
      tabLabel: string;
      todayTitle: string;
      todayBody: string;
      todayDetails: string[];
      shiftTitle: string;
      shiftBody: string;
      shiftDetails: string[];
    }[];
  };
  howItWorks: {
    eyebrow: string;
    heading: string;
    intro: string;
    progressLabel: string;
    prevLabel: string;
    nextLabel: string;
    illustrativeBadge: string;
    steps: {
      number: string;
      id: string;
      kicker: string;
      title: string;
      summary: string;
      detail: string;
      highlights: string[];
    }[];
    screens: {
      stage1: {
        greeting: string;
        headline: string;
        subtext: string;
        chooseRole: string;
        roles: {
          role: AudienceRole;
          title: string;
          subtitle: string;
        }[];
        footerHint: string;
      };
      stage2: {
        title: string;
        pickupLabel: string;
        pickupValue: string;
        schoolLabel: string;
        schoolValue: string;
        optionsHeading: string;
        routes: {
          id: string;
          name: string;
          window: string;
          stops: string;
          scheduleNote: string;
        }[];
      };
      stage3: {
        title: string;
        providerName: string;
        vehicleLine: string;
        corridorLine: string;
        standardsHeading: string;
        standards: string[];
        schoolSyncTitle: string;
        schoolSyncBody: string;
        connectAction: string;
        connectedAction: string;
      };
      stage4: {
        title: string;
        corridorSubtitle: string;
        statusPrefix: string;
        states: {
          id: string;
          label: string;
          time: string;
          summary: string;
          detail: string;
        }[];
        disclaimer: string;
      };
      stage5: {
        title: string;
        subtitle: string;
        communityHeading: string;
        pillars: {
          role: string;
          title: string;
          note: string;
        }[];
        termSummaryTitle: string;
        termSummaryBody: string;
        ctaLabel: string;
      };
    };
  };
  productExperience: {
    eyebrow: string;
    heading: string;
    intro: string;
    disclaimer: string;
    tabs: {
      role: AudienceRole;
      label: string;
      screenTitle: string;
      screenSubtitle: string;
      statusLabel: string;
      highlights: {
        label: string;
        value: string;
      }[];
      timeline: {
        time: string;
        title: string;
        meta: string;
        done: boolean;
      }[];
    }[];
  };
  trust: {
    eyebrow: string;
    heading: string;
    intro: string;
    commitments: {
      number: string;
      title: string;
      body: string;
    }[];
    afterTitle: string;
    afterSubtitle: string;
    afterSteps: {
      step: string;
      title: string;
      body: string;
    }[];
  };
  waitlist: {
    eyebrow: string;
    heading: string;
    intro: string;
    rolePrompt: string;
    roles: {
      role: AudienceRole;
      label: string;
      helper: string;
      orgLabel: string;
      orgPlaceholder: string;
    }[];
    fields: {
      fullNameLabel: string;
      fullNamePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      neighborhoodLabel: string;
      neighborhoodPlaceholder: string;
    };
    submitIdle: string;
    submitLoading: string;
    privacyNote: string;
    successTitle: string;
    successMessage: string;
    duplicateTitle: string;
    duplicateMessage: string;
    resetAction: string;
    errorFallback: string;
  };
  footer: {
    tagline: string;
    origin: string;
    linksTitle: string;
    languageTitle: string;
    copyright: string;
  };
}

export const translations: Record<Language, TranslationSchema> = {
  en: {
    meta: {
      title: 'SchoolRide — Better School Journeys Together',
      description:
        'School journeys are a shared responsibility. SchoolRide brings families, schools, and transport providers together for a calmer, better-connected school commute.',
    },
    nav: {
      community: 'Community',
      journey: 'The Shift',
      howItWorks: 'How It Works',
      trust: 'Trust',
      cta: 'Join Waitlist',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
    },
    hero: {
      regionLine: 'Coastal Kenya & Growing',
      audienceLine: 'Families · Schools · Transport Partners',
      headline: 'Better journeys begin when we move together.',
      subheadline:
        'School journeys are a shared responsibility. SchoolRide brings parents, schools, and drivers onto one coordinated rhythm so every morning and afternoon feels calmer.',
      primaryCta: 'Join the community',
      secondaryCta: 'See how it works',
      imageAlt:
        'A mother and her young son in school uniform greeting a friendly school shuttle driver beside a white van along a sunlit coastal Kenyan street.',
      languageLabel: 'Language',
    },
    theme: {
      label: 'Appearance',
      light: 'Light',
      dark: 'Dark',
    },
    community: {
      eyebrow: 'The Community',
      heading: 'Built equally for the three people who make every school day possible.',
      intro:
        'A school commute only works when parents have clarity, schools have coordination, and drivers are treated as respected partners.',
      pathways: [
        {
          role: 'parent',
          kicker: 'Parents & Guardians',
          title: 'Peace of mind before the school bell rings.',
          description:
            'Know when the morning pickup is approaching, communicate changes clearly, and rely on routes shaped around real neighborhood families.',
          participation:
            'Register your neighborhood and school route interest so we can open initial corridors where families need them most.',
          honestNote: 'Opening neighborhood waitlist first · No upfront payment required',
          cta: 'Register family interest',
          image: '/src/assets/images/community_parents_morning_1796140236706.jpg',
          imageAlt:
            'A Kenyan mother and daughter in school uniform smiling calmly while checking a phone on a sunlit veranda.',
        },
        {
          role: 'school',
          kicker: 'Schools & Educators',
          title: 'Calmer gates and shared morning visibility.',
          description:
            'Replace ad-hoc phone calls and crowded drop-off lanes with coordinated arrival windows and clear communication with families and operators.',
          participation:
            'Share your school calendar and transport pain points to collaborate on pilot corridors around your campus.',
          honestNote: 'School partnership inquiries open · Tailored to your term schedule',
          cta: 'Partner as a school',
          image: '/src/assets/images/community_school_coordinator_1796140237371.jpg',
          imageAlt:
            'A Kenyan school transport coordinator with a clipboard and tablet welcoming arriving students in a sunlit courtyard.',
        },
        {
          role: 'driver',
          kicker: 'Drivers & Transport Operators',
          title: 'Steady routes, fair coordination, genuine respect.',
          description:
            'You already carry the responsibility of every morning trip. SchoolRide gives you clear passenger rosters, predictable schedules, and direct support.',
          participation:
            'Express interest as an individual driver or fleet operator to help shape practical routes and onboarding standards.',
          honestNote: 'Early partner registration · Built alongside local operators',
          cta: 'Join as a transport partner',
          image: '/src/assets/images/community_driver_partner_1796140236866.jpg',
          imageAlt:
            'An experienced Kenyan shuttle driver in a teal collared shirt standing proudly beside a clean passenger van.',
        },
      ],
    },
    problemOpportunity: {
      eyebrow: 'The Shift',
      heading: 'Why everyday school commutes still feel harder than they should.',
      intro:
        'The challenge is rarely a lack of care. Parents, schools, and drivers all work hard — they simply lack a shared place to coordinate.',
      switchLabel: 'View perspective',
      todayKicker: '01 · Today',
      shiftKicker: '02 · With SchoolRide',
      perspectives: [
        {
          role: 'parent',
          tabLabel: 'For Parents',
          todayTitle: 'Guesswork at the gate and scattered phone calls',
          todayBody:
            'Mornings start with watching the clock, calling or texting to ask where the van is, and reorganizing work schedules whenever traffic shifts.',
          todayDetails: [
            'Uncertain pickup windows on busy coastal roads',
            'Last-minute schedule changes sent across personal chats',
            'Little clarity on route consistency across the school term',
          ],
          shiftTitle: 'Shared visibility before you step outside',
          shiftBody:
            'When families and drivers share one clear rhythm, mornings return to calm routines instead of anxious waiting.',
          shiftDetails: [
            'Neighborhood pickup routes designed with local families',
            'Clear morning and afternoon handoff expectations',
            'One place for term updates instead of scattered threads',
          ],
        },
        {
          role: 'school',
          tabLabel: 'For Schools',
          todayTitle: 'Congested drop-off lanes and reactive coordination',
          todayBody:
            'Administrators spend precious morning minutes fielding calls about late arrivals while uncoordinated vehicles queue outside the gate.',
          todayDetails: [
            'Bottlenecks at peak morning drop-off and afternoon dismissal',
            'Staff mediating between families and independent transport',
            'Limited overview of which students are arriving via shared vans',
          ],
          shiftTitle: 'Orderly arrivals anchored to your bell schedule',
          shiftBody:
            'Schools collaborate on pickup zones and timing windows so staff can focus on students rather than gate traffic.',
          shiftDetails: [
            'Routes timed directly around opening and closing bells',
            'Shared visibility for designated school transport leads',
            'Consistent standards agreed together before term begins',
          ],
        },
        {
          role: 'driver',
          tabLabel: 'For Drivers & Operators',
          todayTitle: 'Managing routes, calls, and detours entirely alone',
          todayBody:
            'Drivers carry immense trust yet often juggle paper lists, repeated phone calls while driving, and unpredictable route changes without backing.',
          todayDetails: [
            'Constant mid-route calls asking for arrival estimates',
            'Unstructured collection schedules and last-minute cancellations',
            'Few tools designed around the dignity of professional drivers',
          ],
          shiftTitle: 'Predictable rosters and mutual accountability',
          shiftBody:
            'When routes are planned with drivers at the table, trips run safely on time and operators are valued as core partners.',
          shiftDetails: [
            'Clear stop-by-stop passenger lists before ignition',
            'Agreed wait-time norms that keep every child on schedule',
            'Direct coordination channel with families and school gates',
          ],
        },
      ],
    },
    howItWorks: {
      eyebrow: 'How SchoolRide Works',
      heading: 'Five steps from first introduction to a calmer school transport community.',
      intro:
        'Scroll through each stage to see how families, schools, and transport operators move through the SchoolRide experience together.',
      progressLabel: 'Journey stage',
      prevLabel: 'Previous',
      nextLabel: 'Next stage',
      illustrativeBadge: 'Illustrative preview',
      steps: [
        {
          number: '01',
          id: 'discover',
          kicker: 'Stage 01 · Discover SchoolRide',
          title: 'Discover SchoolRide',
          summary:
            'A community-powered school mobility platform built for everyone who shares the journey.',
          detail:
            'SchoolRide begins with one simple idea: better school mornings happen when families, schools, and transport operators have a shared place to connect instead of working in isolation.',
          highlights: [
            'Welcomes parents, school coordinators, and drivers equally',
            'Designed around neighborhood corridors and real school bell times',
          ],
        },
        {
          number: '02',
          id: 'find-journey',
          kicker: 'Stage 02 · Find the Right Journey',
          title: 'Find the Right Journey',
          summary:
            'Parents and guardians explore neighborhood pickup points and morning arrival windows.',
          detail:
            'Enter your pickup area and school destination to browse organized corridor routes with clear pickup times, stop locations, and term-aligned schedules.',
          highlights: [
            'Compare morning corridors by stop proximity and pickup window',
            'Understand route timing before the school term begins',
          ],
        },
        {
          number: '03',
          id: 'connect-providers',
          kicker: 'Stage 03 · Connect with Transport Providers',
          title: 'Connect with Transport Providers',
          summary:
            'Families review transport details while schools and operators align on shared standards.',
          detail:
            'Drivers and fleet operators are treated as core partners. Review vehicle details, corridor norms, and school-gate coordination expectations before requesting a route match.',
          highlights: [
            'Transparent vehicle and corridor overview before committing',
            'Schools and operators coordinate gate arrival windows together',
          ],
        },
        {
          number: '04',
          id: 'follow-journey',
          kicker: 'Stage 04 · Follow the Journey',
          title: 'Follow the Journey',
          summary:
            'Planned trip-status updates keep families and school gates aligned without mid-drive phone calls.',
          detail:
            'Designed to show clear milestone states — Scheduled, Pickup, In Transit, and Completed — so parents know how the trip is progressing without distracting the driver.',
          highlights: [
            'Illustrative milestone flow from doorstep pickup to campus gate',
            'Reduces morning guesswork and ad-hoc phone calls',
          ],
        },
        {
          number: '05',
          id: 'build-community',
          kicker: 'Stage 05 · Build a Better Community',
          title: 'Build a Better School Transport Community',
          summary:
            'Stronger communication and steady coordination across every morning and afternoon.',
          detail:
            'When parents feel informed, schools experience calmer gates, and drivers work on predictable rosters, the entire school community benefits every day of the term.',
          highlights: [
            'Shared visibility across families, schools, and transport partners',
            'Neighborhood routes shaped by real local participation',
          ],
        },
      ],
      screens: {
        stage1: {
          greeting: 'Karibu · Welcome',
          headline: 'Better school journeys, moved together.',
          subtext:
            'One shared space connecting families, schools, and transport partners.',
          chooseRole: 'Choose how you participate',
          roles: [
            {
              role: 'parent',
              title: 'Parent or Guardian',
              subtitle: 'Explore neighborhood routes & calm mornings',
            },
            {
              role: 'school',
              title: 'School Coordinator',
              subtitle: 'Organize gate arrivals & corridor standards',
            },
            {
              role: 'driver',
              title: 'Driver or Operator',
              subtitle: 'Join steady routes with clear rosters',
            },
          ],
          footerHint: 'Tap a role to preview · Illustrative app flow',
        },
        stage2: {
          title: 'Find a Route',
          pickupLabel: 'Pickup area',
          pickupValue: 'Nyali · Links Road',
          schoolLabel: 'School destination',
          schoolValue: 'Coast Academy · Gate 2',
          optionsHeading: 'Illustrative morning corridors',
          routes: [
            {
              id: 'corridor-a',
              name: 'Nyali North Morning Loop',
              window: '06:40 – 07:20',
              stops: '4 neighborhood stops · 14-seat shuttle',
              scheduleNote: 'Arrives 10 min before 07:30 assembly',
            },
            {
              id: 'corridor-b',
              name: 'Links Rd – Kongowea Express',
              window: '06:55 – 07:25',
              stops: '3 neighborhood stops · 14-seat shuttle',
              scheduleNote: 'Direct coastal avenue corridor',
            },
          ],
        },
        stage3: {
          title: 'Transport Partner',
          providerName: 'Hassan Mwangi · Corridor Partner',
          vehicleLine: '14-Seat Shuttle · Coastal Kenya',
          corridorLine: 'Nyali North – Coast Academy Gate 2',
          standardsHeading: 'Shared onboarding checklist',
          standards: [
            'Licensing & roadworthiness reviewed before launch',
            'Agreed 3-minute neighborhood pickup window',
            'Direct school-gate arrival bay alignment',
          ],
          schoolSyncTitle: 'School coordination',
          schoolSyncBody: 'Arrival bay & bell timing aligned with school transport lead.',
          connectAction: 'Request route match',
          connectedAction: 'Interest noted for this route',
        },
        stage4: {
          title: 'Morning Trip Status',
          corridorSubtitle: 'Nyali Loop · Illustrative Demo',
          statusPrefix: 'Current milestone',
          states: [
            {
              id: 'scheduled',
              label: 'Scheduled',
              time: '06:30',
              summary: 'Morning roster confirmed',
              detail: 'Route prepared ahead of Links Road departure.',
            },
            {
              id: 'pickup',
              label: 'Pickup',
              time: '06:41',
              summary: 'Boarded at Links Road stop',
              detail: 'Confirmed at agreed neighborhood pickup point.',
            },
            {
              id: 'transit',
              label: 'In Transit',
              time: '07:04',
              summary: 'Moving along Nyali corridor',
              detail: 'Steady approach toward school arrival window.',
            },
            {
              id: 'completed',
              label: 'Completed',
              time: '07:20',
              summary: 'Arrived at School Gate 2',
              detail: 'Handoff completed ahead of 07:30 morning bell.',
            },
          ],
          disclaimer: 'Illustrative trip progression · Planned platform capability',
        },
        stage5: {
          title: 'Community Hub',
          subtitle: 'Shared term coordination',
          communityHeading: 'Everyone connected on one rhythm',
          pillars: [
            {
              role: 'Family',
              title: 'Clear morning & afternoon handoffs',
              note: 'One reliable point of reference',
            },
            {
              role: 'School',
              title: 'Orderly gate arrivals before the bell',
              note: 'Aligned to term & activity days',
            },
            {
              role: 'Operator',
              title: 'Predictable rosters & fair scheduling',
              note: 'Respected community partner',
            },
          ],
          termSummaryTitle: 'Ready to shape routes near you?',
          termSummaryBody:
            'Corridors open neighborhood by neighborhood as families, schools, and operators join.',
          ctaLabel: 'Join the waitlist below',
        },
      },
    },
    productExperience: {
      eyebrow: 'The Product Experience',
      heading: 'Calm, clear tools designed for busy school mornings.',
      intro:
        'Select each community role below to preview how the planned SchoolRide companion brings clarity without clutter.',
      disclaimer: 'Illustrative product preview · Planned platform experience, not live trip data',
      tabs: [
        {
          role: 'parent',
          label: 'Parent View',
          screenTitle: 'Morning Route · Corridor A',
          screenSubtitle: 'Illustrative Family Companion',
          statusLabel: 'Planned live trip status',
          highlights: [
            { label: 'Pickup window', value: '06:40 – 06:43' },
            { label: 'School arrival', value: '07:20 target' },
          ],
          timeline: [
            {
              time: '06:35',
              title: 'Shuttle approaching Links Road',
              meta: '5 minutes away along Nyali corridor',
              done: true,
            },
            {
              time: '06:41',
              title: 'Morning boarding confirmed',
              meta: 'Checked in with route driver',
              done: true,
            },
            {
              time: '07:20',
              title: 'Scheduled school gate arrival',
              meta: 'Coordinated drop-off zone',
              done: false,
            },
          ],
        },
        {
          role: 'school',
          label: 'School Gate',
          screenTitle: 'Morning Arrivals · Gate 2',
          screenSubtitle: 'Illustrative Coordinator View',
          statusLabel: 'Planned arrival board',
          highlights: [
            { label: 'Arriving window', value: '07:15 – 07:25' },
            { label: 'First bell', value: '07:30' },
          ],
          timeline: [
            {
              time: '07:15',
              title: 'Nyali Corridor Van scheduled',
              meta: 'Designated bay B · Staggered entry',
              done: true,
            },
            {
              time: '07:20',
              title: 'Bamburi Corridor Van en route',
              meta: 'On schedule for morning assembly',
              done: true,
            },
            {
              time: '07:25',
              title: 'Gate lane cleared before bell',
              meta: 'Smooth handover to duty teachers',
              done: false,
            },
          ],
        },
        {
          role: 'driver',
          label: 'Driver Companion',
          screenTitle: 'Route Sheet · Morning Loop',
          screenSubtitle: 'Illustrative Driver View',
          statusLabel: 'Planned stop checklist',
          highlights: [
            { label: 'Next stop', value: 'Links Rd (06:40)' },
            { label: 'Gate target', value: '07:20' },
          ],
          timeline: [
            {
              time: '06:30',
              title: 'Pre-trip check & roster ready',
              meta: 'Clear confirmed stops · No surprise detours',
              done: true,
            },
            {
              time: '06:40',
              title: 'Stop 1: Links Road pickup',
              meta: 'Confirmed families notified automatically',
              done: true,
            },
            {
              time: '07:20',
              title: 'School Gate 2 handoff',
              meta: 'Direct bay clearance with school staff',
              done: false,
            },
          ],
        },
      ],
    },
    trust: {
      eyebrow: 'Trust & Transparency',
      heading: 'Trust is earned through honesty, not inflated numbers.',
      intro:
        'We will never invent trip counts, badges, or claims before earning them on real roads. Here is what we commit to as we build with you.',
      commitments: [
        {
          number: '01',
          title: 'Neighborhood by neighborhood rollout',
          body: 'We only open a corridor when enough nearby families, a partner school, and vetted transport operators are aligned to keep it reliable.',
        },
        {
          number: '02',
          title: 'Clear driver & vehicle onboarding',
          body: 'Operators joining the network go through transparent licensing, vehicle roadworthiness, and community code-of-conduct alignment before routes begin.',
        },
        {
          number: '03',
          title: 'Built with local voices from day one',
          body: 'Coastal Kenya traffic patterns, school terms, and family rhythms guide our design — shaped alongside parents, teachers, and drivers.',
        },
      ],
      afterTitle: 'What happens right after you register',
      afterSubtitle: 'No spam and no surprises — a straightforward three-step follow-up.',
      afterSteps: [
        {
          step: '1',
          title: 'Your spot is recorded',
          body: 'We log your role and neighborhood so we can see where community demand is clustering.',
        },
        {
          step: '2',
          title: 'Corridor mapping & outreach',
          body: 'When nearby families, schools, and operators align in your area, our team reaches out directly.',
        },
        {
          step: '3',
          title: 'Early route invitation',
          body: 'You receive clear details on schedules, standards, and onboarding before deciding to join.',
        },
      ],
    },
    waitlist: {
      eyebrow: 'Join the Community',
      heading: 'Help shape the first SchoolRide routes near you.',
      intro:
        'Whether you are a parent seeking calmer mornings, a school ready for smoother gates, or a driver looking for steady routes — there is a place for you here.',
      rolePrompt: 'I am registering as:',
      roles: [
        {
          role: 'parent',
          label: 'Parent / Guardian',
          helper: 'Share your neighborhood and school so we can prioritize corridors for your family.',
          orgLabel: 'School name (optional)',
          orgPlaceholder: 'e.g. Coast Academy or primary school name',
        },
        {
          role: 'school',
          label: 'School',
          helper: 'Connect your administration with our team to explore coordinated campus transport.',
          orgLabel: 'School name',
          orgPlaceholder: 'e.g. Nyali Preparatory School',
        },
        {
          role: 'driver',
          label: 'Driver / Operator',
          helper: 'Tell us the area you serve and vehicle type so we can invite you to early route planning.',
          orgLabel: 'Vehicle or routes served (optional)',
          orgPlaceholder: 'e.g. 14-seater van · Bamburi – Town corridor',
        },
      ],
      fields: {
        fullNameLabel: 'Full name',
        fullNamePlaceholder: 'Amina Hassan',
        emailLabel: 'Email address',
        emailPlaceholder: 'amina@example.com',
        phoneLabel: 'Phone / WhatsApp (optional)',
        phonePlaceholder: '+254 712 345 678',
        neighborhoodLabel: 'Neighborhood or town',
        neighborhoodPlaceholder: 'e.g. Nyali, Bamburi, Kilifi, Westlands',
      },
      submitIdle: 'Join the waitlist',
      submitLoading: 'Submitting...',
      privacyNote: 'We only use your details to coordinate SchoolRide routes and share launch updates.',
      successTitle: 'Asante for joining us',
      successMessage: "Asante! You're on the list. We'll be in touch when routes open near you.",
      duplicateTitle: 'Already registered',
      duplicateMessage: "You're already on the list! We'll be in touch soon.",
      resetAction: 'Register another person',
      errorFallback: 'Something went wrong while saving your details. Please try again.',
    },
    footer: {
      tagline: 'Better school journeys happen when we move together.',
      origin: 'Rooted in Coastal Kenya · Built for families, schools & transport partners.',
      linksTitle: 'Explore',
      languageTitle: 'Language',
      copyright: '© 2026 SchoolRide. All rights reserved.',
    },
  },
  sw: {
    meta: {
      title: 'SchoolRide — Safari Njema za Shule Pamoja',
      description:
        'Safari za shule ni jukumu letu sote. SchoolRide inaunganisha familia, shule, na waendeshaji wa usafiri kwa safari tulivu na zilizopangwa vyema.',
    },
    nav: {
      community: 'Jumuiya',
      journey: 'Mabadiliko',
      howItWorks: 'Inavyofanya Kazi',
      trust: 'Uaminifu',
      cta: 'Jiunge na Orodha',
      menuOpen: 'Fungua menyu',
      menuClose: 'Funga menyu',
    },
    hero: {
      regionLine: 'Pwani ya Kenya na Kwingineko',
      audienceLine: 'Familia · Shule · Washirika wa Usafiri',
      headline: 'Safari njema huanza tunaposhirikiana pamoja.',
      subheadline:
        'Safari za shule ni jukumu la pamoja. SchoolRide inawaleta wazazi, shule, na madereva katika mpangilio mmoja unaoeleweka ili kila asubuhi na jioni iwe na utulivu.',
      primaryCta: 'Jiunge na jumuiya',
      secondaryCta: 'Tazama inavyofanya kazi',
      imageAlt:
        'Mama na mwanawe aliyevaa sare ya shule wakimsalimia dereva wa basi la shule kando ya gari jeupe katika mtaa wenye jua la asubuhi Pwani ya Kenya.',
      languageLabel: 'Lugha',
    },
    theme: {
      label: 'Mandhari',
      light: 'Mwanga',
      dark: 'Giza',
    },
    community: {
      eyebrow: 'Jumuiya Yetu',
      heading: 'Imeundwa kwa usawa kwa wadau watatu wanaowezesha kila siku ya shule.',
      intro:
        'Usafiri wa shule hufanikiwa tu pale wazazi wanapokuwa na uhakika, shule zinapokuwa na mpangilio, na madereva wanapothaminiwa kama washirika muhimu.',
      pathways: [
        {
          role: 'parent',
          kicker: 'Wazazi na Walezi',
          title: 'Utulivu wa moyo kabla ya kengele ya asubuhi.',
          description:
            'Jua wakati gari la asubuhi linapokaribia, wasiliana kuhusu mabadiliko kwa uwazi, na tegemea njia zilizopangwa kuzunguka familia za mtaa wako.',
          participation:
            'Sajili mtaa wako na shule ya mtoto wako ili tufungue njia za mwanzo pale familia zinapozihitaji zaidi.',
          honestNote: 'Usajili wa mtaa unaendelea · Hakuna malipo ya awali',
          cta: 'Sajili nia ya familia',
          image: '/src/assets/images/community_parents_morning_1796140236706.jpg',
          imageAlt:
            'Mama Mkenya na binti yake aliyevaa sare ya shule wakitabasamu kwa utulivu wakitazama simu kwenye baraza lenye mwanga wa asubuhi.',
        },
        {
          role: 'school',
          kicker: 'Shule na Walimu',
          title: 'Lango tulivu la shule na uwazi wa asubuhi.',
          description:
            'Badilisha simu za dharura na msongamano langoni kwa nyakati zilizopangwa za kuwasili na mawasiliano rahisi na familia pamoja na madereva.',
          participation:
            'Shiriki ratiba ya muhula na changamoto za usafiri za shule yako ili tushirikiane kupanga njia za majaribio.',
          honestNote: 'Ushirikiano wa shule uko wazi · Unaendana na ratiba ya muhula',
          cta: 'Shirikiana kama shule',
          image: '/src/assets/images/community_school_coordinator_1796140237371.jpg',
          imageAlt:
            'Mratibu wa shule nchini Kenya akiwa na kibao na kishikwambi akipokea wanafunzi wanaowasili katika ua wa shule.',
        },
        {
          role: 'driver',
          kicker: 'Madereva na Waendeshaji',
          title: 'Njia thabiti, mpangilio wa haki, na heshima ya kweli.',
          description:
            'Tayari unabeba dhamana ya kila safari ya asubuhi. SchoolRide inakupa orodha iliyo wazi ya abiria, ratiba inayotabirika, na usaidizi wa moja kwa moja.',
          participation:
            'Onyesha nia kama dereva binafsi au mmiliki wa magari ili tusaidiane kuunda njia bora na viwango vinavyotekelezeka.',
          honestNote: 'Usajili wa washirika wa mwanzo · Tunajenga pamoja na madereva wa eneo',
          cta: 'Jiunge kama mshirika wa usafiri',
          image: '/src/assets/images/community_driver_partner_1796140236866.jpg',
          imageAlt:
            'Dereva mzoefu Mkenya aliyevaa shati nadhifu la rangi ya samawati-kijani akisimama kando ya gari safi la abiria.',
        },
      ],
    },
    problemOpportunity: {
      eyebrow: 'Mabadiliko Tunayoyajenga',
      heading: 'Kwa nini safari za kila siku za shule bado zina usumbufu usio wa lazima.',
      intro:
        'Changamoto mara nyingi si ukosefu wa kujali. Wazazi, shule, na madereva wote hujitahidi — wanakosa tu sehemu moja ya kuratibu pamoja.',
      switchLabel: 'Chagua mtazamo',
      todayKicker: '01 · Hali ya Sasa',
      shiftKicker: '02 · Pamoja na SchoolRide',
      perspectives: [
        {
          role: 'parent',
          tabLabel: 'Kwa Wazazi',
          todayTitle: 'Kubahatisha muda langoni na simu zisizoisha',
          todayBody:
            'Asubuhi huanza kwa kutazama saa, kupiga simu au kutuma ujumbe kuuliza gari limefika wapi, na kubadili mipango ya kazi msongamano ukizidi.',
          todayDetails: [
            'Muda wa kuchukuliwa usio na uhakika kwenye barabara zenye shughuli nyingi',
            'Mabadiliko ya dakika za mwisho yanayotumwa kwenye gumzo tofauti tofauti',
            'Kukosa uwazi wa ratiba thabiti katika muhula mzima wa shule',
          ],
          shiftTitle: 'Uwazi wa pamoja kabla hujatoka mlangoni',
          shiftBody:
            'Familia na madereva wanapofuata mpangilio mmoja ulio wazi, asubuhi inarudi kuwa tulivu badala ya kusubiri kwa wasiwasi.',
          shiftDetails: [
            'Njia za mtaani zilizopangwa kwa kushirikisha familia za eneo husika',
            'Makubaliano ya wazi ya muda wa kuchukua na kurudisha watoto',
            'Sehemu moja ya taarifa za muhula badala ya ujumbe uliotawanyika',
          ],
        },
        {
          role: 'school',
          tabLabel: 'Kwa Shule',
          todayTitle: 'Msongamano langoni na uratibu wa dharura',
          todayBody:
            'Wasimamizi hutumia dakika muhimu za asubuhi wakijibu simu kuhusu ucheleweshaji huku magari yasiyoratibiwa yakijaza lango la shule.',
          todayDetails: [
            'Msongamano mkubwa wakati wa kuwasili asubuhi na kufunga jioni',
            'Walimu kusuluhisha mawasiliano kati ya familia na usafiri binafsi',
            'Kukosa picha kamili ya wanafunzi wanaofika kwa magari ya pamoja',
          ],
          shiftTitle: 'Kuwasili kwa utaratibu kulingana na kengele ya shule',
          shiftBody:
            'Shule hushirikiana kupanga maeneo ya kushushia na muda wa kuwasili ili walimu wajikite kwa wanafunzi badala ya msongamano.',
          shiftDetails: [
            'Njia zilizopangwa moja kwa moja kulingana na saa za kufungua na kufunga',
            'Uwazi wa pamoja kwa waratibu walioteuliwa na shule',
            'Viwango vinavyokubaliwa kwa pamoja kabla muhula haujaanza',
          ],
        },
        {
          role: 'driver',
          tabLabel: 'Kwa Madereva',
          todayTitle: 'Kubeba njia, simu, na mabadiliko peke yako',
          todayBody:
            'Madereva huaminiwa sana lakini mara nyingi hushughulika na orodha za karatasi, simu zinazoingia wakiwa barabarani, na mabadiliko bila usaidizi.',
          todayDetails: [
            'Simu za mara kwa mara katikati ya safari zikiuliza umefika wapi',
            'Ratiba zisizo na mpangilio na kufutwa kwa safari ghafla',
            'Uhaba wa mifumo iliyojengwa kwa kuheshimu kazi ya dereva mtaalamu',
          ],
          shiftTitle: 'Orodha inayotabirika na uwajibikaji wa pamoja',
          shiftBody:
            'Njia zinapopangwa pamoja na madereva tangu mwanzo, safari huenda kwa usalama na kwa wakati, na madereva huthaminiwa.',
          shiftDetails: [
            'Orodha kamili ya vituo na abiria kabla ya kuwasha gari',
            'Kanuni za muda wa kusubiri zinazolinda ratiba ya kila mtoto',
            'Mawasiliano ya moja kwa moja na familia pamoja na lango la shule',
          ],
        },
      ],
    },
    howItWorks: {
      eyebrow: 'Inavyofanya Kazi',
      heading: 'Hatua tano kutoka utambulisho wa kwanza hadi jumuiya tulivu ya usafiri wa shule.',
      intro:
        'Pitilia kila hatua uone jinsi familia, shule, na waendeshaji wa usafiri wanavyotumia mfumo wa SchoolRide pamoja.',
      progressLabel: 'Hatua ya safari',
      prevLabel: 'Iliyotangulia',
      nextLabel: 'Hatua inayofuata',
      illustrativeBadge: 'Muonekano wa mfano',
      steps: [
        {
          number: '01',
          id: 'discover',
          kicker: 'Hatua 01 · Gundua SchoolRide',
          title: 'Gundua SchoolRide',
          summary:
            'Jukwaa la usafiri wa shule linaloendeshwa na jumuiya kwa kila mshiriki wa safari.',
          detail:
            'SchoolRide huanza na wazo moja rahisi: asubuhi tulivu za shule hufanyika pale familia, shule, na madereva wanapokuwa na sehemu moja ya kuunganishana badala ya kufanya kazi peke yao.',
          highlights: [
            'Inawakaribisha wazazi, waratibu wa shule, na madereva kwa usawa',
            'Imeundwa kuzunguka njia za mtaani na saa halisi za kengele ya shule',
          ],
        },
        {
          number: '02',
          id: 'find-journey',
          kicker: 'Hatua 02 · Pata Safari Inayofaa',
          title: 'Pata Safari Inayofaa',
          summary:
            'Wazazi na walezi huchunguza vituo vya mtaani na nyakati za kuwasili shuleni.',
          detail:
            'Weka eneo lako la kuchukuliwa na shule unayolenga ili kuona njia zilizopangwa zenye muda wazi wa vituo na ratiba inayoendana na muhula.',
          highlights: [
            'Linganisha njia za asubuhi kwa ukaribu wa vituo na muda wa kuchukua',
            'Elewa ratiba ya safari kabla muhula wa shule haujaanza',
          ],
        },
        {
          number: '03',
          id: 'connect-providers',
          kicker: 'Hatua 03 · Ungana na Waendeshaji wa Usafiri',
          title: 'Ungana na Waendeshaji wa Usafiri',
          summary:
            'Familia huona maelezo ya usafiri huku shule na madereva wakikubaliana viwango vya pamoja.',
          detail:
            'Madereva na wamiliki wa magari ni washirika wakuu. Angalia taarifa za gari, taratibu za njia, na mpangilio wa lango la shule kabla ya kuomba kuunganishwa.',
          highlights: [
            'Uwazi wa gari na njia kabla ya kufanya uamuzi',
            'Shule na madereva huratibu muda wa kuingia langoni pamoja',
          ],
        },
        {
          number: '04',
          id: 'follow-journey',
          kicker: 'Hatua 04 · Fuatilia Safari',
          title: 'Fuatilia Safari',
          summary:
            'Taarifa za hatua za safari zinazopangwa huweka familia na shule pamoja bila simu za barabarani.',
          detail:
            'Imeundwa kuonyesha hatua zilizo wazi — Imepangwa, Kuchukuliwa, Njiani, na Imekamilika — ili wazazi wafahamu mwendo wa safari bila kumsumbua dereva.',
          highlights: [
            'Mfano wa mtiririko wa safari kutoka mlangoni hadi lango la shule',
            'Hupunguza kubahatisha asubuhi na simu za dharura',
          ],
        },
        {
          number: '05',
          id: 'build-community',
          kicker: 'Hatua 05 · Jenga Jumuiya Bora',
          title: 'Jenga Jumuiya Bora ya Usafiri wa Shule',
          summary:
            'Mawasiliano imara na uratibu thabiti katika kila safari ya asubuhi na mchana.',
          detail:
            'Wazazi wanapokuwa na amani, shule zinapokuwa na lango tulivu, na madereva wanapofanya kazi kwa ratiba inayotabirika, jumuiya nzima hunufaika kila siku.',
          highlights: [
            'Uwazi wa pamoja kati ya familia, shule, na washirika wa usafiri',
            'Njia za mtaani zinazojengwa kwa ushiriki halisi wa wenyeji',
          ],
        },
      ],
      screens: {
        stage1: {
          greeting: 'Karibu SchoolRide',
          headline: 'Safari njema za shule, pamoja.',
          subtext:
            'Sehemu moja inayounganisha familia, shule, na washirika wa usafiri.',
          chooseRole: 'Chagua jinsi unavyoshiriki',
          roles: [
            {
              role: 'parent',
              title: 'Mzazi au Mlezi',
              subtitle: 'Gundua njia za mtaani na asubuhi tulivu',
            },
            {
              role: 'school',
              title: 'Mratibu wa Shule',
              subtitle: 'Panga kuwasili langoni na viwango vya njia',
            },
            {
              role: 'driver',
              title: 'Dereva au Mwendeshaji',
              subtitle: 'Jiunge na njia thabiti zenye orodha wazi',
            },
          ],
          footerHint: 'Gusa jukumu kuona mfano · Mtiririko wa programu',
        },
        stage2: {
          title: 'Tafuta Njia',
          pickupLabel: 'Eneo la kuchukua',
          pickupValue: 'Nyali · Links Road',
          schoolLabel: 'Shule lengwa',
          schoolValue: 'Coast Academy · Lango 2',
          optionsHeading: 'Mifano ya njia za asubuhi',
          routes: [
            {
              id: 'corridor-a',
              name: 'Mzunguko wa Nyali Kaskazini',
              window: '06:40 – 07:20',
              stops: 'Vituo 4 vya mtaani · Gari la abiria 14',
              scheduleNote: 'Hufika dakika 10 kabla ya kengele ya 07:30',
            },
            {
              id: 'corridor-b',
              name: 'Links Rd – Kongowea Express',
              window: '06:55 – 07:25',
              stops: 'Vituo 3 vya mtaani · Gari la abiria 14',
              scheduleNote: 'Njia ya moja kwa moja ya barabara kuu',
            },
          ],
        },
        stage3: {
          title: 'Mshirika wa Usafiri',
          providerName: 'Hassan Mwangi · Mshirika wa Njia',
          vehicleLine: 'Gari la Abiria 14 · Pwani ya Kenya',
          corridorLine: 'Nyali Kaskazini – Coast Academy Lango 2',
          standardsHeading: 'Orodha ya maandalizi ya pamoja',
          standards: [
            'Leseni na ubora wa gari hukaguliwa kabla ya kuanza',
            'Dirisha la dakika 3 la kuchukua mtaani lililokubaliwa',
            'Mpangilio wa moja kwa moja na lango la shule',
          ],
          schoolSyncTitle: 'Uratibu wa shule',
          schoolSyncBody: 'Eneo la kushushia na saa za kengele zimeratibiwa na shule.',
          connectAction: 'Omba kuunganishwa na njia',
          connectedAction: 'Nia yako imehifadhiwa kwa njia hii',
        },
        stage4: {
          title: 'Hali ya Safari ya Asubuhi',
          corridorSubtitle: 'Njia ya Nyali · Mfano wa Maonyesho',
          statusPrefix: 'Hatua ya sasa',
          states: [
            {
              id: 'scheduled',
              label: 'Imepangwa',
              time: '06:30',
              summary: 'Orodha ya asubuhi imethibitishwa',
              detail: 'Njia imeandaliwa kabla ya kuondoka Links Road.',
            },
            {
              id: 'pickup',
              label: 'Kuchukuliwa',
              time: '06:41',
              summary: 'Amepanda kituo cha Links Road',
              detail: 'Imethibitishwa katika kituo kilichokubaliwa.',
            },
            {
              id: 'transit',
              label: 'Njiani',
              time: '07:04',
              summary: 'Safari inaendelea njia ya Nyali',
              detail: 'Mwendo thabiti kuelekea muda wa kuwasili shuleni.',
            },
            {
              id: 'completed',
              label: 'Imekamilika',
              time: '07:20',
              summary: 'Amewasili Lango la 2 la Shule',
              detail: 'Makabidhiano yamekamilika kabla ya kengele ya 07:30.',
            },
          ],
          disclaimer: 'Mfano wa hatua za safari · Kipengele kinachopangwa baadaye',
        },
        stage5: {
          title: 'Kituo cha Jumuiya',
          subtitle: 'Uratibu wa muhula mzima',
          communityHeading: 'Wote wakiwa kwenye mpangilio mmoja',
          pillars: [
            {
              role: 'Familia',
              title: 'Makabidhiano tulivu asubuhi na jioni',
              note: 'Sehemu moja ya uhakika',
            },
            {
              role: 'Shule',
              title: 'Kuwasili kwa utaratibu kabla ya kengele',
              note: 'Kulingana na ratiba ya muhula',
            },
            {
              role: 'Mwendeshaji',
              title: 'Orodha thabiti na ratiba ya haki',
              note: 'Mshirika anayeheshimiwa',
            },
          ],
          termSummaryTitle: 'Uko tayari kuunda njia karibu nawe?',
          termSummaryBody:
            'Njia hufunguliwa mtaa baada ya mtaa kadiri familia, shule, na madereva wanavyojiunga.',
          ctaLabel: 'Jiunge na orodha hapo chini',
        },
      },
    },
    productExperience: {
      eyebrow: 'Muonekano wa Bidhaa',
      heading: 'Zana tulivu na zilizo wazi kwa asubuhi zenye shughuli nyingi.',
      intro:
        'Chagua nafasi ya kila mdau hapa chini kuona jinsi mfumo unaopangwa wa SchoolRide utakavyoleta uwazi bila mambo mengi.',
      disclaimer: 'Muonekano wa mfano · Uzoefu unaopangwa wa jukwaa, si taarifa za safari za moja kwa moja',
      tabs: [
        {
          role: 'parent',
          label: 'Mtazamo wa Mzazi',
          screenTitle: 'Njia ya Asubuhi · Njia A',
          screenSubtitle: 'Mfano wa App ya Familia',
          statusLabel: 'Hali ya safari inayopangwa',
          highlights: [
            { label: 'Muda wa kuchukua', value: '06:40 – 06:43' },
            { label: 'Kufika shuleni', value: 'Lengo 07:20' },
          ],
          timeline: [
            {
              time: '06:35',
              title: 'Gari linakaribia Links Road',
              meta: 'Takriban dakika 5 kwenye njia ya Nyali',
              done: true,
            },
            {
              time: '06:41',
              title: 'Kupanda gari kumethibitishwa',
              meta: 'Imerekodiwa na dereva wa njia',
              done: true,
            },
            {
              time: '07:20',
              title: 'Muda uliopangwa kufika langoni',
              meta: 'Sehemu iliyopangwa ya kushushia',
              done: false,
            },
          ],
        },
        {
          role: 'school',
          label: 'Lango la Shule',
          screenTitle: 'Kuwasili Asubuhi · Lango 2',
          screenSubtitle: 'Mfano wa Mratibu wa Shule',
          statusLabel: 'Orodha inayopangwa ya kuwasili',
          highlights: [
            { label: 'Dirisha la kuwasili', value: '07:15 – 07:25' },
            { label: 'Kengele ya kwanza', value: '07:30' },
          ],
          timeline: [
            {
              time: '07:15',
              title: 'Gari la Njia ya Nyali limepangwa',
              meta: 'Eneo B · Kuingia kwa awamu',
              done: true,
            },
            {
              time: '07:20',
              title: 'Gari la Njia ya Bamburi liko njiani',
              meta: 'Kwa wakati kabla ya mkusanyiko',
              done: true,
            },
            {
              time: '07:25',
              title: 'Njia ya lango iko wazi kabla ya kengele',
              meta: 'Makabidhiano rahisi kwa walimu wa zamu',
              done: false,
            },
          ],
        },
        {
          role: 'driver',
          label: 'Mwongozo wa Dereva',
          screenTitle: 'Orodha ya Njia · Asubuhi',
          screenSubtitle: 'Mfano wa App ya Dereva',
          statusLabel: 'Orodha inayopangwa ya vituo',
          highlights: [
            { label: 'Kituo kifuatacho', value: 'Links Rd (06:40)' },
            { label: 'Lengo langoni', value: '07:20' },
          ],
          timeline: [
            {
              time: '06:30',
              title: 'Ukaguzi wa awali na orodha iko tayari',
              meta: 'Vituo vilivyothibitishwa · Hakuna mchepuko wa ghafla',
              done: true,
            },
            {
              time: '06:40',
              title: 'Kituo 1: Kuchukua Links Road',
              meta: 'Familia zilizothibitisha zimearifiwa',
              done: true,
            },
            {
              time: '07:20',
              title: 'Makabidhiano Lango la 2',
              meta: 'Ushirikiano wa moja kwa moja na wafanyakazi wa shule',
              done: false,
            },
          ],
        },
      ],
    },
    trust: {
      eyebrow: 'Uaminifu na Uwazi',
      heading: 'Uaminifu hujengwa kwa ukweli, si kwa namba za kubuni.',
      intro:
        'Hatutawahi kubuni takwimu za safari, alama za usalama, au ushuhuda kabla ya kuzifanyia kazi barabarani. Hizi ndizo ahadi zetu tunapojenga pamoja nawe.',
      commitments: [
        {
          number: '01',
          title: 'Kufungua mtaa baada ya mtaa',
          body: 'Tunafungua njia pale tu familia za karibu, shule shiriki, na madereva waliokaguliwa wanapokuwa tayari kudumisha uhakika.',
        },
        {
          number: '02',
          title: 'Viwango wazi vya madereva na magari',
          body: 'Waendeshaji wanaojiunga hupitia uhakiki wa leseni, ubora wa gari, na makubaliano ya maadili ya jumuiya kabla safari kuanza.',
        },
        {
          number: '03',
          title: 'Imeundwa na sauti za wenyeji tangu mwanzo',
          body: 'Hali ya barabara za Pwani ya Kenya, mihula ya shule, na maisha ya familia ndiyo yanayoongoza muundo wetu.',
        },
      ],
      afterTitle: 'Kinachofuata mara tu unapojisajili',
      afterSubtitle: 'Hakuna usumbufu — hatua tatu zilizo wazi za mawasiliano.',
      afterSteps: [
        {
          step: '1',
          title: 'Nafasi yako inahifadhiwa',
          body: 'Tunarekodi jukumu lako na mtaa wako ili tuone maeneo yenye mahitaji yanayokutana.',
        },
        {
          step: '2',
          title: 'Ulinganishaji wa njia na mawasiliano',
          body: 'Familia, shule, na madereva wa karibu wanapokutana katika eneo lako, timu yetu itawasiliana nawe.',
        },
        {
          step: '3',
          title: 'Mwaliko wa njia ya mwanzo',
          body: 'Utapokea maelezo kamili ya ratiba, viwango, na maandalizi kabla ya kuamua kujiunga.',
        },
      ],
    },
    waitlist: {
      eyebrow: 'Jiunge na Jumuiya',
      heading: 'Tusaidiane kuunda njia za kwanza za SchoolRide karibu nawe.',
      intro:
        'Iwe wewe ni mzazi unayetafuta asubuhi tulivu, shule inayotaka lango lenye mpangilio, au dereva anayetafuta njia thabiti — una nafasi hapa.',
      rolePrompt: 'Ninajisajili kama:',
      roles: [
        {
          role: 'parent',
          label: 'Mzazi / Mlezi',
          helper: 'Taja mtaa wako na shule ili tuweze kuweka kipaumbele kwa njia za familia yako.',
          orgLabel: 'Jina la shule (si lazima)',
          orgPlaceholder: 'mf. Coast Academy au shule ya msingi',
        },
        {
          role: 'school',
          label: 'Shule',
          helper: 'Unganisha uongozi wa shule yako na timu yetu kuchunguza usafiri uliopangwa.',
          orgLabel: 'Jina la shule',
          orgPlaceholder: 'mf. Nyali Preparatory School',
        },
        {
          role: 'driver',
          label: 'Dereva / Mwendeshaji',
          helper: 'Tuelezee eneo unalohudumia na aina ya gari ili tukushirikishe katika mipango ya awali.',
          orgLabel: 'Gari au njia unayohudumia (si lazima)',
          orgPlaceholder: 'mf. Gari la abiria 14 · Bamburi – Town',
        },
      ],
      fields: {
        fullNameLabel: 'Jina kamili',
        fullNamePlaceholder: 'Amina Hassan',
        emailLabel: 'Barua pepe',
        emailPlaceholder: 'amina@example.com',
        phoneLabel: 'Simu / WhatsApp (si lazima)',
        phonePlaceholder: '+254 712 345 678',
        neighborhoodLabel: 'Mtaa au mji',
        neighborhoodPlaceholder: 'mf. Nyali, Bamburi, Kilifi, Westlands',
      },
      submitIdle: 'Jiunge na orodha',
      submitLoading: 'Inatuma...',
      privacyNote:
        'Tunatumia taarifa zako kuratibu njia za SchoolRide na kukupa habari za uzinduzi pekee.',
      successTitle: 'Asante kwa kujiunga nasi',
      successMessage:
        'Asante! Umejiunga na orodha. Tutakufahamisha njia zitakapofunguliwa karibu nawe.',
      duplicateTitle: 'Tayari umesajiliwa',
      duplicateMessage: 'Tayari uko kwenye orodha! Tutawasiliana nawe hivi karibuni.',
      resetAction: 'Sajili mtu mwingine',
      errorFallback: 'Kulikuwa na hitilafu wakati wa kuhifadhi taarifa zako. Tafadhali jaribu tena.',
    },
    footer: {
      tagline: 'Safari njema za shule hufanyika tunaposhirikiana pamoja.',
      origin: 'Mizizi katika Pwani ya Kenya · Kwa familia, shule na washirika wa usafiri.',
      linksTitle: 'Gundua',
      languageTitle: 'Lugha',
      copyright: '© 2026 SchoolRide. Haki zote zimehifadhiwa.',
    },
  },
};
