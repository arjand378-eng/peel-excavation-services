const BASE_URL = "https://peelexcavationservices.netlify.app";

const localBusiness = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  "@id": `${BASE_URL}/#business`,
  name: "Peel Excavation Services",
  url: BASE_URL,
  telephone: "+16475019444",
  email: "contracta2172@outlook.com",
  foundingDate: "2009",
  priceRange: "$$",
  description:
    "Licensed and insured excavation and demolition contractor serving Mississauga, Brampton, and Caledon in Peel Region, Ontario since 2009.",
  areaServed: [
    { "@type": "City", name: "Mississauga", "@id": "https://www.wikidata.org/wiki/Q44013" },
    { "@type": "City", name: "Brampton", "@id": "https://www.wikidata.org/wiki/Q44011" },
    { "@type": "City", name: "Caledon", "@id": "https://www.wikidata.org/wiki/Q44040" },
  ],
  address: {
    "@type": "PostalAddress",
    addressRegion: "ON",
    addressCountry: "CA",
    addressLocality: "Peel Region",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "07:00",
      closes: "18:00",
    },
  ],
  sameAs: [],
};

const services = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Excavation Services",
      description:
        "Full-scale site excavation for residential, commercial, and industrial projects across Peel Region, Ontario.",
      provider: { "@id": `${BASE_URL}/#business` },
      areaServed: "Peel Region, Ontario",
      serviceType: "Excavation",
    },
    {
      "@type": "Service",
      name: "Demolition Services",
      description:
        "Safe, efficient demolition services for structures of all sizes in Mississauga, Brampton, and Caledon.",
      provider: { "@id": `${BASE_URL}/#business` },
      areaServed: "Peel Region, Ontario",
      serviceType: "Demolition",
    },
    {
      "@type": "Service",
      name: "Foundation Digging",
      description:
        "Deep foundation excavation to exact engineer specifications for basements, footings, and grade beams.",
      provider: { "@id": `${BASE_URL}/#business` },
      areaServed: "Peel Region, Ontario",
      serviceType: "Foundation Excavation",
    },
    {
      "@type": "Service",
      name: "Site Grading",
      description:
        "Land grading and levelling with proper drainage and slope management built to spec.",
      provider: { "@id": `${BASE_URL}/#business` },
      areaServed: "Peel Region, Ontario",
      serviceType: "Grading",
    },
    {
      "@type": "Service",
      name: "Land Clearing",
      description:
        "Complete lot clearing and preparation including tree removal, brush clearing, and topsoil stripping.",
      provider: { "@id": `${BASE_URL}/#business` },
      areaServed: "Peel Region, Ontario",
      serviceType: "Land Clearing",
    },
  ],
};

const faqPage = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Do you provide free estimates?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. We offer free, no-obligation quotes on all projects. Contact us by phone at (647) 501-9444 or fill out our online form and we will get back to you within one business day with a detailed, itemized estimate based on your specific site and scope.",
      },
    },
    {
      "@type": "Question",
      name: "What areas do you service?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We primarily serve Mississauga, Brampton, and Caledon within Peel Region, Ontario. For larger commercial or industrial projects, we may service surrounding areas including Vaughan, Oakville, and Bolton.",
      },
    },
    {
      "@type": "Question",
      name: "Are you licensed and insured?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Peel Excavation Services is fully licensed and carries comprehensive liability insurance for all project types. We comply with all Ontario Ministry of Labour safety regulations and contractor requirements on every job site, and our operators hold the required certifications.",
      },
    },
    {
      "@type": "Question",
      name: "How long does a typical excavation project take?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A standard residential basement dig typically takes 1 to 3 days. Foundation and footing work usually runs 2 to 5 days. Larger commercial site excavation or land clearing projects may take 1 to 3 weeks. You will receive a firm timeline with your written quote.",
      },
    },
    {
      "@type": "Question",
      name: "Do you handle permits?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We advise on what permits are required for your project and work closely with your general contractor or engineer. Permit applications are typically the responsibility of the property owner or GC, but we provide all site documentation, dig depths, and equipment specs needed to support the application process.",
      },
    },
    {
      "@type": "Question",
      name: "What is the difference between excavation and grading?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Excavation is the process of digging and removing earth to create space, such as a basement hole, trench for utilities, or pool cavity. Grading is the process of reshaping and levelling the existing ground surface for proper drainage, slope management, and site readiness.",
      },
    },
    {
      "@type": "Question",
      name: "Can you work in tight spaces or urban residential lots?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. We operate compact and mini excavators specifically designed for tight residential lots, narrow side yards, and urban sites where full-size machinery cannot access.",
      },
    },
    {
      "@type": "Question",
      name: "What soil and ground conditions can you handle?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We work in all common Ontario ground conditions including clay, sandy loam, gravel, fill, and compacted subgrade. We carry hydraulic breakers and specialized attachments for difficult ground when needed.",
      },
    },
    {
      "@type": "Question",
      name: "Do you remove the excavated soil and debris?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Soil and debris removal and off-site disposal is included in our standard service packages. We haul everything away in our own dump trucks and dispose of material at licensed facilities.",
      },
    },
    {
      "@type": "Question",
      name: "How do I prepare my site before you arrive?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Make sure the access path for our equipment is clear of vehicles, temporary fencing, and portable obstacles. For any dig that goes below 30 cm, Ontario law requires you to contact ON1Call (1-800-400-2255 or on1call.ca) to locate underground utilities at least 5 business days before we start.",
      },
    },
    {
      "@type": "Question",
      name: "Do you offer emergency or rush excavation services?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "In many cases, yes. If you are dealing with a flooding situation, failed foundation drain, or burst utility line that requires urgent excavation, call us directly at (647) 501-9444. We prioritize emergency calls and can often mobilize within 24 to 48 hours depending on equipment availability.",
      },
    },
    {
      "@type": "Question",
      name: "What payment methods do you accept?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We accept e-transfer, cheque, and cash. For larger commercial projects, we can arrange milestone-based billing tied to project phases. A deposit is typically required to confirm your booking date and mobilize equipment.",
      },
    },
  ],
};

const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Peel Excavation Services",
  url: BASE_URL,
  publisher: { "@id": `${BASE_URL}/#business` },
};

export default function SchemaMarkup() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(services) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPage) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }}
      />
    </>
  );
}
