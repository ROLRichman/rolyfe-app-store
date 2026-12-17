/* Public marketplace registry. Add independently approved applications here. No private URLs, credentials or unverified downloads. */
const media="https://raw.githubusercontent.com/ROLRichman/rolyfe-media-and-docs/main/";
const A=[
{id:"root",name:"Root Of Lyfe LLC",cat:2,icon:"RL",desc:"Company website temporarily unavailable. See Funding & Execution Hub in this directory for financing resources.",status:"Yellow · Company destination disabled pending verified replacement",type:"Business resource"},
{id:"bln",name:"Business & Real Estate Funding Portal",cat:2,icon:"$",desc:"Visit the existing borrower funding portal. Eligibility and lender terms apply.",url:"https://rootoflyfe.blnsoftware.com/",status:"Owner-listed · Live check pending",type:"Business resource"},
{id:"emg",name:"Entertainment Media Gateway",cat:5,icon:"EMG",desc:"Explore entertainment, educational activities and media tools.",url:"https://rolrichman.github.io/rolyfe-emg/",status:"Pages deployed · Functionality not tested",type:"Web destination",art:media+"emg-family.png"},
{id:"literary",name:"RO’Lyfe Literary Universe",cat:4,icon:"LU",desc:"Visit the existing literary experience. Marketplace sales and edition downloads are not enabled.",url:"https://rolrichman.github.io/rolyfe-literary-universe/",status:"Pages deployed · Edition approval pending",type:"Web destination",art:media+"front-cover.svg"},
{id:"systeme",name:"Systeme.io",cat:9,icon:"S",desc:"Third-party platform for funnels, email marketing and digital business tools.",url:"https://systeme.io/?sa=sa024361003597d08c1ddbe15791a7b8208556a789",status:"Approved referral link · Live check pending",type:"Affiliate",art:media+"ROlyfe-Systemeio-Facebook.jpg"},
{id:"trade",name:"Trading Calculator Pro",cat:0,icon:"↗",desc:"Trading calculation and planning modules.",url:"https://rolrichman.github.io/ROlyfe-Trading-Calculator-Pro/",status:"Pages deployed · Functionality not tested",type:"Web destination"},
{id:"auction",name:"Auction Capital Machine",cat:1,icon:"AC",desc:"Real estate auction research and capital planning.",url:"https://rolrichman.github.io/ro-lyfe-auction-capital-machine/",status:"Pages deployed · Functionality not tested",type:"Web destination"},
{id:"property",name:"Property Research Intelligence",cat:1,icon:"PI",desc:"Property research and due diligence workflow.",url:"https://rolrichman.github.io/rolyfe-property-research-intelligence/",status:"Pages deployed · Functionality not tested",type:"Web destination"},
{id:"funding",name:"Business Funding Resource Center",cat:2,icon:"BF",desc:"Business financing resources and educational guidance.",url:"https://rolrichman.github.io/ro-lyfe-business-funding-resource-center/",status:"Pages deployed · Functionality not tested",type:"Web destination"},
{id:"rj",name:"RJ Construction & Design",cat:3,icon:"RJ",desc:"Contractor-entered estimates, supplier comparisons and local before-and-after photo previews. No live prices or cloud uploads.",status:"Yellow · Local browser checks and deployment passed; live release review pending",type:"Candidate",steps:["Enter project scope and local reference images","Compare equivalent supplier quotes and enter quantities and unit costs","Review tax, markup and contingency before exporting a preliminary estimate"]},
{id:"ace",name:"ACE Gaming Universe",cat:5,icon:"ACE",desc:"Gaming and entertainment experience.",url:"https://rolrichman.github.io/ace-gaming-universe/",status:"Pages deployed · Functionality not tested",type:"Web destination"},
{id:"books",name:"Book Intelligence",cat:10,icon:"BI",desc:"Book research and opportunity discovery project.",url:"https://rolrichman.github.io/rolyfe-book-intelligence/",status:"Pages deployed · Functionality not tested",type:"Web destination"},
{id:"marketing",name:"Marketing Gateway",cat:10,icon:"MG",desc:"Business resources and affiliate opportunities.",url:"https://rolrichman.github.io/rolyfe-marketing-gateway/",status:"Pages deployed · Functionality not tested",type:"Web destination"}
];
A.push(...[
  {
    "id": "mister-l",
    "name": "Mister L Learning Center",
    "cat": 6,
    "icon": "ML",
    "desc": "Learn history, science, technology and Haitian heritage through guided quizzes.",
    "url": "https://rolrichman.github.io/rolyfe-emg/#learningCenter",
    "steps": [
      "Open the Learning Center",
      "Expand Mister L and choose a subject",
      "Answer a question and read the explanation"
    ],
    "status": "Pages deployed · Live functions not independently tested",
    "type": "Web destination",
    "art": "https://raw.githubusercontent.com/ROLRichman/rolyfe-media-and-docs/main/emg-family.png"
  },
  {
    "id": "stock-academy",
    "name": "Mister L Stock Market Academy",
    "cat": 6,
    "icon": "SA",
    "desc": "Practice market vocabulary, indicators and risk concepts through lessons and quizzes.",
    "url": "https://rolrichman.github.io/rolyfe-emg/stock-academy.html",
    "steps": [
      "Choose a lesson level",
      "Study examples and answer practice questions",
      "Review explanations before progressing"
    ],
    "status": "Pages deployed · Live functions not independently tested",
    "type": "Web destination"
  },
  {
    "id": "scanner-hub",
    "name": "RO’Lyfe Scanner Hub",
    "cat": 0,
    "icon": "SC",
    "desc": "Explore the public scanner directory and research workflows; data freshness varies by provider.",
    "url": "https://rolrichman.github.io/ROlyfe-Trading-Calculator-Pro/scanner-hub/",
    "steps": [
      "Open the scanner hub",
      "Choose a scanner and research a symbol",
      "Verify quotes and signals independently; no order execution"
    ],
    "status": "Pages deployed · Live functions not independently tested",
    "type": "Web destination"
  },
  {
    "id": "emg-scanner",
    "name": "EMG Market Scanner",
    "cat": 0,
    "icon": "MS",
    "desc": "Access the market scanner section inside EMG.",
    "url": "https://rolrichman.github.io/rolyfe-emg/#marketScanner",
    "steps": [
      "Expand the scanner section",
      "Select or search a symbol",
      "Check timestamps and use the information for education"
    ],
    "status": "Pages deployed · Live functions not independently tested",
    "type": "Web destination"
  },
  {
    "id": "sports",
    "name": "RO’Lyfe Live Sports Center",
    "cat": 5,
    "icon": "SP",
    "desc": "Browse sports coverage, scores and related information when providers are available.",
    "url": "https://rolrichman.github.io/RO-Lyfe-Live-Sports-Center/",
    "steps": [
      "Open the sports center",
      "Choose a sport or league",
      "Check provider timestamps and availability"
    ],
    "status": "Pages deployed · Live functions not independently tested",
    "type": "Web destination"
  },
  {
    "id": "radio",
    "name": "RO’Lyfe JUST LISTENING",
    "cat": 5,
    "icon": "♫",
    "desc": "Discover radio stations, podcasts and music-related information.",
    "url": "https://rolrichman.github.io/rolyfe-just-listening/",
    "steps": [
      "Open the radio app",
      "Select a station or discovery category",
      "Press play; use the player to stop or switch stations"
    ],
    "status": "Pages deployed · Live functions not independently tested",
    "type": "Web destination"
  },
  {
    "id": "classroom",
    "name": "Trading Intelligence Classroom",
    "cat": 6,
    "icon": "TC",
    "desc": "Educational trading workflows and market learning resources.",
    "url": "https://rolrichman.github.io/RO-Lyfe-Trading-Intelligence-Classroom/",
    "steps": [
      "Select a learning resource",
      "Work through a practice example",
      "Review risk and assumptions before using real capital"
    ],
    "status": "Pages deployed · Live functions not independently tested",
    "type": "Web destination"
  },
  {
    "id": "global-market",
    "name": "Global Market Intelligence",
    "cat": 0,
    "icon": "GM",
    "desc": "Explore market research and global intelligence tools.",
    "url": "https://rolrichman.github.io/rolyfe-global-market-intelligence/",
    "steps": [
      "Select a market or topic",
      "Review the available analysis",
      "Verify timestamps and data sources"
    ],
    "status": "Pages deployed · Live functions not independently tested",
    "type": "Web destination"
  },
  {
    "id": "wealth",
    "name": "Family Wealth Academy",
    "cat": 6,
    "icon": "FW",
    "desc": "Explore family financial education and wealth-building concepts.",
    "url": "https://rolrichman.github.io/rolyfe-family-wealth-academy/",
    "steps": [
      "Choose a learning topic",
      "Work through the educational material",
      "Discuss examples and apply them to a practice plan"
    ],
    "status": "Pages deployed · Live functions not independently tested",
    "type": "Web destination"
  },
  {
    "id": "funding-hub",
    "name": "Funding & Execution Hub",
    "cat": 2,
    "icon": "FH",
    "desc": "Explore financing resources, inquiries and consulting pathways.",
    "url": "https://rolrichman.github.io/rolyfe-funding/",
    "steps": [
      "Choose the relevant funding pathway",
      "Review eligibility and lender requirements",
      "Use the inquiry link only when ready"
    ],
    "status": "Pages deployed · Live functions not independently tested",
    "type": "Web destination"
  },
  {
    "id": "jamal",
    "name": "Ask Jamal — Funding Guide",
    "cat": 7,
    "icon": "AI",
    "desc": "Existing Jotform assistant linked from the funding hub. Avoid sharing sensitive identifiers in chat.",
    "url": "https://agent.jotform.com/019bdd1fe57172838101dccf3612b1e9e787",
    "steps": [
      "Open the assistant",
      "Ask a general funding or navigation question",
      "Confirm important terms with your funding specialist"
    ],
    "status": "Existing public assistant link · Live check pending",
    "type": "External assistant",
    "art": "https://raw.githubusercontent.com/ROLRichman/rolyfe-media-and-docs/main/theme-robotics-lab.webp"
  },
  {
    "id": "afe",
    "name": "Americas Funding Experts",
    "url": "https://my.americasfundingexperts.com/?id=1820217000190862001",
    "desc": "Explore business funding through the existing partner destination.",
    "cat": 9,
    "icon": "↗",
    "status": "Existing funding-hub referral URL · Attribution not independently verified",
    "type": "Affiliate",
    "steps": [
      "Read the provider's terms and privacy policy",
      "Open the existing referral link",
      "Review eligibility and fees before applying"
    ]
  },
  {
    "id": "pme",
    "name": "Private Money Exchange",
    "url": "https://privatemoneyexchange.com/aff-page/richman/",
    "desc": "Explore real estate financing partner resources.",
    "cat": 9,
    "icon": "↗",
    "status": "Existing funding-hub referral URL · Attribution not independently verified",
    "type": "Affiliate",
    "steps": [
      "Read the provider's terms and privacy policy",
      "Open the existing referral link",
      "Review eligibility and fees before applying"
    ]
  },
  {
    "id": "7figures",
    "name": "7 Figures Credit",
    "url": "https://www.7figurescredit.com/?a_aid=ROLFunding",
    "desc": "Explore credit-related services; outcomes are not guaranteed.",
    "cat": 9,
    "icon": "↗",
    "status": "Existing funding-hub referral URL · Attribution not independently verified",
    "type": "Affiliate",
    "steps": [
      "Read the provider's terms and privacy policy",
      "Open the existing referral link",
      "Review eligibility and fees before applying"
    ]
  },
  {
    "id": "mypartner",
    "name": "MyPartner Business Financing",
    "url": "https://go.mypartner.io/business-financing/?ref=001Qk00000MkqgTIAR",
    "desc": "Explore existing business financing referral resources.",
    "cat": 9,
    "icon": "↗",
    "status": "Existing funding-hub referral URL · Attribution not independently verified",
    "type": "Affiliate",
    "steps": [
      "Read the provider's terms and privacy policy",
      "Open the existing referral link",
      "Review eligibility and fees before applying"
    ]
  }
]);
