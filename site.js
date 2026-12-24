/* Page design and behavior. You don't need to edit this file: your information is in content.js. */
{
const site=document.getElementById('site'),pageTitle=document.title;
// Show symbols such as < and & exactly as typed in content.js
const clean=v=>typeof v==='string'?v.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'):Array.isArray(v)?v.map(clean):v&&typeof v==='object'?Object.fromEntries(Object.entries(v).map(([k,x])=>[k,clean(x)])):v;
const start=raw=>{const me=clean(raw);

/* ───────── ICONS (Lucide) ───────── */
const paths={
mail:'<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
linkedin:'<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>',
arrow:'<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
board:'<path d="M6 5v11"/><path d="M12 5v6"/><path d="M18 5v14"/>',
shield:'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
pulse:'<path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/>',
people:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
calculator:'<rect width="16" height="20" x="4" y="2" rx="2"/><path d="M8 6h8M16 14v4M16 10h.01M12 10h.01M8 10h.01M12 14h.01M8 14h.01M12 18h.01M8 18h.01"/>',
calendar:'<path d="M8 2v4M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01"/>',
menu:'<path d="M4 12h16M4 6h16M4 18h16"/>'};
const icon=(n,c='size-5')=>`<svg class="${c} shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[n]}</svg>`;

/* ───────── SHARED PARTS AND PROJECT PAGE ───────── */
const initials=me.name.split(' ').map(w=>w[0]).join('');
const links=[['about','About'],...(me.story.length?[['story','My story']]:[]),['experience','Experience'],['projects','Projects'],['contact','Contact']];
const nav=()=>`<nav class="sticky top-0 z-40 border-b border-rule bg-paper/90 backdrop-blur"><div class="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
  <a href="#top" class="text-lg font-semibold">${me.name}</a>
  <div class="hidden gap-8 text-[15px] font-medium md:flex">${links.map(([i,t])=>`<a class="py-2 underline-offset-8 transition hover:underline hover:text-navy" href="#${i}">${t}</a>`).join('')}</div>
  <details class="relative md:hidden"><summary class="grid size-11 cursor-pointer place-items-center" aria-label="Menu">${icon('menu','size-6')}</summary><div class="absolute right-0 top-12 grid w-48 rounded-lg border p-2 shadow-xl border-rule bg-white">${links.map(([i,t])=>`<a class="rounded px-3 py-2.5" href="#${i}">${t}</a>`).join('')}</div></details>
</div></nav>`;
const second=()=>me.resume?[me.resume,'View resume']:['#experience','View experience'];
const form=(field,btn,ghost)=>`<form data-form class="grid gap-5 sm:grid-cols-2" novalidate>
  ${[['name','Your name','text','name'],['email','Your email','email','email']].map(([n,l,t,a])=>`<label class="grid gap-2 text-[15px] font-medium" for="f-${n}">${l}<input id="f-${n}" name="${n}" type="${t}" autocomplete="${a}" required class="${field} h-12"></label>`).join('')}
  <label class="grid gap-2 text-[15px] font-medium sm:col-span-2" for="f-msg">Message<textarea id="f-msg" name="msg" rows="5" required class="${field} py-3"></textarea></label>
  <div class="flex flex-wrap gap-3 sm:col-span-2"><button class="${btn}">Prepare email ${icon('arrow')}</button><button type="button" data-copy class="${ghost}">Copy my email address</button></div>
  <p data-note role="status" class="min-h-6 text-[15px] sm:col-span-2"></p></form>`;

const usd=n=>'$'+n.toLocaleString('en-US');
const pic=(n,alt,c='')=>`<img src="${n}" alt="${alt}" loading="lazy" class="block w-full ${c}">`;
const seg=['bg-navy','bg-[#4f7cac]','bg-[#3f8a63]','bg-[#8a6bb0]','bg-[#b98a00]'],spare='bg-[#c9d1da]';
const kinds={ministry:['bg-navy','Ministry'],youth:['bg-[#c2572b]','Youth and family'],community:['bg-[#3f8a63]','Open play and community'],rental:['bg-[#b98a00]','Leagues, camps and rentals']};
const entry=t=>{const m=t.match(/^\s*(\w+)\s*:\s*(.*)$/s),k=m&&m[1].toLowerCase();return kinds[k]?[kinds[k][0],m[2]]:[spare,t]};
const stats=()=>`<dl class="flex flex-wrap gap-x-10 gap-y-5">${me.facility.stats.map(({big:a,small:b})=>`<div><dt class="whitespace-nowrap text-3xl font-semibold font-serif text-navy">${a}</dt><dd class="text-mute">${b}</dd></div>`).join('')}</dl>`;
const go=(href,t)=>`<a class="inline-flex min-h-12 items-center gap-2 px-6 font-semibold transition hover:-translate-y-0.5 rounded-sm bg-navy text-white hover:bg-char" href="${href}">${t} ${icon('arrow')}</a>`;
// Preview card on the main page
const feature=()=>{const f=me.facility;return `<article class="mt-10 grid overflow-hidden lg:grid-cols-[1.15fr_1fr] bg-white ring-1 ring-rule"><a href="#facility" class="block overflow-hidden" aria-label="Open the full project">${pic(f.mainImage,'Cutaway rendering of the sports center showing the gym, turf field, lobby and café','h-full object-cover transition duration-500 hover:scale-[1.03]')}</a>
  <div class="p-6 md:p-9"><p class="font-medium text-navy">${f.label}</p><h3 class="mt-2 text-balance text-3xl font-semibold leading-tight font-serif">${f.title}</h3><p class="mt-4 leading-relaxed">${f.text}</p><div class="my-7">${stats()}</div>${go('#facility','View the full project')}</div></article>`};
// Full project page
const project=()=>{const f=me.facility,h=`text-balance text-4xl font-semibold leading-tight tracking-tight md:text-[44px] font-serif`,h3=`text-2xl font-semibold font-serif`,wrap='mx-auto max-w-6xl px-5 py-16 md:py-24',total=f.totalBudget,planned=f.areas.reduce((a,x)=>a+x.cost,0),left=total-planned,parts=f.areas.map((x,i)=>[x.name,x.cost,seg[i%seg.length]]).concat(left>0?[['Left over',left,spare]]:[]),max=Math.max(...f.largestItems.map(x=>x.cost));
return `<div class="bg-paper text-char" id="top">${nav()}
<header class="mx-auto max-w-6xl px-5 pb-16 pt-8 md:pb-24"><a class="inline-flex min-h-11 items-center font-medium underline underline-offset-4 text-navy" href="#projects">Back to all projects</a>
  <div class="mt-5 grid items-end gap-8 lg:grid-cols-[1.35fr_1fr]"><h1 class="text-balance text-[40px] font-semibold leading-[1.05] tracking-tight md:text-[56px] font-serif">${f.title}</h1><div><p class="font-semibold">${f.name}</p><p class="text-mute">${f.course}</p></div></div>
  <div class="mt-9 overflow-hidden">${pic(f.mainImage,'Cutaway rendering of the whole facility with the roof removed')}</div>
  <div class="mt-9 grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-14"><p class="text-lg leading-relaxed">${f.text}</p>${stats()}</div></header>
<section class="border-y border-rule bg-white"><div class="${wrap}"><h2 class="${h}">What this project shows</h2><div class="mt-9 grid gap-x-12 gap-y-8 sm:grid-cols-2">${f.shows.map(({title:t,text:d})=>`<div class="border-t pt-5 border-rule"><h3 class="${h3}">${t}</h3><p class="mt-2 leading-relaxed text-mute">${d}</p></div>`).join('')}</div></div></section>
<section class="${wrap}"><h2 class="${h}">One building, three working zones</h2><div class="mt-10 grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-14"><figure class="overflow-hidden">${pic(f.floorPlan,'Labeled floor plan: turf at the northwest, lobby, café, office, storage and restrooms at the northeast, and the full-width gym to the south')}</figure>
  <div><div class="grid gap-6">${f.zones.map(({title:t,size:n,text:d})=>`<div><div class="flex flex-wrap items-baseline justify-between gap-x-4"><h3 class="${h3}">${t}</h3><span class="font-semibold text-navy">${n}</span></div><p class="mt-1 leading-relaxed text-mute">${d}</p></div>`).join('')}</div>
  <h3 class="mt-10 border-t pt-8 border-rule ${h3}">Decisions that make it easier to run</h3><dl class="mt-5 grid gap-5">${f.decisions.map(({title:t,text:d})=>`<div><dt class="font-semibold">${t}</dt><dd class="leading-relaxed text-mute">${d}</dd></div>`).join('')}</dl></div></div></section>
<section class="border-y border-rule bg-white"><div class="${wrap}"><h2 class="${h}">${usd(planned)} planned, ${usd(Math.abs(left))} ${left<0?'over':'left'}</h2><div class="mt-9 flex h-14 overflow-hidden" role="img" aria-label="Share of the ${usd(total)} budget by area">${parts.map(([t,n,col])=>`<i class="${col}" style="width:${n/Math.max(total,planned)*100}%"></i>`).join('')}</div>
  <dl class="mt-5 grid grid-cols-2 gap-6 lg:grid-cols-4">${parts.map(([t,n,col])=>`<div><dt class="flex items-center gap-2"><i class="size-3 ${col}"></i>${t}</dt><dd class="mt-1 text-2xl font-semibold font-serif">${usd(n)}</dd><dd class="text-mute">${(n/total*100).toFixed(1)}% of budget</dd></div>`).join('')}</dl>
  <div class="mt-14 grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-14"><div><h3 class="${h3}">Largest line items</h3><p class="mt-3 leading-relaxed text-mute">${f.budgetNote}</p></div><div class="grid gap-3.5">${f.largestItems.map(({name:t,cost:n})=>`<div><div class="flex justify-between gap-4"><span>${t}</span><span class="font-semibold tabular-nums">${usd(n)}</span></div><div class="mt-1.5 h-2.5 bg-rule/60"><i class="block h-full bg-navy" style="width:${n/max*100}%"></i></div></div>`).join('')}</div></div></div></section>
<section class="${wrap}"><h2 class="${h}">A full week of programming</h2><p class="mt-4 max-w-[65ch] text-lg leading-relaxed text-mute">${f.scheduleNote}</p>
  <div class="mt-6 flex flex-wrap gap-x-6 gap-y-2">${Object.values(kinds).map(([a,t])=>`<span class="inline-flex items-center gap-2"><i class="size-3 rounded-full ${a}"></i>${t}</span>`).join('')}</div>
  <table class="week mt-6 w-full border-collapse text-left text-[15px] leading-snug"><thead><tr><th class="border-b py-3 pr-4 border-rule">Day</th>${f.timeBlocks.map(b=>`<th class="border-b px-3 py-3 font-semibold border-rule">${b}</th>`).join('')}</tr></thead><tbody>${f.week.map(({day:d,blocks:cells})=>`<tr><th scope="row" class="border-b py-4 pr-4 align-top text-lg font-semibold border-rule font-serif">${d}</th>${cells.map((x,i)=>`<td data-l="${f.timeBlocks[i]}" class="border-b px-3 py-4 align-top border-rule">${x.map(entry).map(([a,t])=>`<span class="mb-2 flex gap-2 last:mb-0"><i class="mt-1.5 size-2.5 shrink-0 rounded-full ${a}"></i>${t}</span>`).join('')}</td>`).join('')}</tr>`).join('')}</tbody></table>
  <h3 class="mt-14 ${h3}">Who it serves</h3><dl class="mt-5 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-x-7">${f.serves.map(({title:t,text:d})=>`<div class="border-t pt-4 border-rule"><dt class="font-semibold">${t}</dt><dd class="mt-1 leading-relaxed text-mute">${d}</dd></div>`).join('')}</dl></section>
<section class="border-y border-rule bg-white"><div class="${wrap}"><h2 class="${h}">Inside the facility</h2><div class="mt-9 grid gap-6 sm:grid-cols-2">${f.gallery.map(({image:n,caption:t})=>`<figure><div class="overflow-hidden">${pic(n,'Rendering: '+t)}</div><figcaption class="mt-2 text-mute">${t}</figcaption></figure>`).join('')}</div><div class="mt-16 border-t pt-8 border-rule"><h2 class="${h3}">My work, and how I used Claude</h2><p class="mt-3 max-w-[70ch] leading-relaxed">${f.credit}</p><dl class="mt-6 grid gap-6 sm:grid-cols-3">${f.claudeHelped.map(({title:t,text:d})=>`<div><dt class="font-semibold text-navy">${t}</dt><dd class="mt-1 leading-relaxed text-mute">${d}</dd></div>`).join('')}</dl></div></div></section>
<section class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-5 pb-20 pt-16"><h2 class="max-w-[24ch] text-3xl font-semibold leading-tight font-serif">Hiring for facility, event or project work?</h2>${go('#contact','Get in touch')}</section></div>`};

/* ───────── MAIN PAGE ───────── */
const home=()=>{const btn='inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-sm bg-navy px-6 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-char hover:shadow-lg',ghost='inline-flex min-h-12 cursor-pointer items-center rounded-sm border border-char/40 px-6 font-semibold transition hover:border-navy hover:text-navy',h='font-serif text-4xl font-semibold leading-tight tracking-tight md:text-[44px]';
return `<div class="bg-paper text-char" id="top">${nav()}
<header class="mx-auto grid max-w-6xl items-end gap-12 px-5 pt-14 md:grid-cols-[1.45fr_1fr] md:pt-20">
  <div class="md:pb-20"><p class="mb-5 text-mute">${me.role}<br>${me.place}</p>
  <h1 class="text-balance font-serif text-[44px] font-semibold leading-[1.05] tracking-tight md:text-[60px]">${me.headline}</h1>
  <p class="mt-6 max-w-[48ch] text-lg leading-relaxed text-mute">${me.intro}</p>
  <div class="mt-9 flex flex-wrap gap-3"><a class="${btn}" href="#contact">Get in touch ${icon('arrow')}</a><a class="${ghost}" href="${second()[0]}">${second()[1]}</a></div></div>
  <div class="grid aspect-[4/5] max-h-[520px] w-full place-items-center overflow-hidden bg-navy text-white">${me.photo?`<img src="${me.photo}" alt="Portrait of ${me.name}" class="size-full object-cover">`:`<span class="font-serif text-[120px] font-medium" role="img" aria-label="${me.name}, initials in place of a headshot">${initials}</span>`}</div>
</header>
<div class="bg-char text-white"><dl class="mx-auto grid max-w-6xl gap-8 px-5 py-10 sm:grid-cols-3">${me.facts.map(({big:a,small:b})=>`<div><dt class="font-serif text-4xl font-semibold">${a}</dt><dd class="mt-1 text-white/80">${b}</dd></div>`).join('')}</dl></div>
<section id="about" class="mx-auto max-w-6xl px-5 py-20 md:py-28"><div class="grid gap-8 md:grid-cols-[1fr_1.7fr]"><h2 class="${h}">About</h2><div class="grid max-w-[62ch] gap-5 text-lg leading-relaxed">${me.about.map(p=>`<p>${p}</p>`).join('')}</div></div>
  <h3 class="mt-16 font-serif text-2xl font-semibold">Core competencies</h3>
  <div class="mt-6 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">${me.skills.map(({icon:i,title:t,text:d})=>`<div class="group border-t border-rule py-7 transition hover:border-navy"><span class="text-navy">${icon(i,'size-6')}</span><h4 class="mt-4 text-lg font-semibold transition group-hover:text-navy">${t}</h4><p class="mt-1 leading-relaxed text-mute">${d}</p></div>`).join('')}</div></section>
${me.story.length?`<section id="story" class="border-t border-rule"><div class="mx-auto grid max-w-6xl gap-8 px-5 py-20 md:grid-cols-[1fr_1.7fr] md:py-28"><h2 class="${h}">My story</h2><div class="grid max-w-[62ch] gap-5 text-lg leading-relaxed">${me.story.map(p=>`<p>${p}</p>`).join('')}</div></div></section>`:''}
<section id="experience" class="border-y border-rule bg-white"><div class="mx-auto max-w-6xl px-5 py-20 md:py-28"><h2 class="${h}">Experience</h2>
  <ol class="ml-2 mt-12 border-l-2 border-navy/25">${me.jobs.map(j=>`<li class="group relative grid gap-4 pb-14 pl-8 last:pb-0 md:grid-cols-[1.7fr_1fr] md:gap-12"><span class="absolute -left-[9px] top-2 size-4 rounded-full border-2 border-navy bg-white transition group-hover:bg-navy"></span><div><h3 class="font-serif text-2xl font-semibold">${j.title}</h3><p class="mt-1 text-mute">${j.company}. ${j.dates}.</p><p class="mt-4 max-w-[60ch] leading-relaxed">${j.text}</p></div><div><p class="font-serif text-5xl font-semibold text-navy">${j.bigNumber}</p><p class="mt-1 text-mute">${j.numberLabel}</p></div></li>`).join('')}</ol>
  <div class="mt-16 border-t border-rule pt-8"><h3 class="font-serif text-2xl font-semibold">Education</h3><p class="mt-2 leading-relaxed">${me.education.degree}</p><p class="mt-1 leading-relaxed text-mute">${me.education.courses}</p></div></div></section>
<section id="projects" class="mx-auto max-w-6xl px-5 py-20 md:py-28"><h2 class="${h}">Projects</h2>${feature()}<div class="mt-14 grid gap-10 md:grid-cols-3">${me.projects.map(({title:t,label:s,text:d,image:n})=>`<article class="border-t-2 border-char pt-5">${n?pic(n,t,'mb-5 aspect-[16/10] object-cover'):''}<h3 class="font-serif text-2xl font-semibold leading-snug">${t}</h3><p class="mt-2 font-medium text-navy">${s}</p><p class="mt-3 leading-relaxed text-mute">${d}</p></article>`).join('')}</div></section>
<section id="contact" class="bg-navy text-white"><div class="mx-auto grid max-w-6xl gap-12 px-5 pb-20 pt-20 md:grid-cols-[1fr_1.5fr] md:pt-28"><div><h2 class="${h}">Get in touch</h2><p class="mt-4 max-w-[40ch] leading-relaxed text-white/85">Write about an internship, or to ask for my resume or references.</p>
  <div class="mt-8 grid gap-3"><a class="inline-flex min-h-11 items-center gap-3 break-all underline-offset-4 hover:underline" href="mailto:${me.email}">${icon('mail')}${me.email}</a><a class="inline-flex min-h-11 items-center gap-3 underline-offset-4 hover:underline" href="${me.linkedin}">${icon('linkedin')}LinkedIn</a></div></div>
  ${form('w-full rounded-sm border border-white/50 bg-white px-4 text-base text-char focus:outline-3 focus:outline-offset-2 focus:outline-white','inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-sm bg-white px-6 font-semibold text-navy transition hover:-translate-y-0.5 hover:shadow-lg','inline-flex min-h-12 cursor-pointer items-center rounded-sm border border-white/60 px-6 font-semibold transition hover:bg-white/10')}</div></section></div>`};


/* ───────── BEHAVIOR ───────── */
let view='',typed={};try{typed=JSON.parse(sessionStorage.getItem('contact')||'{}')}catch{}
const copy=async(t,note,ok)=>{try{await navigator.clipboard.writeText(t);note.textContent=ok}catch{note.textContent='Copying is blocked here. My address is '+me.email}};
const draw=v=>{if(v===view)return;view=v;site.innerHTML=v==='facility'?project():home();document.title=v==='facility'?`${me.facility.title} | ${me.name}`:pageTitle;
  for(const a of site.querySelectorAll('details a'))a.addEventListener('click',()=>a.closest('details').open=false);
  const f=site.querySelector('[data-form]');if(!f)return;const note=f.querySelector('[data-note]');
  for(const n of['name','email','msg'])f.elements[n].value=typed[n]||'';
  f.oninput=e=>{typed[e.target.name]=e.target.value;try{sessionStorage.setItem('contact',JSON.stringify(typed))}catch{}};
  f.querySelector('[data-copy]').onclick=()=>copy(me.email,note,'Email address copied.');
  f.onsubmit=e=>{e.preventDefault();const bad=[...f.elements].find(x=>x.willValidate&&(!x.checkValidity()||(x.name&&!x.value.trim())));
    if(bad){note.textContent=bad.name==='email'?'Please enter a valid email address.':bad.name==='name'?'Please add your name.':'Please write a message.';bad.focus();return}
    const v=n=>f.elements[n].value.trim(),body=`${v('msg')}\n\n${v('name')}\n${v('email')}`;
    const a=Object.assign(document.createElement('a'),{href:`mailto:${me.email}?subject=${encodeURIComponent('Website message from '+v('name'))}&body=${encodeURIComponent(body)}`,textContent:'Open it in your email app',className:'font-semibold underline underline-offset-4'});
    const b=Object.assign(document.createElement('button'),{type:'button',textContent:'copy the message',className:'cursor-pointer font-semibold underline underline-offset-4'});
    b.onclick=()=>copy(body,note,'Message copied. Paste it into an email to '+me.email);
    note.replaceChildren('Your message is ready but not sent yet. ',a,' or ',b,'.')}};
const route=()=>{const h=location.hash.slice(1),p=h==='facility';draw(p?'facility':'home');if(p)scrollTo({top:0,behavior:'instant'});else if(h)document.getElementById(h)?.scrollIntoView()};
addEventListener('hashchange',route);route();
};
// If content.js has a typing mistake, visitors still see how to reach you
if(typeof me==='undefined')site.innerHTML='<div style="max-width:36rem;margin:20vh auto;padding:0 20px;font:18px/1.6 Inter,Arial,sans-serif"><h1 style="font-size:32px;margin:0 0 12px">This page is being updated</h1><p>Please check back soon, or email <a href="mailto:jaydenmersereau@gmail.com">jaydenmersereau@gmail.com</a>.</p></div>';
else start(me);
}
