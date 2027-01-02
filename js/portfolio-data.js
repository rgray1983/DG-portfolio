window.PortfolioData = {
  filters: [
    { id: 'all', label: 'All Work' },
    { id: 'packaging', label: 'Packaging' },
    { id: 'branding', label: 'Branding' },
    { id: 'apparel', label: 'Apparel' },
    { id: 'websites', label: 'Websites' },
    { id: 'apps', label: 'Apps' }
  ],

  projectRoutes: {
  "playflow": "work/playflow/index.html",
  "graphicsflow": "work/graphicsflow/index.html",
  "scoreflow": "work/scoreflow/index.html",
  "tek": "work/tek/index.html",
  "extn": "work/extn/index.html",

    ameriserv: 'work/ameriserv/index.html',
    earlybird: 'work/early-bird/index.html',
    signalpoint: 'work/signal-point/index.html',
    mattress: 'work/hygrocotton/index.html',
    goatwood: 'work/goatwood/index.html'
  },

  projects: {
  "playflow": {
    "title": "PlayFlow",
    "kicker": "Staff dashboard · Parent portal",
    "intro": "I designed PlayFlow around the moment a family walks into an indoor playground. Staff need to know who can play, who needs a waiver and what’s already been paid.",
    "meta": [
      "Role: Design & development",
      "Application design"
    ],
    "sections": [
      {
        "title": "The challenge",
        "copy": "A parent may arrive with several children. A single status for the family can hide a missing waiver for one child."
      },
      {
        "title": "Design decisions",
        "copy": "I put the waiver status next to each child and kept the running total close to the check-in action. Staff can keep the conversation going while they work."
      },
      {
        "title": "The handoff",
        "copy": "Parents can handle waivers and party bookings before they arrive. Staff see the same visit and booking details at the counter."
      }
    ],
    "images": [
      {
        "src": "images/display/playflow.svg",
        "alt": "PlayFlow staff dashboard for Palmetto Playhouse",
        "layout": "full",
        "caption": "The dashboard brings attendance, party bookings and daily sales together. Shown in sandbox mode."
      },
      {
        "src": "images/display/playflow-actions.svg",
        "layout": "large",
        "alt": "PlayFlow quick actions",
        "caption": "Staff can start a check-in, book a party, open the register or look up a family from the same panel."
      },
      {
        "src": "images/display/playflow-checkin.svg",
        "layout": "portrait",
        "alt": "PlayFlow family search at check-in",
        "caption": "Staff can find returning families by name, email or phone, or add a new walk-in. Contact details shown are fictional."
      },
      {
        "src": "images/display/playflow-checkout.svg",
        "layout": "full",
        "alt": "PlayFlow child waiver status and family checkout",
        "caption": "Staff can see which child needs a waiver and start the signature process without leaving the family record. The checkout panel keeps the admission total in view. Family details are fictional."
      },
      {
        "src": "images/display/playflow-parent.svg",
        "layout": "full",
        "alt": "PlayFlow Parent Portal on mobile with a close-up of a signed waiver",
        "caption": "Parents can check each child’s waiver status, open the signed document or update the child’s details before arriving. All family information shown is fictional."
      },
      {
        "src": "images/display/playflow-pos.svg",
        "layout": "full",
        "alt": "PlayFlow point of sale: product tabs, order summary and payment keypad",
        "caption": "Staff can combine admissions, snacks and retail items in one sale. The keypad keeps the total visible as staff switch between cash and card. Detail views from the register."
      }
    ],
    "demo": "playflow"
  },
  "graphicsflow": {
    "title": "GraphicsFlow",
    "kicker": "Production workflow · Client portal",
    "intro": "I built GraphicsFlow to run design jobs at EXTN Graphics, from the first request through artwork approval and billing.",
    "meta": [
      "Role: Design & development",
      "Application design"
    ],
    "sections": [
      {
        "title": "The challenge",
        "copy": "Feedback can arrive several revisions into a job. The production question is simple: which version did the customer approve?"
      },
      {
        "title": "Design decisions",
        "copy": "I organized the work around a job record, giving the artwork, customer and approval status a common reference."
      },
      {
        "title": "The handoff",
        "copy": "The customer portal gives clients a place to review proofs and share them with an end customer. A revision request sends the work back for another pass."
      }
    ],
    "images": [
      {
        "src": "images/display/graphicsflow.svg",
        "alt": "GraphicsFlow operations dashboard for EXTN Graphics",
        "layout": "full",
        "caption": "I put four questions above the job list: What’s urgent? What’s mine? Who am I waiting on? What’s left to finish?"
      },
      {
        "src": "images/display/graphicsflow-priorities.svg",
        "layout": "full",
        "alt": "Four GraphicsFlow cards with one item highlighted in Money & Finishing",
        "caption": "Each card opens a filtered view. Here, the green count points me straight to the one job that needs a final step."
      },
      {
        "src": "images/display/graphicsflow-queue.svg",
        "layout": "full",
        "alt": "Sample queue with eight packaging jobs and their next actions, from quoting to billing",
        "caption": "I put the next action first. In this sample queue, I can see which proof needs a quality check and which carton is ready to invoice."
      },
      {
        "src": "images/display/graphicsflow-proof.svg",
        "layout": "full",
        "alt": "Sight In Pack carton artwork on a dimensioned dieline with measurement, barcode and note tools",
        "caption": "A folding carton has to work across several panels. I built the proof viewer so a customer can zoom in, measure a panel and leave notes right on the artwork."
      }
    ],
    "demo": "graphicsflow"
  },
  "scoreflow": {
    "title": "ScoreFlow",
    "kicker": "Mobile scoring · Live viewer",
    "intro": "I designed ScoreFlow for the parent keeping score courtside and the family following a volleyball match from home.",
    "meta": [
      "Role: Design & development",
      "Application design"
    ],
    "sections": [
      {
        "title": "The challenge",
        "copy": "A rally ends, the whistle blows and the next serve is already coming. The person keeping score has seconds to record a point."
      },
      {
        "title": "Design decisions",
        "copy": "I separated the scoring controls from the family view. The scorer can correct a tap, while viewers see the score without any editing controls."
      },
      {
        "title": "The handoff",
        "copy": "A shareable match view keeps the set and score together. It gives family members a way to follow the match without asking for updates."
      }
    ],
    "images": [
      {
        "src": "images/display/scoreflow.svg",
        "alt": "ScoreFlow landscape scoring controls with the Blazers serving at 7–6 in set two",
        "layout": "full",
        "caption": "The Blazers lead 7–6 after seven straight points. I put the run and serving indicator beside the team logo so the scorer can read both without losing sight of the score."
      },
      {
        "src": "images/display/scoreflow-spectator.svg",
        "alt": "Spectator concept showing the Blazers serving at 7–6 in set two, with no scoring controls",
        "layout": "full",
        "caption": "Spectator view concept. I removed the scoring controls so families can see the score, who’s serving and how the Blazers took the lead with seven straight points."
      },
      {
        "src": "images/display/scoreflow-mobile.svg",
        "alt": "ScoreFlow home screen, saved Blazers team settings and portrait scoring controls above the Fan Zone",
        "layout": "full",
        "caption": "I wanted parents to set up their team once. The home screen remembers the team and lets them pick up a match where they left off."
      },
      {
        "src": "images/display/scoreflow-kill.svg",
        "alt": "A red and white KILL! callout for the Blazers over the landscape scoreboard",
        "layout": "full",
        "caption": "The score tells you who won the point. I designed the callout to show how they won it."
      }
    ],
    "demo": "scoreflow"
  },
  "tek": {
    "title": "TekSolutions1",
    "kicker": "Web design · Development",
    "intro": "I rebuilt a commercial technology website around a question customers can answer: what do you need installed at your facility?",
    "meta": [
      "Role: Design & development",
      "Responsive website"
    ],
    "sections": [
      {
        "title": "The challenge",
        "copy": "Structured cabling, surveillance and access control serve different needs. Visitors need to recognize their project quickly."
      },
      {
        "title": "Design decisions",
        "copy": "I paired plain service names with installation photography. A close view of the network rack shows the workmanship before visitors read the details."
      },
      {
        "title": "The handoff",
        "copy": "Service pages and the project gallery lead into a contact form so visitors can describe their facility and the scope of the work."
      }
    ],
    "images": [
      {
        "src": "images/display/tek.svg",
        "alt": "TekSolutions1 homepage with a network rack above cabling, fiber and security camera services",
        "layout": "full",
        "caption": "I used a close-up of a network rack to show what low-voltage work looks like. The service cards below help visitors find the right installation for their facility."
      }
    ],
    "url": "https://www.teksolutions1.com/"
  },
  "extn": {
    "title": "EXTN Graphics",
    "kicker": "Brand identity · Web development",
    "intro": "I designed my studio website for packaging teams that need an extra set of hands when production work piles up.",
    "meta": [
      "Role: Design & development",
      "Responsive website"
    ],
    "sections": [
      {
        "title": "The challenge",
        "copy": "A production manager needs to know what I can take on, what to send and how the finished files will come back."
      },
      {
        "title": "Design decisions",
        "copy": "I used the bracketed X from the identity as a visual anchor and organized services around practical jobs like adapting artwork to a dieline."
      },
      {
        "title": "The handoff",
        "copy": "The process page explains the handoff. A project inquiry starts the conversation, while returning clients can go straight to their portal."
      }
    ],
    "images": [
      {
        "src": "images/display/extn.svg",
        "alt": "EXTN Graphics homepage with a production bottleneck headline beside a proof of the studio logo",
        "layout": "full",
        "caption": "I paired the headline with a proof of my own logo to show the steps from a new request to artwork ready for approval."
      }
    ],
    "url": "https://www.extngraphics.com/"
  },

    ameriserv: {
      kicker: 'Brand Identity · Web Design · Brand Guidelines',
      title: 'AmeriServ Rebrand',
      intro: 'A complete identity system for a local print and promotional company, spanning strategy, logo development, print applications, brand guidelines, and a responsive website.',
      meta: ['Client: AmeriServ Printers', 'Year: 2026', 'Role: Identity, Web, Guidelines, Print'],
      sections: [
        {
          title: 'The Objective',
          copy: 'Reposition a small-town print and promotional company to compete visually with larger providers while preserving the trust and personality of a local business. The goal was to create a cohesive system that could scale across print, web, and promotional products.'
        },
        {
          title: 'Strategy & Approach',
          copy: 'Developed a unified identity system centered around a bold, recognizable mark and a modern Americana-inspired palette. Extended the system into a responsive website and structured brand guidelines to ensure consistency across customer-facing materials, sales tools, and production outputs.'
        },
        {
          title: 'Impact',
          copy: 'Delivered a cohesive brand system that improved visual consistency, strengthened market positioning, and created a more professional foundation for sales, marketing, and future growth. The system was designed to be practical, scalable, and production-ready across all applications.'
        }
      ],
      images: [
        { src: 'images/display/ameriserv-old-new.jpg', alt: 'AmeriServ identity presentation', layout: 'full' },
        { src: 'images/display/ameriserv-logo-h.jpg', alt: 'AmeriServ horizontal logo lockup', layout: 'wide' },
        { src: 'images/display/ameriserv-logo-v.jpg', alt: 'AmeriServ vertical logo lockup', layout: 'portrait' },
        { src: 'images/display/ameriserv-bc-mockup.jpg', alt: 'AmeriServ business card mockup', layout: 'full' },
        { src: 'images/display/ameriserv-newsite.jpg', alt: 'AmeriServ website design', layout: 'large', caption: 'Responsive website designed to carry the new identity into a customer-facing digital experience.' },
        { src: 'images/display/ameriserv-guidelines.jpg', alt: 'AmeriServ brand guidelines', layout: 'large', caption: 'Structured brand guidelines for practical, production-ready use.' },
        { src: 'images/display/ameriserv-bc-front.jpg', alt: 'AmeriServ business card front', layout: 'half' },
        { src: 'images/display/ameriserv-bc-back.jpg', alt: 'AmeriServ branded apparel and promotional merchandise', layout: 'half' }
      ]
    },

    goatwood: {
      kicker: 'Packaging · Retail Graphics · Display',
      title: 'Goatwood Firewood',
      intro: 'Bold packaging, retail signage, and promotional graphics for an all-American firewood brand built to hold up in real retail environments.',
      meta: ['Client: Goatwood', 'Discipline: Packaging, Signage, Product Graphics', 'Focus: Shelf impact and production-ready graphics'],
      sections: [
        {
          title: 'The Objective',
          copy: 'Create high-impact retail graphics and packaging that could stand out in competitive environments while clearly communicating product benefits at a glance.'
        },
        {
          title: 'Strategy & Approach',
          copy: 'Focused on bold contrast, oversized typography, and strong visual hierarchy to maximize visibility in real-world retail conditions. Designed a flexible system that could extend across packaging, signage, and promotional materials.'
        },
        {
          title: 'Production',
          copy: 'Artwork was built for corrugated, labels, and large-format display — with print-ready contrast, clear hierarchy, and production considerations baked into the design rather than added later.'
        }
      ],
      images: [
        { src: 'images/display/gw-firewood-sign.jpg', alt: 'Goatwood firewood sign artwork', layout: 'full' },
        { src: 'images/display/gw-commercial.jpg', alt: 'Goatwood retail sign mockup', layout: 'large' },
        { src: 'images/display/gw-label.jpg', alt: 'Goatwood 1lb fire-starter label', layout: 'portrait' },
        { src: 'images/display/gw-fancy-box.jpg', alt: 'Goatwood premium box packaging', layout: 'large' },
        { src: 'images/display/gw-kraft-box.jpg', alt: 'Goatwood kraft box packaging', layout: 'half' },
        { src: 'images/display/gw-fatwood.jpg', alt: 'Goatwood BBQ product promotional graphic', layout: 'portrait' },
        { src: 'images/display/gw-commercial-art.jpg', alt: 'Goatwood storefront display mockup', layout: 'half' },
        { src: 'images/display/gw-rack.jpg', alt: 'Goatwood retail firewood rack concept', layout: 'full' }
      ]
    },

    earlybird: {
      kicker: 'Packaging · Corrugated · Prepress',
      title: 'Early Bird',
      intro: 'Corrugated packaging for Cannon Distillery’s cold brew coffee vodka — illustrative, structural, and built for the shelf.',
      meta: ['Client: Cannon Distillery', 'Discipline: Packaging Graphics', 'Format: Corrugated retail carton'],
      sections: [
        {
          title: 'The Challenge',
          copy: 'Create a corrugated retail carton with enough personality to support an unconventional cold brew coffee vodka while keeping the product name and category easy to understand at shelf distance.'
        },
        {
          title: 'Design Approach',
          copy: 'Built the presentation around an illustrative, character-led identity with bold contrast and a clear front-panel hierarchy. The graphics were composed to remain effective across the carton panels rather than relying on a single hero face.'
        },
        {
          title: 'Production Thinking',
          copy: 'Prepared the artwork around the realities of corrugated printing, folding, panel transitions, and registration so the visual idea could survive the move from flat artwork to a finished physical package.'
        }
      ],
      images: [
        { src: 'images/display/early-bird-box.jpg', alt: 'Early Bird packaging box design', layout: 'full', caption: 'Finished corrugated carton showing the primary display panels, illustration, and shelf-facing hierarchy.' },
        { src: 'images/display/signal-point-box.jpg', alt: 'Related Cannon Distillery packaging: Signal Point vodka', layout: 'large', caption: 'Related distillery packaging from the same body of retail work.' }
      ]
    },

    signalpoint: {
      kicker: 'Packaging · Corrugated · Illustration',
      title: 'Signal Point',
      intro: 'Retail carton design for Cannon Distillery vodka, built around a lighthouse illustration and strong shelf-read typography.',
      meta: ['Client: Cannon Distillery', 'Discipline: Packaging Graphics', 'Format: Corrugated retail carton'],
      sections: [
        {
          title: 'The Challenge',
          copy: 'Develop a distinctive retail carton for Signal Point vodka that could communicate place, product, and personality quickly while remaining visually related to the distillery’s broader packaging family.'
        },
        {
          title: 'Design Approach',
          copy: 'Centered the system on a lighthouse illustration, strong vertical movement, and bold shelf-read typography. The restrained palette keeps the package recognizable while allowing the illustration to carry the story.'
        },
        {
          title: 'Production Thinking',
          copy: 'Balanced illustration detail with the reproduction limits of corrugated output and organized the artwork so key elements remain clear across folds, seams, and multiple visible panels.'
        }
      ],
      images: [
        { src: 'images/display/signal-point-box.jpg', alt: 'Signal Point vodka box packaging', layout: 'full', caption: 'Finished retail carton with lighthouse illustration and typography coordinated across the visible panels.' },
        { src: 'images/display/early-bird-box.jpg', alt: 'Related Cannon Distillery packaging: Early Bird', layout: 'large' }
      ]
    },

    mattress: {
      kicker: 'Packaging · Corrugated · Production',
      title: 'HygroCotton Cuddlebed',
      intro: 'Retail packaging for Martha Stewart HygroCotton Cuddlebed — structure, die-cut window, and production-ready corrugated graphics.',
      meta: ['Brand: Martha Stewart', 'Discipline: Packaging & Production Design', 'Format: Corrugated retail carton'],
      sections: [
        {
          title: 'The Challenge',
          copy: 'Translate a nationally recognized home-goods brand into a large corrugated retail package that communicates comfort and quality while working around a prominent die-cut product window.'
        },
        {
          title: 'Design Approach',
          copy: 'Used a clean, premium hierarchy that gives the Martha Stewart name, product story, and photography room to breathe. The layout treats the window as part of the composition instead of as an obstruction.'
        },
        {
          title: 'Production Thinking',
          copy: 'Coordinated graphics with the structural format, window placement, folds, and manufacturing tolerances to keep critical information protected and the assembled carton visually balanced.'
        }
      ],
      images: [
        { src: 'images/display/mattress-box.jpg', alt: 'Martha Stewart HygroCotton Cuddlebed packaging', layout: 'full', caption: 'Production-ready retail packaging composed around the structural window and major display panels.' }
      ]
    },

    herbies: {
      kicker: 'Packaging · POP Display · Retail',
      title: 'Herbie’s Fireworks',
      intro: 'Display-ready packaging and point-of-purchase graphics for Herbie’s Fireworks American Celebration.',
      meta: ['Client: Herbie’s Fireworks', 'Discipline: POP & Retail Packaging', 'Format: Display carton'],
      sections: [],
      images: [
        { src: 'images/display/herbies-box.jpg', alt: 'Herbie’s Fireworks retail display box', layout: 'full' }
      ]
    },

    holiday: {
      kicker: 'Packaging · Corrugated · Seasonal',
      title: 'Hampton Acres Holiday Box',
      intro: 'Seasonal corrugated packaging with windowed structure and farm-to-table holiday graphics.',
      meta: ['Client: Hampton Acres', 'Discipline: Packaging Graphics', 'Format: Windowed corrugated carton'],
      sections: [],
      images: [
        { src: 'images/display/ha-holiday-box.jpg', alt: 'Hampton Acres holiday box packaging', layout: 'full' }
      ]
    },

    edisto: {
      kicker: 'Packaging · Gift Box',
      title: 'ACE Basin Gift Box',
      intro: 'Gift-box packaging for honey, rice, and pecans, presented as an assembled packaging mockup.',
      meta: ['Discipline: Packaging Graphics', 'Format: Gift Box'],
      sections: [],
      images: [
        { src: 'images/display/edisto-honey-gift-box.jpg', alt: 'ACE Basin gift box front and reverse packaging mockups', layout: 'full' }
      ]
    },

    branding: {
      kicker: 'Branding · Logos',
      title: 'Marks & Identity',
      intro: 'A focused selection of identity systems and marks designed for sports, service, hospitality, and community organizations.',
      meta: ['Identity Systems', 'Logo Design', 'Brand Application'],
      sections: [],
      images: [
        { src: 'images/display/carolina-chaos.jpg', alt: 'Carolina Chaos branding and apparel concept', layout: 'full' },
        { src: 'images/display/ce-logo.jpg', alt: 'Carolina Elite logo and hat mockup', layout: 'half' },
        { src: 'images/display/cms-site.jpg', alt: 'Community Museum Society Bean Market identity presentation', layout: 'large' },
        { src: 'images/display/pgs-logo.jpg', alt: 'Pawleys Island Guide Service logo', layout: 'half' },
        { src: 'images/display/pp-logo.jpg', alt: 'Palmetto Punishers logo', layout: 'half' },
        { src: 'images/display/randr-logo.jpg', alt: 'Rhythm & Q’s event branding', layout: 'half' },
        { src: 'images/display/st-peters.jpg', alt: 'St. Peter’s Anglican Church logo concepts', layout: 'half' },
        { src: 'images/display/turbine.jpg', alt: 'Fleet Turbine Services logo', layout: 'half' },
        { src: 'images/display/urgent-care-logo.jpg', alt: 'Hometown Urgent Care identity', layout: 'half' }
      ]
    },

    apparel: {
      kicker: 'Apparel · Screen Print · Identity',
      title: 'Apparel Graphics',
      intro: 'Apparel graphics and merchandising design for teams, events, and institutions — built for print, not just presentation.',
      meta: ['Apparel Graphics', 'Identity Application', 'Production Art'],
      sections: [],
      images: [
        { src: 'images/display/carolina-chaos.jpg', alt: 'Carolina Chaos jersey application', layout: 'full' },
        { src: 'images/display/als-shirt.jpg', alt: 'ALS Walk shirt design', layout: 'large' },
        { src: 'images/display/coker-shirt.jpg', alt: 'Coker Singers choir tour shirt', layout: 'half' },
        { src: 'images/display/sc-allstar-shirt.jpg', alt: 'South Carolina All-Stars shirt design', layout: 'half' },
        { src: 'images/display/pma-shirt.jpg', alt: 'PMA shirt design', layout: 'half' }
      ]
    },

    web: {
      kicker: 'Web Design · Interface',
      title: 'Web Design',
      intro: 'Responsive websites and visual interface work created for local businesses, community projects, and internal company needs.',
      meta: ['Responsive Design', 'UI Layout', 'Marketing Sites'],
      sections: [],
      images: [
        { src: 'images/display/pph-home.svg', alt: 'Palmetto Playhouse homepage with a video welcome, birthday party booking and Unlimited Play memberships', layout: 'full', caption: 'I paired a video welcome with a prominent party booking button, then introduced Unlimited Play for families who visit regularly.', featured: true },
        { src: 'images/display/southern-asphalt.jpg', alt: 'Southern Asphalt website', layout: 'large', caption: 'Brand-forward website layout created to communicate services clearly and quickly.' },
        { src: 'images/display/spc-site.jpg', alt: 'Sumter Packaging website', layout: 'half', caption: 'Corporate website redesign focused on clearer structure and a stronger digital presence.' },
        { src: 'images/display/sunpak-site.jpg', alt: 'SunPak website', layout: 'half', caption: 'Packaging company website designed for clean presentation and customer-facing clarity.' },
        { src: 'images/display/ameriserv-newsite.jpg', alt: 'AmeriServ website', layout: 'large', caption: 'Digital expression of the AmeriServ rebrand.' }
      ]
    }
  },

  workLayout: [
    {
          id: 'r-ameriserv-hero',
          rhythm: 'hero',
          align: 'end',
          items: [
            {
              id: 'ameriserv-rebrand',
              project: 'ameriserv',
              title: "AmeriServ Rebrand",
              disciplines: ['Brand Identity', 'Web Design', 'Guidelines'],
              image: 'images/display/ameriserv-old-new.jpg',
              alt: 'AmeriServ identity presentation',
              categories: ["branding"],
              aspect: '1536 / 1024',
              fit: 'contain',
              tone: 'paper',
              span: 12,
              featured: true,
              width: 1536,
              height: 1024
            }
          ]
        },
    {
          id: 'r-cannon',
          rhythm: 'pair',
          align: 'end',
          items: [
            {
              id: 'early-bird',
              project: 'earlybird',
              title: "Early Bird",
              disciplines: ['Packaging', 'Corrugated', 'Prepress'],
              image: 'images/display/early-bird-box.jpg',
              alt: 'Early Bird cold brew vodka corrugated packaging',
              categories: ["packaging"],
              aspect: '1672 / 941',
              fit: 'contain',
              tone: 'ink',
              span: 7,
              featured: true,
              width: 1672,
              height: 941
            },
            {
              id: 'signal-point',
              project: 'signalpoint',
              title: "Signal Point",
              disciplines: ['Packaging', 'Corrugated'],
              image: 'images/display/signal-point-box.jpg',
              alt: 'Signal Point vodka box packaging',
              categories: ["packaging"],
              aspect: '1672 / 941',
              fit: 'contain',
              tone: 'ink',
              span: 5,
              featured: true,
              width: 1672,
              height: 941
            }
          ]
        },
  {
    "id": "r-playflow",
    "rhythm": "hero",
    "align": "end",
    "items": [
      {
        "id": "playflow",
        "project": "playflow",
        "title": "PlayFlow",
        "disciplines": [
          "Staff dashboard",
          "Parent portal"
        ],
        "image": "images/display/playflow.svg",
        "alt": "PlayFlow staff dashboard for Palmetto Playhouse",
        "categories": [
          "apps"
        ],
        "aspect": "8 / 5",
        "fit": "contain",
        "tone": "ink",
        "span": 12,
        "width": 2400,
        "height": 1500
      }
    ]
  },
  {
    "id": "r-apps",
    "rhythm": "pair",
    "align": "end",
    "items": [
      {
        "id": "graphicsflow",
        "project": "graphicsflow",
        "title": "GraphicsFlow",
        "disciplines": [
          "Production workflow",
          "Client portal"
        ],
        "image": "images/display/graphicsflow-proof.svg",
        "alt": "GraphicsFlow proof viewer with packaging artwork and dieline dimensions",
        "categories": [
          "apps"
        ],
        "aspect": "8 / 5",
        "fit": "contain",
        "tone": "ink",
        "span": 6,
        "width": 2304,
        "height": 1440
      },
      {
        "id": "scoreflow",
        "project": "scoreflow",
        "title": "ScoreFlow",
        "disciplines": [
          "Mobile scoring",
          "Live viewer"
        ],
        "image": "images/display/scoreflow.svg",
        "alt": "ScoreFlow landscape scoring controls with the Blazers serving at 7–6 in set two",
        "categories": [
          "apps"
        ],
        "aspect": "8 / 5",
        "fit": "contain",
        "tone": "ink",
        "span": 6,
        "width": 1440,
        "height": 900
      }
    ]
  },
  {
    "id": "r-websites",
    "rhythm": "pair",
    "align": "end",
    "items": [
      {
        "id": "tek",
        "project": "tek",
        "title": "TekSolutions1",
        "disciplines": [
          "Web design",
          "Development"
        ],
        "image": "images/display/tek.svg",
        "alt": "TekSolutions1 homepage with a network rack above cabling, fiber and security camera services",
        "categories": [
          "websites"
        ],
        "aspect": "8 / 5",
        "fit": "contain",
        "tone": "ink",
        "span": 6,
        "width": 1440,
        "height": 900
      },
      {
        "id": "extn",
        "project": "extn",
        "title": "EXTN Graphics",
        "disciplines": [
          "Brand identity",
          "Web development"
        ],
        "image": "images/display/extn.svg",
        "alt": "EXTN Graphics homepage with a production bottleneck headline beside a proof of the studio logo",
        "categories": [
          "websites"
        ],
        "aspect": "8 / 5",
        "fit": "contain",
        "tone": "ink",
        "span": 6,
        "width": 1440,
        "height": 900
      }
    ]
  },
    {
          id: 'r-mattress',
          rhythm: 'chapter',
          align: 'end',
          items: [
            {
              id: 'mattress',
              project: 'mattress',
              title: "HygroCotton Cuddlebed",
              disciplines: ['Packaging', 'Corrugated', 'Production'],
              image: 'images/display/mattress-box.jpg',
              alt: 'Martha Stewart HygroCotton Cuddlebed packaging',
              categories: ["packaging"],
              aspect: '1672 / 941',
              fit: 'contain',
              tone: 'paper',
              span: 12,
              featured: true,
              width: 1672,
              height: 941
            }
          ]
        },
    {
          id: 'r-goatwood-hero',
          rhythm: 'hero',
          align: 'end',
          items: [
            {
              id: 'goatwood-sign',
              project: 'goatwood',
              title: "Goatwood Firewood Sign",
              disciplines: ['Branding', 'Retail Graphics', 'Signage'],
              image: 'images/display/gw-firewood-sign.jpg',
              alt: 'Goatwood premium firewood sign artwork',
              categories: ["branding"],
              aspect: '1536 / 1024',
              fit: 'contain',
              tone: 'bleed',
              span: 12,
              featured: true,
              width: 1536,
              height: 1024
            }
          ]
        },
    {
          id: 'r-marks',
          rhythm: 'cluster',
          align: 'end',
          items: [
            {
              id: 'carolina-chaos',
              project: 'branding',
              title: "Carolina Chaos",
              disciplines: ['Brand Identity', 'Apparel'],
              image: 'images/display/carolina-chaos.jpg',
              alt: 'Carolina Chaos logo system and jersey application',
              categories: ["branding", "apparel"],
              aspect: '1536 / 1024',
              fit: 'contain',
              tone: 'ink',
              span: 5,
              featured: true,
              width: 1536,
              height: 1024
            },
            {
              id: 'carolina-elite',
              project: 'branding',
              title: "Carolina Elite",
              disciplines: ['Logo', 'Application'],
              image: 'images/display/ce-logo.jpg',
              alt: 'Carolina Elite logo and hat mockup',
              categories: ["branding", "apparel"],
              aspect: '1536 / 1024',
              fit: 'contain',
              tone: 'ink',
              span: 3,
              width: 1536,
              height: 1024
            },
            {
              id: 'pgs',
              project: 'branding',
              title: "Pawleys Island Guide Service",
              disciplines: ['Logo', 'Illustration'],
              image: 'images/display/pgs-logo.jpg',
              alt: 'Pawleys Island Guide Service illustrated logo',
              categories: ["branding"],
              aspect: '1536 / 1024',
              fit: 'contain',
              tone: 'ink',
              span: 4,
              width: 1536,
              height: 1024
            }
          ]
        },
    {
          id: 'r-herbies',
          rhythm: 'chapter',
          align: 'start',
          items: [
            {
              id: 'herbies',
              project: 'herbies',
              title: "Herbie’s Fireworks",
              disciplines: ['Packaging', 'POP Display'],
              image: 'images/display/herbies-box.jpg',
              alt: 'Herbie’s Fireworks American Celebration display packaging',
              categories: ["packaging"],
              aspect: '1672 / 941',
              fit: 'contain',
              tone: 'ink',
              span: 8,
              featured: true,
              width: 1672,
              height: 941
            }
          ]
        },
    {
          id: 'r-digital-pack',
          rhythm: 'pair',
          align: 'center',
          items: [
            {
              id: 'playhouse',
              project: 'web',
              title: "Palmetto Playhouse",
              disciplines: ['Web Design', 'Interface'],
              image: 'images/display/pph-home.svg',
              alt: 'Palmetto Playhouse homepage featuring party booking and Unlimited Play',
              categories: ["websites"],
              aspect: '1536 / 1024',
              fit: 'contain',
              position: 'top',
              tone: 'paper',
              span: 8,
              featured: true,
              width: 1536,
              height: 1024
            },
            {
              id: 'holiday',
              project: 'holiday',
              title: "Hampton Acres Holiday Box",
              disciplines: ['Packaging', 'Seasonal'],
              image: 'images/display/ha-holiday-box.jpg',
              alt: 'Hampton Acres Holiday Box packaging',
              categories: ["packaging"],
              aspect: '1672 / 941',
              fit: 'contain',
              tone: 'ink',
              span: 4,
              width: 1672,
              height: 941
            }
          ]
        },
    {
          id: 'r-box-web',
          rhythm: 'pair',
          align: 'end',
          items: [
            {
              id: 'gw-fancy',
              project: 'goatwood',
              title: "Goatwood Premium Packaging",
              disciplines: ['Packaging', 'Corrugated'],
              image: 'images/display/gw-fancy-box.jpg',
              alt: 'Goatwood premium corrugated packaging',
              categories: ["packaging"],
              aspect: '1672 / 941',
              fit: 'contain',
              tone: 'paper',
              span: 6,
              featured: true,
              width: 1672,
              height: 941
            },
            {
              id: 'southern-asphalt',
              project: 'web',
              title: "Southern Asphalt",
              disciplines: ['Web Design', 'Brand'],
              image: 'images/display/southern-asphalt.jpg',
              alt: 'Southern Asphalt website design',
              categories: ["websites"],
              aspect: '1536 / 1024',
              fit: 'contain',
              position: 'top',
              tone: 'paper',
              span: 6,
              width: 1536,
              height: 1024
            }
          ]
        },
    {
          id: 'r-turbine',
          rhythm: 'aside',
          align: 'end',
          items: [
            {
              id: 'turbine',
              project: 'branding',
              title: "Fleet Turbine Services",
              disciplines: ['Logo', 'Identity'],
              image: 'images/display/turbine.jpg',
              alt: 'Fleet Turbine Services logo',
              categories: ["branding", "apparel"],
              aspect: '1536 / 1024',
              fit: 'contain',
              tone: 'ink',
              span: 5,
              start: 8,
              width: 1536,
              height: 1024
            }
          ]
        },
    {
          id: 'r-apparel',
          rhythm: 'cluster',
          align: 'end',
          items: [
            {
              id: 'als-shirt',
              project: 'apparel',
              title: "ALS Walk",
              disciplines: ['Apparel', 'Identity'],
              image: 'images/display/als-shirt.jpg',
              alt: 'ALS Walk shirt design',
              categories: ["apparel"],
              aspect: '1536 / 1024',
              fit: 'contain',
              tone: 'ink',
              span: 7,
              width: 1536,
              height: 1024
            },
            {
              id: 'coker-shirt',
              project: 'apparel',
              title: "Coker Singers",
              disciplines: ['Apparel', 'Print'],
              image: 'images/display/coker-shirt.jpg',
              alt: 'Coker Singers choir tour shirt',
              categories: ["apparel"],
              aspect: '1536 / 1024',
              fit: 'contain',
              tone: 'ink',
              span: 5,
              width: 1536,
              height: 1024
            }
          ]
        },
    {
      "id": "r-more-1",
      "rhythm": "pair",
      "align": "end",
      "items": [
        {
          "id": "ameriserv-logo-h",
          "project": "ameriserv",
          "title": "AmeriServ Horizontal Identity",
          "disciplines": [
            "Branding"
          ],
          "image": "images/display/ameriserv-logo-h.jpg",
          "alt": "AmeriServ horizontal logo lockup",
          "categories": [
            "branding"
          ],
          "aspect": "1599 / 518",
          "fit": "contain",
          "tone": "ink",
          "span": 6,
          "width": 1599,
          "height": 518
        },
        {
          "id": "ameriserv-logo-v",
          "project": "ameriserv",
          "title": "AmeriServ Vertical Identity",
          "disciplines": [
            "Branding"
          ],
          "image": "images/display/ameriserv-logo-v.jpg",
          "alt": "AmeriServ vertical logo lockup",
          "categories": [
            "branding"
          ],
          "aspect": "1035 / 1171",
          "fit": "contain",
          "tone": "ink",
          "span": 6,
          "width": 1035,
          "height": 1171
        }
      ]
    },
    {
      "id": "r-more-2",
      "rhythm": "pair",
      "align": "end",
      "items": [
        {
          "id": "ameriserv-bc-mockup",
          "project": "ameriserv",
          "title": "AmeriServ Business Cards",
          "disciplines": [
            "Branding"
          ],
          "image": "images/display/ameriserv-bc-mockup.jpg",
          "alt": "AmeriServ business card mockup",
          "categories": [
            "branding"
          ],
          "aspect": "1536 / 1024",
          "fit": "contain",
          "tone": "ink",
          "span": 6,
          "width": 1536,
          "height": 1024
        },
        {
          "id": "ameriserv-newsite",
          "project": "ameriserv",
          "title": "AmeriServ Website",
          "disciplines": [
            "Web Design"
          ],
          "image": "images/display/ameriserv-newsite.jpg",
          "alt": "AmeriServ website design",
          "categories": [
            "websites"
          ],
          "aspect": "1536 / 1024",
          "fit": "contain",
          "tone": "ink",
          "span": 6,
          "width": 1536,
          "height": 1024
        }
      ]
    },
    {
      "id": "r-more-3",
      "rhythm": "pair",
      "align": "end",
      "items": [
        {
          "id": "ameriserv-guidelines",
          "project": "ameriserv",
          "title": "AmeriServ Brand Guidelines",
          "disciplines": [
            "Branding"
          ],
          "image": "images/display/ameriserv-guidelines.jpg",
          "alt": "AmeriServ brand guidelines",
          "categories": [
            "branding"
          ],
          "aspect": "1536 / 1024",
          "fit": "contain",
          "tone": "ink",
          "span": 6,
          "width": 1536,
          "height": 1024
        },
        {
          "id": "ameriserv-bc-front",
          "project": "ameriserv",
          "title": "AmeriServ Brand and QR Card",
          "disciplines": [
            "Branding"
          ],
          "image": "images/display/ameriserv-bc-front.jpg",
          "alt": "AmeriServ business card front",
          "categories": [
            "branding"
          ],
          "aspect": "1050 / 600",
          "fit": "contain",
          "tone": "ink",
          "span": 6,
          "width": 1050,
          "height": 600
        }
      ]
    },
    {
      "id": "r-more-4",
      "rhythm": "pair",
      "align": "end",
      "items": [
        {
          "id": "ameriserv-bc-back",
          "project": "ameriserv",
          "title": "AmeriServ Branded Merchandise",
          "disciplines": [
            "Branding",
            "Apparel"
          ],
          "image": "images/display/ameriserv-bc-back.jpg",
          "alt": "AmeriServ branded apparel and promotional merchandise",
          "categories": [
            "branding",
            "apparel"
          ],
          "aspect": "1536 / 1024",
          "fit": "contain",
          "tone": "ink",
          "span": 6,
          "width": 1536,
          "height": 1024
        },
        {
          "id": "gw-commercial",
          "project": "goatwood",
          "title": "Goatwood Retail Signage",
          "disciplines": [
            "Branding"
          ],
          "image": "images/display/gw-commercial.jpg",
          "alt": "Goatwood retail sign mockup",
          "categories": [
            "branding"
          ],
          "aspect": "1536 / 1024",
          "fit": "contain",
          "tone": "ink",
          "span": 6,
          "width": 1536,
          "height": 1024
        }
      ]
    },
    {
      "id": "r-more-5",
      "rhythm": "pair",
      "align": "end",
      "items": [
        {
          "id": "gw-label",
          "project": "goatwood",
          "title": "Goatwood Fire-Starter Packaging",
          "disciplines": [
            "Packaging",
            "Branding"
          ],
          "image": "images/display/gw-label.jpg",
          "alt": "Goatwood 1lb fire-starter label",
          "categories": [
            "packaging",
            "branding"
          ],
          "aspect": "1448 / 1086",
          "fit": "contain",
          "tone": "ink",
          "span": 6,
          "width": 1448,
          "height": 1086
        },
        {
          "id": "gw-kraft-box",
          "project": "goatwood",
          "title": "Goatwood Kraft Packaging",
          "disciplines": [
            "Packaging"
          ],
          "image": "images/display/gw-kraft-box.jpg",
          "alt": "Goatwood kraft box packaging",
          "categories": [
            "packaging"
          ],
          "aspect": "1672 / 941",
          "fit": "contain",
          "tone": "ink",
          "span": 6,
          "width": 1672,
          "height": 941
        }
      ]
    },
    {
      "id": "r-more-6",
      "rhythm": "pair",
      "align": "end",
      "items": [
        {
          "id": "gw-fatwood",
          "project": "goatwood",
          "title": "Goatwood Fatwood Campaign",
          "disciplines": [
            "Packaging",
            "Branding"
          ],
          "image": "images/display/gw-fatwood.jpg",
          "alt": "Goatwood BBQ product promotional graphic",
          "categories": [
            "packaging",
            "branding"
          ],
          "aspect": "1664 / 945",
          "fit": "contain",
          "tone": "ink",
          "span": 6,
          "width": 1664,
          "height": 945
        },
        {
          "id": "gw-commercial-art",
          "project": "goatwood",
          "title": "Goatwood Storefront Display",
          "disciplines": [
            "Branding"
          ],
          "image": "images/display/gw-commercial-art.jpg",
          "alt": "Goatwood storefront display mockup",
          "categories": [
            "branding"
          ],
          "aspect": "1536 / 1024",
          "fit": "contain",
          "tone": "ink",
          "span": 6,
          "width": 1536,
          "height": 1024
        }
      ]
    },
    {
      "id": "r-more-7",
      "rhythm": "pair",
      "align": "end",
      "items": [
        {
          "id": "gw-rack",
          "project": "goatwood",
          "title": "Goatwood Retail Display",
          "disciplines": [
            "Branding"
          ],
          "image": "images/display/gw-rack.jpg",
          "alt": "Goatwood retail firewood rack concept",
          "categories": [
            "branding"
          ],
          "aspect": "1536 / 1024",
          "fit": "contain",
          "tone": "ink",
          "span": 6,
          "width": 1536,
          "height": 1024
        },
        {
          "id": "edisto-honey-gift-box",
          "project": "edisto",
          "title": "ACE Basin Gift Box",
          "disciplines": [
            "Packaging"
          ],
          "image": "images/display/edisto-honey-gift-box.jpg",
          "alt": "ACE Basin gift box front and reverse packaging mockups",
          "categories": [
            "packaging"
          ],
          "aspect": "1672 / 941",
          "fit": "contain",
          "tone": "ink",
          "span": 6,
          "width": 1672,
          "height": 941
        }
      ]
    },
    {
      "id": "r-more-8",
      "rhythm": "pair",
      "align": "end",
      "items": [
        {
          "id": "cms-site",
          "project": "branding",
          "title": "Community Museum Society · Bean Market",
          "disciplines": [
            "Branding"
          ],
          "image": "images/display/cms-site.jpg",
          "alt": "Community Museum Society Bean Market identity presentation",
          "categories": [
            "branding"
          ],
          "aspect": "1536 / 1024",
          "fit": "contain",
          "tone": "ink",
          "span": 6,
          "width": 1536,
          "height": 1024
        },
        {
          "id": "pp-logo",
          "project": "branding",
          "title": "Palmetto Punishers",
          "disciplines": [
            "Branding",
            "Apparel"
          ],
          "image": "images/display/pp-logo.jpg",
          "alt": "Palmetto Punishers logo",
          "categories": [
            "branding",
            "apparel"
          ],
          "aspect": "1536 / 1024",
          "fit": "contain",
          "tone": "ink",
          "span": 6,
          "width": 1536,
          "height": 1024
        }
      ]
    },
    {
      "id": "r-more-9",
      "rhythm": "pair",
      "align": "end",
      "items": [
        {
          "id": "randr-logo",
          "project": "branding",
          "title": "Rhythm & Q’s",
          "disciplines": [
            "Branding",
            "Apparel"
          ],
          "image": "images/display/randr-logo.jpg",
          "alt": "Rhythm & Q’s event branding",
          "categories": [
            "branding",
            "apparel"
          ],
          "aspect": "1536 / 1024",
          "fit": "contain",
          "tone": "ink",
          "span": 6,
          "width": 1536,
          "height": 1024
        },
        {
          "id": "st-peters",
          "project": "branding",
          "title": "St. Peter’s Anglican Church",
          "disciplines": [
            "Branding",
            "Apparel"
          ],
          "image": "images/display/st-peters.jpg",
          "alt": "St. Peter’s Anglican Church logo concepts",
          "categories": [
            "branding",
            "apparel"
          ],
          "aspect": "1536 / 1024",
          "fit": "contain",
          "tone": "ink",
          "span": 6,
          "width": 1536,
          "height": 1024
        }
      ]
    },
    {
      "id": "r-more-10",
      "rhythm": "pair",
      "align": "end",
      "items": [
        {
          "id": "urgent-care-logo",
          "project": "branding",
          "title": "Hometown Urgent Care",
          "disciplines": [
            "Branding",
            "Apparel"
          ],
          "image": "images/display/urgent-care-logo.jpg",
          "alt": "Hometown Urgent Care identity",
          "categories": [
            "branding",
            "apparel"
          ],
          "aspect": "1536 / 1024",
          "fit": "contain",
          "tone": "ink",
          "span": 6,
          "width": 1536,
          "height": 1024
        },
        {
          "id": "sc-allstar-shirt",
          "project": "apparel",
          "title": "South Carolina All-Stars",
          "disciplines": [
            "Apparel"
          ],
          "image": "images/display/sc-allstar-shirt.jpg",
          "alt": "South Carolina All-Stars shirt design",
          "categories": [
            "apparel"
          ],
          "aspect": "1536 / 1024",
          "fit": "contain",
          "tone": "ink",
          "span": 6,
          "width": 1536,
          "height": 1024
        }
      ]
    },
    {
      "id": "r-more-11",
      "rhythm": "pair",
      "align": "end",
      "items": [
        {
          "id": "pma-shirt",
          "project": "apparel",
          "title": "PMA Class 69",
          "disciplines": [
            "Apparel"
          ],
          "image": "images/display/pma-shirt.jpg",
          "alt": "PMA shirt design",
          "categories": [
            "apparel"
          ],
          "aspect": "1536 / 1024",
          "fit": "contain",
          "tone": "ink",
          "span": 6,
          "width": 1536,
          "height": 1024
        },
        {
          "id": "spc-site",
          "project": "web",
          "title": "Sumter Packaging",
          "disciplines": [
            "Web Design"
          ],
          "image": "images/display/spc-site.jpg",
          "alt": "Sumter Packaging website",
          "categories": [
            "websites"
          ],
          "aspect": "1536 / 1024",
          "fit": "contain",
          "tone": "ink",
          "span": 6,
          "width": 1536,
          "height": 1024
        }
      ]
    },
    {
      "id": "r-more-12",
      "rhythm": "pair",
      "align": "end",
      "items": [
        {
          "id": "sunpak-site",
          "project": "web",
          "title": "SunPak",
          "disciplines": [
            "Web Design"
          ],
          "image": "images/display/sunpak-site.jpg",
          "alt": "SunPak website",
          "categories": [
            "websites"
          ],
          "aspect": "1536 / 1024",
          "fit": "contain",
          "tone": "ink",
          "span": 6,
          "width": 1536,
          "height": 1024
        }
      ]
    }
  ]
};
