import type { Dictionary } from "../types";
import { salesEn } from "./sales-en";

export const en: Dictionary = {
  meta: {
    home: { title: "Greecon — Renewable Energy, Smart Agriculture & Water Systems", ogTitle: "Greecon — Building Enduring Intelligence for Energy, Water, and Agriculture",
      description: "Greecon unites renewable energy, smart agriculture, and water management in one IoT and SCADA-powered platform. Based in Shijak, Albania.",
      crumb: "Home" },
    technology: { title: "Technology & Process — IoT and SCADA Platform | Greecon",
      description: "How Greecon deploys smart systems, connects them through IoT, analyzes live data in one SCADA platform, and automates energy, agriculture, and water operations.",
      crumb: "Technology & Process" },
    energy: { title: "Renewable Energy Systems: Solar & Agrivoltaics | Greecon",
      description: "Greecon designs and delivers solar, hybrid, and agrivoltaic energy systems with battery storage — connected, monitored, and optimized in real time.",
      crumb: "Energy" },
    agriculture: { title: "Smart Agriculture Systems with IoT Sensors | Greecon",
      description: "Greecon's smart agriculture systems use IoT sensors to monitor soil, water, and weather conditions for a new generation of connected, efficient farms.",
      crumb: "Agriculture" },
    water: { title: "Wastewater Treatment & Water Reuse Automation | Greecon",
      description: "Greecon designs automated systems for wastewater treatment and water reuse, helping cities and industries recycle water and cut their environmental footprint.",
      crumb: "Water" },
    gaia: { title: "GAIA Tech — The Intelligence Inside the Greecon Platform",
      description: "GAIA Tech is the proprietary intelligence inside the Greecon Platform — the core system that turns connected infrastructure into one coordinated ecosystem.",
      crumb: "GAIA Tech" },
    solarHomes: { title: "Home Solar Panel Installation in Albania | Greecon",
      description: "Home solar panels in Albania, grid-connected or with LiFePO4 batteries, sized from your bills and monitored from your phone. Request a quote.",
      crumb: "Home solar" },
    solarBusiness: { title: "Commercial & Industrial Solar PV in Albania | Greecon",
      description: "Solar PV plants for businesses and industry in Albania, on roofs or the ground, sized to your hourly load, with batteries and monitoring. Request a quote.",
      crumb: "Business solar" },
    hotelWastewater: { title: "Wastewater Treatment Plants for Hotels | Greecon",
      description: "Compact plants for hotels in Albania: biological treatment, filtration and chemical-free UV, sized for the summer peak, with water reuse. Request a quote.",
      crumb: "Hotel wastewater" },
    terms: { title: "Terms of Service — Greecon",
      description: "The terms that govern use of the Greecon website and the information published on it.",
      crumb: "Terms of Service" },
    privacy: { title: "Privacy Notice — Greecon",
      description: "How Greecon collects, uses, and protects personal data on greecon.earth.",
      crumb: "Privacy Notice" },
  },

  site: {
    tagline: "Building Enduring Intelligence for Energy, Water, and Agriculture",
    keywords: [
      "Greecon",
      "solar panels Albania",
      "home solar installation Albania",
      "commercial solar PV Albania",
      "hotel wastewater treatment Albania",
      "renewable energy Albania",
      "smart agriculture",
      "water management",
      "wastewater treatment and reuse",
      "GAIA Tech",
      "SCADA platform",
      "agrivoltaics",
      "IoT sustainability"
    ],
    platformDescription:
      "A unified SCADA-based system that connects all devices, sensors, and data into one intelligent dashboard to monitor, automate, and optimize operations in real time.",
    processName: "The Greecon process",
    services: {
      energy: { name: "Renewable Energy Systems", serviceType: "Solar, hybrid, and agrivoltaic energy systems" },
      agriculture: { name: "Smart Agriculture Systems", serviceType: "IoT-based agriculture monitoring and automation" },
      water: {
        name: "Wastewater Treatment and Water Reuse Systems",
        serviceType: "Automated wastewater treatment and water reuse"
      }
    }
  },

  header: {
    menu: "Menu",
    close: "Close",
    goHome: "Greecon home",
    mainNav: "Main",
    platformCta: "Open the Platform →",
    call: "Call",
    email: "Email",
    blog: "Blog",
    links: {
      home: "Home",
      energy: "Energy",
      agriculture: "Agriculture",
      water: "Water",
      technology: "Technology & Process",
      gaia: "GAIA Tech"
    },
    language: "Language"
  },

  footer: {
    explore: "Explore",
    legal: "Legal",
    follow: "Follow",
    language: "Language",
    terms: "Terms of service",
    privacy: "Privacy notice",
    blog: "Blog",
    socialLabel: "Social media",
    rights: "© 2026 Greecon Sh.p.k. (NUIS/NIPT M61525505A) — All rights reserved.",
    links: {
      energy: "Energy",
      agriculture: "Agriculture",
      water: "Water",
      technology: "Technology & Process",
      gaia: "GAIA Tech"
    }
  },

  contact: {
    heading: "Contact",
    tagline: "Let’s build the future, sustainably.",
    copy: "Whether you’re a business, municipality, or investor, we’re here to help you design and implement smarter, greener systems. Reach out to explore collaboration, partnership, or project opportunities with Greecon.",
    email: "Email:",
    phone: "Phone:",
    location: "Location:",
    locationValue: "Shijak, Durrës, Albania"
  },

  blog: {
    siteName: "Greecon Blog",
    description:
      "Stories, insights, and projects from Greecon — renewable energy, smart agriculture, and water management powered by IoT and SCADA.",
    heading: "From the Blog",
    allArticles: "All articles →",
    readArticle: "Read article →",
    englishOnly: "",
    categories: { Platform: "Platform", Energy: "Energy", Agriculture: "Agriculture", Water: "Water" },
    moreOn: {
      energy: "More on energy on the Greecon Blog →",
      agriculture: "More on agriculture on the Greecon Blog →",
      water: "More on water on the Greecon Blog →",
      platform: "More on the platform on the Greecon Blog →",
      technology: "More on technology and process on the Greecon Blog →"
    }
  },

  alt: {
    gaiaMark: "GAIA Tech mark",
    platformScreenshot:
      "The Greecon Platform overview dashboard, showing live solar, battery, water, and soil metrics across connected sites",
    platformDiagram: "The Greecon Platform automating renewable energy, water management, and smart agriculture"
  },

  aria: {
    openPlatform: "Open the Greecon Platform at app.greecon.earth",
    backHome: "Back to home",
    greeconHome: "Greecon home",
    mainSections: "Main sections"
  },

  ...salesEn,

  home: {
    hero: [
      (
        <>
          Once, the world ran on instinct — farmers read the sky to predict rain, communities built around rivers,
          and energy came only from what nature freely offered. As time passed, humanity advanced, but in our race
          for progress, we began to forget the balance that once connected us to the Earth. Fields grew more
          mechanical, cities more polluted, and the gap between people and nature widened.
        </>
      ),
      (
        <>
          Greecon was born to restore that balance — to reconnect technology with the wisdom of nature. We envisioned
          a world where innovation serves sustainability, not the other way around. Today, Greecon brings together
          renewable energy, smart agriculture, and water management into one intelligent ecosystem powered by IoT and
          SCADA technologies. Through automation, real-time monitoring, and data-driven insight, we help communities,
          farmers, and businesses thrive while preserving the planet&rsquo;s resources.
        </>
      ),
      (
        <>
          Our mission is simple yet powerful: to turn sustainability into a system — one that&rsquo;s smart,
          accessible, and beneficial for all. Greecon is more than a company; it&rsquo;s a movement to rebuild harmony
          between progress and the planet.
        </>
      ),
    ],
    cards: {
      energy: { title: "Energy", text: "We create renewable energy systems that combine solar, hybrid, and agrivoltaic solutions. Every system is connected, monitored, and optimized through real-time data — turning clean energy into smart energy." },
      agriculture: { title: "Agriculture", text: "Our smart agriculture systems use IoT sensors to monitor soil, water, and weather conditions. Farmers get clear insights that help reduce waste, improve yields, and save resources — building a new generation of connected, efficient farms." },
      water: { title: "Water", text: "Greecon designs automated systems for wastewater treatment and water reuse. Our technology helps cities and industries recycle water and reduce their environmental footprint." },
    },
    platform: {
      heading: "Platform",
      body: (
        <>
            At <strong>the core</strong> of everything we build is the Greecon Platform — a unified SCADA-based
            system that connects all devices, sensors, and data into one intelligent dashboard. It helps our
            partners monitor, automate, and optimize their operations in real time.
          </>
      ),
      open: "Open the Platform →",
      seeTechnology: "See the technology & process →"
    },
    impact: { heading: "Impact", text: "At Greecon, we measure success through real, tangible impact — not just numbers. Our systems help reduce carbon emissions, recycle water, and increase agricultural productivity while strengthening local economies. Every project contributes to the creation of cleaner cities, smarter farms, and more sustainable industries. By combining automation, IoT, and data intelligence, we empower our partners to achieve measurable environmental and financial results. The impact of Greecon technology goes beyond efficiency — it’s about building resilience, responsibility, and regeneration for generations to come." },
    partnerships: { heading: "Partnerships", text: "We believe collaboration drives innovation. Greecon works alongside leaders in renewable energy, telecommunications, IoT, and sustainability to co-create solutions that bring global expertise to local challenges. Through these partnerships, we develop scalable projects that accelerate Albania’s and the region’s transition toward a circular and green economy. Whether it’s integrating renewable systems, optimizing agriculture, or improving water infrastructure, our network of partners helps us deliver smarter, faster, and more sustainable results for the future." },
    future: { heading: "The Future Is Integrated", text: "Our vision is clear — a world where every system, natural or digital, works in harmony. Greecon stands at the intersection of technology and ecology, creating platforms that unite data, automation, and sustainability into one intelligent framework. We see integration as the foundation of progress: energy that powers food production, water that sustains life, and technology that connects it all. By merging these systems, we transform sustainability from an idea into a living reality — one that supports both people and the planet." }
  },

  technology: {
    title: "Technology & Process",
    intro: "At Greecon, we design technology that works with nature, not against it. Our systems are built on three pillars — integration, automation, and intelligence — combining hardware, data, and human insight to create sustainable impact across energy, agriculture, and water.",
    open: "Open the Platform →",
    steps: [
      { title: "Deploy Smart Systems", body: "Everything begins on the ground. We design and install renewable energy, smart agriculture, and water management systems tailored to local conditions. Each system is modular, efficient, and ready to communicate — from solar panels to irrigation sensors and water treatment units. Our approach ensures flexibility and scalability, allowing projects to grow as needs evolve." },
      { title: "Connect Everything Through IoT", body: "Once deployed, each component is equipped with sensors and IoT devices that continuously gather real-world data. These devices form the nervous system of Greecon — transmitting information on energy output, soil quality, water levels, and system performance in real time. By connecting every part of the infrastructure, we create a living network of intelligent systems that speak the same digital language." },
      { title: "Collect and Analyze Live Data", body: "Data is the foundation of sustainable efficiency. Our SCADA-based platform aggregates and visualizes all sensor data in one central dashboard. Users can monitor operations, detect inefficiencies, and make faster, smarter decisions. Through predictive analytics, we identify trends before they become problems — optimizing performance while reducing costs and resource use." },
      { title: "Automate and Optimize", body: "The true power of Greecon lies in automation. Our platform uses advanced control logic to adjust systems dynamically — from balancing energy flow to fine-tuning irrigation or water treatment cycles. Each process is designed to self-correct and adapt, ensuring maximum efficiency and minimum environmental impact.", emphasis: "The result: systems that not only work — but think." },
      { title: "Scale and Sustain", body: "Once a system proves effective, scaling is simple. Greecon's architecture is built for interoperability — new modules, sites, or regions can be added seamlessly. We support continuous evolution through updates, remote monitoring, and on-site collaboration with local experts. Every new connection strengthens the ecosystem, moving us closer to a self-sustaining green network across Albania and beyond." },
      { title: "The Technology Behind It All", body: "At the core of Greecon is our unified SCADA platform, an intelligent layer that integrates data, automation, and analytics. It enables real-time monitoring, predictive maintenance, and cloud-based optimization — all tailored to each client's environment. The platform is built to grow with global sustainability standards, supporting everything from renewable energy tracking to precision farming and wastewater analytics." },
    ],
    philosophy: { title: "Our Philosophy", lines: ["We believe sustainability is not just about reducing harm — it's about creating intelligent systems that restore balance.", "Every decision at Greecon is guided by one principle: integration leads to harmony.", "By merging technology and ecology, we transform sustainability from a goal into a process — efficient, intelligent, and alive."] },
    poweredBy: "Powered by GAIA Tech →"
  },

  energy: {
    title: "Energy",
    subtitle: "Powering the Future with Natural Logic",
    intro: "We create renewable energy systems that combine solar, hybrid, and agrivoltaic solutions. Every system is connected, monitored, and optimized through real-time data — turning clean energy into smart energy.",
    sections: [
      {
        title: "Renewable Energy Systems",
        body: (
          <>          <p>
            Greecon designs and delivers solar photovoltaic systems ranging from 5 kWp to +5 MW, built with
            high-efficiency panels and EU-standard inverters. Our solutions are engineered for durability, safety,
            and long-term performance. Each installation is optimized for maximum yield based on location,
            consumption patterns, and operational goals. We also develop agrivoltaic systems, placing solar panels
            above crops to produce clean electricity while protecting agricultural productivity.
          </p>
          <p className="emphasis">Energy generation and farming coexist — intelligently.</p>
        
          </>
        )
      },
      {
        title: "Intelligent Energy Storage",
        body: (
          <>          <p>
            Energy must not only be generated — it must be managed. Greecon integrates LiFePO4 battery storage
            systems, known for long lifespan, safety, and environmental responsibility.
          </p>
          <p>These storage systems ensure:</p>
          <ul>
            <li>Stable power supply</li>
            <li>Peak shaving and load balancing</li>
            <li>Reduced dependency on unstable grids</li>
            <li>Greater energy autonomy</li>
          </ul>
          <p className="emphasis">Energy becomes reliable, controlled, and optimized.</p>
        
          </>
        )
      },
      {
        title: "Smart Energy Management",
        body: (
          <>          <p>
            At the core of every installation is the Greecon Platform — a control system that connects solar panels,
            batteries, pumps, and infrastructure into one unified digital environment.
          </p>
          <p>The platform provides:</p>
          <ul>
            <li>Real-time monitoring of production and consumption</li>
            <li>Battery status and forecasting</li>
            <li>Automated energy flow optimization</li>
            <li>Performance analytics and reporting</li>
            <li>ROI and sustainability tracking</li>
          </ul>
          <p className="emphasis">
            Energy is no longer static. It becomes dynamic — continuously adjusting to demand, weather, and
            operational conditions.
          </p>
        
          </>
        )
      },
      {
        title: "Automation & Optimization",
        body: (
          <>          <p>
            Greecon systems operate autonomously. Through intelligent control logic, the platform balances generation
            and usage, adjusts energy flow between systems, and supports industrial automation processes. This
            reduces operational costs, improves system lifespan, and ensures efficient resource use.
          </p>
          <p className="emphasis">The system does not just monitor — it acts.</p>
        
          </>
        )
      },
      {
        title: "Designed for Sustainability",
        body: (
          <>          <p>
            Our renewable energy division supports eco-certified components, high-efficiency technologies, and
            resource-optimized infrastructure.
          </p>
          <p>We guide clients toward cleaner operations through:</p>
          <ul>
            <li>Reduced emissions</li>
            <li>Improved energy independence</li>
            <li>Lower operating costs</li>
            <li>Long-term environmental impact tracking</li>
          </ul>
          <p className="emphasis">Energy becomes part of a regenerative ecosystem — not just a utility.</p>
        
          </>
        )
      },
    ],
    philosophy: { title: "The Greecon Energy Philosophy", lines: ["Energy should not be wasteful. It should not be disconnected. It should not be unpredictable. Energy should be intelligent.", "Greecon integrates renewable generation, storage, automation, and analytics into one seamless system — reconnecting modern infrastructure with the logic of nature.", "We do not simply install solar panels. We design energy ecosystems."] }
  },

  agriculture: {
    title: "Agriculture",
    subtitle: "Intelligence Rooted in the Earth",
    intro: "Our smart agriculture systems use IoT sensors to monitor soil, water, and weather conditions. Farmers get clear insights that help reduce waste, improve yields, and save resources — building a new generation of connected, efficient farms.",
    sections: [
      {
        title: "Smart Monitoring Systems",
        body: (
          <>          <p>Greecon deploys advanced IoT sensors that measure:</p>
          <ul>
            <li>Soil moisture</li>
            <li>Soil temperature</li>
            <li>EC and pH levels</li>
            <li>Light intensity</li>
            <li>Water levels</li>
            <li>Climate conditions</li>
          </ul>
          <p>Every variable is tracked continuously, creating a live digital profile of the land.</p>
          <p className="emphasis">The result is precision — not guesswork.</p>
        
          </>
        )
      },
      {
        title: "Smart Irrigation",
        body: (
          <>          <p>
            Water is delivered based on actual plant needs and real-time environmental data. Our intelligent
            irrigation systems combine soil data with weather forecasting to optimize watering cycles. This reduces
            water usage, lowers operational costs, and increases crop yield.
          </p>
          <p className="emphasis">Every drop becomes measurable. Every cycle becomes intentional.</p>
        
          </>
        )
      },
      {
        title: "Smart Greenhouses",
        body: (
          <>          <p>Greecon integrates automated greenhouse control systems including:</p>
          <ul>
            <li>Ventilation management</li>
            <li>Temperature and humidity control</li>
            <li>CO₂ optimization</li>
            <li>Intelligent lighting systems</li>
          </ul>
          <p>
            Greenhouses evolve from static structures into responsive environments that adapt continuously to plant
            requirements.
          </p>
          <p className="emphasis">Production becomes predictable. Conditions become stable. Efficiency increases.</p>
        
          </>
        )
      },
      {
        title: "Automated Fertigation",
        body: (
          <>          <p>Nutrient delivery is automated through fertigation systems that respond directly to soil data. This ensures:</p>
          <ul>
            <li>Reduced fertilizer waste</li>
            <li>Improved plant health</li>
            <li>Balanced soil conditions</li>
            <li>Higher agricultural productivity</li>
          </ul>
          <p className="emphasis">Nutrition becomes precise, not excessive.</p>
        
          </>
        )
      },
      {
        title: "Digital Farm Mapping",
        body: (
          <>          <p>The Greecon Platform enables digital mapping of fields, crops, and operational zones. Farmers and operators can:</p>
          <ul>
            <li>Track agricultural activity</li>
            <li>Monitor performance across zones</li>
            <li>Analyze production data</li>
            <li>Optimize resource allocation</li>
          </ul>
          <p className="emphasis">The entire farm becomes visible — in real time.</p>
        
          </>
        )
      },
      {
        title: "Integrated Intelligence",
        body: (
          <>          <p>
            At the center of the system stands the <strong>Greecon Platform</strong>. All sensors, irrigation
            systems, greenhouse controls, and environmental data connect into one unified dashboard. The platform
            analyzes trends, predicts needs, and automates decisions.
          </p>
          <p className="emphasis">Agriculture becomes proactive — not reactive.</p>
        
          </>
        )
      },
      {
        title: "Designed for Sustainable Growth",
        body: (
          <>          <p>Greecon agriculture solutions are built to:</p>
          <ul>
            <li>Reduce water consumption</li>
            <li>Lower energy usage</li>
            <li>Increase yield per hectare</li>
            <li>Minimize environmental impact</li>
            <li>Improve long-term soil health</li>
          </ul>
          <p className="emphasis">Sustainability becomes operational — not theoretical.</p>
        
          </>
        )
      },
    ],
    philosophy: { title: "The Greecon Agriculture Philosophy", lines: ["The land does not need more pressure.", "It needs more intelligence.", "Greecon integrates data, automation, and ecological logic into one connected agricultural ecosystem.", "We do not modernize farming for complexity. We modernize it for balance."] }
  },

  water: {
    title: "Water",
    subtitle: "The Source of Life, Managed Intelligently",
    intro: "Greecon designs automated systems for wastewater treatment and water reuse. Our technology helps cities and industries recycle water and reduce their environmental footprint.",
    sections: [
      {
        title: "Clean Water Systems",
        body: (
          <>          <p>Greecon develops integrated systems for:</p>
          <ul>
            <li>Tank level monitoring</li>
            <li>Pump control</li>
            <li>Pressure management</li>
            <li>Water-use tracking</li>
          </ul>
          <p>
            Every component operates within a connected digital framework, ensuring stability, efficiency, and
            continuous performance.
          </p>
          <p className="emphasis">Water becomes visible. Flow becomes controlled. Waste becomes minimized.</p>
        
          </>
        )
      },
      {
        title: "Wastewater Treatment",
        body: (
          <>          <p>
            Wastewater is no longer a liability — it becomes a resource. Greecon installs compact biological
            treatment units combined with advanced filtration and UV sterilization.
          </p>
          <p>Treated water can be safely reused for:</p>
          <ul>
            <li>Irrigation</li>
            <li>Technical applications</li>
            <li>Non-potable operational needs</li>
          </ul>
          <p className="emphasis">This reduces environmental impact and significantly lowers freshwater consumption.</p>
        
          </>
        )
      },
      {
        title: "Water Recycling Systems",
        body: (
          <>          <p>
            Our recycling systems reduce total water usage by 20–50% through automated natural and mechanical
            filtration processes. Water cycles are managed digitally, ensuring efficient reuse without compromising
            safety or quality.
          </p>
          <p className="emphasis">Sustainability becomes systemic — not occasional.</p>
        
          </>
        )
      },
      {
        title: "Real-Time Monitoring & Automation",
        body: (
          <>          <p>All water infrastructure connects to the Greecon Platform, which enables:</p>
          <ul>
            <li>Real-time water level visibility</li>
            <li>Water quality measurement</li>
            <li>Leak detection</li>
            <li>Automated pumping cycles</li>
            <li>Remote system management</li>
          </ul>
          <p>The platform continuously analyzes behavior and adjusts operations automatically.</p>
          <p className="emphasis">Water systems no longer react late. They respond instantly.</p>
        
          </>
        )
      },
      {
        title: "Intelligent Resource Optimization",
        body: (
          <>          <p>Greecon integrates eco-friendly technologies such as:</p>
          <ul>
            <li>Chemical-free UV sterilization</li>
            <li>Biological filtration</li>
            <li>High-efficiency pumps</li>
            <li>Resource-optimized infrastructure</li>
          </ul>
          <p>Every installation is designed to reduce operational costs while protecting natural ecosystems.</p>
          <p className="emphasis">Efficiency and responsibility operate together.</p>
        
          </>
        )
      },
      {
        title: "Built for Circular Water Use",
        body: (
          <>          <p>
            The goal is not only management — it is circularity. By combining monitoring, automation, and reuse
            systems, Greecon helps businesses, farms, and municipalities transition toward closed-loop water cycles.
          </p>
          <p className="emphasis">Water becomes renewable within the system itself.</p>
        
          </>
        )
      },
    ],
    philosophy: { title: "The Greecon Water Philosophy", lines: ["Water is not a commodity. It is continuity.", "Greecon integrates engineering, automation, and ecological logic into intelligent water ecosystems.", "We do not just move water. We design systems that respect it."] }
  },

  gaia: {
    lede: "GAIA Tech is the proprietary intelligence inside the Greecon Platform. It is the core system that turns connected infrastructure into one coordinated ecosystem, so energy, water, and agriculture can operate together instead of as separate systems.",
    paragraphs: [
      (
        <>
          <strong>Built on a safety-first control philosophy,</strong> GAIA Tech continuously senses real-world
          conditions, validates data quality, models the state of the system, and executes disciplined automation
          through a hierarchical rules engine. Every action follows clear priorities, where protection and stability
          come before optimization.
        </>
      ),
      (
        <>
          GAIA Tech connects equipment and sensors through a <strong>unified integration layer</strong>, translating
          different devices and protocols into one internal language. This makes the platform resilient and
          adaptable, because the system logic remains consistent even when hardware vendors or site configurations
          change.
        </>
      ),
      (
        <>
          GAIA Tech runs as a <strong>hybrid edge-and-cloud architecture.</strong> The edge layer enables local
          autonomy, real-time control, and offline operation when connectivity is limited, while the cloud layer
          supports long-term analytics, multi-site coordination, reporting, and continuous improvement of system
          performance.
        </>
      ),
      (
        <>
          <strong>Across energy,</strong> GAIA Tech helps monitor production and consumption, manage storage
          behavior, and reduce operational waste through smarter scheduling and prioritization. <strong>Across
          water,</strong> it supports automated pumping logic, tank and pressure control, leak detection signals,
          and efficiency tracking. <strong>Across agriculture,</strong> it enables sensor-driven irrigation
          decisions, climate-aware scheduling, and resource-aware automation that protects productivity without
          harming the environment.
        </>
      ),
      (
        <>
          GAIA Tech is designed to <strong>be simple on the surface and powerful underneath.</strong> Users see clear
          status, clean dashboards, and understandable actions, while the underlying system maintains auditability,
          control integrity, and reliable performance through continuous feedback loops.
        </>
      ),
      (
        <>
          This is the engine that makes <strong>Greecon scalable</strong>. It brings order to complexity, translates
          environmental reality into operational decisions, and helps communities and businesses run cleaner, more
          efficient systems with measurable outcomes.
        </>
      ),
    ]
  },

  terms: (ln) => ({
    title: "Terms of Service",
    updated: "Last updated: October 2026",
    intro: [
      (
        <>
          These Terms of Service (&ldquo;Terms&rdquo;) govern access to and use of the website published at
          greecon.earth and its subdomains (the &ldquo;Site&rdquo;), operated by <strong>Greecon Sh.p.k.</strong>{" "}
          (NUIS/NIPT <strong>M61525505A</strong>), a company registered with the National Business Center of
          Albania, with its registered office in Shijak, Durrës County, Albania (&ldquo;Greecon,&rdquo;
          &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;). By accessing or using the Site, you agree to be
          bound by these Terms. If you do not agree, please do not use the Site.
        </>
      ),
    ],
    sections: [
      {
        title: "1. About the Site",
        body: (
          <>
        <p>
          The Site describes Greecon&rsquo;s renewable energy, smart agriculture, water management, and GAIA Tech
          platform offerings, and provides a way to contact Greecon about potential collaboration, partnership, or
          project opportunities. The Site is informational: nothing on it constitutes a binding offer, quotation, or
          contract. Project scope, pricing, specifications, and timelines are confirmed only through a signed
          agreement between Greecon and the client.
        </p>
          </>
        )
      },
      {
        title: "2. Eligibility and Acceptable Use",
        body: (
          <>
        <p>
          You may use the Site only for lawful purposes and in a way that does not infringe the rights of, or
          restrict or inhibit the use and enjoyment of, the Site by any third party. You agree not to:
        </p>
        <ul>
          <li>Attempt to gain unauthorized access to the Site, its underlying systems, or related networks;</li>
          <li>Interfere with or disrupt the Site&rsquo;s operation, including through excessive automated requests;</li>
          <li>Submit false, misleading, or fraudulent information through the Site&rsquo;s contact channels;</li>
          <li>Reproduce, duplicate, copy, or resell any part of the Site without our prior written consent.</li>
        </ul>
          </>
        )
      },
      {
        title: "3. Intellectual Property",
        body: (
          <>
        <p>
          The Site, including its text, graphics, logos, icons, the GAIA Tech mark, and underlying design and
          software, is owned by Greecon or its licensors and is protected by Albanian and international
          intellectual property law. Except as necessary to view the Site in a standard web browser, no part of it
          may be reproduced, distributed, modified, or used to create derivative works without our prior written
          permission.
        </p>
          </>
        )
      },
      {
        title: "4. Communications",
        body: (
          <>
        <p>
          If you contact us through the Site, we will use the details you provide to respond to your inquiry. See our{" "}
          {ln("privacy", "Privacy Notice")} for details on how we handle personal data.
        </p>
          </>
        )
      },
      {
        title: "5. Third-Party Links",
        body: (
          <>
        <p>
          The Site may link to third-party websites, including our social media profiles, that we do not control.
          We are not responsible for the content, accuracy, or practices of any linked third-party site, and
          including a link does not imply our endorsement of it.
        </p>
          </>
        )
      },
      {
        title: "6. Disclaimer of Warranties",
        body: (
          <>
        <p>
          The Site and its content are provided &ldquo;as is&rdquo; and &ldquo;as available,&rdquo; without
          warranties of any kind, whether express or implied, including warranties of merchantability, fitness for a
          particular purpose, or non-infringement. We do not warrant that the Site will be uninterrupted, timely,
          secure, or error-free, or that any defects will be corrected.
        </p>
          </>
        )
      },
      {
        title: "7. Limitation of Liability",
        body: (
          <>
        <p>
          To the fullest extent permitted by applicable law, Greecon shall not be liable for any indirect,
          incidental, special, consequential, or punitive damages, or any loss of profits, revenue, data, or
          goodwill, arising out of or in connection with your access to or use of, or inability to access or use,
          the Site. Nothing in these Terms limits any liability that cannot be limited or excluded under applicable
          Albanian law.
        </p>
          </>
        )
      },
      {
        title: "8. Governing Law and Jurisdiction",
        body: (
          <>
        <p>
          These Terms are governed by the laws of the Republic of Albania, without regard to its conflict-of-law
          principles. Any dispute arising out of or relating to these Terms or the Site shall be subject to the
          exclusive jurisdiction of the competent courts of the Republic of Albania, unless mandatory
          consumer-protection law requires otherwise.
        </p>
          </>
        )
      },
      {
        title: "9. Changes to These Terms",
        body: (
          <>
        <p>
          We may update these Terms from time to time to reflect changes to the Site or applicable law. The
          &ldquo;Last updated&rdquo; date above indicates when these Terms were last revised. Continued use of the
          Site after changes take effect constitutes acceptance of the revised Terms.
        </p>
          </>
        )
      },
      {
        title: "10. Contact",
        body: (
          <>
        <p>
          Questions about these Terms can be sent to{" "}
          <a href="mailto:info@greecon.earth">info@greecon.earth</a> or by post to Greecon Sh.p.k., Durana Tech
          Park, Rruga Ahmet Zogu, Xhafzotaj, Shijak, Durrës 2013, Albania.
        </p>
          </>
        )
      },
    ]
  }),

  privacy: (ln) => ({
    title: "Privacy Notice",
    updated: "Last updated: October 2026",
    intro: [
      (
        <>
          This Privacy Notice explains how <strong>Greecon Sh.p.k.</strong> (NUIS/NIPT{" "}
          <strong>M61525505A</strong>) (&ldquo;Greecon,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or
          &ldquo;our&rdquo;), a company registered with the National Business Center of Albania with its
          registered office in Shijak, Durrës County, Albania, collects and uses personal data when you visit
          greecon.earth or the Greecon Blog at blog.greecon.earth (together, the &ldquo;Site&rdquo;) or contact us
          through it. Greecon is the data controller for the
          personal data described below.
        </>
      ),
      (
        <>
          We handle personal data in line with Albania&rsquo;s Law No. 124/2024 &ldquo;On the Protection of Personal
          Data,&rdquo; which is aligned with the EU General Data Protection Regulation (GDPR), and we apply the same
          standard to all visitors regardless of location.
        </>
      ),
    ],
    sections: [
      {
        title: "1. What Data We Collect",
        body: (
          <>
        <p>We collect only what is necessary to run the Site and respond to you:</p>
        <ul>
          <li>
            <strong>Contact data</strong> you provide directly &mdash; such as your name, email
            address, and the content of any message &mdash; when you use a contact channel or email address on the
            Site.
          </li>
          <li>
            <strong>Technical data</strong> collected automatically by our hosting providers to operate and secure
            the Site, such as IP address, browser type, device information, and access timestamps, typically
            retained only in standard server and security logs.
          </li>
        </ul>
        <p>
          We do not collect sensitive categories of data (such as health, financial, or biometric information)
          through the Site, and we ask that you not include such information in any message you send us.
        </p>
          </>
        )
      },
      {
        title: "2. Cookies and Similar Technologies",
        body: (
          <>
        <p>
          The Site does not use advertising or cross-site tracking cookies. It may rely on strictly necessary,
          session-level technical mechanisms needed to load pages and keep the Site secure; these do not identify
          you personally. If this changes &mdash; for example, if we add analytics in the future &mdash; we will
          update this notice and request consent where required.
        </p>
          </>
        )
      },
      {
        title: "3. How We Use Your Data and Our Legal Basis",
        body: (
          <>
        <ul>
          <li><strong>To respond to inquiries</strong> you send us, based on our legitimate interest in communicating with prospective partners, clients, and investors, or to take steps at your request before entering into a contract.</li>
          <li><strong>To maintain and secure the Site</strong>, based on our legitimate interest in keeping our systems reliable and protected from misuse.</li>
          <li><strong>To comply with legal obligations</strong>, such as responding to a lawful request from a competent authority.</li>
        </ul>
          </>
        )
      },
      {
        title: "4. Who We Share Data With",
        body: (
          <>
        <p>
          We do not sell personal data. We share it only with service providers who process it on our behalf and
          under instruction &mdash; for example, the hosting and infrastructure providers that serve the Site
          (currently GitHub Pages and, where applicable, Railway) and the email provider we use to receive and
          respond to messages &mdash; and, where legally required, with public authorities.
        </p>
          </>
        )
      },
      {
        title: "5. International Transfers",
        body: (
          <>
        <p>
          Because our service providers may process data outside Albania, including within the European Economic
          Area, your data may be transferred internationally. Where this happens, we rely on providers that apply
          appropriate safeguards, such as standard contractual clauses or an equivalent legal basis for the
          transfer.
        </p>
          </>
        )
      },
      {
        title: "6. Data Retention",
        body: (
          <>
        <p>
          We retain contact data for as long as needed to respond to your inquiry, maintain our
          business relationship, or until you ask us to delete it, whichever comes first, subject to any longer
          retention period required by law. Standard technical and security logs are
          typically retained for a limited period by our hosting providers and then rotated out automatically.
        </p>
          </>
        )
      },
      {
        title: "7. Your Rights",
        body: (
          <>
        <p>Subject to applicable law, you have the right to:</p>
        <ul>
          <li>Access the personal data we hold about you;</li>
          <li>Request correction of inaccurate or incomplete data;</li>
          <li>Request erasure of your data;</li>
          <li>Restrict or object to certain processing;</li>
          <li>Request a portable copy of data you provided to us;</li>
          <li>Withdraw consent at any time, without affecting processing carried out before the withdrawal; and</li>
          <li>Lodge a complaint with a supervisory authority.</li>
        </ul>
        <p>
          To exercise any of these rights, email <a href="mailto:privacy@greecon.earth">privacy@greecon.earth</a>.
          In Albania, you may also lodge a complaint with the Office of the Information and Data Protection
          Commissioner (IDP) at{" "}
          <a href="https://idp.al" target="_blank" rel="noreferrer">idp.al</a>.
        </p>
          </>
        )
      },
      {
        title: "8. Children’s Privacy",
        body: (
          <>
        <p>
          The Site is directed at businesses, municipalities, and investors, and is not intended for children. We do
          not knowingly collect personal data from children.
        </p>
          </>
        )
      },
      {
        title: "9. Security",
        body: (
          <>
        <p>
          We apply reasonable technical and organizational measures to protect personal data against unauthorized
          access, alteration, disclosure, or destruction. No method of transmission or storage is completely secure,
          and we cannot guarantee absolute security.
        </p>
          </>
        )
      },
      {
        title: "10. Changes to This Notice",
        body: (
          <>
        <p>
          We may update this Privacy Notice from time to time to reflect changes in our practices or applicable
          law. The &ldquo;Last updated&rdquo; date above indicates when it was last revised.
        </p>
          </>
        )
      },
      {
        title: "11. Contact",
        body: (
          <>
        <p>
          For any question about this notice or how we handle your data, contact{" "}
          <a href="mailto:privacy@greecon.earth">privacy@greecon.earth</a> or Greecon Sh.p.k., Durana Tech Park,
          Rruga Ahmet Zogu, Xhafzotaj, Shijak, Durrës 2013, Albania.
        </p>
          </>
        )
      },
    ]
  }),

};
