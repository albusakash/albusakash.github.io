
(()=>{
const root=document.getElementById('akstudio'),site=root.querySelector('.site'),modal=root.querySelector('dialog');
const packages={
  "urac": {
    "poster": "assets/urac.webp",
    "banner": "    _   _ ___    _   ___\n   | | | | _ \\  /_\\ / __|\n   | |_| |   / / _ \\ (__\n    \\___/|_|_\\/_/ \\_\\___|\n   _.||_     _ _.|  _. _|_\n  (_|||_)|_|_>(_||<(_|_>| |"
  },
  "gamer-support": {
    "poster": "assets/gamer-support.webp",
    "banner": "      ___\n     / __|__ _ _ __  ___ _ _\n    | (_ / _` | '  \\/ -_) '_|\n     \\___\\__,_|_|_|_\\___|_|\n ___                         _\n/ __|_  _ _ __ _ __  ___ _ _| |_\n\\__ \\ || | '_ \\ '_ \\/ _ \\ '_|  _|\n|___/\\_,_| .__/ .__/\\___/_|  \\__|\n         |_|  |_|\n     _.||_     _ _.|  _. _|_\n    (_|||_)|_|_>(_||<(_|_>| |"
  },
  "youtube-triage": {
    "poster": "assets/youtube-triage.webp",
    "banner": "__   __       _____     _\n\\ \\ / /__ _  |_   _|  _| |__  ___\n \\ V / _ \\ || || || || | '_ \\/ -_)\n  |_|\\___/\\_,_||_| \\_,_|_.__/\\___|\n     _____    _\n    |_   _| _(_)__ _ __ _ ___\n      | || '_| / _` / _` / -_)\n      |_||_| |_\\__,_\\__, \\___|\n                    |___/\n       _.||_     _ _.|  _. _|_\n      (_|||_)|_|_>(_||<(_|_>| |"
  },
  "mac-support": {
    "poster": "assets/mac-support.webp",
    "banner": "         __  __\n        |  \\/  |__ _ __\n        | |\\/| / _` / _|\n        |_|  |_\\__,_\\__|\n ___                         _\n/ __|_  _ _ __ _ __  ___ _ _| |_\n\\__ \\ || | '_ \\ '_ \\/ _ \\ '_|  _|\n|___/\\_,_| .__/ .__/\\___/_|  \\__|\n         |_|  |_|\n     _.||_     _ _.|  _. _|_\n    (_|||_)|_|_>(_||<(_|_>| |"
  },
  "windows-support": {
    "poster": "assets/windows-support.webp",
    "banner": "__      ___         _\n\\ \\    / (_)_ _  __| |_____ __ _____\n \\ \\/\\/ /| | ' \\/ _` / _ \\ V  V (_-<\n  \\_/\\_/ |_|_||_\\__,_\\___/\\_/\\_//__/\n  ___                         _\n / __|_  _ _ __ _ __  ___ _ _| |_\n \\__ \\ || | '_ \\ '_ \\/ _ \\ '_|  _|\n |___/\\_,_| .__/ .__/\\___/_|  \\__|\n          |_|  |_|\n      _.||_     _ _.|  _. _|_\n     (_|||_)|_|_>(_||<(_|_>| |"
  }
};
const skills=[
['mac-support','Mac Support','Technology','Setup','Still explaining your Mac setup every time something goes wrong?','Get help that takes your Mac, accessories and previous fixes into account. You decide what gets remembered.','My monitor keeps disconnecting again.','You mentioned a dock last time. Does it still disconnect when you plug the display directly into your Mac?','Read SKILL.md and install Mac Support for me.','Your Mac model and macOS version help. Screenshots are optional. Confirm where your profile will be saved.','#79e7f6','<rect x="63" y="37" width="174" height="110" rx="10"/><path d="M116 164h68m-34-16v16M98 97q50-56 103 0t-103 0M126 80v10m46-10v10"/>'],
['windows-support','Windows Support','Technology','Setup','Your PC worked yesterday. What changed overnight?','Trace a problem through Windows updates, drivers and hardware changes. Keep a history of fixes if you choose.','My second screen stopped working after Windows restarted.','Is the screen connected directly or through a dock? In Settings → System → About, look for the Windows version and OS build. Those two details are enough to start.','Read SKILL.md and install Windows Support for me.','Skip device IDs and product keys. Checking current issues requires web access.','#8caeff','<path d="M80 55l63-10v50H80zM154 43l68-11v63h-68zM80 106h63v49l-63-10zM154 106h68v62l-68-11z"/>'],
['gamer-support','Gamer Support','Gaming','Setup','147 games in your library and still nothing to play?','You be Player One. I’ll be Player Two. Find a game, troubleshoot controller drift or ask for a hint without spoiling the ending.','A friend is coming over. What can we play in two hours without buying anything?','Let’s start with games you already have. Which device are you using, and do you have two controllers? I’ll look for games you can play on the same screen.','Read SKILL.md and install Gamer Support for me.','Bring one question or share your library. Prices and live availability need web access.','#cca4ff','<path d="M106 57Q72 54 62 126T111 126H189Q247 185 238 126T194 57Z M90 93h32m-16-16v32"/><circle cx="185" cy="99" r="6"/><circle cx="207" cy="81" r="6"/>'],
['urac','URAC','Productivity','Behaviour','Ever asked your AI a question and watched it start editing your files?','Understood? Repeat. Await Confirmation. Add four letters to your request to hear the plan before your assistant starts work.','URAC. Could we shorten this report? Keep the recommendations intact.','I’ll flag repetition, suggest cuts and wait for your approval. I’ll leave the recommendations untouched. Shall I start with the introduction?','Set up URAC','Use URAC again whenever you want a pause. It guides the assistant’s behaviour and cannot enforce permissions.','#c1f28f','<circle cx="150" cy="100" r="70"/><path stroke-width="18" d="M130 72v56m40-56v56"/>'],
['youtube-triage','YouTube Triage','Learning','Workflow','Thirty minutes of video. Which three are worth watching?','Check what a video actually covers and jump to the useful parts with a timestamped recommendation.','YTT [video link]. I know the setup. Where does she fix the export?','Watch 08:12–10:42. She changes the export scale and checks the result at actual size. Skip the setup and the closing recap.','Set up YouTube Triage','Use YTT with a video link. If the assistant cannot access the video, provide a timestamped transcript.','#ff987e','<rect x="61" y="38" width="178" height="118" rx="23"/><path d="M132 66l48 30-48 30zM68 173h163"/><circle cx="180" cy="173" r="6"/>']
];
let cat='All',type='All',slide=0;
const btn=(page,title,c='')=>`<button class="${c}" data-page="${page}">${title}</button>`;
const contactIcon=path=>`<svg class="contact-symbol" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><path d="${path}"/></svg>`;
const mail=`<a class="mail-link" href="mailto:me@albusakash.com">${contactIcon('M2 5h20v14H2z M2 6l10 7L22 6')}me@albusakash.com</a>`;
const linkedIn='<a aria-label="Akash Gupta on LinkedIn" title="LinkedIn" target="_blank" rel="noopener" href="https://www.linkedin.com/in/albusakash/"><svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="3" fill="#0a66c2"/><circle cx="5.5" cy="6" r="1.8" fill="white"/><path fill="white" d="M4 9h3v11H4zm5 0h3v1.5Q13 8.7 16 8.7Q20 8.7 20 14v6h-3v-6q0-2.4-2-2.4t-2.7 2.6V20H9z"/></svg></a>';
const callback=`<button data-callback class="callback" aria-haspopup="dialog" aria-label="Request a callback">${contactIcon('M4 3h4l2 5-2.6 2.2a16 16 0 0 0 6.4 6.4L16 14l5 2v4c0 1-1 2-2 2A19 19 0 0 1 2 5c0-1 1-2 2-2Z')}<span aria-hidden="true">+91 ••••• •••••</span><u>Request a callback ↗</u></button>`;
const art=s=>`<span class="art"><img alt="" src="${packages[s[0]].poster}"></span>`;
const card=s=>btn(s[0],art(s)+`<span class="tags"><span>${s[2]}</span><span>${s[3]} skill</span></span><span class="hook">${s[4]}</span>`,'tile');
const resumeLink='<a class="pill" data-resume href="assets/Akash-Gupta-2027.pdf?v=2" download="Akash Gupta - Principal Product Designer - 2027.pdf">Download résumé ↓</a>',portraitSrc='assets/akash.jpg';
const productCards=`<div class="product-pair">
<a class="product-card ocr-card" href="https://ocr.albusakash.com/">
<span class="chat-sample" aria-hidden="true"><span><img class="mini-receipt" src="assets/ocr-receipt.jpg" alt="">Receipt.jpg</span><span><img src="assets/ocr-bro.png" alt="">Mill Yard Bakery<br>Total &nbsp; £13.50</span></span>
<strong>OCR Bro</strong><span>Send a screenshot in your chat. Get the text back with line breaks intact, ready to copy.</span>
<b>Get the setup guide ↗</b></a>
<a class="product-card deck-card" href="https://presently.albusakash.com/">
<span class="chat-sample" aria-hidden="true"><span>Can I listen to this report?</span><span><img src="presently/listener.png" alt="">Narrated PowerPoint<br><i>▶ &nbsp; ▂▅▇▃▂▆▃▅▂▃</i></span></span>
<strong>presently.io</strong><span>Turn research into a PowerPoint with Claude. Listen on your Mac as the slides advance.</span>
<b>Explore the beta ↗</b></a>
</div>`;
const home=()=>`<section class="bleed light biofold">
<div class="portrait"><img src="${portraitSrc}" alt="Akash Gupta"><i class="stamp"></i></div>
<div><h2>Hey, I’m Akash.</h2>
<p class="role">Principal Product Designer at Elucidata</p>
<p>I started a magazine at 19. Since then, I’ve worked on everything from cross-border payments to AI tools for scientists. These days, I lead design for Polly, Elucidata’s research platform.</p>
<p>I have a habit of turning the most tedious part of my job into a tool someone else can use.</p>
<button class="textlink" data-page="About">More about me ↗</button></div></section>
<section class="bleed light impact">
<div class="kicker"><i class="stamp"></i> Selected work at Elucidata &nbsp; / &nbsp; 2023–present</div>
<h2>What changed because<br>I was there?</h2>
<div class="story">
<div class="case"><span class="idx">01</span><div><div class="label">Product design</div><h3>One conversation, from question to analysis.</h3>
<p>Scientists need to search papers, find datasets and run analyses. I designed Polly Co-Scientist so they can do all three in one conversation, using their own words.</p></div></div>
<figure class="research"><div class="question">“Which datasets can I use to study this question?”</div><div class="links"><span>Literature</span><span>Datasets</span><span>Pipelines</span></div><figcaption>Illustrative research workflow</figcaption></figure>
</div>
<div class="story">
<div class="case"><span class="idx">02</span><div><div class="label">Design leadership</div><h3>A shared language for 13+ research products.</h3>
<p>I led design across Polly and built its responsive design system. More than 300 professional teams use the system through Polly and its white-label editions.</p></div></div>
<figure class="specimen"><div class="parts" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><div><strong>80+</strong><span>component sets</span></div></figure>
</div>
<div class="story">
<div class="case"><span class="idx">03</span><div><div class="label">Design automation</div><h3>Fewer hours spent building demos.</h3>
<p>I built Figma plugins that turn a CSV or a list into tables and components from our own library. We could build a realistic demo in minutes.</p></div></div>
<figure class="speed"><span>Demo preparation</span><div><del>Days</del> <b>→</b> Minutes</div><span>Figma · Table &amp; Component Generator</span></figure>
</div>
</section>
<section class="bleed light presently-feature" aria-labelledby="presently-title">
<div><div class="kicker">presently.io &nbsp; / &nbsp; Selected beta</div>
<h2 id="presently-title">I wanted a PowerPoint that could talk to me.</h2>
<p>I had a stack of industry reports and two tired eyes. So I built presently.io. A Claude skill turns research into slides and speaker notes. A Mac app reads the notes aloud as the slides advance.</p>
<a class="pill" href="https://presently.albusakash.com/">Explore presently.io ↗</a>
<a class="wait" href="https://presently.albusakash.com/#access">Join the waitlist</a></div>
<img loading="lazy" src="presently/listener.png" alt="A researcher listens to a stack of reports through yellow headphones.">
</section>
<section class="kitblock">
<div class="kicker"><i class="stamp"></i> The Toolkit</div>
<h2>Be as productive as me.</h2>
<div class="bar"><p>Or at least steal the tools that make me look productive.</p><button class="textlink" data-page="Toolkit">Explore the full toolkit ↗</button></div>
${productCards}<div class="grid">${[skills[3],skills[4],skills[0]].map(card).join('')}</div></section>
<section class="bleed light spread"><div><div class="label">From my sketchbook</div><h2 class="display">What is design, really?</h2><p>I made this illustrated essay to answer a question I kept coming back to. What happens when something looks beautiful but doesn’t work?</p><div class="pager"><button data-step="-1" aria-label="Previous panel">←</button><span aria-live="polite" id="agcount"></span><button data-step="1" aria-label="Next panel">→</button></div></div><figure class="comic"><img alt="What is design, really? Illustrated essay" src="assets/design.webp"></figure></section>
<section class="bleed yellow"><div><h2>The professional stuff.</h2><p>12+ years of work in two pages.</p></div>${resumeLink}</section>
<section class="reach"><div class="kicker"><i class="stamp"></i> Get in touch</div><h2>What are you building?</h2><p>If you’re working on something complicated, I’d love to hear about it.</p><div class="channels">${mail}${callback}</div></section>
`;
const section=(heading,rows)=>`<section class="block bio"><h2>${heading}</h2><div>${heading==="Tools I build"?'<div class="skillpair">'+[skills[3],skills[4]].map(x=>btn(x[0],art(x)+x[1]+" →")).join("")+"</div>":""}${rows.map(([title,desc])=>`<div class="entry"><div class="project"><h3>${title}</h3>${title==="presently.io"?'<span class="soon">Selected beta</span>':heading==="Tools I build"?'<span class="soon">Coming soon</span>':""}</div><p>${desc}</p></div>`).join('')}</div></section>`;
const about=()=>`<section class="lead"><div class="profile"><div><div class="label">About / Akash Gupta</div><h1 class="display">Designer &amp; maker.</h1><p>I’m Akash Gupta, Principal Product Designer at Elucidata. I’ve spent 12+ years working across design and business, including 8+ in product design across life sciences, pharma, biotech, AI, enterprise SaaS, ERP and fintech.</p><p>I work from first principles. I like asking founders and engineers how a system works, then building with the people who use it. I mentor early-career designers and experiment with Claude and ChatGPT to see which parts of our work we can automate.</p>
<div class="actions">${resumeLink}${mail}</div></div>
<figure><img alt="Akash Gupta" src="${portraitSrc}"><figcaption>AKASH GUPTA</figcaption></figure></div><div class="stats"><span><strong>12+</strong>Years of experience</span><span><strong>13+</strong>Research products on Polly</span><span><strong>80+</strong>Component sets</span></div></section>
${section('How I work',[['Start with the decision','When a scientist opens a dataset, what do they need to know before they can trust it? I use questions like that to decide what belongs on screen.'],['Build for the next person','If I find myself assembling the same table for a demo twice, I look for a way to make the third one easier for the entire team.']])}
<nav class="cvmenu" aria-label="Résumé sections">
<button data-jump="#career">Experience</button><button data-jump="#projects">Projects</button><button data-jump="#credentials">Education &amp; certifications</button><button data-jump="#abilities">Skills &amp; languages</button>
</nav>
<section class="block bio" id="career"><h2>Experience</h2><div>
<article class="entry"><h3>Elucidata</h3><p>US-based biotech platform</p>
<div class="position"><strong>Principal Product Designer</strong><span>May 2025 – Present</span></div>
<div class="position"><strong>Senior Product Designer</strong><span>Jan 2023 – May 2025</span></div>
<p>I own the design and user experience of Polly. I’ve designed more than 13 research products, including OmixAtlas, Polly Scout, Pipelines, Knowledge Graph and GDX Visualiser.</p>
<h4>Making AI useful in the lab</h4>
<p>I designed Polly Co-Scientist, an AI research and lab assistant that connects to tools through the Model Context Protocol (MCP). Scientists in pharma and academia can search datasets and literature, run pipelines and build knowledge graphs in a single conversation.</p>
<h4>Designing for scale and trust</h4>
<p>I built Polly’s responsive, cross-platform design system and component library from scratch. Its 80+ component sets and hundreds of variants support 300+ professional teams across Polly and its white-label editions.</p>
<p>I designed role-based access, audit trails and controlled data sharing for a SOC 2 Type II–attested platform that complies with HIPAA and GDPR.</p>
<h4>Changing how we ship</h4>
<ul><li>I built OCR Bro so marketing, sales and design could extract text from screenshots in Slack, saving hours each week.</li><li>My Figma plugins cut demo preparation from days to minutes.</li><li>I built a Figma-to-Webflow workflow that brought website delivery in-house. We shipped the site in one sprint instead of a quarter.</li></ul>
<h4>Leading across teams</h4>
<p>I work with the CEO, CTO, product managers, engineers and delivery teams to make product decisions. I partnered with sales and marketing on demos that helped grow the client base quarter over quarter.</p>
<p>Over four years I hired, trained and mentored a dozen designers. I ran the hiring process, set goals and KPIs, and promoted several designers. I also mentored colleagues in product, engineering and marketing on how to apply design thinking to their work.</p></article>
<article class="entry"><h3>Eunimart</h3><p>Commerce ERP and cross-border trade</p>
<div class="position"><strong>Principal Product Designer</strong><span>Oct 2020 – Nov 2022</span></div>
<div class="position"><strong>Product Manager</strong><span>Jun 2021 – Nov 2022</span></div>
<p>As principal UX architect, I was responsible for 48 applications across cross-border trade, order management, warehousing, consignments, shipping and finance. I mapped customer journeys and designed wireframes and workflows for integrations with Amazon, Walmart, Shopify, DHL and Payoneer.</p>
<h4>Payments and open commerce</h4>
<p>I designed payment, transaction and account management experiences using NPCI and bank gateways. I delivered projects with NPCI and ONDC and proofs of concept with Coca-Cola and Axis Bank.</p>
<h4>Building a team and a design system</h4>
<p>I built an open design system on Google’s Material 3 for responsive enterprise applications on large screens. I led surveys, interviews, persona development and A/B testing.</p>
<p>I started the design team, hired and mentored early-career designers and promoted several of them. One later joined me at Elucidata.</p>
<h4>Taking on product management</h4>
<p>In 2021 I began writing and reviewing product requirements down to the API specifications. In 2022 I also took on Scrum Master and project management responsibilities for a 40–45 person team across front end, back end, QA and DevOps.</p></article>
${[
['United We Care','Marketing Consultant','Jan – Jul 2022','Alongside Eunimart, I reworked organic acquisition and conversion paths. Website conversion rose from 0.2% to 4.1% in four months. The work included a rebrand, a chatbot, trust and persuasion design, microcopy and A/B testing.'],
['Naavigo','Principal Designer & Brand Strategist','Feb – Sep 2020','I led branding, marketing and business development for an events and campaigns startup. I managed client relationships, coordinated delivery with internal and external teams, and hired and trained the design team.'],
['UrbnStyl','Creative Consultant','Aug – Dec 2019','I redesigned the visual identity, brand and social media strategy for a fashion jewellery brand and manufacturer.'],
['Presto Personalised Gifts','Creative Consultant','Mar – Jul 2019','I led new gift products from customer research and design through testing, iteration, manufacturing and marketing.'],
['Plan India & Sightsavers','Field Fundraising Lead','Jan 2018 – Feb 2019','I led corporate and door-to-door fundraising campaigns across Eastern India and personally raised tens of lakhs of rupees.'],
['Freelance','Graphic Designer','Jul 2015 – Dec 2017','I worked independently with clients in Kolkata and online on branding, print, email marketing and websites.'],
['Younique Magazine','Founder','Mar 2014 – May 2015','At 19, I founded an online youth magazine. I built a team of 25+, published 13 issues, partnered with institutes and featured international creators.'],
['MTV India','Campus Ambassador · Internship','May 2014 – Apr 2015','I ran regional campaigns and campus events across Kolkata colleges.']
].map(([employer,role,dates,summary])=>`<article class="entry"><h3>${employer}</h3><div class="position"><strong>${role}</strong><span>${dates}</span></div><p>${summary}</p></article>`).join('')}
</div></section>
<div id="projects"></div>
${section('Tools I build',[
['OCR Bro','I linked Slack, Zapier and Google AI Studio so anyone can drop a screenshot into a thread and get the text back there. The team uses it daily.'],
['Figma plugins · Table & Component Generator','These local plugins turn a CSV or list into realistic tables and hundreds of components from the team’s own library.'],
['Token Linker & Token Binder','Two Figma plugins connect primitive and semantic tokens, bind them to layers and verify the results.'],
['UX Auditor','A Claude skill turns interviews, screenshots and feedback into an audit plan, findings and a written report.'],
['Theme Converter','One AI agent converts Figma pages across themes and screen sizes. Two agents review the changes, with human approval at each step.'],
['OCR Bro','I built a workflow that turns photos and screenshots into text in the same chat. <a href="https://ocr.albusakash.com/">Explore OCR Bro ↗</a>'],
['presently.io','I built Deck Creator for Claude and Slide Narrator for Mac so I could listen to my research. Already have slides with speaker notes? The player works offline after setup. <a href="https://presently.albusakash.com/">Explore presently.io ↗</a> · <a href="https://presently.albusakash.com/#access">Join the waitlist</a>'],
['Credit Card Statement Collator','A web app combines statements from multiple cards into a single ledger and applies rules for refunds and bill payments.']])}
<div id="credentials"></div>
${section('Education',[
['Executive PG Programme in Data Science · Business Analytics','IIIT Bangalore · September 2024 · <a href="https://drive.google.com/file/d/1xXwtOqK7ZozN4mjCWJPT4mlrIv-aJjLS/view?usp=sharing" target="_blank" rel="noopener">View credential ↗</a>'],
['Bachelor of Commerce (Honours) · Accounting and Finance','University of Calcutta · March 2016']])}
${section('Certifications',[
['Business Strategy','Section · 2020 · <a href="https://www.credly.com/badges/1945c92c-7f88-4b85-81fd-c9649b309b21?source=linked_in_profile" target="_blank" rel="noopener">View credential ↗</a>'],
['Fundamentals of UX Design','ImaginXP · Valid from March 2020 · <a href="https://drive.google.com/file/d/1GZf7-PVqnZSDE7g4MNXmZSlSfG5FtuTl/view" target="_blank" rel="noopener">View credential ↗</a>']])}
${section('Publication',[['ONDC and decentralised commerce in India','White paper · 2022']])}
<div id="abilities"></div>
${section('Skills',[
['Design','Product lifecycle management, UX architecture, information architecture, interaction design, UI and visual design, design systems, user research, usability testing, UX audits, MVP prototyping and data visualisation.'],
['AI','Vibe coding, conversational and agentic UX, human–AI interaction design, prompt, skill and agent design, MCP integrations and AI workflow automation.'],
['Leadership and communication','Talent scouting, team building, mentoring and training, stakeholder management, storytelling and presenting, persuasion and negotiation, and entrepreneurial ownership.'],
['Domains','Biotech, fintech, large language models, supply chain, healthtech, ERP, pharma R&D, MCP and enterprise SaaS.'],
['Software','Claude, Figma, Claude Code, Codex, Webflow, Figma Weave, Google AI Studio, Zapier, Notion, Google Analytics, ChatGPT, Hotjar, Mixpanel, Miro, GitHub, Lovable, Bolt, Midjourney, LM Studio, Photoshop, Illustrator and Premiere Pro.'],
['Languages','English, Hindi and Bengali.'],
['Interests','Startups, technology, philosophy, running and reading.']])}
<div class="bar">${resumeLink}${btn('Toolkit','Explore my toolkit →','textlink')}${linkedIn}<button data-jump="header">Back to top ↑</button></div>
`;
const select=(key,title,i,val)=>`<select data-filter="${key}" aria-label="${title}">${['All',...new Set(skills.map(s=>s[i]))].map(v=>`<option value="${v}" ${v===val?'selected':''}>${v==='All'?title:v}</option>`).join('')}</select>`;
const toolkit=()=>`<section class="lead"><div class="label">Two tools &amp; five AI skills</div><h1 class="display">Toolkit</h1><p>Small tools I built for problems I kept running into. Pick a question that sounds familiar.</p></section>${productCards}<h2 class="label skill-heading">Downloadable AI skills</h2><div class="filters">${select('cat','All categories',2,cat)}${select('type','All types',3,type)}<button data-clear>Reset</button><span class="note" aria-live="polite" id="total"></span></div><section class="grid" style="padding-bottom:52px"></section>`;
function filtered(){
 const cards=skills.filter(s=>(cat==='All'||s[2]===cat)&&(type==='All'||s[3]===type));
 site.querySelector('#total').textContent=cards.length+' of 5';
 site.querySelector('.grid').innerHTML=cards.map(card).join('')||'<p>No matching skills. Try another combination or reset the filters.</p>';
}
const detail=s=>`<section class="lead"><div class="bar">${btn('Toolkit','← Toolkit')}<span class="label">${s[2]} / ${s[3]} skill</span></div>
<div class="cover"><div><h1 class="display">${s[1]}</h1><p>${s[5]}</p><div class="actions"><button class="pill" data-get="${s[0]}">Request the ZIP ↗</button><span>Version 1.0.0</span></div></div>${art(s)}</div></section>
<section class="block"><div class="bar"><h2>Try it in conversation</h2><span class="label">Example</span></div><div class="demo"><pre aria-hidden="true"></pre><p class="prompt">${s[6]}</p><p>${s[7]}</p></div></section>
${section('Get started',[['01 / Unzip the folder','Extract '+s[0]+'.zip and keep its files together. Open the folder in an assistant that supports local skills or folder access.'],['02 / Ask your assistant','“'+s[8]+'”'],['03 / Review the setup','Read the agreement and confirm what you want to share before continuing. '+s[9]]])}
<div class="bar"><button class="pill" data-get="${s[0]}">Request ${s[1]} ↗</button>${btn(skills[(skills.indexOf(s)+1)%5][0],'Next skill →')}</div><p class="note" style="margin-bottom:32px">Created by Akash Gupta · See the included NOTICE for terms. Compatibility depends on your assistant.</p>`;
function panel(){
 const img=site.querySelector('.comic img');
 img.style.transform='translateX(-'+slide*10+'%)';
 site.querySelector('#agcount').textContent=String(slide+1).padStart(2,'0')+' / 10';
 img.alt=['What is design?','People make it too difficult. Allow me to simplify it.','There’s a very simple formula that can explain what design is all about.','A glowing light bulb introduces the design equation.','Design explained through dictionary definitions.','Design can be as simple as using a shoe.','Design principles and the tools of drawing.','A stop sign shows what happens when a design lacks balance.','When you strike the correct balance.','Sharing is caring.'][slide];
}
const motionPref=matchMedia('(prefers-reduced-motion: reduce)');
const frames=[
 ['I simplify','complexity.','I design software for scientific research, computational biology and enterprise commerce. The work is complex. Finding the next step shouldn’t be.'],
 ['I build systems','that scale.','I build design systems and component libraries that let teams reuse good decisions across products, platforms and brands.'],
 ['I multiply','productivity.','I build Figma plugins and custom AI tools that turn spreadsheets into product demos and pull text from screenshots right inside Slack.']
];
const showcase=site.querySelector('.showcase');
const live=showcase.querySelector('.typed'), phrases=live.querySelectorAll('.words span');
const title=live.querySelector('h1'),copy=live.querySelector('p');
let fresh=true,index=0,stopped=motionPref.matches,timer,step=12,visible=true;
const chars=Array.from('DESIGN  ·  TECH  ·  AI  ·  PRODUCT  ·  '.repeat(2));
site.querySelectorAll('.orbit div').forEach(ring=>{
 chars.forEach((ch,n)=>{
 const span=document.createElement('span');
 span.style.setProperty('--deg',n*360/chars.length+'deg');span.textContent=ch;
 ring.appendChild(span)
 })
});
function draw(k){
 const [one,two]=frames[index];
 phrases[0].textContent=one.slice(0,k);phrases[1].textContent=two.slice(0,Math.max(0,k-one.length));
 phrases[0].classList.toggle('caret',k<=one.length&&!stopped);
 phrases[1].classList.toggle('caret',k>one.length&&!stopped)
}
function setFrame(i,k=100){
 index=i;draw(k);
 const [first,second,desc]=frames[i];
 title.setAttribute('aria-label',first+' '+second);
 const changed=copy.textContent!==desc;
 copy.textContent=desc;title.dataset.index=i;
 copy.getAnimations().forEach(a=>a.cancel());
 if(!motionPref.matches&&(changed||k===0)){
 copy.animate([{opacity:0,transform:'translateY(5px)'},{opacity:1,transform:'translateY(0)'}],{duration:650,delay:k===0?450:0,easing:'ease-out',fill:'backwards'})
 }
 live.querySelectorAll('[data-frame]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.frame)===i)))
}
function later(fn,delay){clearTimeout(timer);if(visible&&!stopped&&!showcase.hidden&&!document.hidden)timer=setTimeout(fn,delay)}
function run(){
 const size=frames[index][0].length+frames[index][1].length;
 let k=size;
 function erase(){
   if(k===size&&!motionPref.matches)copy.animate([{opacity:1},{opacity:0}],{duration:430,fill:'forwards'});
   draw(--k);
   if(k>0)later(erase,29);
   else {setFrame((index+1)%3,0);later(type,125)}
 }
 function type(){
   draw(++k);
   if(k<frames[index][0].length+frames[index][1].length)later(type,61);
   else run()
 }
 later(erase,step*1000)
}
function sync(){
 clearTimeout(timer);site.classList.toggle('still',stopped);
 site.querySelectorAll('[data-move]').forEach(b=>{
 b.textContent=stopped?'▶':'Ⅱ';b.setAttribute('aria-label',stopped?'Play motion':'Pause motion')
 });
 if(fresh&&visible&&!stopped&&!showcase.hidden&&!document.hidden&&live.offsetWidth){
   fresh=false;
   let i=1;
   function start(){
    draw(i++);
    if(i<=frames[0][0].length+frames[0][1].length)later(start,54);
    else run();
   }
   setFrame(0,0);start();
 }else{setFrame(index);run()}
}
if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{if(visible!==entry.isIntersecting){visible=entry.isIntersecting;sync()}}).observe(live);
document.addEventListener('visibilitychange',sync);
motionPref.addEventListener('change',()=>{stopped=motionPref.matches;sync()});
showcase.querySelectorAll('.quickpdf').forEach(b=>{b.innerHTML=resumeLink.replace('class="pill"','class="quick"')});
function arrows(){
 const it=document.createTreeWalker(site,NodeFilter.SHOW_TEXT);
 const nodes=[];
 while(it.nextNode())if(/[←→↑↓↗]/.test(it.currentNode.data)&&!it.currentNode.parentElement.closest('pre,svg'))nodes.push(it.currentNode);
 const turns={'→':0,'←':180,'↑':-90,'↓':90,'↗':-45};
 for(const node of nodes){
 const split=node.data.split(/([←→↑↓↗])/);
 node.replaceWith(...split.map((ch,i)=>{
 if(i%2===0)return ch;
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 svg.setAttribute('aria-hidden','true');svg.setAttribute('class','dir');svg.setAttribute('viewBox','0 0 24 24');
 svg.innerHTML='<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.65" transform="rotate('+turns[ch]+' 12 12)" d="M4 12h16M13 5l7 7-7 7"/>';
 return svg
 }))
 }
}
function route(){
 const slug=location.hash.slice(1)
 return skills.some(x=>x[0]===slug)?slug:slug==='about'?'About':slug==='toolkit'?'Toolkit':'Home'
}
window.addEventListener('hashchange',()=>go(route()));

function go(page,scroll=true){
 const s=skills.find(x=>x[0]===page), current=s?'Toolkit':page;
 site.classList.toggle('pale',!!s||page==='About');
 showcase.hidden=page!=='Home';
 site.querySelectorAll('header nav [data-page]').forEach(b=>{b.classList.toggle('active',b.dataset.page===current);if(b.dataset.page===current)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
 site.querySelector('main').innerHTML=s?detail(s):page==='Home'?home():page==='About'?about():toolkit();
 site.querySelector('footer').innerHTML=`${page==='Home'?'<button data-jump="header">Back to top ↑</button>':mail+callback}<nav>${linkedIn}</nav>`;
 sync();
 if(s)site.querySelector('pre').textContent=packages[s[0]].banner;
 if(page==='Toolkit')filtered();
 if(page==='Home')panel();arrows();
 if(scroll){site.scrollIntoView({block:'start'});site.querySelector('.active').focus({preventScroll:true})}
}
function popup(content){
 modal.innerHTML='<div class="bar"><span class="label">albusakash</span><button aria-label="Close" class="close">×</button></div>'+content;
 modal.querySelector('.close').onclick=()=>modal.close();
 if(!modal.open)modal.showModal();
}
function requestCall(){
 modal.setAttribute('aria-label','Request a callback');
 popup(`<h2>Let’s talk.</h2><p>Leave your number and I’ll call you. I have no interest in spamming you.</p>
 <form class="callform"><label for="phone">Your phone number, including country code</label>
 <input id="phone" type="tel" autocomplete="tel" required maxlength="28" inputmode="tel" placeholder="+91 …">
 <button class="pill" type="submit">Open email to request a call ↗</button>
 <p class="note">Send the draft to me@albusakash.com to finish your request. Your email app will include your sender address.</p></form>
 <div class="socials">Or reach out via socials ${linkedIn}</div>`);
 const field=modal.querySelector('#phone');
 field.focus();
 field.oninput=()=>field.setCustomValidity('');
 modal.querySelector('form').onsubmit=e=>{
 e.preventDefault();
 const number=field.value.trim().replace(/[(). -]/g,'');
 if(!/^\+?[0-9]{7,15}$/.test(number)){
 field.setCustomValidity('Enter a phone number with 7 to 15 digits.');field.reportValidity();return;
 }
 location.href='mailto:me@albusakash.com?subject=Callback%20request&body='+encodeURIComponent('Hi Akash, please call me at '+number+'.');
 };
}
function subscribe(id){
 modal.setAttribute('aria-label','Download a skill');
 const skill=skills.find(s=>s[0]===id);
 popup('<h2>Request '+skill[1]+'</h2><p>Send me an email and I’ll reply with the ZIP. If you’d like updates about new skills, tick the box to include that in your message.</p><label><input type="checkbox">Send me occasional Toolkit updates, too. I can unsubscribe by replying.</label><a class="pill">Open email app ↗</a><p class="note">Or email me@albusakash.com. Nothing is sent until you send the email.</p>');
 const box=modal.querySelector('input'),link=modal.querySelector('a');
 function update(){
 link.href='mailto:me@albusakash.com?subject='+encodeURIComponent('Toolkit request: '+skill[1])+'&body='+encodeURIComponent('Hi Akash, please send me the '+skill[1]+' ZIP.'+(box.checked?' I would also like to subscribe to Toolkit updates.':''));
 }
 box.onchange=update;update()
}
modal.onclose=()=>modal.replaceChildren();
site.onclick=e=>{
 const el=e.target.closest('button');if(!el)return;
 const d=el.dataset;
 if('callback' in d)requestCall();
 if('move' in d){stopped=!stopped;sync()}
 if(d.frame!==undefined){fresh=false;setFrame(Number(d.frame));run()}
 if(d.jump){const node=site.querySelector(d.jump==='footer'&&site.querySelector('.reach')?'.reach':d.jump);node.scrollIntoView({behavior:motionPref.matches?'instant':'smooth'})}
 if(d.page){
 const dest=d.page.toLowerCase();
 if(route()===d.page)go(d.page);else location.hash=dest
 }
 if(d.step){slide=(slide+Number(d.step)+10)%10;panel()}
 if(d.get)subscribe(d.get);
 if('clear' in d){cat=type='All';site.querySelectorAll('select').forEach(o=>o.value='All');filtered()}
};
site.onchange=e=>{if(e.target.dataset.filter==='cat')cat=e.target.value;else type=e.target.value;filtered()};
site.onpointermove=e=>{
 if(stopped||showcase.hidden)return;const rotor=Array.from(site.querySelectorAll('.rotor')).find(x=>x.offsetWidth);if(!rotor||e.pointerType==='touch'||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const r=rotor.closest('.intro').getBoundingClientRect();
 const x=Math.min(1,Math.max(0,(e.clientX-r.left)/r.width)),y=Math.min(1,Math.max(0,(e.clientY-r.top)/r.height));
 rotor.style.setProperty('--a',(-1-y*8)+'deg');rotor.style.setProperty('--b',(-19+x*10)+'deg');rotor.style.setProperty('--glint',(-35+70*x+10*y)+'%');
};
site.onpointerleave=()=>site.querySelectorAll('.rotor').forEach(el=>el.removeAttribute('style'));
go(route(),false);
})();
