/* EVERYTHING HERE CAN BE EDITED WITHOUT TOUCHING THE APP'S CODE.
   Change rates, links, prices and greetings, save, and upload this one file.
   Every user gets the new version the next time they open the app online. */
const CONTENT = {
  checked: '2026-12-24',        // the day the rates and links below were last checked
  usd: 1400,                    // naira per dollar, official market close, 23 Dec 2026

  // Shown to every user when they open the app on these days. {name} becomes their own name.
  greetings: {
    christmas: { title: 'Merry Christmas, {name}!', body: 'Christmas is a season to share love. May your home be full of peace, laughter and good food today, and may you have enough to share. Thank you for letting us walk with you this year.', from: 'With love, from TRUESAVINGS by HEPHZIBAH' },
    newyear: { title: 'Happy New Year, {name}!', body: 'A new year, a clean page. May the work of your hands be blessed, may you owe less, save more and give gladly. One small step this week is enough to begin.', from: 'With love, from TRUESAVINGS by HEPHZIBAH' }
  },
  // Ready-made wishes a user can edit and send to people they love
  wishes: {
    christmas: 'Merry Christmas, {to}! I thank God for you today. May this season bring you love, peace and more than enough. Enjoy every moment. From {me}.',
    newyear: 'Happy New Year, {to}! May this year open good doors for you, and may God establish the work of your hands. From {me}.'
  },

  // World English Bible (public domain): [reference, text, a small step for today]
  verses: {
    day: [
      ["Proverbs 21:20", "There is precious treasure and oil in the dwelling of the wise; but a foolish man swallows it up.", "Leave something unspent from every payment you receive."],
      ["Proverbs 13:11", "Wealth gained dishonestly dwindles away, but he who gathers by hand makes it grow.", "Small amounts saved every week add up. Start with what you have."],
      ["Proverbs 21:5", "The plans of the diligent surely lead to profit; and everyone who is hasty surely rushes to poverty.", "Write a list before you shop, and buy only what is on it."],
      ["Proverbs 22:7", "The rich rule over the poor. The borrower is servant to the lender.", "Before you borrow, ask if you can save for it instead."],
      ["Proverbs 11:24", "There is one who scatters, and increases yet more. There is one who withholds more than is appropriate, but gains poverty.", "Plan your giving in the budget, so it is never squeezed out."],
      ["Proverbs 11:25", "The liberal soul shall be made fat. He who waters shall be watered also himself.", "Set aside a small amount this week to help someone."],
      ["Proverbs 3:9", "Honor Yahweh with your substance, with the first fruits of all your increase", "Give and save first, then spend what is left."],
      ["Proverbs 10:4", "He becomes poor who works with a lazy hand, but the hand of the diligent brings wealth.", "What skill could raise your income this year?"],
      ["Proverbs 27:23", "Know well the state of your flocks, and pay attention to your herds", "Check your balance and your spending today."],
      ["Proverbs 24:27", "Prepare your work outside, and get your fields ready. Afterwards, build your house.", "Secure your income first, then furnish the house."],
      ["Proverbs 14:23", "In all hard work there is profit, but the talk of the lips leads only to poverty.", "Turn one plan into one action today."],
      ["Proverbs 28:27", "One who gives to the poor has no lack; but one who closes his eyes will have many curses.", "Remember someone in need when you are paid."],
      ["Proverbs 15:16", "Better is little, with the fear of Yahweh, than great treasure with trouble.", "Peace is worth more than keeping up with others."],
      ["Proverbs 16:3", "Commit your deeds to Yahweh, and your plans shall succeed.", "Pray over your budget before the month begins."],
      ["Proverbs 23:4", "Don’t weary yourself to be rich. In your wisdom, show restraint.", "Rest is part of a good money plan too."],
      ["Proverbs 13:22", "A good man leaves an inheritance to his children’s children, but the wealth of the sinner is stored for the righteous.", "Think of one thing you are building for your children."],
      ["Proverbs 19:17", "He who has pity on the poor lends to Yahweh; he will reward him.", "Kindness is never a waste of money."],
      ["Proverbs 31:16", "She considers a field, and buys it. With the fruit of her hands, she plants a vineyard.", "Study an investment well before you pay for it."],
      ["Proverbs 22:3", "A prudent man sees danger and hides himself; but the simple pass on, and suffer for it.", "If an offer promises too much, step back and check it."],
      ["Luke 14:28", "For which of you, desiring to build a tower, doesn’t first sit down and count the cost, to see if he has enough to complete it?", "Find out the full cost before you start a project."],
      ["Luke 16:10", "He who is faithful in a very little is faithful also in much. He who is dishonest in a very little is also dishonest in much.", "Look after the small amounts as carefully as the big ones."],
      ["Luke 12:15", "He said to them, “Beware! Keep yourselves from covetousness, for a man’s life doesn’t consist of the abundance of the things which he possesses.”", "Wait 24 hours before buying something you did not plan."],
      ["Matthew 6:21", "For where your treasure is, there your heart will be also.", "Your spending shows what matters to you. Does it match?"],
      ["Matthew 6:33", "But seek first God’s Kingdom, and his righteousness; and all these things will be given to you as well.", "Put first things first, in your day and in your budget."],
      ["1 Timothy 6:6", "But godliness with contentment is great gain.", "Name three things you already have and are thankful for."],
      ["1 Timothy 6:10", "For the love of money is a root of all kinds of evil. Some have been led astray from the faith in their greed, and have pierced themselves through with many sorrows.", "Let money serve you, never the other way round."],
      ["Hebrews 13:5", "Be free from the love of money, content with such things as you have, for he has said, “I will in no way leave you, neither will I in any way forsake you.”", "Skip one purchase you would make only to impress."],
      ["Ecclesiastes 5:10", "He who loves silver shall not be satisfied with silver; nor he who loves abundance, with increase: this also is vanity.", "Decide what enough looks like for you."],
      ["Ecclesiastes 11:2", "Give a portion to seven, yes, even to eight; for you don’t know what evil will be on the earth.", "Do not keep all your savings in one place."],
      ["Ecclesiastes 11:6", "In the morning sow your seed, and in the evening don’t withhold your hand; for you don’t know which will prosper, whether this or that, or whether they both will be equally good.", "A second small income can start this week."],
      ["Philippians 4:19", "My God will supply every need of yours according to his riches in glory in Christ Jesus.", "Do what you can today, and trust God with the rest."],
      ["Deuteronomy 8:18", "But you shall remember Yahweh your God, for it is he who gives you power to get wealth, that he may establish his covenant which he swore to your fathers, as it is today.", "Thank God for the ability to earn."],
      ["Psalm 37:21", "The wicked borrow, and don’t pay back, but the righteous give generously.", "Is there anything you borrowed that you can return this week?"],
      ["Psalm 112:5", "It is well with the man who deals graciously and lends. He will maintain his cause in judgment.", "Lend only what you can afford to give away."],
      ["2 Corinthians 9:7", "Let each man give according as he has determined in his heart, not grudgingly or under compulsion, for God loves a cheerful giver.", "Give what you have decided, gladly and without pressure."],
      ["Romans 13:8", "Owe no one anything, except to love one another; for he who loves his neighbor has fulfilled the law.", "List what you owe, smallest first, and clear one."],
      ["Colossians 3:23", "And whatever you do, work heartily, as for the Lord, and not for men", "Do today's work well. It is how the income grows."],
      ["James 1:17", "Every good gift and every perfect gift is from above, coming down from the Father of lights, with whom can be no variation, nor turning shadow.", "Count your blessings before you count your money."]
    ],
    xmas: [["Luke 2:11", "For there is born to you today, in David’s city, a Savior, who is Christ the Lord."], ["Isaiah 9:6", "For a child is born to us. A son is given to us; and the government will be on his shoulders. His name will be called Wonderful Counselor, Mighty God, Everlasting Father, Prince of Peace."], ["John 3:16", "For God so loved the world, that he gave his one and only Son, that whoever believes in him should not perish, but have eternal life."]],
    newyear: [["Lamentations 3:23", "They are new every morning. Great is your faithfulness."], ["Isaiah 43:19", "Behold, I will do a new thing. It springs out now. Don’t you know it? I will even make a way in the wilderness, and rivers in the desert."], ["Psalm 90:17", "Let the favor of the Lord our God be on us. Establish the work of our hands for us. Yes, establish the work of our hands."]]
  },

  // level: 1 lower risk, 2 medium, 3 high
  invest: [
    { icon: 'bank', name: 'Treasury bills', level: 1, rate: '17.85% for 364 days', when: 'Auction of 16 December 2026', more: '91 days: 16.49%. 182 days: 16.66%.', what: 'You lend to the Federal Government for up to a year. Interest is taken off the price you pay, and you get the full amount back at the end.', how: 'Ask your bank or a licensed stockbroker. Minimums differ, so ask first.', links: [['Central Bank of Nigeria', 'https://www.cbn.gov.ng']] },
    { icon: 'bank', name: 'FGN Savings Bond', level: 1, rate: '14.905% for 3 years, 13.905% for 2 years', when: 'December 2026 offer', more: 'From \u20a65,000. Interest is paid every 3 months.', what: 'A government bond made for ordinary savers. A new offer opens most months.', how: 'Buy through a stockbroker on the DMO\u2019s list.', links: [['Debt Management Office', 'https://www.dmo.gov.ng']] },
    { icon: 'save', name: 'Bank money market funds', level: 1, rate: 'Stanbic IBTC 17.14%, Guaranty Trust 16.94%, Zenith 15.69%', when: 'Yields reported for 23 October 2026', more: 'Stanbic IBTC lists a \u20a65,000 minimum, Zenith \u20a610,000.', what: 'Your money is pooled into bills and bank deposits. The yield changes daily, and withdrawals usually take a few days.', how: 'Open one in your bank\u2019s investment app or with the fund manager.', links: [['Compare all 50 funds', 'https://www.checkinvestng.com/money-market-fund-yields'], ['Check a manager with the SEC', 'https://sec.gov.ng']] },
    { icon: 'gold', name: 'Gold', level: 2, rate: 'Follows the world gold price', when: 'No fixed return', more: 'The price can fall as well as rise.', what: 'NewGold is a fund on the Nigerian Exchange that tracks gold, so you do not have to store any.', how: 'Buy NewGold through a stockbroker registered with the SEC. For coins or jewellery, insist on a purity test and a receipt.', links: [['Nigerian Exchange', 'https://ngxgroup.com'], ['Check a broker with the SEC', 'https://sec.gov.ng']] },
    { icon: 'home', name: 'Land', level: 2, rate: 'No set return', when: 'Hard to sell quickly', more: 'In Lagos, a basic registry search starts from about \u20a625,000.', what: 'Can hold value over many years, but false titles and double sales are common.', how: 'Before paying: check the survey with the Surveyor-General, search the title at the Land Registry, and have your own lawyer draft the deed.', links: [['How to search a title in Lagos', 'https://tribuneonlineng.com/verify-land-title-document-alausa-secretariat-guide/'], ['Three checks before you pay', 'https://tribuneonlineng.com/avoid-lagos-land-scams-3-step-title-verification-hack-buyers/']] },
    { icon: 'up', name: 'Forex trading', level: 3, rate: 'No promised return', when: 'You can lose everything you put in', more: 'Never trade with rent, school fees or borrowed money.', what: 'Betting on currency prices, usually with borrowed money, which makes losses bigger too.', how: 'By law, online forex platforms must register with the SEC. Practise on a demo account first, and walk away from anyone who guarantees profit.', links: [['SEC: proposed forex rules', 'https://sec.gov.ng/for-investors/keep-track-of-circulars/proposed-rules-on-online-forex-trading-and-contract-for-difference/'], ['Check a platform', 'https://home.sec.gov.ng/fintech-and-innovation-hub-finport/registered-fintech-operators']] }
  ],

  // price in US dollars: the exam or course only, not training or travel
  certs: [
    { n: 'PMP (project management), PMI member', usd: 425, link: 'https://www.pmi.org/certifications/project-management-pmp', note: '$675 if you are not a PMI member' },
    { n: 'CAPM (project management, entry level)', usd: 300, link: 'https://www.pmi.org/certifications/certified-associate-capm', note: '$225 for PMI members' },
    { n: 'AWS Cloud Practitioner', usd: 100, link: 'https://aws.amazon.com/certification/certified-cloud-practitioner/', note: 'Entry level cloud' },
    { n: 'AWS Solutions Architect, Associate', usd: 150, link: 'https://aws.amazon.com/certification/certified-solutions-architect-associate/', note: 'Next step in cloud' },
    { n: 'Cisco CCNA', usd: 300, link: 'https://www.cisco.com/site/us/en/learn/training-certifications/certifications/enterprise/ccna/index.html', note: 'Networking' },
    { n: 'CompTIA Security+', usd: 425, link: 'https://www.comptia.org/certifications/security', note: 'Cyber security' }
  ],

  // LWN Academy: live online SAP classes. fee is in naira.
  lwn: { name: 'LWN Academy', link: 'https://learnwithndz.com/', fee: 130000, note: '6 weeks, live online', chat: 'https://wa.me/2349098988419',
    list: [
      ['SAP Plant Maintenance (PM)', 'https://learnwithndz.com/sap-pm', 'engineering asset'],
      ['SAP Materials Management (MM)', 'https://learnwithndz.com/sap-mm', 'procurement supply chain'],
      ['SAP Sales and Distribution (SD)', 'https://learnwithndz.com/sap-sales', ''],
      ['SAP SuccessFactors', 'https://learnwithndz.com/sap-successfactors', 'hr hcm human resources'],
      ['SAP Analytics Cloud', 'https://learnwithndz.com/sap-analytics-cloud', 'sac data analyst']
    ] },

  // Every SAP exam costs the same. One per line: code | name | extra search words
  sap: { usd: 236, link: 'https://learning.sap.com/certifications', note: 'Exam, one attempt', list: `
C4H32|Business User, SAP Commerce Cloud
C4H56|Service Cloud Version 2
C4H47|Sales Cloud Version 2
ABAPD|Backend Developer, ABAP Cloud|programmer
HRHPC|SuccessFactors Employee Central Payroll|hr hcm
THR81|SuccessFactors Employee Central Core|hr hcm
THR82|SuccessFactors Performance and Goals|hr hcm
THR83|SuccessFactors Recruiting, Recruiter Experience|hr hcm
THR84|SuccessFactors Recruiting, Candidate Experience|hr hcm
THR86|SuccessFactors Compensation|hr hcm
THR87|SuccessFactors Variable Pay|hr hcm
THR88|SuccessFactors Learning|hr hcm lms
THR92|SuccessFactors Platform, Reporting|hr hcm
THR94|SuccessFactors Time Management|hr hcm
THR95|SuccessFactors Career Development Planning|hr hcm
THR97|SuccessFactors Onboarding|hr hcm
THR104|SmartRecruiters for SuccessFactors|hr hcm
THR70|SAP Incentive Management|hr
HCMP|HCM Payroll for S/4HANA|hr
TS4FI|S/4HANA Financial Accounting|fi fico finance private
TS4CO|S/4HANA Management Accounting|co fico controlling finance private
TS452|S/4HANA Sourcing and Procurement|mm materials management private
TS462|S/4HANA Sales|sd distribution private
TS422|S/4HANA Production Planning and Manufacturing|pp private
S43|S/4HANA Asset Management|pm plant maintenance eam private
TS412|S/4HANA Project Systems|ps
TS470|S/4HANA Service|private
S4EWM|Extended Warehouse Management|ewm logistics
S4TM|Transportation Management|tm logistics
MDG|Master Data Governance
S4CFI|S/4HANA Cloud Public Edition, Financial Accounting|fi fico finance
S4CCO|S/4HANA Cloud Public Edition, Management Accounting|co fico controlling finance
S4CPR|S/4HANA Cloud Public Edition, Sourcing and Procurement|mm
S4CS|S/4HANA Cloud Public Edition, Sales|sd
S4CPB|S/4HANA Cloud Public Edition, Implementation
S4PM|Managing S/4HANA Cloud Public Edition Projects|project
S4PM2|Managing S/4HANA Cloud Private Edition Projects|project
ACT|Project Manager, SAP Activate|project management
IEE2E|End-to-End Business Processes, SAP Business Suite
RISME|RISE with SAP Methodology
STC|Solution Transformation Consultant, Cloud ALM
OCM|Organizational Change Management
IBP|Integrated Business Planning|supply chain
BRU2C|Billing and Revenue, Usage to Cash|brim
BRSOM|Billing and Revenue, Subscription Order Management|brim
TB120|SAP Business One|b1
FSM|Field Service Management
SAC|Data Analyst, SAP Analytics Cloud|data
BW4H|Data Engineer, BW/4HANA|data
HAMOD|Data Engineer, SAP HANA|data
DBADM|Database Administrator, SAP HANA|basis
BCBDC|SAP Business Data Cloud|data
BDCDA|Data Architect, SAP Business Data Cloud|data
AIG|SAP Generative AI Developer|artificial intelligence
CPE|Backend Developer, Cloud Application Programming Model|cap btp
LCNC|SAP Build Developer|low code btp
FIORD|SAP Fiori Application Developer|ui5
FIOAD|SAP Fiori System Administration|basis
ADBTP|SAP BTP Administrator|basis
SEC|Security Administrator|basis grc
WME|WalkMe Digital Adoption Consultant
LIXEA|Enterprise Architecture Consultant, LeanIX
SIGBT|Business Transformation Consultant|signavio
SIGVT|Validating Business Transformation|signavio
SIGPM|Process Management Consultant, Signavio
SIGDA|Process Data Analyst, Signavio|data
ARSUM|Ariba Supplier Management|procurement
ARSOR|Ariba Sourcing|procurement
ARP2P|Ariba Procurement
ARCON|Ariba Contracts|procurement
ARCIG|Managed Gateway for Spend Management|ariba
ARSCC|Business Network Supply Chain|ariba
ACDET|Ariba Strategic Sourcing Suite|procurement
TFG51|Fieldglass Contingent Workforce Management
TFG61|Fieldglass Services Procurement
CR125|Concur Request
CT325|Concur Travel
CI325|Concur Invoice
CE325|Concur Expense
C4H22|SAP Engagement Cloud, Emarsys|marketing
C4H62|SAP Customer Data Cloud
C4H63|SAP Customer Data Platform
C4HCX|Solution Architect, Customer Experience
BCSBS|Positioning the Autonomous Enterprise|sales
BCBAI|Positioning SAP Business AI|sales
BCBTP|Positioning SAP BTP|sales
BCSPM|Positioning Spend Management|sales
BCSBN|Positioning Supply Chain Management|sales
BCFIN|Positioning Financial Management|sales
BCSSS|Positioning Sustainability Solutions|sales
BCBTM|Positioning Business Transformation Management|sales
BCSCX|Positioning Customer Experience|sales` },

  // Microsoft prices depend on your country. One per line: code | name | extra search words | 1 = Fundamentals, 0 = price not confirmed
  ms: { low: 50, high: 83, usLow: 99, usHigh: 165, link: 'https://learn.microsoft.com/en-us/credentials/certifications/browse/?terms=', list: `
AZ-900|Azure Fundamentals|cloud beginner|1
AI-901|Azure AI Fundamentals|artificial intelligence beginner|1
DP-900|Azure Data Fundamentals|beginner|1
SC-900|Security, Compliance and Identity Fundamentals|cyber beginner|1
AB-900|Microsoft 365 Copilot and Administration Fundamentals|office beginner|1
PL-900|Power Platform Fundamentals|beginner|1
PL-300|Power BI Data Analyst|powerbi excel
AZ-104|Azure Administrator|cloud
AZ-305|Azure Solutions Architect Expert|cloud infrastructure
AZ-400|DevOps Engineer Expert|cloud
AZ-401|Agentic DevOps|cloud
AZ-700|Azure Network Engineer|cloud networking
AZ-140|Azure Virtual Desktop|cloud
AZ-120|Azure for SAP Workloads|cloud basis
AZ-802|Windows Server|infrastructure
AI-103|AI Apps and Agents Developer|artificial intelligence azure
AI-200|AI Cloud Developer|artificial intelligence azure
AI-300|Machine Learning Operations Engineer|artificial intelligence data scientist
AI-500|Multi-Agent AI Solutions Expert|artificial intelligence
DP-300|Azure Database Administrator|sql
DP-420|Azure Cosmos DB Developer|data
DP-600|Fabric Analytics Engineer|data
DP-700|Fabric Data Engineer|data
DP-750|Azure Databricks Data Engineer
DP-800|SQL AI Developer|database
SC-100|Cybersecurity Architect Expert|cyber security
SC-200|Security Operations Analyst|cyber
SC-300|Identity and Access Administrator|cyber security
SC-401|Information Security Administrator|cyber
SC-500|End-to-End Security|cyber azure cloud
MD-102|Endpoint Administrator|365 intune
MS-700|Teams Administrator|365
MS-721|Collaboration Communications Systems Engineer|teams
AB-100|Agentic AI Business Solutions Architect
AB-210|Dynamics 365 Sales AI Consultant|crm
AB-250|Dynamics 365 Contact Center AI|crm
AB-330|Dynamics 365 Supply Chain AI
AB-400|Power Platform Developer
AB-410|Intelligent Applications Builder|power apps
AB-620|AI Agent Builder|copilot studio
AB-650|Microsoft 365 and AI Services Administrator
MB-230|Dynamics 365 Customer Service Consultant|crm
MB-310|Dynamics 365 Finance Consultant|accounting
MB-330|Dynamics 365 Supply Chain Consultant
MB-500|Dynamics 365 Finance and Operations Developer
MB-800|Business Central Functional Consultant|dynamics accounting
MB-820|Business Central Developer|dynamics
AB-730|AI Business Professional||0
AB-731|AI Transformation Leader||0
GH-900|GitHub Foundations|beginner|0
GH-100|GitHub Administration||0
GH-200|GitHub Actions|devops|0
GH-300|GitHub Copilot|ai|0
GH-500|GitHub Advanced Security||0
GH-600|Developing in Agentic AI Systems|github|0` },

  // Study abroad. Amounts are in the country's own money, for a one-year master's. [label, amount, note]
  rates: { USD: 1495, GBP: 1900, EUR: 1600, CAD: 1042 },   // naira you pay for one, open market, 23 Dec 2026
  abroad: [
    { n: 'United Kingdom', cur: 'GBP', s: '£', what: 'Most master’s courses take one year.',
      cost: [['Tuition', 18000, 'International fees run from about £13,000 to £35,000'], ['Living costs', 10827, 'The amount you must show for 9 months outside London. In London it is £14,130'], ['Visa', 558, ''], ['Health surcharge', 1164, 'Our working for a one-year course, from £776 a year']],
      steps: ['Choose 3 to 5 courses and check the entry grade and English rule for each.', 'Get your transcript, references, personal statement and CV ready.', 'Apply, usually from September to spring for a September start. Many courses close early.', 'Accept an offer and pay the deposit. The university then sends your CAS, the number you need for the visa.', 'Keep the full amount in your account for 28 days in a row before you apply.', 'Take the TB test at an approved clinic, then apply for the visa online.'],
      aid: [['Chevening', 'https://www.chevening.org/', 'Full cost. The last round closed on 6 October 2026'], ['Commonwealth Scholarships', 'https://cscuk.fcdo.gov.uk/', 'Full cost. The last master’s round closed on 20 October 2026']],
      links: [['UK student visa', 'https://www.gov.uk/student-visa']] },
    { n: 'Canada', cur: 'CAD', s: 'CA$', what: 'Master’s courses take one to two years. These costs are for one year.',
      cost: [['Tuition', 24028, 'The average for international postgraduates in 2025/26'], ['Living costs', 23448, 'The amount one student must show outside Quebec, since 1 September 2026'], ['Study permit and biometrics', 235, 'CA$150 and CA$85']],
      steps: ['Choose a public university or a school on Canada’s approved list (DLI).', 'Take an English test if the school asks for one.', 'Apply 9 to 12 months before the start date.', 'Accept the offer and get your letter of acceptance.', 'Show tuition, living costs and travel money, with where the money came from.', 'Apply for the study permit online and give your biometrics.'],
      aid: [['Scholarships for international students', 'https://www.educanada.ca/scholarships-bourses/', 'Official list'], ['University funding', 'https://www.educanada.ca/', 'Research master’s courses often pay a stipend, so ask the department']],
      links: [['Canada study permit', 'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html']] },
    { n: 'Germany', cur: 'EUR', s: '€', what: 'Most public universities charge no tuition. Master’s courses usually take two years. These costs are for one year.',
      cost: [['Tuition', 0, 'Free at most public universities. Some courses and private schools charge'], ['Semester fees', 600, 'Our estimate for two semesters. They run from about €70 to €430 each'], ['Living costs', 11904, 'Paid into a blocked account, then released to you at €992 a month'], ['Visa', 75, 'Confirm with the German mission']],
      steps: ['Find courses taught in English in the DAAD course list.', 'Check that your degree is accepted and take an English test.', 'Apply directly or through uni-assist. Winter courses often close between March and July.', 'Open a blocked account and pay in the living costs.', 'Arrange health insurance.', 'Book the visa appointment early, because waiting times can be long.'],
      aid: [['DAAD scholarships', 'https://www.daad.de/en/', 'Monthly allowance. Closing dates differ by course']],
      links: [['Money rules for students', 'https://www.make-it-in-germany.com/en/study-training/studies-in-germany/complete/securing-funding'], ['uni-assist', 'https://www.uni-assist.de/en/']] },
    { n: 'Another country', cur: 'USD', s: '$', what: 'Enter the figures from the university and the embassy website.', cost: [['Tuition', 0, ''], ['Living costs', 0, ''], ['Visa and health cover', 0, '']], steps: ['Take the fee from the university’s own page.', 'Take the living cost and visa fee from the embassy or government website.', 'Ask about scholarships before you pay any deposit.'], aid: [], links: [] }
  ],
  ielts: 299000,                 // naira, IELTS Academic in Nigeria. The UKVI version is 315,500

  videos: [
    ['How to manage a \u20a6200,000 salary in 2026', 'm2v_bNCHgWI'], ['You earn \u20a6300,000 monthly. What should you do with your money?', 'il-1SRC1bO8'],
    ['How to budget, save and grow wealth in Nigeria', '-dZ85sVE3BI'], ['How to save your first \u20a6100k as a graduate', '2R-sJufQBQA'],
    ['You must be intentional to save money in Nigeria', 'Vbps_DTxccw'], ['9 simple ways to save money as a Nigerian student', '6QEzzU2iuNA']
  ],

  // low and high price in naira. src 'j' = seen on Jumia in December 2026, 'e' = our estimate
  gifts: [
    { n: 'Perfume gift set', lo: 13500, hi: 16500, src: 'j', who: 'any', q: 'perfume gift set' }, { n: 'Men\u2019s gift box (watch, wallet, belt, pen)', lo: 27000, hi: 35000, src: 'j', who: 'him', q: 'men gift set watch wallet' },
    { n: 'Ladies\u2019 watch and jewellery set', lo: 33000, hi: 46000, src: 'j', who: 'her', q: 'ladies wristwatch jewelry set' }, { n: 'Air fryer', lo: 30000, hi: 100000, src: 'j', who: 'any', q: 'air fryer' },
    { n: 'Cake', lo: 25000, hi: 70000, src: 'e', who: 'any' }, { n: 'Dinner for two', lo: 40000, hi: 120000, src: 'e', who: 'any' }, { n: 'Flowers and a card', lo: 20000, hi: 60000, src: 'e', who: 'her' },
    { n: 'Handbag', lo: 25000, hi: 90000, src: 'e', who: 'her', q: 'ladies handbag' }, { n: 'Spa or massage session', lo: 30000, hi: 90000, src: 'e', who: 'any' }, { n: 'Shoes', lo: 30000, hi: 100000, src: 'e', who: 'any', q: 'shoes' },
    { n: 'Native wear, fabric and sewing', lo: 40000, hi: 150000, src: 'e', who: 'any' }, { n: 'Wireless earbuds', lo: 15000, hi: 60000, src: 'e', who: 'him', q: 'wireless earbuds' }, { n: 'Printed photo book or frame', lo: 15000, hi: 45000, src: 'e', who: 'any' },
    { n: 'Weekend away, one night', lo: 100000, hi: 350000, src: 'e', who: 'any' }
  ],

  banks: [
    { n: 'OPay', steps: ['Open OPay and tap Me, then Transaction History.', 'Tap the three dots at the top right, then Download.', 'Choose the start and end dates.', 'Confirm your email and submit. Choose PDF if it asks.'] },
    { n: 'PalmPay', steps: ['Open PalmPay and tap Me, then Transaction History.', 'Tap Download at the top right.', 'Choose the dates.', 'Enter your email. The statement is sent there.'] },
    { n: 'Moniepoint', steps: ['On the home page, tap See more or View all under recent transactions.', 'Tap the download icon at the top right.', 'Choose your email and the date range.', 'Choose PDF, then tap Export or Generate.'] },
    { n: 'Other banks', steps: ['In your bank app, look for Statement or Account statement, often under your account or More.', 'Choose the last 7 days, and PDF.', 'Send it to your email or download it.', 'Not there? Ask your bank to email you a weekly statement.'] }
  ],
  // Your paid YouTube page. Paste the full link, e.g. 'https://www.youtube.com/@yourchannel/join'.
  // While it is empty, How to opens the assistant instead.
  howto: '',

  // Messages shown outside the app to people who turned them on. Dates are month-day. {name} becomes the person's own first name.
  // Any other day shows the day's scripture and saving step.
  messages: {
    '12-25': { title: 'Merry Christmas, {name}!', image: 'christmas.png', body: '“For there is born to you today, in David’s city, a Savior, who is Christ the Lord.” Luke 2:11. Share love today, and keep a little aside for January.' },
    '01-01': { title: 'Happy New Year, {name}!', image: 'newyear.png', body: '“They are new every morning. Great is your faithfulness.” Lamentations 3:23. Choose one savings target for the year and start small this week.' }
  },

  // The assistant's own guide: k = words to listen for, a = answer, p = page to open
  help: [
    { k: 'add upload statement pdf file import bank', a: 'Tap Add PDF, choose the statement from your phone, check the transactions, then tap Save. The PDF itself is not kept.', p: 'add' },
    { k: 'locked protected pdf open statement password', a: 'If your PDF has a password, choose it as normal and the app will ask you for it. The password is used once and not saved.', p: 'add' },
    { k: 'opay palmpay moniepoint download get statement weekly daily', a: 'Download the last 7 days as a PDF from your bank app once a week. I have the steps for OPay, PalmPay, Moniepoint and other banks.', p: 'stm' },
    { k: 'cash record expense received manually enter', a: 'On Add PDF, use Add cash. You can record money you spent or money you received.', p: 'add' },
    { k: 'save more reduce cut less stop spending waste broke tips', a: 'Start with your biggest category on Analysis and set a budget for it. Save a share the same day money comes in, before you spend. Then look at bank charges and subscriptions, which are easy to miss.', p: 'ana' },
    { k: 'budget limit set safe spend', a: 'On Home, tap Set a budget. Give a monthly limit for everything or for each category, and Home shows what is safe to spend each day.', p: 'home' },
    { k: 'savings plan percent share weekly much income', a: 'The Save page takes a share of all money you receive and spreads it over the coming weeks. Move the slider to change the share.', p: 'save' },
    { k: 'target goal rent car fund saving', a: 'On Save, tap Add a target. Enter the amount and date, and you will see what it needs each week.', p: 'save' },
    { k: 'analysis year month quarter compare report chart category', a: 'Analysis shows any week, month, quarter, year or dates you choose, by category, by person paid and by day.', p: 'ana' },
    { k: 'wrong category change edit correct transaction delete', a: 'Open Transactions, tap the one you want, then change its description, amount or category, or delete it. Similar ones can change with it.', p: 'list' },
    { k: 'invest investment treasury bills bond gold land market fund', a: 'I can show you common options with their latest checked rates, risk and official links. This is information, not advice.', p: 'inv' },
    { k: 'forex trader trading client profit loss', a: 'In Trader book, Client money records who sent you what and when to return it, with reminders. My own trading keeps your investment, profits, losses and costs separate.', p: 'fx' },
    { k: 'certification certificate course exam training pmp aws sap microsoft lwn', a: 'Open Invest and learn and type a course in the search box. You can find LWN Academy, SAP and Microsoft there, or search the web for any other cost. Tap Save for it to get a weekly amount.', p: 'inv' },
    { k: 'study abroad masters master msc university visa canada germany scholarship school ielts', a: 'Study abroad shows the costs, steps and scholarships for the UK, Canada and Germany, and turns the total into a weekly amount to save.', p: 'abr' },
    { k: 'birthday gift wife husband spouse anniversary present', a: 'Add the day under Birthdays and gifts. You get ideas with prices, and a weekly amount to save.', p: 'occ' },
    { k: 'reminder alarm calendar notify remind', a: 'Reminders puts a repeating alarm on your phone calendar for saving, scripture or adding your statement.', p: 'rem' },
    { k: 'backup restore new phone move records lost transfer', a: 'In Profile and settings, tap Back up my records and keep the file safe. On the new phone, tap Restore a backup.', p: 'rec' },
    { k: 'photo picture name profile', a: 'Add your name and photo in Profile and settings.', p: 'rec' },
    { k: 'scripture bible verse christmas theme turn off', a: 'You can turn the daily scripture and the festive themes on or off in Profile and settings.', p: 'rec' },
    { k: 'safe private privacy security data see records', a: 'Your records stay with you: the PDF is never kept, and questions about your own figures are answered without sending them anywhere. The app never needs your bank PIN or password.', p: 'rec' },
    { k: 'login sign signin password lock forgot forgotten reset recovery code account signout', a: 'In the installed app, Profile and settings has your sign-in, where you can change your password, sign out or make a new recovery code. If you forget your password, tap Forgot your password on the sign-in screen and use your recovery code.', p: 'rec' },
    { k: 'share app friend link', a: 'Open More and tap Share this app.', p: '' }
  ],
  bible: { android: 'https://play.google.com/store/apps/details?id=com.sirma.mobile.bible.android', ios: 'https://apps.apple.com/app/bible/id282935706', web: 'https://www.bible.com/app' }
};
