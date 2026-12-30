/* EVERYTHING HERE CAN BE EDITED WITHOUT TOUCHING THE APP'S CODE.
   Change rates, links, prices and greetings, save, and upload this one file.
   Every user gets the new version the next time they open the app online. */
const CONTENT = {
  checked: '2026-12-24',        // the day the prices and links below were last checked
  usd: 1400,                    // naira per dollar, official market close, 23 Dec 2026

  // Shown to every user when they open the app on these days. {name} becomes their own name.
  greetings: {
    christmas: { title: 'Merry Christmas, {name}!', body: 'Christmas is a season to share love. May your home be full of peace, laughter and good food today, and may you have enough to share. Thank you for letting us walk with you this year.', from: 'With love, from TRUESAVINGS by TRUEHEPHZIBAH TECHNOLOGIES' },
    newyear: { title: 'Happy New Year, {name}!', body: 'A new year, a clean page. May the work of your hands be blessed, may you owe less, save more and give gladly. One small step this week is enough to begin.', from: 'With love, from TRUESAVINGS by TRUEHEPHZIBAH TECHNOLOGIES' }
  },
  // Ready-made wishes a user can edit and send to people they love
  wishes: {
    christmas: 'Merry Christmas, {to}! I thank God for you today. May this season bring you love, peace and more than enough. Enjoy every moment. From {me}.',
    newyear: 'Happy New Year, {to}! May this year open good doors for you, and may God establish the work of your hands. From {me}.'
  },

  // King James Version (public domain): [reference, text, a small step for today, topic]
  // The app links each one to the NKJV on YouVersion. To show NKJV text here you need the publisher's rules or permission.
  verses: {
    day: [
      ["Psalm 23:1", "The LORD is my shepherd; I shall not want."],
      ["John 14:6", "I am the way and the truth and the life. No one comes to the Father except through Me."],
      ["Isaiah 41:10", "Do not fear, for I am with you; do not be afraid, for I am your God. I will strengthen you; I will surely help you; I will uphold you with My right hand of righteousness."],
      ["Romans 8:28", "And we know that God works all things together for the good of those who love Him, who are called according to His purpose."],
      ["Psalm 118:24", "This is the day that the LORD has made; we will rejoice and be glad in it."],
      ["Philippians 4:13", "I can do all things through Christ who gives me strength."],
      ["John 3:16", "For God so loved the world that He gave His one and only Son, that everyone who believes in Him shall not perish but have eternal life."],
      ["Proverbs 3:5-6", "Trust in the LORD with all your heart, and lean not on your own understanding; in all your ways acknowledge Him, and He will make your paths straight."],
      ["Matthew 11:28", "Come to Me, all you who are weary and burdened, and I will give you rest."],
      ["Psalm 46:1", "God is our refuge and strength, an ever-present help in times of trouble."],
      ["Jeremiah 29:11", "For I know the plans I have for you, declares the LORD, plans to prosper you and not to harm you, to give you a future and a hope."],
      ["1 Corinthians 13:4", "Love is patient, love is kind. It does not envy, it does not boast, it is not proud."],
      ["Isaiah 40:31", "But those who wait upon the LORD will renew their strength; they will mount up with wings like eagles; they will run and not grow weary, they will walk and not faint."],
      ["Romans 15:13", "Now may the God of hope fill you with all joy and peace as you believe in Him, so that you may overflow with hope by the power of the Holy Spirit."],
      ["Psalm 121:2", "My help comes from the LORD, the Maker of heaven and earth."],
      ["Joshua 1:9", "Have I not commanded you to be strong and courageous? Do not be afraid; do not be discouraged, for the LORD your God is with you wherever you go."],
      ["John 14:27", "Peace I leave with you; My peace I give to you. I do not give to you as the world gives. Do not let your hearts be troubled; do not be afraid."],
      ["Galatians 5:22-23", "But the fruit of the Spirit is love, joy, peace, patience, kindness, goodness, faithfulness, gentleness, and self-control. Against such things there is no law."],
      ["Lamentations 3:22", "Because of the loving devotion of the LORD we are not consumed, for His mercies never fail."],
      ["Ephesians 2:8-9", "For it is by grace you have been saved through faith, and this not from yourselves; it is the gift of God, not by works, so that no one can boast."],
      ["Psalm 27:1", "The LORD is my light and my salvation—whom shall I fear? The LORD is the stronghold of my life—whom shall I dread?"],
      ["Matthew 5:16", "In the same way, let your light shine before men, that they may see your good deeds and glorify your Father in heaven."],
      ["2 Corinthians 5:17", "Therefore if anyone is in Christ, he is a new creation. The old has passed away. Behold, the new has come!"],
      ["Psalm 34:8", "Taste and see that the LORD is good; blessed is the man who takes refuge in Him!"],
      ["Hebrews 11:1", "Now faith is the assurance of what we hope for and the certainty of what we do not see."],
      ["Numbers 6:24-26", "‘May the LORD bless you and keep you; may the LORD cause His face to shine upon you and be gracious to you; may the LORD lift up His countenance toward you and give you peace.’"],
      ["John 8:12", "I am the light of the world. Whoever follows Me will never walk in the darkness, but will have the light of life."],
      ["Philippians 4:6", "Be anxious for nothing, but in everything, by prayer and petition, with thanksgiving, present your requests to God."],
      ["Psalm 91:1", "He who dwells in the shelter of the Most High will abide in the shadow of the Almighty."],
      ["1 John 4:19", "We love because He first loved us."],
      ["Micah 6:8", "He has shown you, O man, what is good. And what does the LORD require of you but to act justly, to love mercy, and to walk humbly with your God?"],
      ["Romans 8:39", "Neither height nor depth, nor anything else in all creation, will be able to separate us from the love of God that is in Christ Jesus our Lord."],
      ["Psalm 100:5", "For the LORD is good, and His loving devotion endures forever; His faithfulness continues to all generations."],
      ["Colossians 3:23-24", "Whatever you do, work at it with your whole being, for the Lord and not for men, because you know that you will receive an inheritance from the Lord as your reward. It is the Lord Christ you are serving."],
      ["John 15:5", "I am the vine and you are the branches. The one who remains in Me, and I in him, will bear much fruit. For apart from Me you can do nothing."],
      ["Isaiah 26:3", "You will keep in perfect peace the steadfast of mind, because he trusts in You."],
      ["Matthew 7:7", "Ask, and it will be given to you; seek, and you will find; knock, and the door will be opened to you."],
      ["Psalm 119:105", "Your word is a lamp to my feet and a light to my path."],
      ["Romans 5:8", "But God proves His love for us in this: While we were still sinners, Christ died for us."],
      ["Zephaniah 3:17", "The LORD your God is among you; He is mighty to save. He will rejoice over you with gladness; He will quiet you with His love; He will rejoice over you with singing."],
      ["Hebrews 13:8", "Jesus Christ is the same yesterday and today and forever."],
      ["Psalm 16:11", "You have made known to me the path of life; You will fill me with joy in Your presence, with eternal pleasures at Your right hand."],
      ["Ephesians 3:20-21", "Now to Him who is able to do immeasurably more than all we ask or imagine, according to His power that is at work within us, to Him be the glory in the church and in Christ Jesus throughout all generations, forever and ever. Amen."],
      ["John 13:34", "A new commandment I give you: Love one another. As I have loved you, so you also must love one another."],
      ["Deuteronomy 31:6", "Be strong and courageous; do not be afraid or terrified of them, for it is the LORD your God who goes with you; He will never leave you nor forsake you."],
      ["Proverbs 18:10", "The name of the LORD is a strong tower; the righteous run to it and are safe."],
      ["1 Peter 5:7", "Cast all your anxiety on Him, because He cares for you."],
      ["Psalm 37:4", "Delight yourself in the LORD, and He will give you the desires of your heart."],
      ["Romans 12:2", "Do not be conformed to this world, but be transformed by the renewing of your mind. Then you will be able to test and approve what is the good, pleasing, and perfect will of God."],
      ["Matthew 6:33", "But seek first the kingdom of God and His righteousness, and all these things will be added unto you."],
      ["Isaiah 43:2", "When you pass through the waters, I will be with you; and when you go through the rivers, they will not overwhelm you. When you walk through the fire, you will not be scorched; the flames will not set you ablaze."],
      ["James 1:17", "Every good and perfect gift is from above, coming down from the Father of the heavenly lights, with whom there is no change or shifting shadow."],
      ["Psalm 103:1", "Bless the LORD, O my soul; all that is within me, bless His holy name."],
      ["John 11:25", "I am the resurrection and the life. Whoever believes in Me will live, even though he dies."],
      ["2 Timothy 1:7", "For God has not given us a spirit of fear, but of power, love, and self-control."],
      ["Psalm 139:14", "I praise You, for I am fearfully and wonderfully made. Marvelous are Your works, and I know this very well."],
      ["Galatians 6:9", "Let us not grow weary in well-doing, for in due time we will reap a harvest if we do not give up."],
      ["Matthew 19:26", "With man this is impossible, but with God all things are possible."],
      ["Psalm 30:5", "For His anger is fleeting, but His favor lasts a lifetime. Weeping may stay the night, but joy comes in the morning."],
      ["Colossians 3:13", "Bear with one another and forgive any complaint you may have against someone else. Forgive as the Lord forgave you."],
      ["Nehemiah 8:10", "Do not grieve, for the joy of the LORD is your strength."],
      ["1 John 1:9", "If we confess our sins, He is faithful and just to forgive us our sins and to cleanse us from all unrighteousness."],
      ["Psalm 55:22", "Cast your burden upon the LORD and He will sustain you; He will never let the righteous be shaken."],
      ["John 10:10", "I have come that they may have life, and have it in all its fullness."],
      ["Isaiah 54:17", "No weapon formed against you shall prosper, and you will refute every tongue that accuses you. This is the heritage of the servants of the LORD, and their vindication is from Me, declares the LORD."],
      ["Ephesians 4:32", "Be kind and tenderhearted to one another, forgiving each other just as in Christ God forgave you."],
      ["Psalm 34:18", "The LORD is near to the brokenhearted; He saves the contrite in spirit."],
      ["Romans 10:9", "If you confess with your mouth, “Jesus is Lord,” and believe in your heart that God raised Him from the dead, you will be saved."],
      ["Proverbs 16:3", "Commit your works to the LORD and your plans will be achieved."],
      ["Psalm 23:4", "Even though I walk through the valley of the shadow of death, I will fear no evil, for You are with me; Your rod and Your staff, they comfort me."],
      ["Exodus 14:14", "The LORD will fight for you; you need only to be still."],
      ["Psalm 145:18", "The LORD is near to all who call on Him, to all who call out to Him in truth."],
      ["John 16:33", "I have told you these things so that in Me you may have peace. In the world you will have tribulation. But take courage; I have overcome the world!"],
      ["1 Thessalonians 5:16-18", "Rejoice at all times. Pray without ceasing. Give thanks in every circumstance, for this is God’s will for you in Christ Jesus."],
      ["Habakkuk 3:19", "GOD the Lord is my strength; He makes my feet like those of a deer; He makes me walk upon the heights!"],
      ["Psalm 19:1", "The heavens declare the glory of God; the skies proclaim the work of His hands."],
      ["Matthew 28:20", "And surely I am with you always, even to the end of the age."],
      ["Isaiah 60:1", "Arise, shine, for your light has come, and the glory of the LORD rises upon you."],
      ["James 1:5", "Now if any of you lacks wisdom, he should ask God, who gives generously to all without finding fault, and it will be given to him."],
      ["Psalm 133:1", "Behold, how good and pleasant it is when brothers live together in harmony!"],
      ["2 Corinthians 12:9", "My grace is sufficient for you, for My power is perfected in weakness."],
      ["Romans 8:31", "If God is for us, who can be against us?"],
      ["Psalm 28:7", "The LORD is my strength and my shield; my heart trusts in Him, and I am helped. Therefore my heart rejoices, and I give thanks to Him with my song."],
      ["1 Samuel 16:7", "Man sees the outward appearance, but the LORD sees the heart."],
      ["John 1:5", "The Light shines in the darkness, and the darkness has not overcome it."],
      ["Hebrews 4:16", "Let us then approach the throne of grace with confidence, so that we may receive mercy and find grace to help us in our time of need."],
      ["Psalm 90:12", "So teach us to number our days, that we may present a heart of wisdom."],
      ["Matthew 5:9", "Blessed are the peacemakers, for they will be called sons of God."],
      ["Revelation 21:4", "‘He will wipe away every tear from their eyes,’ and there will be no more death or mourning or crying or pain, for the former things have passed away."],
      ["Proverbs 4:23", "Guard your heart with all diligence, for from it flow springs of life."],
      ["Psalm 62:1", "In God alone my soul finds rest; my salvation comes from Him."],
      ["Luke 1:37", "For no word from God will ever fail."],
      ["Galatians 2:20", "I have been crucified with Christ, and I no longer live, but Christ lives in me. The life I live in the body, I live by faith in the Son of God, who loved me and gave Himself up for me."],
      ["Psalm 147:3", "He heals the brokenhearted and binds up their wounds."],
      ["1 John 4:18", "There is no fear in love, but perfect love drives out fear, because fear involves punishment. The one who fears has not been perfected in love."],
      ["Isaiah 9:6", "For unto us a child is born, unto us a son is given, and the government will be upon His shoulders. And He will be called Wonderful Counselor, Mighty God, Everlasting Father, Prince of Peace."],
      ["Romans 12:12", "Be joyful in hope, patient in affliction, persistent in prayer."],
      ["Psalm 51:10", "Create in me a clean heart, O God, and renew a right spirit within me."],
      ["Ephesians 6:10", "Finally, be strong in the Lord and in His mighty power."],
      ["John 8:36", "So if the Son sets you free, you will be free indeed."],
      ["Psalm 4:8", "I will lie down and sleep in peace, for You alone, O LORD, make me dwell in safety."],
      ["Psalm 100:4", "Enter His gates with thanksgiving and His courts with praise; give thanks to Him and bless His name."],
      ["Proverbs 17:17", "A friend loves at all times, and a brother is born for adversity."],
      ["Colossians 3:15", "Let the peace of Christ rule in your hearts, for to this you were called as members of one body. And be thankful."],
      ["Psalm 107:1", "Give thanks to the LORD, for He is good; His loving devotion endures forever."],
      ["Hebrews 12:2", "Let us fix our eyes on Jesus, the author and perfecter of our faith, who for the joy set before Him endured the cross, scorning its shame, and sat down at the right hand of the throne of God."],
      ["Matthew 22:37", "Love the Lord your God with all your heart and with all your soul and with all your mind."],
      ["Psalm 143:8", "Let me hear Your loving devotion in the morning, for I have put my trust in You. Teach me the way I should walk, for to You I lift up my soul."],
      ["1 Corinthians 16:14", "Do everything in love."],
      ["Deuteronomy 8:18", "But remember that it is the LORD your God who gives you the power to gain wealth, in order to confirm His covenant that He swore to your fathers even to this day."],
      ["Psalm 84:11", "For the LORD God is a sun and a shield; the LORD gives grace and glory; He withholds no good thing from those who walk with integrity."],
      ["John 15:13", "Greater love has no one than this, that he lay down his life for his friends."],
      ["Proverbs 15:1", "A gentle answer turns away wrath, but a harsh word stirs up anger."],
      ["Isaiah 55:8", "“For My thoughts are not your thoughts, neither are your ways My ways,” declares the LORD."],
      ["Psalm 56:3", "When I am afraid, I put my trust in You."],
      ["Romans 12:18", "If it is possible on your part, live at peace with everyone."],
      ["Philippians 4:19", "And my God will supply all your needs according to His glorious riches in Christ Jesus."],
      ["Psalm 118:6", "The LORD is on my side; I will not be afraid. What can man do to me?"],
      ["Proverbs 11:25", "A generous soul will prosper, and he who refreshes others will himself be refreshed."],
      ["2 Thessalonians 3:3", "But the Lord is faithful, and He will strengthen you and guard you from the evil one."]
    ],
    xmas: [["Luke 2:11", "Today in the city of David a Savior has been born to you. He is Christ the Lord!"], ["Isaiah 9:6", "For unto us a child is born, unto us a son is given, and the government will be upon His shoulders. And He will be called Wonderful Counselor, Mighty God, Everlasting Father, Prince of Peace."], ["John 3:16", "For God so loved the world that He gave His one and only Son, that everyone who believes in Him shall not perish but have eternal life."]],
    newyear: [["Isaiah 43:19", "Behold, I am about to do something new; even now it is coming. Do you not see it? Indeed, I will make a way in the wilderness and streams in the desert."], ["Lamentations 3:23", "They are new every morning; great is Your faithfulness!"], ["Psalm 90:17", "May the favor of the Lord our God rest upon us; establish for us the work of our hands—yes, establish the work of our hands!"]]
  },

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
    ['How to save your first \u20a6100k as a graduate', '2R-sJufQBQA'],
    ['You must be intentional to save money in Nigeria', 'Vbps_DTxccw'], ['9 simple ways to save money as a Nigerian student', '6QEzzU2iuNA']
  ],

  // Money lessons, shown on the Learn page. Each one: title, one line, the lesson, an example in naira, and one step for today.
  lessons: [
    { icon: 'bars', t: 'The 50/30/20 rule', s: 'A simple way to split your take-home pay',
      p: ['Split the money you take home each month into three parts: 50% for needs, 30% for wants and 20% for savings or paying off debt.', 'Needs are things you must pay: rent, food, transport, school fees, light and data. Wants are things you enjoy but could cut: eating out, outings, new clothes and gadgets.', 'If your needs already take more than half, start with what you can, such as 60/30/10, and raise your savings as your income grows.'],
      ex: 'Take-home pay of \u20a6300,000: \u20a6150,000 for needs, \u20a690,000 for wants and \u20a660,000 for savings.',
      step: 'Add up last month\u2019s spending on needs and see what share of your pay it took.' },
    { icon: 'save', t: 'Pay yourself first', s: 'Save before you spend, not after',
      p: ['When money comes in, move your savings out first, the same day. Then live on what is left.', 'If you wait to save what remains at the end of the month, there is usually nothing left. Saving first makes it a habit, not a hope.', 'Make it automatic where you can: a standing order or auto-save on payday, into an account you do not use for spending.'],
      ex: 'Your \u20a6300,000 salary lands on the 25th. That morning, \u20a660,000 goes into savings, and you plan the month on \u20a6240,000.',
      step: 'Open Budget, see this week\u2019s amount, and move it now.' },
    { icon: 'up', t: 'The Rule of 72', s: 'How fast money doubles, or loses value',
      p: ['Divide 72 by the yearly rate to estimate how many years it takes for money to double.', 'It works for interest you earn, and for prices: if prices rise by 24% a year, they double in about 3 years, so money left idle buys half as much.', 'It is a quick estimate, not an exact figure, and it assumes the rate stays the same each year.'],
      ex: 'At 18% a year, \u20a6500,000 becomes about \u20a61,000,000 in 4 years (72 \u00f7 18 = 4). At 12%, it takes about 6 years.',
      step: 'Take the rate on your savings and divide 72 by it. How many years to double?' },
    { icon: 'bank', t: 'Build an emergency fund', s: '3 to 6 months of needs, kept for emergencies only',
      p: ['Keep 3 to 6 months of your needs aside for things you did not plan for: losing a job, a hospital bill, a car repair.', 'Keep it somewhere safe that you can reach within a few days, such as a separate savings account.', 'Start small. One month first, then build up. Only use it for a real emergency, and refill it afterwards.'],
      ex: 'If your needs cost \u20a6150,000 a month, aim for \u20a6450,000 to \u20a6900,000. Start with \u20a6150,000.',
      step: 'Work out one month of needs. That is your first target.' }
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
    '12-25': { title: 'Merry Christmas, {name}!', image: 'christmas.png', body: '“Today in the city of David a Savior has been born to you. He is Christ the Lord!” Luke 2:11. Share love today, and keep a little aside for January.' },
    friday: { title: '{name}, it is savings day', body: 'Open TRUESAVINGS to see this week’s amount and put it aside before the weekend. “Precious treasures and oil are in the dwelling of the wise.” Proverbs 21:20' },
    '01-01': { title: 'Happy New Year, {name}!', image: 'newyear.png', body: '“They are new every morning; great is Your faithfulness!” Lamentations 3:23. Choose one savings target for the year and start small this week.' }
  },

  // The assistant's own guide: k = words to listen for, a = answer, p = page to open
  help: [
    { k: 'handwriting handwritten hand wrote written write book notebook photo picture snap scan screenshot read', a: 'Yes, if it is clear. Tap Add, then Scan your records. I read each line and show you what I found, so you can correct it before you save. Neat, printed or typed writing works best. If it is hard to read, you can type it in yourself.', p: 'add' },
    { k: 'plan birthday exam study', a: 'Birthday: open Special Moments, add the day and a gift, and I work out what to save each week. Exam or course: on Budget, tap Add a target, then enter the fee and the exam date. Studying abroad: open Study abroad to see the costs and a weekly amount.', p: 'save' },
    { k: 'excel word google sheet csv spreadsheet document file import', a: 'Tap Add, then choose Excel, Google Sheet or Word. I read the dates, items and amounts, and you check them before you save.', p: 'add' },
    { k: 'add upload statement pdf file import bank', a: 'Tap Add, then Choose file. Pick the statement from your phone, check the transactions, then tap Save. The PDF itself is not kept.', p: 'add' },
    { k: 'locked protected pdf open statement password', a: 'If your PDF has a password, choose it as normal and the app will ask you for it. The password is used once and not saved.', p: 'add' },
    { k: 'opay palmpay moniepoint download get statement weekly daily', a: 'Download the last 7 days as a PDF from your bank app once a week. I have the steps for OPay, PalmPay, Moniepoint and other banks.', p: 'stm' },
    { k: 'cash record expense received manually enter', a: 'Tap Add and use Input Manually. You can also tell me here, like: I spent 2,000 on transport.', p: 'add' },
    { k: 'save more reduce cut less stop spending waste broke tips', a: 'Start with your biggest category on Analysis and set a budget for it. Save a share the same day money comes in, before you spend. Then look at bank charges and subscriptions, which are easy to miss.', p: 'ana' },
    { k: 'budget limit set safe spend', a: 'On Budget, tap Set a periodic budget. Pick only what you want to budget for and type an amount. The same page then shows what is safe to spend each day.', p: 'save' },
    { k: 'savings plan percent share weekly much income', a: 'The Budget page takes a share of all money you receive and spreads it over the coming weeks. Move the slider to change the share.', p: 'save' },
    { k: 'target goal rent car fund saving', a: 'On Budget, tap Add a target. Enter the amount and date, and you will see what it needs each week.', p: 'save' },
    { k: 'analysis year month quarter compare report chart category', a: 'Analysis shows any week, month, quarter, year or dates you choose, by category, by person paid and by day.', p: 'ana' },
    { k: 'wrong category change edit correct transaction delete', a: 'Open Transactions, tap the one you want, then change its description, amount or category, or delete it. Similar ones can change with it.', p: 'list' },
    { k: 'invest investment retirement long term', a: 'I do not give investment advice, and TRUESAVINGS does not sell investments. On Budget, open Long-term to plan money you will leave for a year or more.', p: 'save' },
    { k: 'certification certificate course exam training pmp aws sap microsoft lwn', a: 'Open Courses and certificates and type a course in the search box. You can find LWN Academy, SAP and Microsoft there, or search the web for any other cost. Tap Save for it to get a weekly amount.', p: 'inv' },
    { k: 'study abroad masters master msc university visa canada germany scholarship school ielts', a: 'Study abroad shows the costs, steps and scholarships for the UK, Canada and Germany, and turns the total into a weekly amount to save.', p: 'abr' },
    { k: 'birthday gift wife husband spouse anniversary present', a: 'Add the day under Special Moments. You get ideas with prices, and a weekly amount to save.', p: 'occ' },
    { k: 'reminder alarm calendar notify remind', a: 'Reminders puts a repeating alarm on your phone calendar for saving, scripture or adding your statement.', p: 'rem' },
    { k: 'backup restore new phone move records lost transfer', a: 'In Profile and settings, tap Back up my records and keep the file safe. On the new phone, tap Restore a backup.', p: 'rec' },
    { k: 'photo picture name profile', a: 'Add your name and photo in Profile and settings.', p: 'rec' },
    { k: 'scripture bible verse christmas theme turn off', a: 'You can turn the daily scripture and the festive themes on or off in Profile and settings.', p: 'rec' },
    { k: 'safe private privacy security data see records', a: 'Your records stay with you: the PDF is never kept, and questions about your own figures are answered without sending them anywhere. The app never needs your bank PIN or password.', p: 'rec' },
    { k: 'login sign signin password lock forgot forgotten reset recovery code account signout', a: 'In the installed app, Profile and settings has your sign-in, where you can change your password, sign out or make a new recovery code. If you forget your password, tap Forgot your password on the sign-in screen and use your recovery code.', p: 'rec' },
    { k: 'share app friend link', a: 'Open Learn, then tap Share link or Share customized card.', p: '' }
  ],
  bible: { android: 'https://play.google.com/store/apps/details?id=com.sirma.mobile.bible.android', ios: 'https://apps.apple.com/app/bible/id282935706', web: 'https://www.bible.com/app' }
};
