import type { Dictionary } from "../types";

/* English versions of the sales pages. Same facts as sales-sq.tsx; keep the two in step. */

const SRC = {
  law24: "https://ere.gov.al/media/files/2024/01/31/Law_no._24_2023_On_the_promotion_of_the_use_of_energy_from_renewable_sources.pdf",
  kpmg: "https://kpmg.com/al/en/home/insights/2023/05/new-law-on--promotion-of-the-use-of-energy-from-renewable-source.html",
  pvgis: "https://re.jrc.ec.europa.eu/pvg_tools/en/",
  law9115: "https://akm.gov.al/wp-content/uploads/2024/02/Ligj-9115.2003-Per-trajtimin-mjedisor-te-ujerave-te-ndotura.pdf",
  an8: "https://leap.unep.org/en/countries/al/national-legislation/normative-act-no-8-dated-28-december-2023-taking-urgent-measures"
};

const solarSources = [
  { label: "Law no. 24/2023 on renewable energy (ERE)", url: SRC.law24 },
  { label: "Summary of Law 24/2023 (KPMG Albania)", url: SRC.kpmg },
  { label: "PVGIS, European Commission (solar yield simulation)", url: SRC.pvgis }
];

export const salesEn: Pick<Dictionary, "sales" | "solutions" | "homeFaq"> = {
  sales: {
    quoteHeading: "Request a quote",
    quoteText:
      "Write or call us. With your bills and a few photos of the site, our engineers prepare a technical proposal with the expected output or capacity and the full cost.",
    quoteButton: "Request a quote by email →",
    callButton: "Call us",
    faqHeading: "Frequently asked questions",
    solutionsHeading: "Solutions for you",
    solutionsIntro: "Pick what you need. Each page explains how the system works, what it includes and how to get a quote.",
    quoteBodyIntro: "Hello Greecon, I would like a quote. My details:",
    sourcesHeading: "Sources"
  },

  homeFaq: [
    {
      q: "What does Greecon do?",
      a: "Greecon designs and installs solar PV systems for homes and businesses, wastewater treatment plants and water systems, and smart agriculture with IoT sensors. Every system connects to the Greecon Platform, where it is monitored and automated in real time."
    },
    {
      q: "Where is Greecon based and where does it work?",
      a: "Greecon Sh.p.k. is based at Durana Tech Park, Xhafzotaj, Shijak (Durrës). We work with households, businesses, hotels, farms and municipalities in Albania. Send us the project location and we will tell you the next steps."
    },
    {
      q: "How do I request a quote?",
      a: "Email info@greecon.earth or call us. For solar, send your last 12 months of electricity bills and photos of the roof; for water treatment, the number of beds or the daily flow and where the water is discharged today. We reply with a technical proposal and full cost."
    },
    {
      q: "What is the Greecon Platform?",
      a: "It is our SCADA- and IoT-based monitoring and control system. It connects solar panels, batteries, pumps, sensors and water plants in one dashboard that shows production, consumption and alarms in real time and automates operation."
    }
  ],

  solutions: {
    solarHomes: {
      eyebrow: "Solar energy for households",
      title: "Home solar panel installation",
      answer:
        "Greecon designs and installs solar PV systems for homes, either grid-connected or hybrid with LiFePO4 batteries. We size the system from your annual consumption, your roof and its shading, and connect it to the Greecon Platform so you can see every day how much you produce, consume and export to the grid.",
      highlights: [
        "Designed from your last 12 months of bills, not an off-the-shelf package",
        "Grid-connected, or hybrid with LiFePO4 batteries for power cuts",
        "As a self-producer under Law 24/2023 you can export surplus energy to the grid",
        "Production, consumption and battery monitoring from your phone on the Greecon Platform"
      ],
      sections: [
        {
          title: "What the system includes",
          body: (
            <>
              <ul>
                <li>High-efficiency PV modules and a mounting structure suited to your roof (tiles, concrete slab or metal sheet)</li>
                <li>An EU-standard inverter: grid-tied or hybrid, ready for batteries now or later</li>
                <li>Optional LiFePO4 batteries, a lithium iron phosphate chemistry known for thermal safety and long life</li>
                <li>Electrical protection: DC/AC fuses, surge protection and earthing</li>
                <li>Connection to the Greecon Platform for real-time monitoring</li>
              </ul>
              <p className="emphasis">Every component is chosen after a site assessment, not from one catalogue for everyone.</p>
            </>
          )
        },
        {
          title: "How we size the system",
          body: (
            <>
              <p>
                System power (kWp) comes from three inputs: the annual kWh on your bills, the free area and orientation of
                the roof, and shading from nearby buildings or trees. We simulate expected output with solar irradiation data
                for your address, for example with the European Commission&rsquo;s PVGIS tool.
              </p>
              <p>
                If most of your consumption is in the evening, or your area has frequent outages, we propose a hybrid system
                with batteries. Otherwise a grid-connected system is the simplest solution.
              </p>
            </>
          )
        },
        {
          title: "Becoming a self-producer",
          body: (
            <p>
              Law no. 24/2023 on promoting renewable energy lets households and small and medium-sized businesses become
              self-producers with up to 500 kW of installed capacity. The self-producer installs a two-way meter at its own
              cost, measuring both the energy taken from and fed into the grid. How surplus energy is credited is set by ERE
              rules and your supply contract.
            </p>
          )
        }
      ],
      stepsHeading: "How we work",
      steps: [
        { title: "Send us your details", body: "Your last 12 months of electricity bills, your address and a few photos of the roof." },
        { title: "Technical assessment", body: "We check the roof, shading, the electrical panel and where the inverter goes." },
        { title: "Design and quote", body: "Proposed power, simulated output, equipment list and the full cost." },
        { title: "Installation and connection", body: "We install and test the system and prepare the technical documents for the grid connection." },
        { title: "Monitoring", body: "The system connects to the Greecon Platform, which you follow from your phone or computer." }
      ],
      faq: [
        {
          q: "How much does a home solar panel system cost?",
          a: "It depends on the power in kWp, the inverter type, whether batteries are added and the roof structure, so we do not publish a fixed price. Send your last 12 months of bills and photos of the roof and we reply with a detailed quote, including simulated output and full installation cost."
        },
        {
          q: "How many kW of solar panels does my home need?",
          a: "The size comes from your annual kWh consumption on your bills, the free area and orientation of the roof, and shading. We simulate output with irradiation data for your address so the system is neither smaller nor larger than you need."
        },
        {
          q: "Can I export the energy I don't use to the grid?",
          a: "Yes. Law 24/2023 lets households and small and medium-sized businesses be self-producers up to 500 kW, with a two-way meter paid by the producer. Surplus energy is fed into the grid; how it is credited is set by ERE rules and your supply contract."
        },
        {
          q: "Do I need batteries?",
          a: "Not necessarily. A grid-connected system works without batteries. LiFePO4 batteries are worth it when you have frequent outages, use most energy in the evening or want more independence. With a hybrid inverter, batteries can be added later."
        },
        {
          q: "How do I see what my panels produce?",
          a: "Every Greecon system connects to the Greecon Platform. There you see panel production, home consumption, energy exported to the grid and battery status in real time, and you get an alert if something is not working as it should."
        }
      ],
      serviceName: "Home solar panel installation",
      serviceType: "Design and installation of residential solar PV systems",
      quoteSubject: "Quote request: home solar panels",
      sources: solarSources,
      cardTitle: "Solar panels for homes",
      cardText: "A PV system sized from your bills, with or without batteries, monitored from your phone."
    },

    solarBusiness: {
      eyebrow: "Solar energy for business and industry",
      title: "Commercial and industrial solar PV",
      answer:
        "Greecon designs and builds solar PV plants for businesses, from 5 kWp to over 5 MW, on roofs, carports or the ground, with or without battery storage. Each plant is sized to the business's load profile and connected to the Greecon Platform, which monitors production, consumption and loads in real time.",
      highlights: [
        "From 5 kWp to over 5 MW, on roofs, carports or the ground",
        "Designed from the hour-by-hour load profile, not just the monthly bill",
        "LiFePO4 battery storage for peak demand and outages",
        "Monitoring and load automation on the Greecon Platform"
      ],
      sections: [
        {
          title: "Who it is for",
          body: (
            <ul>
              <li>Factories and workshops with high daytime consumption</li>
              <li>Hotels, restaurants and shopping centres with cooling and air conditioning</li>
              <li>Warehouses and cold stores with large roofs</li>
              <li>Farms, greenhouses and pumping stations, where solar can drive pumps directly</li>
            </ul>
          )
        },
        {
          title: "How we design it",
          body: (
            <>
              <p>
                For a business, the monthly bill is not enough. We analyse consumption by hour and season, the contracted
                power and the main loads (motors, compressors, pumps, cooling). We simulate output with irradiation data for
                the site, for example with the European Commission&rsquo;s PVGIS, and compare it with consumption hour by
                hour.
              </p>
              <p>
                That tells us how much power is used on site, whether battery storage pays off and how much is left for the
                grid. The payback analysis is in the quote, based on your real data, not generic percentages.
              </p>
            </>
          )
        },
        {
          title: "Self-producers and larger plants",
          body: (
            <p>
              Under Law no. 24/2023, small and medium-sized businesses can be self-producers with up to 500 kW, with a
              two-way meter at their own cost. Plants above that threshold follow other authorisation procedures. We
              identify them during design, before the quote.
            </p>
          )
        },
        {
          title: "More than panels: energy management",
          body: (
            <p>
              The Greecon Platform connects the solar plant, batteries and major loads in one dashboard. You can schedule
              pumps or cooling for hours of high solar output, follow battery status and get monthly production reports.
            </p>
          )
        }
      ],
      stepsHeading: "How we work",
      steps: [
        { title: "Consumption analysis", body: "12 months of bills, contracted power and, if available, hourly meter data." },
        { title: "Site visit", body: "We check the roof or land, the structure, the electrical room and the connection point." },
        { title: "Study and quote", body: "Power, simulated output, electrical scheme, equipment list, cost and payback analysis." },
        { title: "Build and test", body: "Installation, electrical connection, testing and the technical documents for the grid connection." },
        { title: "Monitoring and maintenance", body: "The Greecon Platform tracks output and alerts you when performance drops." }
      ],
      faq: [
        {
          q: "How large can a commercial solar PV plant be?",
          a: "Greecon designs plants from 5 kWp to over 5 MW. As self-producers under Law 24/2023, small and medium-sized businesses can install up to 500 kW with a two-way meter. Larger plants follow other authorisation procedures, which we review during design."
        },
        {
          q: "How is the payback of business solar calculated?",
          a: "We calculate it from your data: hourly consumption, the tariff you pay, simulated output for the site and the full plant cost. The result is in the quote. We do not quote generic savings percentages, because they vary widely between businesses."
        },
        {
          q: "Do I have to stop operations during installation?",
          a: "Mounting the structure and panels usually happens without stopping work. The final connection to the electrical panel needs a short shutdown, which we schedule with you at a time that does not disrupt production."
        },
        {
          q: "Is it worth adding batteries to a business plant?",
          a: "It depends on the load profile. Batteries help when you use a lot of energy outside sunny hours, want to cut peak demand, or lose production during outages. The study compares scenarios with and without batteries so you decide on data."
        },
        {
          q: "How do I check the plant's performance?",
          a: "The plant connects to the Greecon Platform, where you see production, consumption and inverter and battery status in real time, get monthly reports and alerts when part of the plant produces less than expected."
        }
      ],
      serviceName: "Commercial and industrial solar PV",
      serviceType: "Design and construction of commercial and industrial solar PV plants",
      quoteSubject: "Quote request: business solar PV",
      sources: solarSources,
      cardTitle: "Solar for business",
      cardText: "Plants from 5 kWp to over 5 MW, sized to your hourly load, with monitoring and batteries."
    },

    hotelWastewater: {
      eyebrow: "Water treatment for tourism",
      title: "Wastewater treatment plants for hotels",
      answer:
        "Greecon designs and installs compact wastewater treatment plants for hotels and resorts: biological treatment, filtration and chemical-free UV disinfection. Each plant is sized for the peak season, treated water can be reused for irrigation and non-potable uses, and operation is monitored in real time on the Greecon Platform.",
      highlights: [
        "Sized for the summer peak and stable in the low season",
        "Biological treatment, filtration and chemical-free UV disinfection",
        "Treated water reused for landscape irrigation and technical uses",
        "Alarms and remote monitoring of pumps, levels and water quality"
      ],
      sections: [
        {
          title: "Why now",
          body: (
            <>
              <p>
                Law no. 9115/2003 on the environmental treatment of wastewater sets the conditions for discharging wastewater
                into the environment. Normative Act no. 8 of 28 December 2023 requires entities running economic activities
                on the coast and on lake and river shores, that discharge untreated wastewater near bathing waters, to install
                collection, treatment and disposal systems.
              </p>
              <p>
                For hotels that are not connected to a sewer network with a public treatment plant, an on-site plant is the
                direct solution. We check the exact conditions of your permit with you at the start.
              </p>
            </>
          )
        },
        {
          title: "How the plant works",
          body: (
            <ul>
              <li>Pre-treatment: screens for solids and a grease trap for kitchen water</li>
              <li>An equalisation tank that spreads morning and evening flows across the day</li>
              <li>Biological treatment, where bacteria break down organic matter</li>
              <li>Settling and filtration to separate sludge and particles</li>
              <li>UV disinfection, with no chemicals added to the water</li>
            </ul>
          )
        },
        {
          title: "Designed for the tourist season",
          body: (
            <p>
              A hotel&rsquo;s load changes enormously between August and January. We size the plant for the maximum number
              of beds, the kitchen, pools and laundry, and design it so the biological process stays stable when the hotel
              runs with few guests. The Greecon Platform tracks pumps, levels and alarms, so a fault is caught immediately,
              not when there is an odour or an overflow.
            </p>
          )
        },
        {
          title: "Reusing the water",
          body: (
            <p>
              Treated water can be reused for gardens and landscape irrigation and for technical uses that do not need
              drinking water, depending on the quality achieved and the permit conditions. That reduces the drinking water
              bought or pumped in summer, when demand is highest.
            </p>
          )
        }
      ],
      stepsHeading: "How we work",
      steps: [
        { title: "Hotel details", body: "Number of beds, kitchen, pool, laundry, how water is discharged today and what your permit requires." },
        { title: "Site visit", body: "We look at free space, levels, the existing network and where water could be reused." },
        { title: "Design and quote", body: "Capacity, process scheme, plant layout, capital cost and running cost." },
        { title: "Installation and commissioning", body: "Installation, connection, start-up of the biological process and training for your staff." },
        { title: "Monitoring", body: "Pumps, levels and alarms are tracked on the Greecon Platform." }
      ],
      faq: [
        {
          q: "Is wastewater treatment mandatory for hotels in Albania?",
          a: "Law 9115/2003 regulates wastewater discharge into the environment. Normative Act no. 8/2023 requires entities on the coast and on lake and river shores that discharge untreated wastewater near bathing waters to install collection and treatment systems. The exact conditions depend on the hotel's permit."
        },
        {
          q: "How does a compact hotel wastewater treatment plant work?",
          a: "Water passes through pre-treatment (screens and a grease trap), an equalisation tank, then biological treatment where bacteria break down organic matter. Sludge and particles are then separated by settling and filtration, and the water is disinfected with UV light, without chemicals."
        },
        {
          q: "How does the plant cope with the summer peak?",
          a: "We size it for the maximum number of beds and peak days, with an equalisation tank that spreads the flow across the day. The process is designed to stay stable in the low season too, when the load drops sharply."
        },
        {
          q: "Where can I reuse the treated water?",
          a: "For garden and landscape irrigation and technical non-potable uses, depending on the quality achieved and the permit conditions. Treated water is not used for drinking."
        },
        {
          q: "How do I know the plant is working properly?",
          a: "The plant connects to the Greecon Platform, which tracks pumps, tank levels and alarms in real time. If a pump stops or a level rises, the alert arrives immediately, before the problem is noticed at the hotel."
        }
      ],
      serviceName: "Wastewater treatment plants for hotels",
      serviceType: "Design and installation of compact wastewater treatment plants for tourism",
      quoteSubject: "Quote request: hotel wastewater treatment plant",
      sources: [
        { label: "Law no. 9115/2003 on the environmental treatment of wastewater (AKM, Albanian)", url: SRC.law9115 },
        { label: "Normative Act no. 8 of 28.12.2023 (UNEP LEAP)", url: SRC.an8 }
      ],
      cardTitle: "Hotel wastewater treatment",
      cardText: "A compact biological plant with filtration and UV, sized for the peak season, with water reuse."
    }
  }
};
