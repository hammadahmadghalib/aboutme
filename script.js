const projects=[
{name:"Dukaan Bill",cat:"app",label:"Billing Software · SaaS",desc:"Roman Urdu billing software for Mobile Repair, Restaurant & Pharmacy — bill, print, udhaar record, WhatsApp reminder. 2 din FREE, Rs. 1,500/month.",tags:["TypeScript","Next.js","Neon DB","WhatsApp"],live:"https://bills-creator.vercel.app/",repo:"https://github.com/hammadahmadghalib/dukaan-bill"},
{name:"HisabYaar",cat:"app",label:"Free Tools Website",desc:"Pakistan ke liye free online tools — invoice generator, salary tax calculator, Instagram video downloader, zakat & CGPA calculators aur mazeed.",tags:["Next.js","TypeScript","SEO","AdSense-ready"],live:"https://hisabyaar.vercel.app/",repo:"https://github.com/hammadahmadghalib/pak-tools"},
{name:"CommitteeYaar",cat:"app",label:"Committee Hisaab App",desc:"Committee / BC / kameti organizers ke liye hisaab app — members, qist paid/pending, baari schedule, WhatsApp reminders. 14 din FREE.",tags:["Next.js","TypeScript","Neon DB","Auth"],live:"https://committeeyaar.vercel.app/",repo:"https://github.com/hammadahmadghalib/committeeyaar"},
{name:"Dastarkhwan",cat:"website",label:"Restaurant Website",desc:"Modern restaurant ordering platform — menu browsing, item variants, cart, online ordering aur Supabase-powered order management.",tags:["HTML","CSS","JavaScript","Supabase"],live:"https://hammadahmadghalib.github.io/Dastarkhwan/",repo:"https://github.com/hammadahmadghalib/Dastarkhwan"},
{name:"Digital World Printing Press",cat:"store",label:"Wedding Invitations · E-commerce",desc:"Elegant wedding invitation website — luxury card collections, dynamic catalogue, WhatsApp ordering aur printing services.",tags:["HTML","CSS","JavaScript","WhatsApp"],live:"https://digitalworldprinting.vercel.app/",repo:"https://github.com/hammadahmadghalib/DigitalWorld"},
{name:"Didital-World",cat:"store",label:"Invitation E-commerce + Admin",desc:"Wedding invitation e-commerce platform — elegant designs, personalized ordering, customer authentication aur Supabase admin dashboard.",tags:["HTML","JavaScript","Supabase","Admin"],live:"https://hammadahmadghalib.github.io/Didital-World/",repo:"https://github.com/hammadahmadghalib/Didital-World"},
{name:"Glamour Saloon",cat:"website",label:"Salon Website",desc:"Salon website with services, rates aur booking-focused design — beauty business ke liye premium look.",tags:["HTML","CSS","JavaScript"],live:"https://hammadahmadghalib.github.io/Glamour-Saloon/",repo:"https://github.com/hammadahmadghalib/Glamour-Saloon"},
{name:"Family Clinic",cat:"website",label:"Healthcare Website",desc:"Responsive clinic website — medical services, contact information, location aur patient communication options.",tags:["HTML","CSS","JavaScript","Responsive"],live:"https://hammadahmadghalib.github.io/family-clinic-website/",repo:"https://github.com/hammadahmadghalib/family-clinic-website"},
{name:"Nooré LUXE / Noor-e-Boutique",cat:"store",label:"Fashion Boutique",desc:"Premium fashion & boutique website concept — elegant presentation, responsive layouts aur modern shopping experience.",tags:["HTML","CSS","JavaScript","UI Design"],live:"https://hammadahmadghalib.github.io/Noor-e-boutique/",repo:"https://github.com/hammadahmadghalib/Noor-e-boutique"},
{name:"NexoraX Store",cat:"store",label:"E-commerce Store",desc:"Modern e-commerce storefront with product showcase aur shopping-focused user experience.",tags:["JavaScript","E-commerce","UI"],live:"https://hammadahmadghalib.github.io/nexorax-store-2026/",repo:"https://github.com/hammadahmadghalib/nexorax-store-2026"},
{name:"Lahori Zaiqa",cat:"website",label:"Restaurant Website",desc:"Desi restaurant website — menu, flavours aur online presence ke liye appetizing design.",tags:["JavaScript","Restaurant","Menu"],live:"https://hammadahmadghalib.github.io/Lahori-Zaiqa/",repo:"https://github.com/hammadahmadghalib/Lahori-Zaiqa"},
{name:"Fast Food Frontend",cat:"website",label:"Fast Food Website",desc:"Fast food restaurant frontend — menu items, offers aur order-focused layout.",tags:["HTML","CSS","JavaScript"],live:"https://hammadahmadghalib.github.io/fastfood-frontend/",repo:"https://github.com/hammadahmadghalib/fastfood-frontend"},
{name:"JustGlow",cat:"store",label:"Beauty / Skincare",desc:"Beauty & skincare brand website with clean product presentation.",tags:["JavaScript","Beauty","Branding"],live:"https://hammadahmadghalib.github.io/justglow/",repo:"https://github.com/hammadahmadghalib/justglow"},
{name:"Dastarkhwan Admin",cat:"app",label:"Admin Dashboard",desc:"Restaurant order management dashboard — orders, status aur business control ek jagah.",tags:["Dashboard","Admin","Orders"],live:"",repo:"https://github.com/hammadahmadghalib/Dastarkhwan-Admin"},
{name:"Billing System",cat:"app",label:"Billing Web App",desc:"Web-based billing system for shop sales, bills aur records management.",tags:["JavaScript","Billing","Records"],live:"https://hammadahmadghalib.github.io/Billing-System/",repo:"https://github.com/hammadahmadghalib/Billing-System"},
{name:"Urban Hide",cat:"website",label:"Brand Website",desc:"Modern brand website with bold visuals aur responsive design.",tags:["CSS","Branding","Responsive"],live:"https://hammadahmadghalib.github.io/urban_hide/",repo:"https://github.com/hammadahmadghalib/urban_hide"},
{name:"DigitalWordpress",cat:"website",label:"Digital Services Website",desc:"Digital services website concept with modern sections aur service presentation.",tags:["HTML","CSS","Services"],live:"https://hammadahmadghalib.github.io/DigitalWordpress/",repo:"https://github.com/hammadahmadghalib/DigitalWordpress"},
{name:"Palm",cat:"website",label:"Website Concept",desc:"Clean website concept with modern layout aur visual presentation.",tags:["HTML","CSS","UI"],live:"https://hammadahmadghalib.github.io/palm/",repo:"https://github.com/hammadahmadghalib/palm"}
];
const grid=document.getElementById('projectGrid');
function render(filter){
  grid.innerHTML=projects.filter(p=>filter==='all'||p.cat===filter).map(p=>`
  <article class="card">
    <p class="cat">${p.label}</p><h3>${p.name}</h3><p>${p.desc}</p>
    <div class="tags">${p.tags.map(t=>`<span>${t}</span>`).join('')}</div>
    <div>${p.live?`<a href="${p.live}" target="_blank" rel="noopener">Live Demo →</a> &nbsp;`:''}<a href="${p.repo}" target="_blank" rel="noopener">GitHub</a></div>
  </article>`).join('');
}
render('all');
document.querySelectorAll('.filter').forEach(b=>b.addEventListener('click',()=>{
  document.querySelectorAll('.filter').forEach(x=>x.classList.remove('active'));
  b.classList.add('active');render(b.dataset.filter);
}));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
document.getElementById('year').textContent=new Date().getFullYear();
