(()=>{const q=(s)=>document.querySelector(s), qa=(s)=>[...document.querySelectorAll(s)];let lang='hy';try{lang=localStorage.getItem('arevi-lang')||'hy'}catch(e){}function setLang(l){if(!['hy','en','ru'].includes(l))l='hy';lang=l;document.documentElement.lang=l;qa('[data-i]').forEach(el=>{let a=JSON.parse(el.dataset.i);el.textContent=a[['hy','en','ru'].indexOf(l)]});qa('[data-lang]').forEach(b=>{b.classList.toggle('active',b.dataset.lang===l);b.setAttribute('aria-pressed',String(b.dataset.lang===l))});try{localStorage.setItem('arevi-lang',l)}catch(e){}}qa('[data-lang]').forEach(b=>b.addEventListener('click',()=>setLang(b.dataset.lang)));setLang(lang);const toggle=q('.menu-toggle'),nav=q('#nav');toggle.addEventListener('click',()=>{let open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'×':'☰'});qa('#nav a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.textContent='☰'}));const intro=q('.intro');if(intro){let seen=false;try{seen=sessionStorage.getItem('arevi-intro')==='1'}catch(e){}if(!seen&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const v=intro.querySelector('video');let closed=false;function close(){if(closed)return;closed=true;intro.hidden=true;v.pause();document.body.style.overflow='';try{sessionStorage.setItem('arevi-intro','1')}catch(e){}}intro.hidden=false;document.body.style.overflow='hidden';intro.querySelector('.skip').onclick=close;v.addEventListener('ended',close);v.addEventListener('error',close);v.src=v.dataset.src;v.play().catch(close);setTimeout(close,8500);document.addEventListener('keydown',e=>{if(e.key==='Escape')close()})}}const dialog=q('.lightbox');let photos=[],idx=0,last;function show(){const p=photos[idx];if(!p)return;dialog.querySelector('img').src=p.dataset.full;dialog.querySelector('img').alt=p.querySelector('img').alt;dialog.querySelector('.counter').textContent=`${idx+1} / ${photos.length}`;}qa('.photo').forEach(p=>p.addEventListener('click',()=>{photos=qa('.photo').filter(e=>!e.closest('[hidden]'));idx=photos.indexOf(p);last=p;show();dialog.showModal()}));function advance(n){idx=(idx+n+photos.length)%photos.length;show()}dialog.querySelector('.prev').onclick=()=>advance(-1);dialog.querySelector('.next').onclick=()=>advance(1);dialog.querySelector('.close').onclick=()=>dialog.close();dialog.addEventListener('close',()=>{if(last)last.focus()});dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')advance(-1);if(e.key==='ArrowRight')advance(1)});qa('[data-filter]').forEach(b=>b.addEventListener('click',()=>{qa('[data-filter]').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b))});qa('[data-category]').forEach(c=>c.hidden=b.dataset.filter!=='all'&&c.dataset.category!==b.dataset.filter)}));qa('main video').forEach(v=>v.addEventListener('play',()=>qa('main video').forEach(w=>{if(w!==v)w.pause()})));if('IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('reveal');o.unobserve(e.target)}}),{threshold:.12});qa('.section-head,.service-card,.about>div').forEach(x=>o.observe(x))}})();
/* AREVI — Luxury Arrow Icons */

(function () {
  function upgradeArrows() {
    const walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT
    );

    const nodes = [];

    while (walker.nextNode()) {
      const node = walker.currentNode;

      if (
        node.nodeValue.includes('↗') &&
        !node.parentElement.closest(
          'script, style, .header-call'
        )
      ) {
        nodes.push(node);
      }
    }

    nodes.forEach(node => {
      const wrapper = document.createElement('template');

      wrapper.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg"
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.4"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
          style="display:inline-block;
                 vertical-align:middle;
                 color:#A68A64;">
          <path d="M5 19L19 5M7 5H19V17"/>
        </svg>
      `;

      const parts = node.nodeValue.split(/↗\uFE0F?/g);
      const fragment = document.createDocumentFragment();

      parts.forEach((part, index) => {
        if (index > 0) {
          fragment.appendChild(
            wrapper.content.cloneNode(true)
          );
        }

        fragment.appendChild(
          document.createTextNode(part)
        );
      });

      node.replaceWith(fragment);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener(
      'DOMContentLoaded', upgradeArrows
    );
  } else {
    upgradeArrows();
  }
})();
/* ===================================
   AREVI — CINEMATIC VIDEO EXPERIENCE
   SUNORA STUDIO
=================================== */

(function () {

  function initCinematicVideos() {

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const videos = document.querySelectorAll('video');

    const observer = 'IntersectionObserver' in window
      ? new IntersectionObserver((entries) => {

          entries.forEach(entry => {

            const video = entry.target;

            if (entry.isIntersecting) {

              if (!reducedMotion &&
                  video.dataset.userPaused !== 'true') {
                video.play().catch(() => {});
              }

            } else {
              video.pause();
            }

          });

        }, { threshold: 0.15 })
      : null;

    videos.forEach(video => {

      video.muted = true;
      video.defaultMuted = true;
      video.loop = true;
      video.playsInline = true;
      video.controls = false;

      video.setAttribute('muted', '');
      video.setAttribute('loop', '');
      video.setAttribute('playsinline', '');
      video.setAttribute('webkit-playsinline', '');
      video.setAttribute('preload', 'metadata');

      video.removeAttribute('controls');

      video.autoplay = !reducedMotion;

      video.disablePictureInPicture = true;
      video.disableRemotePlayback = true;

      video.addEventListener('click', () => {

        if (video.paused) {
          video.dataset.userPaused = 'false';
          video.play().catch(() => {});
        } else {
          video.dataset.userPaused = 'true';
          video.pause();
        }

      });

      video.tabIndex = 0;

      video.addEventListener('keydown', event => {
        if (event.key === 'Enter' ||
            event.key === ' ') {
          event.preventDefault();
          video.click();
        }
      });

      if (observer) {
        observer.observe(video);
      } else if (!reducedMotion) {
        video.play().catch(() => {});
      }

    });

  }

  if (document.readyState === 'loading') {

    document.addEventListener(
      'DOMContentLoaded',
      initCinematicVideos
    );

  } else {
    initCinematicVideos();
  }

})();
