import React, { useLayoutEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './style.css';
import { outlets } from './outlets';
import { reviews } from './reviews';
import FoodMenu from './FoodMenu';

gsap.registerPlugin(ScrollTrigger);

function FireAtmosphere() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const surface = canvas.current;
    const ctx = surface?.getContext('2d');
    if (!surface || !ctx) return;
    let frame = 0, last = performance.now();
    const particles = Array.from({ length: innerWidth < 640 ? 48 : 85 }, () => ({
      x: Math.random(), y: Math.random(), speed: .035 + Math.random() * .1,
      size: .5 + Math.random() * 1.6, phase: Math.random() * Math.PI * 2,
      sway: 12 + Math.random() * 45,
    }));
    const resize = () => {
      const dpr = Math.min(devicePixelRatio, 2);
      surface.width = innerWidth * dpr; surface.height = innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const draw = (now: number) => {
      const dt = Math.min((now - last) / 1000, .05); last = now;
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      particles.forEach(p => {
        p.y -= p.speed * dt;
        if (p.y < -.02) { p.y = 1.02; p.x = Math.random(); }
        const x = p.x * innerWidth + Math.sin(now / 1800 + p.phase) * p.sway;
        const y = p.y * innerHeight;
        const alpha = Math.max(0, Math.sin(Math.min(1, p.y) * Math.PI)) * (.45 + .2 * Math.sin(now / 230 + p.phase));
        const glow = ctx.createRadialGradient(x, y, 0, x, y, p.size * 5);
        glow.addColorStop(0, `rgba(255,145,45,${alpha * .5})`);
        glow.addColorStop(1, 'rgba(255,70,10,0)');
        ctx.fillStyle = glow; ctx.fillRect(x - p.size * 5, y - p.size * 5, p.size * 10, p.size * 10);
        ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(now / 650 + p.phase));
        ctx.fillStyle = `rgba(255,${115 + p.size * 35},55,${alpha})`;
        ctx.fillRect(-p.size / 2, -p.size, p.size, p.size * (1.5 + p.speed * 8)); ctx.restore();
      });
      frame = requestAnimationFrame(draw);
    };
    const sync = () => {
      cancelAnimationFrame(frame); resize();
      if (!media.matches && !document.hidden) { last = performance.now(); frame = requestAnimationFrame(draw); }
      else ctx.clearRect(0, 0, innerWidth, innerHeight);
    };
    sync(); window.addEventListener('resize', resize); media.addEventListener('change', sync); document.addEventListener('visibilitychange', sync);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('resize', resize); media.removeEventListener('change', sync); document.removeEventListener('visibilitychange', sync); };
  }, []);
  return <div className="fire-atmosphere" aria-hidden="true"><div className="fire-haze" /><canvas ref={canvas} className="embers" /></div>;
}

function Charcoal() {
  return <div className="charcoal-bed" aria-hidden="true"><div className="coal-aura" />{Array.from({ length: 9 }, (_, i) => <div className={`coal coal-${i}`} key={i}><i /><b /></div>)}</div>;
}

function Loader({ onComplete }: { onComplete: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const context = gsap.context(() => {
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const timeline = gsap.timeline({ onComplete });
      if (reduced) {
        timeline.set('.brand-reveal', { opacity: 1, y: 0 }).set('.brush', { strokeDashoffset: 0 })
          .to(root.current, { opacity: 0, duration: .25, delay: .4 });
        return;
      }
      timeline.timeScale(.55);
      timeline.to('.ignition', { opacity: 1, scale: 1, duration: .25 })
        .to('.ignition', { scale: 2.5, opacity: 0, duration: .45 }, .25)
        .to('.brush', { strokeDashoffset: 0, duration: 1.05, ease: 'power2.inOut', stagger: .055 }, .25)
        .to('.ring', { rotation: 0, scale: 1, duration: 1.2, ease: 'power3.out' }, .25)
        .to('.brand-reveal', { y: 0, opacity: 1, duration: .6, stagger: .1, ease: 'power3.out' }, .65)
        .to('.loader-foot', { opacity: 1, duration: .4 }, 1)
        .to('.progress-fill', { scaleX: 1, duration: 1.7, ease: 'power2.inOut' }, .15)
        .to('.loader-centre', { scale: 1.06, duration: .4, ease: 'power2.in' }, 2.05)
        .to('.loader-centre, .loader-foot', { opacity: 0, duration: .3 }, 2.15)
        .to(root.current, { yPercent: -100, duration: .75, ease: 'power4.inOut' }, 2.35);
    }, root);
    return () => context.revert();
  }, [onComplete]);
  return <div className="loader" ref={root} role="status" aria-label="Loading Koyla Shawarma and Rolls">
    <Charcoal />
    <div className="loader-top"><span>KOYLA / SHAWARMA & ROLLS</span><span>EST. IN FIRE</span></div>
    <div className="loader-centre">
      <div className="ignition" />
      <svg className="ring" viewBox="0 0 500 500" fill="none" aria-hidden="true">
        <path className="brush brush-main" pathLength="1" d="M410 112C360 48 266 22 181 48C85 76 35 170 47 268C59 373 142 451 250 452C349 453 430 384 451 296C464 242 450 185 424 150" />
        <path className="brush brush-fine" pathLength="1" d="M451 191C430 94 335 32 243 37C143 40 63 109 42 203C20 306 87 422 185 451" />
        <path className="brush brush-edge" pathLength="1" d="M119 94C193 24 326 27 403 103M83 350C142 454 283 488 381 409" />
        <path className="brush brush-scratch" pathLength="1" d="M69 177C48 264 86 357 153 397M211 447C285 456 357 433 403 380" />
      </svg>
      <div className="loader-logo"><div className="brand-reveal loader-eyebrow">STRAIGHT FROM THE FLAME</div><div className="word-clip"><div className="brand-reveal loader-word">KOYLA<span>®</span></div></div><div className="brand-reveal loader-sub">SHAWARMA <span>&</span> ROLLS</div></div>
      <div className="brand-reveal loader-caption">A LITTLE CHAR. A LOT OF SOUL.</div>
    </div>
    <div className="loader-foot"><div className="loading-label"><span>FIRING THINGS UP</span><span className="loading-dots">•••</span></div><div className="progress"><div className="progress-fill" /></div><span className="foot-note">GOOD THINGS TAKE A LITTLE HEAT.</span></div>
  </div>;
}

function ShawarmaSpit() {
  return <figure className="shawarma-visual" aria-label="Illustration of layered shawarma roasting on a vertical spit">
    <div className="shawarma-halo" />
    <svg className="shawarma-spit" viewBox="0 0 400 620" role="img" aria-label="Golden charred shawarma on a roasting spit">
      <defs>
        <linearGradient id="meat" x1="0" x2="1"><stop stopColor="#35160c"/><stop offset=".18" stopColor="#9a4520"/><stop offset=".42" stopColor="#e8a34d"/><stop offset=".6" stopColor="#ba672f"/><stop offset=".84" stopColor="#783319"/><stop offset="1" stopColor="#27100b"/></linearGradient>
        <linearGradient id="steel"><stop stopColor="#272626"/><stop offset=".45" stopColor="#ac9a80"/><stop offset=".6" stopColor="#ded2ba"/><stop offset="1" stopColor="#39332c"/></linearGradient>
        <radialGradient id="coal-heat"><stop stopColor="#ff7b23" stopOpacity=".6"/><stop offset="1" stopColor="#f0350c" stopOpacity="0"/></radialGradient>
        <filter id="meat-texture"><feTurbulence type="fractalNoise" baseFrequency=".16 .4" numOctaves="3" seed="8"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope=".22"/></feComponentTransfer><feComposite in2="SourceGraphic" operator="in" result="texture"/><feBlend in="SourceGraphic" in2="texture" mode="soft-light"/></filter>
      </defs>
      <ellipse cx="200" cy="555" rx="170" ry="55" fill="url(#coal-heat)"/>
      <path d="M193 36h14v518h-14z" fill="url(#steel)"/>
      <g className="meat-stack" filter="url(#meat-texture)">
        {Array.from({ length: 43 }, (_, i) => {
          const y = 116 + i * 9;
          const width = 127 - i * 1.68 + Math.sin(i * 2.3) * 5;
          return <g key={i}><path d={`M${200-width} ${y} Q${200-width-9} ${y+8} ${200-width+3} ${y+14} Q200 ${y+30} ${200+width} ${y+12} L${200+width+3} ${y+1} Q200 ${y+15} ${200-width} ${y}Z`} fill="url(#meat)" stroke="#3d1a0d" strokeWidth="1.4"/><path d={`M${205-width} ${y+4} Q190 ${y+19} ${193+width} ${y+5}`} fill="none" stroke={i%3===0?'#f5bc6a':'#52200f'} strokeWidth={i%3===0?'1.2':'2.4'} strokeDasharray={`${9+i%7} ${14+i%11} 3 17`} opacity=".7"/></g>;
        })}
      </g>
      <path d="M80 111Q200 73 321 111Q320 127 200 132Q83 127 80 111Z" fill="url(#meat)"/>
      <ellipse cx="200" cy="97" rx="44" ry="16" fill="#a22212"/><path d="M175 94q25-16 51 0" stroke="#e94822" strokeWidth="4" fill="none"/><path d="m200 83-10-10 13 5 13-4-8 10" fill="#526529"/>
      <path d="M184 505h32l14 18h-60z" fill="url(#steel)"/><ellipse cx="200" cy="543" rx="111" ry="10" fill="#171411" stroke="#5e4330"/><path d="M89 543v8q111 25 222 0v-8" fill="#26201a" stroke="#5e4330"/>
      <g className="spit-glint"><path d="M113 172q-10 120 43 261" fill="none" stroke="#ffd69b" strokeWidth="3" opacity=".22"/></g>
    </svg>
    <div className="heat-wisp wisp-one"/><div className="heat-wisp wisp-two"/><div className="heat-wisp wisp-three"/>
    <figcaption><span className="live-dot"/> SLOW ROTATION. SERIOUS FLAVOUR.</figcaption>
    <span className="shawarma-stamp" aria-hidden="true">STACKED.<br/>CHARRED.<br/><b>OBSESSED.</b></span>
  </figure>;
}

function Experience({ active }: { active: boolean }) {
  const section = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    if (!active) return;
    const context = gsap.context(() => {
      const media = gsap.matchMedia();
      media.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.timeline({ scrollTrigger: { trigger: section.current, start: 'top top', end: 'bottom bottom', scrub: 1 } })
          .fromTo('.experience-orbit', { scale: .5, rotation: -65, opacity: .15 }, { scale: 1, rotation: 15, opacity: .7, duration: 2 }, 0)
          .from('.experience-kicker', { y: 25, opacity: 0, duration: .6 }, .1)
          .from('.experience-line', { yPercent: 110, rotate: 4, opacity: 0, stagger: .18, duration: .8 }, .25)
          .from('.unusual-letter', { yPercent: 130, rotate: 14, opacity: 0, stagger: .07, duration: .8, ease: 'back.out(1.3)' }, 1)
          .from('.experience-note', { y: 20, opacity: 0, duration: .6 }, 1.9)
          .fromTo('.shawarma-visual', { y: 100, opacity: 0, rotation: -8, scale: .8 }, { y: 0, opacity: 1, rotation: 0, scale: 1, duration: 1.5 }, .3)
          .fromTo('.shawarma-spit', { rotationY: -22 }, { rotationY: 22, duration: 3.3, ease: 'none' }, .4)
          .to('.experience-orbit', { scale: 2.4, rotation: 65, opacity: .15, duration: 1.6 }, 2.2)
          .to('.experience-glow', { opacity: .8, scale: 1.3, duration: 1.5 }, 2)
          .to('.experience-rule span', { scaleX: 1, duration: 3.7, ease: 'none' }, 0);
      });
    }, section);
    ScrollTrigger.refresh();
    return () => context.revert();
  }, [active]);
  return <section className="experience" ref={section} id="experience" aria-labelledby="experience-title">
    <div className="experience-stage">
      <div className="experience-glow" aria-hidden="true" />
      <svg className="experience-orbit" viewBox="0 0 600 600" fill="none" aria-hidden="true"><circle cx="300" cy="300" r="266" stroke="currentColor" strokeWidth="2" strokeDasharray="680 90 160 80"/><circle cx="300" cy="300" r="278" stroke="currentColor" strokeWidth=".5"/><path d="M40 300h35m450 0h35M300 40v35m0 450v35" stroke="currentColor" strokeWidth="2"/></svg>
      <div className="experience-corner corner-left" aria-hidden="true">02 / THE INVITATION</div><div className="experience-corner corner-right" aria-hidden="true">FOLLOW THE HEAT</div>
      <ShawarmaSpit />
      <div className="experience-content"><p className="experience-kicker"><span /> THIS IS SHAWARMA. THE KOYLA WAY.</p>
        <h2 id="experience-title" aria-label="Come experience something unusual"><span className="experience-clip"><span className="experience-line">COME EXPERIENCE</span></span><span className="experience-clip"><span className="experience-line experience-something">SOMETHING</span></span><span className="experience-clip unusual" aria-hidden="true">{'UNUSUAL.'.split('').map((letter, i) => <span className="unusual-letter" key={i}>{letter}</span>)}</span></h2>
        <p className="experience-note">Layers of spice. Edges kissed by fire.<br />Shawarma worth breaking your usual for.</p>
      </div>
      <div className="experience-bottom"><span>SCROLL. FEEL THE HEAT.</span><div className="experience-rule"><span /></div><span aria-hidden="true">↓</span></div>
    </div>
  </section>;
}

function StoryFilm({ number, title, subtitle, style, source }: { number: string; title: string; subtitle: string; style: string; source: string }) {
  const [failed, setFailed] = useState(false);
  return <figure className={`story-film film-${style}`}><div className="story-film-frame">
    {failed ? <div className="film-placeholder"><span className="film-number">{number}</span><span>THE REEL COULD NOT LOAD.</span><a href={source}>Open video directly ↗</a></div> : <video className="story-video" controls playsInline preload="metadata" aria-label={title} onError={() => setFailed(true)} src={source} />}
    <span className="film-chapter">CHAPTER {number}</span>
  </div><figcaption><h3>{title}</h3><p>{subtitle}</p></figcaption></figure>;
}

function OurStory({ active }: { active: boolean }) {
  const root = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    if (!active) return;
    const context = gsap.context(() => {
      const media = gsap.matchMedia();
      media.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.story-reveal', { y: 48, opacity: 0, stagger: .12, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: root.current, start: 'top 78%', toggleActions: 'play none none none' } });
        gsap.from('.story-milestone', { y: 35, opacity: 0, stagger: .16, duration: .7, scrollTrigger: { trigger: '.story-milestones', start: 'top 85%' } });
        gsap.from('.story-film', { y: 60, opacity: 0, stagger: .2, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.story-films', start: 'top 80%' } });
        gsap.from('.hustle-word', { scale: .85, opacity: .15, duration: 1, scrollTrigger: { trigger: '.hustle-signoff', start: 'top 90%', end: 'top 35%', scrub: 1 } });
      });
    }, root);
    ScrollTrigger.refresh();
    return () => context.revert();
  }, [active]);
  return <section className="our-story" id="our-story" ref={root} aria-labelledby="our-story-title">
    <div className="story-heading"><p className="story-eyebrow story-reveal"><span/>03 / OUR STORY</p><h2 className="story-reveal" id="our-story-title">FROM HUSTLING<br/>THE STREETS.<br/><em>TO JAMMING THEM.</em></h2><div className="story-intro story-reveal"><span className="story-handwritten">Small cart. Big hunger.</span><p>Great things always start small.<br/>For us, it was a shawarma cart we built in 2021.</p></div></div>
    <div className="story-milestones" aria-label="Koyla's journey"><div className="story-milestone"><span>01 / THE BEGINNING</span><strong>2021</strong><p>One cart. Mumbra.</p></div><div className="story-milestone"><span>02 / THE FIRST SHIFT</span><strong>2<span> people</span></strong><p>A small team with a lot to prove.</p></div><div className="story-milestone"><span>03 / THE FIRST BATCH</span><strong>7<span> kg</span></strong><p>Of chicken. The start of something bigger.</p></div><div className="story-milestone"><span>04 / THE NEXT CHAPTER</span><strong>5<span> outlets</span></strong><p>Around 25 staff. A new home in Mira Road.</p></div></div>
    <div className="story-narrative"><p className="story-section-label">THE GRIND BEHIND THE GLOW.</p><div><p>We started in Mumbra with two people, seven kilos of chicken, and a cart we built ourselves. There were setbacks. There were failures. Plenty of both.</p><p>But the love for food kept us going. So did the drive to serve people better. One shift, one shawarma, one returning customer at a time, that little cart grew into something bigger.</p><p>By our fifth outlet, in Mira Road, we were a team of around 25. Same hunger. More hands. More streets to call home.</p></div></div>
    <div className="story-films" aria-label="Two chapters of the Koyla story">
      <StoryFilm number="01" title="WHERE IT ALL STARTED." subtitle="The cart. The courage. The first shawarma." style="then" source={`${import.meta.env.BASE_URL}reels/street_hustle.mp4`} />
      <StoryFilm number="02" title="LOOK AT US NOW." subtitle="More streets. More people. The same fire." style="now" source={`${import.meta.env.BASE_URL}reels/reel_jamm.mp4`} />
    </div>
    <div className="hustle-signoff"><p>WHAT THE STREETS TAUGHT US.</p><div className="hustle-word">HUSTLE<span>ALWAYS PAYS OFF.</span></div><div className="story-thanks"><span>Alhamdulillah.</span><p>To everyone who believed in us, appreciated what we do, or walked in to try their first Koyla shawarma: thank you.<br/>You’re part of this story.</p></div><a href="#home">SAME FIRE. STILL GOING. <span aria-hidden="true">↗</span></a></div>
  </section>;
}

function OutletStorefront({ index }: { index: number }) {
  return <svg className="outlet-storefront" viewBox="0 0 600 400" fill="none" aria-hidden="true">
    <defs><linearGradient id={`shop-sky-${index}`} x2="0" y2="1"><stop stopColor={index % 2 ? '#282426' : '#252d32'}/><stop offset="1" stopColor="#100e0d"/></linearGradient><linearGradient id={`shop-light-${index}`} x2="0" y2="1"><stop stopColor="#d88b43" stopOpacity=".5"/><stop offset="1" stopColor="#9c3d13" stopOpacity=".05"/></linearGradient></defs>
    <path fill={`url(#shop-sky-${index})`} d="M0 0h600v400H0z"/>
    <g opacity=".45" fill="#0b0c0d"><path d="M0 70h78v260H0zM80 108h60v222H80zM455 90h90v240h-90zM548 33h52v297h-52z"/></g>
    <g stroke="#a4a6a4" opacity=".13"><path d="M20 100v180m22-180v180M475 120v160m23-160v160M564 60v220"/></g>
    <path d="M110 144h380v191H110z" fill="#29211d" stroke="#5e4938"/>
    <path d="M101 127h398v70H101z" fill="#b41f18"/><path d="M101 127h398v4H101z" fill="#f95037"/>
    <text x="300" y="171" textAnchor="middle" fill="#f8e9ce" fontFamily="'Barlow Condensed',Impact,sans-serif" fontWeight="800" fontSize="43" letterSpacing="5">KOYLA</text>
    <path d="M126 209h348v115H126z" fill="#0c0e0e"/><path d="M129 211h342v110H129z" fill={`url(#shop-light-${index})`}/>
    <path d="M232 209v115m137-115v115" stroke="#86674a" strokeWidth="5"/>
    <path d="M128 294h343v31H128z" fill="#59402b"/><path d="M123 294h355" stroke="#b37c47" strokeWidth="5"/>
    <g stroke="#d1a26c" strokeWidth="2"><path d="M164 215v23m22-23v23m218-23v23m22-23v23"/></g>
    <g fill="#efb568"><ellipse cx="164" cy="240" rx="9" ry="4"/><ellipse cx="186" cy="240" rx="9" ry="4"/><ellipse cx="404" cy="240" rx="9" ry="4"/><ellipse cx="426" cy="240" rx="9" ry="4"/></g>
    <path d="M296 229v64" stroke="#9b8d75" strokeWidth="3"/><path d="M277 242h37l-10 43h-17z" fill="#b66f34"/><path d="M279 249h33m-31 8h29m-27 8h25m-23 8h21" stroke="#4b2516" strokeWidth="3"/>
    <path d="M0 337h600v63H0z" fill="#161514"/><path d="M65 345h470m-390 19h290" stroke="#c36c34" opacity=".18" strokeWidth="3"/><path d="M100 335h400" stroke="#68523c" strokeWidth="5"/>
    <g fill="#070909"><path d="M85 289a9 9 0 1 0 0-18a9 9 0 0 0 0 18m-8 3h16l5 32H73zM515 293a9 9 0 1 0 0-18a9 9 0 0 0 0 18m-8 3h16l5 32h-25z"/></g>
  </svg>;
}

function OurOutlets({ active }: { active: boolean }) {
  const root = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    if (!active) return;
    const context = gsap.context(() => {
      const media = gsap.matchMedia();
      media.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.outlets-heading', { y: 40, opacity: 0, duration: .8, scrollTrigger: { trigger: root.current, start: 'top 80%' } });
        gsap.utils.toArray<HTMLElement>('.outlet-card').forEach(card => gsap.from(card, { y: 55, opacity: 0, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: card, start: 'top 92%' } }));
      });
    }, root);
    ScrollTrigger.refresh();
    return () => context.revert();
  }, [active]);
  return <section className="our-outlets" id="outlets" ref={root} aria-labelledby="outlets-title">
    <div className="outlets-heading"><div><p className="outlets-eyebrow">04 / FIND YOUR FIRE</p><h2 id="outlets-title">9 OUTLETS.<br/><em>ONE OBSESSION.</em></h2></div><p>Different streets. The same Koyla spirit.<br/>Find your next shawarma stop.</p></div>
    <p className="outlets-demo"><span>DEMO PREVIEW</span> Storefronts are illustrations. Locations and copy are temporary; directions open the neighbourhood, not a verified outlet.</p>
    <div className="outlets-grid">{outlets.map(outlet => <article className="outlet-card" key={outlet.id}>
      <div className="outlet-photo">{outlet.photo ? <img src={outlet.photo} alt={`Koyla ${outlet.name} storefront`} loading="lazy"/> : <OutletStorefront index={outlet.id}/> }<span className="outlet-number">{String(outlet.id).padStart(2, '0')} / 09</span><span className="outlet-demo-label">DEMO STOREFRONT</span></div>
      <div className="outlet-info"><span className="outlet-location">SHAWARMA & ROLLS / DEMO LOCATION</span><h3>{outlet.name}</h3><p>{outlet.note}</p><a href={outlet.directions} target="_blank" rel="noopener noreferrer" aria-label={`Get directions to ${outlet.name} neighbourhood, demo location, opens Google Maps in a new tab`}><span>GET DIRECTIONS <small>AREA PREVIEW</small></span><span className="outlet-arrow" aria-hidden="true">↗</span></a></div>
    </article>)}</div><div className="outlets-signoff"><span>FROM ONE CART TO NINE OUTLETS.</span><p>There’s always room for one more at Koyla.</p><a href="#our-story">Meet the hustle behind it <span aria-hidden="true">↗</span></a></div>
  </section>;
}

function CustomerReviews({ active }: { active: boolean }) {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ index: 0, start: true, end: false });
  useLayoutEffect(() => {
    const element = track.current;
    if (!element) return;
    const update = () => {
      const first = element.querySelector<HTMLElement>('.review-card');
      const step = (first?.offsetWidth || 1) + parseFloat(getComputedStyle(element).columnGap || '0');
      setPosition({ index: Math.round(element.scrollLeft / step), start: element.scrollLeft < 3, end: element.scrollLeft + element.clientWidth >= element.scrollWidth - 3 });
    };
    element.addEventListener('scroll', update, { passive: true });
    const observer = new ResizeObserver(update); observer.observe(element); update();
    return () => { element.removeEventListener('scroll', update); observer.disconnect(); };
  }, []);
  useLayoutEffect(() => {
    if (!active) return;
    const context = gsap.context(() => {
      const media = gsap.matchMedia();
      media.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.reviews-heading', { y: 35, opacity: 0, duration: .8, scrollTrigger: { trigger: root.current, start: 'top 85%' } });
        gsap.from('.review-card', { y: 45, opacity: 0, stagger: .08, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: '.reviews-track', start: 'top 90%' } });
      });
    }, root);
    return () => context.revert();
  }, [active]);
  const move = (direction: number) => {
    const element = track.current;
    if (!element) return;
    const first = element.querySelector<HTMLElement>('.review-card');
    element.scrollBy({ left: direction * ((first?.offsetWidth || 300) + parseFloat(getComputedStyle(element).columnGap || '0')), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  };
  return <section className="customer-reviews" id="reviews" ref={root} aria-labelledby="reviews-title">
    <div className="reviews-heading"><div><p className="reviews-eyebrow">05 / WORD ON THE STREET</p><h2 id="reviews-title">THEY CAME.<br/>THEY ATE.<br/><em>THEY HAD THOUGHTS.</em></h2></div><div className="reviews-side-note"><span className="reviews-scribble">The good kind.</span><p>Big bites. Bigger opinions.<br/>A little love for the roll.</p><span className="reviews-demo">DEMO REVIEWS · FICTIONAL NAMES & QUOTES</span></div></div>
    <div className="reviews-track" id="reviews-track" ref={track} role="region" aria-label="Sample customer reviews, scroll horizontally" tabIndex={0} onKeyDown={event => { if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); move(event.key === 'ArrowRight' ? 1 : -1); } }}>
      {reviews.map((review, i) => <figure className={`review-card review-tone-${i % 3}`} key={review.name}>
        <div className="review-card-top"><span className="review-stars" aria-label="Sample rating: 5 out of 5 stars">★★★★★</span><span className="review-sample">SAMPLE REVIEW</span></div>
        <span className="review-quote-mark" aria-hidden="true">“</span><blockquote><strong>{review.title}</strong><p>{review.quote}</p></blockquote>
        <figcaption><span className="review-avatar" aria-hidden="true">{review.initials}</span><span><cite>{review.name}</cite><small>Demo customer</small></span><span className="review-card-index" aria-hidden="true">0{i + 1}</span></figcaption><div className="review-tag">{review.tag}</div>
      </figure>)}
    </div>
    <div className="reviews-controls"><div className="reviews-progress" aria-hidden="true">{reviews.map((review, i) => <span className={i === position.index ? 'is-current' : ''} key={review.name}/>)}</div><p>GOOD FOOD GETS PEOPLE TALKING.</p><div className="reviews-buttons"><button type="button" onClick={() => move(-1)} disabled={position.start} aria-label="Previous reviews" aria-controls="reviews-track">←</button><button type="button" onClick={() => move(1)} disabled={position.end} aria-label="Next reviews" aria-controls="reviews-track">→</button></div></div>
    <span className="reviews-live-status" aria-live="polite">Review {position.index + 1} of {reviews.length}</span>
  </section>;
}

function SiteFooter({ active }: { active: boolean }) {
  const root = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    if (!active) return;
    const context = gsap.context(() => {
      const media = gsap.matchMedia();
      media.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.footer-reveal', { y: 35, opacity: 0, stagger: .12, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: root.current, start: 'top 80%' } });
        gsap.from('.footer-big-brand', { yPercent: 30, opacity: .2, duration: 1, ease: 'power2.out', scrollTrigger: { trigger: '.footer-brand-stage', start: 'top 95%', end: 'top 50%', scrub: 1 } });
      });
    }, root);
    return () => context.revert();
  }, [active]);
  return <footer className="site-footer" id="contact" ref={root} aria-labelledby="footer-title">
    <div className="footer-heat" aria-hidden="true"/>
    <div className="footer-topline footer-reveal"><span className="footer-fire-status"><i/> THE FIRE DOESN’T STOP HERE.</span><a href="#home" aria-label="Back to top">BACK TO TOP <span aria-hidden="true">↑</span></a></div>
    <div className="footer-invitation footer-reveal"><div><p className="footer-eyebrow">ONE LAST THING.</p><h2 id="footer-title">COME HUNGRY.<br/>LEAVE <em>OBSESSED.</em></h2></div><a className="footer-outlet-cta" href="#outlets"><span>FIND YOUR<br/>NEAREST KOYLA</span><b aria-hidden="true">↗</b></a></div>
    <div className="footer-details footer-reveal"><div className="footer-note"><p>From a cart in Mumbra.<br/>To a craving you keep coming back to.</p><span>SMALL BEGINNINGS. SAME BIG FIRE.</span></div><nav className="footer-nav" aria-label="Footer navigation"><p>TAKE ANOTHER LOOK</p><a href="#menu">The menu <span aria-hidden="true">↗</span></a><a href="#our-story">Our story <span aria-hidden="true">↗</span></a><a href="#outlets">Our outlets <span aria-hidden="true">↗</span></a><a href="#reviews">Word on the street <span aria-hidden="true">↗</span></a></nav><div className="footer-contact"><p>LET’S TALK SHAWARMA.</p><a className="footer-phone" href="tel:+919221050191">+91 92210 50191</a><a className="footer-whatsapp" href="https://wa.me/919221050191" target="_blank" rel="noopener noreferrer">SAY HELLO ON WHATSAPP <span aria-hidden="true">↗</span></a><span>GOOD FOOD. GOOD CONVERSATIONS.</span></div></div>
    <div className="footer-brand-stage"><div className="footer-big-brand" aria-hidden="true">KOYLA<span>®</span></div><p>SHAWARMA <span>&</span> ROLLS</p><div className="footer-coals" aria-hidden="true"><Charcoal/><Charcoal/><Charcoal/></div></div>
    <div className="footer-bottom"><p>© {new Date().getFullYear()} Koyla Shawarma & Rolls.</p><span>BUILT ON HUSTLE. FINISHED OVER FIRE.</span><a href="#menu">STILL HUNGRY? <span aria-hidden="true">↗</span></a></div>
  </footer>;
}

function App() {
  const [loading, setLoading] = useState(true);
  const complete = React.useCallback(() => setLoading(false), []);
  const replay = () => setLoading(true);
  return <>
    <main className={`landing ${loading ? '' : 'ready'}`} inert={loading}>
      <header><a className="nav-logo" href="#home">KOYLA<span>SHAWARMA & ROLLS</span></a><span className="edition">CHARCOAL. CHARACTER. KOYLA.</span><button onClick={replay} className="replay">REPLAY INTRO <span>↗</span></button></header>
      <section className="hero" id="home"><div className="hero-index"><span className="live-dot" /> THE FIRE IS ON.</div><h1>A LITTLE CHAR.<br />A LOT OF <em>SOUL.</em></h1><div className="hero-bottom"><p>Shawarma & rolls.<br />Big on flavour. Born in fire.</p><button onClick={replay} className="round-replay" aria-label="Replay loading animation">↻</button></div><div className="hero-seal" aria-hidden="true">FIRE<br /><span>INSIDE.</span></div></section>
      <a className="scroll-invite" href="#experience">SCROLL INTO THE UNUSUAL <span aria-hidden="true">↓</span></a>
      <Experience active={!loading} />
      <OurStory active={!loading} />
      <OurOutlets active={!loading} />
      <CustomerReviews active={!loading} />
      <FoodMenu />
      <SiteFooter active={!loading} />
    </main>
    {loading && <Loader onComplete={complete} />}
    <FireAtmosphere />
  </>;
}

createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>);
