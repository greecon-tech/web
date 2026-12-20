import type { Dictionary } from "../types";

/*
 * Albanian sales pages: home solar, business solar, hotel wastewater. Plain facts only:
 * - Greecon's own claims come from the existing site (5 kWp to over 5 MW, LiFePO4, compact biological treatment + filtration + UV).
 * - Legal facts: Ligji 24/2023 (vetëprodhues deri në 500 kW, matës dypalësh me shpenzimet e prodhuesit),
 *   Ligji 9115/2003 për trajtimin mjedisor të ujërave të ndotura, Akti Normativ nr. 8, datë 28.12.2023.
 * - No prices, savings percentages or payback years: those depend on each site and go in the written offer.
 */

const SRC = {
  law24: "https://www.ere.gov.al/images/files/2023/06/06/ligj_nr._24_dt._23.3.2023.pdf",
  kpmg: "https://kpmg.com/al/en/home/insights/2023/05/new-law-on--promotion-of-the-use-of-energy-from-renewable-source.html",
  pvgis: "https://re.jrc.ec.europa.eu/pvg_tools/en/",
  law9115: "https://akm.gov.al/wp-content/uploads/2024/02/Ligj-9115.2003-Per-trajtimin-mjedisor-te-ujerave-te-ndotura.pdf",
  an8: "https://leap.unep.org/en/countries/al/national-legislation/normative-act-no-8-dated-28-december-2023-taking-urgent-measures"
};

export const salesSq: Pick<Dictionary, "sales" | "solutions" | "homeFaq"> = {
  sales: {
    quoteHeading: "Kërkoni një ofertë",
    quoteText:
      "Na shkruani ose na telefononi. Me faturat dhe disa foto të vendit, inxhinierët tanë përgatisin një propozim teknik me prodhimin ose kapacitetin e pritshëm dhe koston e plotë.",
    quoteButton: "Kërkoni ofertë me email →",
    callButton: "Telefononi",
    faqHeading: "Pyetje të shpeshta",
    solutionsHeading: "Zgjidhje për ju",
    solutionsIntro: "Zgjidhni çfarë ju duhet. Çdo faqe shpjegon si punon sistemi, çfarë përfshin dhe si kërkohet oferta.",
    quoteBodyIntro: "Përshëndetje Greecon, dëshiroj një ofertë. Të dhënat e mia:",
    sourcesHeading: "Burime"
  },

  homeFaq: [
    {
      q: "Çfarë bën Greecon?",
      a: "Greecon projekton dhe instalon sisteme me panele diellore për shtëpi dhe biznese, impiante trajtimi të ujërave të ndotura dhe sisteme uji, si dhe bujqësi inteligjente me sensorë IoT. Çdo sistem lidhet me Platformën Greecon, ku monitorohet dhe automatizohet në kohë reale."
    },
    {
      q: "Ku ndodhet Greecon dhe ku punon?",
      a: "Greecon Sh.p.k. ka zyrën në Durana Tech Park, Xhafzotaj, Shijak (Durrës). Punojmë me familje, biznese, hotele, ferma dhe bashki në Shqipëri. Na kontaktoni me vendndodhjen e projektit dhe ju tregojmë hapat e mëtejshëm."
    },
    {
      q: "Si kërkoj një ofertë?",
      a: "Na shkruani në info@greecon.earth ose na telefononi. Për panele diellore dërgoni faturat e energjisë të 12 muajve të fundit dhe foto të çatisë; për trajtimin e ujit, numrin e shtretërve ose prurjen ditore dhe ku shkarkohet uji sot. Ju kthejmë një propozim teknik me kosto të plotë."
    },
    {
      q: "Çfarë është Platforma Greecon?",
      a: "Është sistemi ynë i monitorimit dhe kontrollit, i bazuar në SCADA dhe IoT. Lidh panelet diellore, bateritë, pompat, sensorët dhe impiantet e ujit në një panel të vetëm, që shfaq prodhimin, konsumin dhe alarmet në kohë reale dhe automatizon funksionimin."
    }
  ],

  solutions: {
    solarHomes: {
      eyebrow: "Energji diellore për familje",
      title: "Instalim panele diellore për shtëpi",
      answer:
        "Greecon projekton dhe instalon sisteme fotovoltaike për shtëpi, të lidhura me rrjetin ose hibride me bateri LiFePO4. Sistemin e përmasojmë sipas konsumit tuaj vjetor, çatisë dhe hijeve, dhe e lidhim me Platformën Greecon, që të shihni çdo ditë sa prodhoni, sa konsumoni dhe sa energji kaloni në rrjet.",
      highlights: [
        "Projekt sipas faturave tuaja të 12 muajve të fundit, jo me paketa të gatshme",
        "Sistem i lidhur me rrjetin, ose hibrid me bateri LiFePO4 për ndërprerjet e energjisë",
        "Si vetëprodhues sipas Ligjit 24/2023, energjinë e tepërt mund ta injektoni në rrjet",
        "Monitorim i prodhimit, konsumit dhe baterive nga telefoni, në Platformën Greecon"
      ],
      sections: [
        {
          title: "Çfarë përfshin sistemi",
          body: (
            <>
              <ul>
                <li>Panele fotovoltaike me efikasitet të lartë dhe strukturë montimi e përshtatur për çatinë tuaj (tjegulla, pllakë betoni ose llamarinë)</li>
                <li>Inverter me standard BE-je: rrjeti (on-grid) ose hibrid, që pranon bateri tani ose më vonë</li>
                <li>Bateri LiFePO4 (opsionale), kimia litium-hekur-fosfat, e njohur për siguri termike dhe jetëgjatësi</li>
                <li>Mbrojtje elektrike: siguresa DC/AC, mbrojtje nga mbitensionet dhe tokëzim</li>
                <li>Lidhje me Platformën Greecon për monitorim në kohë reale</li>
              </ul>
              <p className="emphasis">Çdo komponent zgjidhet pas vlerësimit të vendit, jo nga një katalog i njëjtë për të gjithë.</p>
            </>
          )
        },
        {
          title: "Si e përmasojmë sistemin",
          body: (
            <>
              <p>
                Fuqia e sistemit (kWp) llogaritet nga tre të dhëna: konsumi vjetor në kWh që del nga faturat, sipërfaqja e
                lirë dhe orientimi i çatisë, dhe hijet nga ndërtesat apo pemët përreth. Prodhimin e pritshëm e simulojmë me të
                dhënat e rrezatimit diellor për adresën tuaj, për shembull me mjetin PVGIS të Komisionit Europian.
              </p>
              <p>
                Nëse pjesa më e madhe e konsumit ndodh në mbrëmje, ose zona ka ndërprerje të shpeshta, ju propozojmë sistem
                hibrid me bateri. Përndryshe, një sistem i lidhur me rrjetin është zgjidhja më e thjeshtë.
              </p>
            </>
          )
        },
        {
          title: "Vetëprodhues energjie sipas ligjit",
          body: (
            <p>
              Ligji nr. 24/2023 «Për nxitjen e përdorimit të energjisë nga burimet e rinovueshme» u lejon familjeve dhe
              bizneseve të vogla e të mesme të bëhen vetëprodhues me kapacitet të instaluar deri në 500 kW. Vetëprodhuesi
              instalon me shpenzimet e veta një matës dypalësh, që mat energjinë e marrë dhe atë të dhënë në rrjet. Kushtet
              e sakta të kompensimit përcaktohen nga rregullat e ERE-s dhe kontrata me furnizuesin.
            </p>
          )
        }
      ],
      stepsHeading: "Si punojmë",
      steps: [
        { title: "Na dërgoni të dhënat", body: "Faturat e energjisë të 12 muajve të fundit, adresën dhe disa foto të çatisë." },
        { title: "Vlerësim teknik", body: "Kontrollojmë çatinë, hijet, panelin elektrik dhe ku vendoset inverteri." },
        { title: "Projekt dhe ofertë", body: "Ju dërgojmë fuqinë e propozuar, prodhimin e simuluar, listën e pajisjeve dhe koston e plotë." },
        { title: "Instalim dhe lidhje", body: "Montojmë sistemin, e testojmë dhe përgatisim dokumentacionin teknik për lidhjen me rrjetin." },
        { title: "Monitorim", body: "Sistemi lidhet me Platformën Greecon dhe e ndiqni nga telefoni ose kompjuteri." }
      ],
      faq: [
        {
          q: "Sa kushton një sistem me panele diellore për shtëpi?",
          a: "Kostoja varet nga fuqia në kWp, lloji i inverterit, nëse shtohen bateri dhe nga struktura e çatisë. Prandaj nuk publikojmë çmim fiks. Me faturat e 12 muajve të fundit dhe foto të çatisë ju dërgojmë ofertë të detajuar, me prodhimin e simuluar dhe koston e plotë të instalimit."
        },
        {
          q: "Sa kW panele diellore më duhen për shtëpinë?",
          a: "Madhësia llogaritet nga konsumi vjetor në kWh që shihet në faturat tuaja, nga hapësira e lirë dhe orientimi i çatisë dhe nga hijet. Prodhimin e simulojmë me të dhëna rrezatimi për adresën tuaj, që sistemi të mos jetë as më i vogël, as më i madh se nevoja."
        },
        {
          q: "A mund ta kaloj në rrjet energjinë që nuk e konsumoj?",
          a: "Po. Ligji 24/2023 u lejon familjeve dhe bizneseve të vogla e të mesme të jenë vetëprodhues deri në 500 kW, me një matës dypalësh që e paguan vetë prodhuesi. Energjia e tepërt injektohet në rrjet, dhe mënyra e kompensimit përcaktohet nga rregullat e ERE-s dhe kontrata me furnizuesin."
        },
        {
          q: "A më duhen bateri?",
          a: "Jo domosdoshmërisht. Një sistem i lidhur me rrjetin punon pa bateri. Bateritë LiFePO4 ia vlejnë kur keni ndërprerje të shpeshta, kur konsumi kryesor është në mbrëmje ose kur doni më shumë pavarësi. Me inverter hibrid, bateritë mund të shtohen edhe më vonë."
        },
        {
          q: "Si e ndjek sa prodhojnë panelet?",
          a: "Çdo sistem Greecon lidhet me Platformën Greecon. Aty shihni në kohë reale prodhimin e paneleve, konsumin e shtëpisë, energjinë e dhënë në rrjet dhe gjendjen e baterive, si dhe merrni njoftim nëse diçka nuk funksionon si duhet."
        }
      ],
      serviceName: "Instalim panele diellore për shtëpi",
      serviceType: "Projektim dhe instalim i sistemeve fotovoltaike për banesa",
      quoteSubject: "Kërkesë oferte: panele diellore për shtëpi",
      sources: [
        { label: "Ligji nr. 24/2023 për burimet e rinovueshme (ERE)", url: SRC.law24 },
        { label: "Përmbledhje e Ligjit 24/2023 (KPMG Albania, në anglisht)", url: SRC.kpmg },
        { label: "PVGIS, Komisioni Europian (simulim prodhimi)", url: SRC.pvgis }
      ],
      cardTitle: "Panele diellore për shtëpi",
      cardText: "Sistem fotovoltaik i përmasuar sipas faturave tuaja, me ose pa bateri, i monitoruar nga telefoni."
    },

    solarBusiness: {
      eyebrow: "Energji diellore për biznese dhe industri",
      title: "Impiant fotovoltaik për biznes",
      answer:
        "Greecon projekton dhe ndërton impiante fotovoltaike për biznese, nga 5 kWp deri në mbi 5 MW, në çati, tenda parkimi ose në tokë, me ose pa ruajtje në bateri. Impianti përmasohet sipas profilit të konsumit të biznesit dhe lidhet me Platformën Greecon, që monitoron prodhimin, konsumin dhe ngarkesat në kohë reale.",
      highlights: [
        "Nga 5 kWp deri në mbi 5 MW, në çati, tenda parkimi ose në tokë",
        "Projekt sipas profilit të konsumit orë pas ore, jo vetëm sipas faturës mujore",
        "Ruajtje me bateri LiFePO4 për pikun e konsumit dhe ndërprerjet",
        "Monitorim dhe automatizim i ngarkesave në Platformën Greecon"
      ],
      sections: [
        {
          title: "Për kë është",
          body: (
            <ul>
              <li>Fabrika dhe punishte me konsum të lartë gjatë ditës</li>
              <li>Hotele, restorante dhe qendra tregtare me ftohje dhe kondicionim</li>
              <li>Magazina dhe frigoriferë me çati të mëdha</li>
              <li>Ferma, sera dhe stacione pompimi, ku energjia diellore mund të lidhet direkt me pompat</li>
            </ul>
          )
        },
        {
          title: "Si e projektojmë",
          body: (
            <>
              <p>
                Për biznesin nuk mjafton fatura mujore. Analizojmë profilin e konsumit sipas orëve dhe stinëve, fuqinë e
                kontraktuar dhe ngarkesat kryesore (motorë, kompresorë, pompa, ftohje). Prodhimin e simulojmë me të dhënat e
                rrezatimit për vendndodhjen, për shembull me PVGIS të Komisionit Europian, dhe e krahasojmë me konsumin orë
                pas ore.
              </p>
              <p>
                Kështu përcaktojmë fuqinë që konsumohet kryesisht në vend, nëse ia vlen ruajtja në bateri dhe sa energji
                mbetet për rrjetin. Analiza e kthimit të investimit jepet në ofertë me të dhënat tuaja reale, jo me
                përqindje të përgjithshme.
              </p>
            </>
          )
        },
        {
          title: "Vetëprodhues dhe impiante më të mëdha",
          body: (
            <p>
              Sipas Ligjit nr. 24/2023, bizneset e vogla e të mesme mund të jenë vetëprodhues me kapacitet deri në 500 kW,
              me matës dypalësh me shpenzimet e tyre. Për impiante më të mëdha se ky prag zbatohen procedura të tjera
              autorizimi. I identifikojmë që në fazën e projektit, para se të jepet oferta.
            </p>
          )
        },
        {
          title: "Më shumë se panele: menaxhim energjie",
          body: (
            <p>
              Platforma Greecon lidh impiantin diellor, bateritë dhe ngarkesat e mëdha në një panel të vetëm. Mund të
              planifikoni punën e pompave ose të ftohjes në orët me prodhim të lartë diellor, të ndiqni gjendjen e baterive
              dhe të merrni raporte prodhimi për çdo muaj.
            </p>
          )
        }
      ],
      stepsHeading: "Si punojmë",
      steps: [
        { title: "Analizë konsumi", body: "Faturat e 12 muajve, fuqia e kontraktuar dhe, nëse ka, të dhënat e matësit orë pas ore." },
        { title: "Vizitë në objekt", body: "Kontrollojmë çatinë ose terrenin, strukturën, kabinën elektrike dhe pikën e lidhjes." },
        { title: "Studim dhe ofertë", body: "Fuqia, prodhimi i simuluar, skema elektrike, lista e pajisjeve, kostoja dhe analiza e kthimit të investimit." },
        { title: "Ndërtim dhe testim", body: "Montim, lidhje elektrike, testime dhe dokumentacioni teknik për lidhjen me rrjetin." },
        { title: "Monitorim dhe mirëmbajtje", body: "Platforma Greecon ndjek prodhimin dhe njofton kur performanca bie." }
      ],
      faq: [
        {
          q: "Sa i madh mund të jetë një impiant fotovoltaik për biznes?",
          a: "Greecon projekton impiante nga 5 kWp deri në mbi 5 MW. Si vetëprodhues sipas Ligjit 24/2023, bizneset e vogla e të mesme mund të instalojnë deri në 500 kW me matës dypalësh. Për impiante më të mëdha zbatohen procedura të tjera autorizimi, që i shqyrtojmë në fazën e projektit."
        },
        {
          q: "Si llogaritet kthimi i investimit për panelet diellore të biznesit?",
          a: "E llogarisim me të dhënat tuaja: profilin e konsumit sipas orëve, tarifën që paguani, prodhimin e simuluar për vendndodhjen dhe koston e plotë të impiantit. Rezultati jepet në ofertë. Nuk japim përqindje kursimi të përgjithshme, sepse ato ndryshojnë shumë nga një biznes te tjetri."
        },
        {
          q: "A duhet ta ndaloj aktivitetin gjatë instalimit?",
          a: "Montimi i strukturës dhe i paneleve bëhet zakonisht pa ndalur punën. Lidhja përfundimtare në panelin elektrik kërkon një ndërprerje të shkurtër, që e planifikojmë bashkë me ju në një orar që nuk e pengon prodhimin."
        },
        {
          q: "A ia vlen të shtoj bateri në impiantin e biznesit?",
          a: "Varet nga profili i konsumit. Bateritë ndihmojnë kur keni konsum të lartë jashtë orëve me diell, kur doni të ulni pikun e fuqisë ose kur ndërprerjet ndalojnë prodhimin. Në studim krahasojmë skenarin me bateri dhe pa bateri, që të vendosni me të dhëna."
        },
        {
          q: "Si e kontrolloj performancën e impiantit?",
          a: "Impianti lidhet me Platformën Greecon, ku shihni prodhimin, konsumin dhe gjendjen e inverterëve e të baterive në kohë reale, merrni raporte mujore dhe njoftime kur një pjesë e impiantit prodhon më pak se pritej."
        }
      ],
      serviceName: "Impiant fotovoltaik për biznes",
      serviceType: "Projektim dhe ndërtim i impianteve fotovoltaike komerciale dhe industriale",
      quoteSubject: "Kërkesë oferte: impiant fotovoltaik për biznes",
      sources: [
        { label: "Ligji nr. 24/2023 për burimet e rinovueshme (ERE)", url: SRC.law24 },
        { label: "Përmbledhje e Ligjit 24/2023 (KPMG Albania, në anglisht)", url: SRC.kpmg },
        { label: "PVGIS, Komisioni Europian (simulim prodhimi)", url: SRC.pvgis }
      ],
      cardTitle: "Panele diellore për biznes",
      cardText: "Impiante nga 5 kWp deri në mbi 5 MW, të përmasuara sipas konsumit orë pas ore, me monitorim dhe bateri."
    },

    hotelWastewater: {
      eyebrow: "Trajtimi i ujit për turizmin",
      title: "Impiant trajtimi i ujërave të ndotura për hotele",
      answer:
        "Greecon projekton dhe instalon impiante kompakte trajtimi për hotele dhe resorte: trajtim biologjik, filtrim dhe dezinfektim me rreze UV pa kimikate. Impianti përmasohet për pikun e sezonit, uji i trajtuar mund të ripërdoret për ujitje dhe përdorime jo të pijshme, dhe funksionimi monitorohet në kohë reale në Platformën Greecon.",
      highlights: [
        "Përmasim për pikun e verës dhe funksionim i qëndrueshëm në sezonin e ulët",
        "Trajtim biologjik, filtrim dhe dezinfektim UV pa kimikate",
        "Ripërdorim i ujit të trajtuar për ujitjen e gjelbërimit dhe përdorime teknike",
        "Alarme dhe monitorim në distancë i pompave, niveleve dhe cilësisë së ujit"
      ],
      sections: [
        {
          title: "Pse duhet tani",
          body: (
            <>
              <p>
                Ligji nr. 9115/2003 «Për trajtimin mjedisor të ujërave të ndotura» përcakton kushtet për shkarkimin e ujërave
                të ndotura në mjedis. Akti Normativ nr. 8, datë 28.12.2023, kërkon që subjektet që ushtrojnë veprimtari
                ekonomike në bregdet dhe në brigjet e liqeneve e lumenjve, dhe që shkarkojnë ujëra të patrajtuara pranë
                ujërave për larje, të instalojnë sisteme grumbullimi, trajtimi dhe largimi.
              </p>
              <p>
                Për hotelet që nuk janë të lidhura me një rrjet kanalizimesh me impiant publik trajtimi, një impiant në
                vend është zgjidhja e drejtpërdrejtë. Kushtet e sakta të lejes suaj i verifikojmë bashkë me ju që në
                fillim.
              </p>
            </>
          )
        },
        {
          title: "Si funksionon impianti",
          body: (
            <ul>
              <li>Paratrajtim: grilë për mbetjet e ngurta dhe yndyrëndarës për ujin e kuzhinës</li>
              <li>Rezervuar balancues, që e shpërndan prurjen e mëngjesit dhe të mbrëmjes gjatë gjithë ditës</li>
              <li>Trajtim biologjik, ku bakteret zbërthejnë lëndën organike</li>
              <li>Dekantim dhe filtrim për të ndarë llumin dhe grimcat</li>
              <li>Dezinfektim me rreze UV, pa shtuar kimikate në ujë</li>
            </ul>
          )
        },
        {
          title: "Projektuar për sezonin turistik",
          body: (
            <p>
              Ngarkesa e një hoteli ndryshon shumë nga gushti në janar. Impiantin e përmasojmë sipas numrit maksimal të
              shtretërve, kuzhinës, pishinave dhe lavanderisë, dhe e projektojmë që procesi biologjik të mbetet i qëndrueshëm
              edhe kur hoteli punon me pak klientë. Platforma Greecon ndjek pompat, nivelet dhe alarmet, që një defekt të
              vihet re menjëherë dhe jo kur ka erë ose rrjedhje.
            </p>
          )
        },
        {
          title: "Ripërdorimi i ujit",
          body: (
            <p>
              Uji i trajtuar mund të ripërdoret për ujitjen e kopshteve dhe të gjelbërimit, si dhe për përdorime teknike që
              nuk kërkojnë ujë të pijshëm, sipas cilësisë së arritur dhe kushteve të lejes. Kështu ulet sasia e ujit të
              pijshëm që blihet ose pompohet gjatë verës, kur kërkesa është më e lartë.
            </p>
          )
        }
      ],
      stepsHeading: "Si punojmë",
      steps: [
        { title: "Të dhënat e hotelit", body: "Numri i shtretërve, kuzhina, pishina, lavanderia, si shkarkohet uji sot dhe çfarë kërkon leja juaj." },
        { title: "Vizitë në vend", body: "Shohim hapësirën e lirë, kuotat, rrjetin ekzistues dhe ku mund të ripërdoret uji." },
        { title: "Projekt dhe ofertë", body: "Kapaciteti, skema e procesit, vendosja e impiantit, kostoja dhe kostoja e funksionimit." },
        { title: "Instalim dhe vënie në punë", body: "Montim, lidhje, nisja e procesit biologjik dhe trajnim i stafit tuaj." },
        { title: "Monitorim", body: "Pompat, nivelet dhe alarmet ndiqen në Platformën Greecon." }
      ],
      faq: [
        {
          q: "A është i detyrueshëm trajtimi i ujërave të ndotura për hotelet në Shqipëri?",
          a: "Ligji 9115/2003 rregullon shkarkimin e ujërave të ndotura në mjedis. Akti Normativ nr. 8/2023 kërkon që subjektet në bregdet dhe në brigjet e liqeneve e lumenjve, që shkarkojnë ujëra të patrajtuara pranë ujërave për larje, të instalojnë sisteme grumbullimi dhe trajtimi. Kushtet e sakta varen nga leja e hotelit."
        },
        {
          q: "Si funksionon një impiant kompakt trajtimi për hotel?",
          a: "Uji kalon nga paratrajtimi (grilë dhe yndyrëndarës), në një rezervuar balancues, pastaj në trajtimin biologjik ku bakteret zbërthejnë lëndën organike. Më pas ndahen llumi dhe grimcat me dekantim e filtrim, dhe uji dezinfektohet me rreze UV pa kimikate."
        },
        {
          q: "Si e përballon impianti pikun e verës?",
          a: "E përmasojmë sipas numrit maksimal të shtretërve dhe ditëve të pikut, me rezervuar balancues që e shpërndan prurjen gjatë ditës. Procesi projektohet të mbetet i qëndrueshëm edhe në sezonin e ulët, kur ngarkesa bie shumë."
        },
        {
          q: "Ku mund ta ripërdor ujin e trajtuar?",
          a: "Për ujitjen e kopshteve dhe të gjelbërimit dhe për përdorime teknike jo të pijshme, sipas cilësisë së arritur dhe kushteve të lejes. Uji i trajtuar nuk përdoret për pirje."
        },
        {
          q: "Si e di që impianti po punon siç duhet?",
          a: "Impianti lidhet me Platformën Greecon, që ndjek në kohë reale pompat, nivelet e rezervuarëve dhe alarmet. Nëse një pompë ndalet ose një nivel rritet, njoftimi vjen menjëherë, para se problemi të shihet në hotel."
        }
      ],
      serviceName: "Impiant trajtimi i ujërave të ndotura për hotele",
      serviceType: "Projektim dhe instalim i impianteve kompakte të trajtimit të ujërave të ndotura për turizmin",
      quoteSubject: "Kërkesë oferte: impiant trajtimi i ujërave të ndotura për hotel",
      sources: [
        { label: "Ligji nr. 9115/2003 për trajtimin mjedisor të ujërave të ndotura (AKM)", url: SRC.law9115 },
        { label: "Akti Normativ nr. 8, datë 28.12.2023 (UNEP LEAP, në anglisht)", url: SRC.an8 }
      ],
      cardTitle: "Trajtim i ujërave të ndotura për hotele",
      cardText: "Impiant kompakt biologjik me filtrim dhe UV, i përmasuar për pikun e sezonit, me ripërdorim të ujit."
    }
  }
};
