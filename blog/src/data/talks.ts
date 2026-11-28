// Sources: YouTube recordings (upload date used when the event date is unknown),
// conference emails and slide decks. Views snapshot: 2026-11-28.

export type TalkKind = "talk" | "workshop" | "podcast";

export interface Talk {
  title: string;
  event: string;
  date: Date;
  kind: TalkKind;
  location?: string;
  language?: "PL";
  description?: string;
  /** YouTube video id; also used for the thumbnail at /images/talks/<id>.jpg */
  youtube?: string;
  views?: number;
  deck?: string;
  image?: string;
  featured?: boolean;
}

export const talks: Talk[] = [
  {
    title: "Going AI native",
    event: "Google Cloud Summit Poland 2026",
    date: new Date("2026-11-03"),
    kind: "talk",
    location: "Warsaw",
    description:
      "From 1.5x to 10x to 100x developer: /goal prompts a machine can check, talking instead of typing, CLI agents running all night, and one prompt that produced a 75-slide deck in 34 minutes.",
    image: "/images/talks/going-ai-native.jpg",
    featured: true,
  },
  {
    title: "Unlocking Web Proofs: Composable Private Data Verification",
    event: "EthCC[8]",
    date: new Date("2025-07-01"),
    kind: "talk",
    location: "Cannes",
    description:
      "A 12-minute demo of web proofs: cryptographic tools that let users submit verifiable claims about their web2 data without revealing anything sensitive.",
    featured: true,
  },
  {
    title: "Next Generation of AI Compute",
    event: "Mother · live stream",
    date: new Date("2025-03-19"),
    kind: "podcast",
    youtube: "EpDYNGyxWzc",
    description: "A conversation with Mother's DevRel lead about vlayer.",
  },
  {
    title: "Guide to Web Proofs",
    event: "Verifiable Summit 2024",
    date: new Date("2024-10-09"),
    kind: "talk",
    youtube: "A-ZBCQKtl3U",
    views: 7,
  },
  {
    title: "Guide to Web Proofs & Intertwining Web2 and Web3",
    event: "vlayer",
    date: new Date("2024-09-26"),
    kind: "talk",
    youtube: "3ECFGhDAWLw",
    views: 528,
    description:
      "How to bring web2 and web3 together: data security, real-world data and verifiable proofs.",
  },
  {
    title: "The magic of continuous delivery",
    event: "ConfrontJS 2023",
    date: new Date("2023-09-12"),
    kind: "talk",
    location: "Warsaw",
    youtube: "HXSsAwGKFFM",
    views: 67,
    description:
      "Techniques that make teams faster and are often lost amid scrum ceremonies and docker containers.",
  },
  {
    title: "Rapid dapp development with useDApp",
    event: "DappCon 2022",
    date: new Date("2022-10-19"),
    kind: "talk",
    location: "Berlin",
    youtube: "AyE9NQCVdJE",
    views: 22,
  },
  {
    title: "Zero knowledge okiem programistów",
    event: "retarded guru · with Adam Gągol",
    date: new Date("2022-10-18"),
    kind: "podcast",
    language: "PL",
    youtube: "354vwr-JOfM",
    views: 2760,
  },
  {
    title: "Czy zero-knowledge rozwiąże wszystkie problemy blockchaina?",
    event: "retarded guru",
    date: new Date("2022-07-12"),
    kind: "podcast",
    language: "PL",
    youtube: "EQNc35PpNG4",
    views: 3601,
  },
  {
    title: "Budowanie kultury inżynieryjnej w software house",
    event: "Biznes Odczarowany · ProCognita",
    date: new Date("2022-03-23"),
    kind: "podcast",
    language: "PL",
    youtube: "THwsl8X4OFo",
    views: 238,
  },
  {
    title: "TrustToken acquires Ethworks",
    event: "NairametricsTV · with Rafael Cosman",
    date: new Date("2021-10-08"),
    kind: "podcast",
    youtube: "R-ZV4Cq-1Mk",
    views: 186,
  },
  {
    title: "What's new in useDApp and Waffle",
    event: "Chainlink SmartCon 2021",
    date: new Date("2021-08-19"),
    kind: "talk",
    youtube: "XzmBbyqwsuo",
    views: 403,
    description:
      "The newest developments in Waffle and useDApp for smart contract and dapp developers.",
  },
  {
    title: "Introduction to blockchain",
    event: "ETHWarsaw 0xHack bootcamp",
    date: new Date("2021-05-15"),
    kind: "workshop",
    youtube: "EUdlWbj0PD8",
    views: 1028,
  },
  {
    title: "Dokąd zmierza rynek kryptowalut",
    event: "Kamil Jarzombek",
    date: new Date("2021-03-16"),
    kind: "podcast",
    language: "PL",
    youtube: "qnUpRLfGfmw",
    views: 17926,
  },
  {
    title: "5 ways to get hired by a bad company",
    event: "WarsawJS Meetup #74",
    date: new Date("2020-10-14"),
    kind: "talk",
    youtube: "8CVfXj-GD3w",
    views: 271,
  },
  {
    title: "Test-driven live coding of an AMM market",
    event: "ETHGlobal · with Bartek Rutkowski",
    date: new Date("2020-10-07"),
    kind: "workshop",
    youtube: "gCEyIWPShpw",
    views: 1720,
    description: "Live coding an AMM market with Waffle and Buidler, tests first.",
  },
  {
    title: "Cybersecurity: jak zadbać o bezpieczeństwo kryptowalut",
    event: "Konferencja Blockchain i Finanse",
    date: new Date("2020-03-05"),
    kind: "talk",
    language: "PL",
    youtube: "ltYGPT_GpOk",
    views: 363,
  },
  {
    title: "What I learned running a blockchain software house and two open source projects",
    event: "WarsawJS",
    date: new Date("2020-01-08"),
    kind: "talk",
    youtube: "Y7WKcXZMI5g",
    views: 267,
  },
  {
    title: "Universal Login",
    event: "EDCON 2019",
    date: new Date("2019-05-20"),
    kind: "talk",
    youtube: "YEtQAbw7TYo",
    views: 80,
  },
  {
    title: "Universal Login",
    event: "Web3 UX Unconference",
    date: new Date("2019-04-17"),
    kind: "talk",
    youtube: "JSKm_b3aQ74",
    views: 27,
  },
  {
    title: "Universal Login",
    event: "10 lat Bitcoina",
    date: new Date("2019-02-20"),
    kind: "talk",
    language: "PL",
    youtube: "BAJo4pNzkdU",
    views: 271,
  },
  {
    title: "Universal Logins",
    event: "ETHDenver 2019",
    date: new Date("2019-02-18"),
    kind: "talk",
    location: "Denver",
    youtube: "AhcPKjz1GXA",
    views: 298,
  },
  {
    title: "Will blockchain change everything or nothing?",
    event: "TEDxLazarskiUniversity",
    date: new Date("2018-07-18"),
    kind: "talk",
    location: "Warsaw",
    youtube: "6SCxRbvDU3U",
    views: 45519,
    featured: true,
    description:
      "Separating facts from fiction in an overhyped technology, and a clear view of what blockchain might become.",
  },
  {
    title: "Blockchain myth revisited",
    event: "Infoshare 2018",
    date: new Date("2018-05-23"),
    kind: "talk",
    location: "Gdańsk",
    youtube: "Qi4ICs69rFo",
    views: 188,
    description:
      "A pragmatic look at the programmable blockchain, tokenization and a permissionless future.",
  },
  {
    title: "Introduction to Ethereum with Ethereum.rb",
    event: "Warsaw Ruby Users Group",
    date: new Date("2017-10-02"),
    kind: "talk",
    youtube: "K-E3zREthPk",
    views: 326,
  },
  {
    title: "JS meets blockchain",
    event: "WarsawJS Meetup #36",
    date: new Date("2017-08-30"),
    kind: "talk",
    youtube: "n_Q5HPGRyes",
    views: 302,
  },
  {
    title: "Introduction to smart contracts",
    event: "Ethereum Meetup Poland",
    date: new Date("2017-02-12"),
    kind: "talk",
    youtube: "Swb-QnX2X_U",
    views: 1763,
  },
  {
    title: "Building an engineering culture",
    event: "AgileByExample 2016",
    date: new Date("2016-11-04"),
    kind: "talk",
    youtube: "CQj_bQ-87fo",
    views: 157,
  },
  {
    title: "Pair programming demystified",
    event: "AgileByExample 2015",
    date: new Date("2015-12-23"),
    kind: "talk",
    youtube: "y_khPis5d4s",
    views: 603,
  },
  {
    title: "Pair programming demystified",
    event: "Warsaw Ruby Users Group",
    date: new Date("2015-09-24"),
    kind: "talk",
    youtube: "l2DgjQie8Uc",
    views: 106,
  },
  {
    title: "Agile game changers",
    event: "AgileByExample 2014",
    date: new Date("2014-12-18"),
    kind: "talk",
    youtube: "B2UXl5rxA_w",
    views: 128,
  },
];
