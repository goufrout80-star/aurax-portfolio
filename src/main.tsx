import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDownRight, ArrowUpRight, Braces, Code2, Layers3, Menu, MousePointer2, Sparkles, X, Zap } from 'lucide-react';
import './styles.css';

const work = [
  { n:'01', title:'Nexus', type:'Fintech platform', year:'2026', image:'/images/nexus-dashboard.webp', desc:'A clear, decision-first financial workspace that turns complex portfolio data into confident action.', tags:['Product design','React','Data visualization'] },
  { n:'02', title:'Frame', type:'AI creative suite', year:'2026', image:'/images/frame-workspace.webp', desc:'A cinematic AI creation environment built for fast ideation, visual control and professional output.', tags:['AI product','TypeScript','Motion'] },
];
const capabilities = [
  {icon:Code2, title:'Product Engineering', text:'Fast, scalable interfaces with clean architecture and obsessive attention to performance.'},
  {icon:Layers3, title:'Creative Development', text:'Design and code treated as one discipline—from visual system to final interaction.'},
  {icon:Sparkles, title:'Motion Direction', text:'Purposeful transitions and micro-interactions that add clarity, rhythm and character.'},
];

function Reveal({children, className=''}:{children:React.ReactNode,className?:string}){ const r=useRef<HTMLDivElement>(null); useEffect(()=>{const el=r.current;if(!el)return;const io=new IntersectionObserver(([e])=>{if(e.isIntersecting){el.classList.add('shown');io.disconnect()}},{threshold:.15});io.observe(el);return()=>io.disconnect()},[]);return <div ref={r} className={`reveal ${className}`}>{children}</div> }
function Eyebrow({children}:{children:React.ReactNode}){return <div className="eyebrow"><i/> {children}</div>}

function App(){
  const [menu,setMenu]=useState(false); const [progress,setProgress]=useState(0);
  useEffect(()=>{const move=(e:MouseEvent)=>{document.documentElement.style.setProperty('--mx',`${e.clientX}px`);document.documentElement.style.setProperty('--my',`${e.clientY}px`)};const scroll=()=>setProgress(scrollY/(document.documentElement.scrollHeight-innerHeight)*100);addEventListener('mousemove',move);addEventListener('scroll',scroll,{passive:true});scroll();return()=>{removeEventListener('mousemove',move);removeEventListener('scroll',scroll)}},[]);
  return <main>
    <div className="progress" style={{width:`${progress}%`}}/><div className="cursor-glow"/><div className="noise"/><div className="orb orb-a"/><div className="orb orb-b"/>
    <header><a className="logo" href="#top"><span>AX</span><div><b>AuraX</b><small>CREATIVE DEVELOPER</small></div></a><nav className={menu?'open':''}><a href="#about" onClick={()=>setMenu(false)}>About</a><a href="#work" onClick={()=>setMenu(false)}>Work</a><a href="#experience" onClick={()=>setMenu(false)}>Experience</a><a className="nav-cta" href="#contact" onClick={()=>setMenu(false)}>Let's talk <ArrowUpRight/></a></nav><button className="menu" onClick={()=>setMenu(!menu)} aria-label="Toggle navigation">{menu?<X/>:<Menu/>}</button></header>

    <section className="hero" id="top">
      <div className="hero-grid"/>
      <div className="hero-copy"><Eyebrow>AVAILABLE FOR SELECT PROJECTS · 2026</Eyebrow><h1>Building digital<br/>experiences with<br/><em>clarity &amp; soul.</em></h1><p>I’m AuraX—a creative developer turning ambitious ideas into precise, expressive and high-performing digital products.</p><div className="hero-actions"><a className="button primary" href="#work">Explore selected work <ArrowDownRight/></a><a className="text-link" href="#about">Discover my approach <ArrowDownRight/></a></div></div>
      <div className="portrait-wrap"><div className="portrait-ring one"/><div className="portrait-ring two"/><img src="/images/aurax-portrait.webp" alt="AuraX, creative developer"/><div className="portrait-badge"><span>6+</span><small>YEARS CREATING<br/>FOR THE WEB</small></div><div className="floating-code">&lt;craft /&gt;</div></div>
      <div className="scroll-cue"><MousePointer2/> SCROLL TO EXPLORE</div>
    </section>

    <section className="marquee" aria-label="Capabilities"><div>DESIGN SYSTEMS <i/> CREATIVE DEVELOPMENT <i/> PRODUCT ENGINEERING <i/> MOTION DESIGN <i/> DESIGN SYSTEMS <i/> CREATIVE DEVELOPMENT <i/> PRODUCT ENGINEERING <i/> MOTION DESIGN <i/></div></section>

    <section className="about shell" id="about"><Reveal className="about-head"><Eyebrow>ABOUT / APPROACH</Eyebrow><h2>I build at the intersection of <span>design thinking</span> and <span>technical craft.</span></h2></Reveal><Reveal className="about-body"><div className="big-index">01</div><div><p className="lead">The best digital products don’t feel engineered. They feel inevitable.</p><p>My process moves fluidly from strategy and interaction design to production-ready code. That means fewer compromises, clearer decisions and an experience that stays coherent from the first sketch to the final pixel.</p><a className="text-link" href="#experience">How I work <ArrowDownRight/></a></div></Reveal></section>

    <section className="capabilities shell"><div className="section-label"><Eyebrow>CORE CAPABILITIES</Eyebrow><span>WHAT I BRING TO THE TABLE</span></div><div className="cap-grid">{capabilities.map((c,i)=><Reveal className="cap-card" key={c.title}><div className="cap-top"><span>0{i+1}</span><c.icon/></div><h3>{c.title}</h3><p>{c.text}</p><ArrowUpRight className="corner"/></Reveal>)}</div></section>

    <section className="work shell" id="work"><Reveal className="work-head"><div><Eyebrow>SELECTED WORK</Eyebrow><h2>Projects built to<br/><em>move things forward.</em></h2></div><p>A selection of product experiences shaped through close collaboration, strong systems and deliberate execution.</p></Reveal><div className="work-list">{work.map((w,i)=><Reveal className="project" key={w.title}><div className="project-media"><img src={w.image} alt={`${w.title} interface case study`}/><div className="project-overlay"><span>VIEW CASE STUDY</span><ArrowUpRight/></div><div className="project-number">{w.n}</div></div><div className="project-info"><div><span>{w.type}</span><h3>{w.title}</h3></div><p>{w.desc}</p><div className="project-tags">{w.tags.map(t=><span key={t}>{t}</span>)}</div><b>{w.year}</b></div></Reveal>)}</div></section>

    <section className="experience shell" id="experience"><Reveal className="exp-title"><Eyebrow>EXPERIENCE</Eyebrow><h2>Built through practice.<br/><em>Refined through curiosity.</em></h2></Reveal><div className="timeline"><Reveal className="timeline-row"><span>2023 — NOW</span><div><h3>Independent Creative Developer</h3><small>REMOTE · WORLDWIDE</small></div><p>Partnering with founders and teams to shape, design and build distinct digital products from zero to launch.</p></Reveal><Reveal className="timeline-row"><span>2020 — 2023</span><div><h3>Senior Frontend Engineer</h3><small>AURA LABS</small></div><p>Led interface architecture, motion systems and reusable component foundations across multiple product teams.</p></Reveal><Reveal className="timeline-row"><span>2018 — 2020</span><div><h3>UI Developer</h3><small>PRODUCT STUDIO</small></div><p>Translated ambitious visual concepts into responsive, accessible and carefully engineered web experiences.</p></Reveal></div><Reveal className="stack"><span>Current stack</span><div>{['React','Next.js','TypeScript','Node.js','Framer Motion','Figma','WebGL'].map(s=><b key={s}>{s}</b>)}</div></Reveal></section>

    <section className="contact shell" id="contact"><div className="contact-orbit"><Braces/></div><Reveal><Eyebrow>HAVE A PROJECT IN MIND?</Eyebrow><h2>Let’s make something<br/><em>worth remembering.</em></h2><a href="mailto:hello@aurax.dev" className="mail">hello@aurax.dev <ArrowUpRight/></a></Reveal></section>
    <footer className="shell"><a className="logo" href="#top"><span>AX</span><div><b>AuraX</b><small>CREATIVE DEVELOPER</small></div></a><p>Designed &amp; developed with intention.</p><div><a href="#">GITHUB</a><a href="#">LINKEDIN</a><a href="#top">BACK TO TOP ↑</a></div></footer>
  </main>
}
createRoot(document.getElementById('root')!).render(<App/>);
