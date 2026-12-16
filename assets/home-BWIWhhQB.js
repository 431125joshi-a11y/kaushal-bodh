import{a as e,c as t,i as n,l as r,o as i,r as a,s as o}from"./plants-CrT67ZOY.js";var s=[[`path`,{d:`M5 12h14`}],[`path`,{d:`m12 5 7 7-7 7`}]],c=[[`path`,{d:`M7 7h10v10`}],[`path`,{d:`M7 17 17 7`}]],l=[[`path`,{d:`m5 12 7-7 7 7`}],[`path`,{d:`M12 19V5`}]],u=[[`rect`,{width:`8`,height:`4`,x:`8`,y:`2`,rx:`1`,ry:`1`}],[`path`,{d:`M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2`}],[`path`,{d:`m9 14 2 2 4-4`}]],d=[[`line`,{x1:`6`,x2:`10`,y1:`11`,y2:`11`}],[`line`,{x1:`8`,x2:`8`,y1:`9`,y2:`13`}],[`line`,{x1:`15`,x2:`15.01`,y1:`12`,y2:`12`}],[`line`,{x1:`18`,x2:`18.01`,y1:`10`,y2:`10`}],[`path`,{d:`M17.32 5H6.68a4 4 0 0 0-3.978 3.59l-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258q-.01-.075-.017-.151A4 4 0 0 0 17.32 5`}]],f=[[`path`,{d:`M4 5h16`}],[`path`,{d:`M4 12h16`}],[`path`,{d:`M4 19h16`}]],p=[[`path`,{d:`M3 7V5a2 2 0 0 1 2-2h2`}],[`path`,{d:`M17 3h2a2 2 0 0 1 2 2v2`}],[`path`,{d:`M21 17v2a2 2 0 0 1-2 2h-2`}],[`path`,{d:`M7 21H5a2 2 0 0 1-2-2v-2`}],[`path`,{d:`M7 12h10`}]];document.body.classList.add(`home`);var m=document.querySelector(`header`);m.querySelector(`.bar`).insertAdjacentHTML(`beforeend`,`
  <nav id="sections" aria-label="Project sections">
    <a href="#introduction" aria-current="location">Introduction</a>
    <a href="#aim">Our aim</a>
    <a href="#how">How it works</a>
  </nav>
  <div class="home-actions">
    <a href="#library" class="primary"><i data-lucide="library-big"></i>Plant library</a>
    <button id="menu" aria-label="Toggle section menu" aria-expanded="false" aria-controls="sections"><i data-lucide="menu"></i><i data-lucide="x"></i></button>
  </div>`);var h=Object.entries(a).map(([e,t])=>`
  <a class="specimen-link" href="?plant=${e}">
    <div><img src="./textures/${e}.webp" loading="lazy" alt="" width="480" height="480"></div>
    <h3>${t.name} <i data-lucide="arrow-up-right"></i></h3>
    <em>${t.latin}</em>
  </a>`).join(``);m.insertAdjacentHTML(`afterend`,`
<main id="project">
  <section id="introduction" aria-labelledby="project-title">
    <div class="valley" aria-hidden="true"></div>
    <div class="hero-copy">
      <div class="kicker"><i data-lucide="sprout"></i> School botany project</div>
      <h1 id="project-title">Kaushal <em>Bodh</em></h1>
      <p>Our school project connects real plants to interactive 3D models. Scan a plant’s QR code to explore its parts and discover what it needs to grow.</p>
      <div class="hero-actions">
        <a href="#library" class="primary">Explore plants <i data-lucide="arrow-right"></i></a>
        <button id="play" aria-controls="track"><i data-lucide="gamepad-2"></i><span>Play Dino Run</span></button>
      </div>
    </div>
    <div id="track" role="group" aria-label="Dino Run">
      <canvas aria-hidden="true"></canvas>
      <button id="jump" aria-label="Jump over mushrooms. Press Space, arrow up or tap to jump."></button>
      <div class="runner-hint"><span class="keyboard"><kbd>Space</kbd> to jump</span><span class="touch">Tap to jump</span></div>
      <output id="game-status" aria-live="polite"></output>
      <div id="score" hidden></div>
    </div>
  </section>
  <section id="aim" class="part-of-project">
    <div class="aim-art">
      <a href="?plant=golden-pothos" aria-label="Explore the golden pothos model">
        <img src="./textures/golden-pothos.webp" alt="Golden pothos in a terracotta pot" width="500" height="500">
        <span class="part-label leaf-label">Leaf</span>
        <span class="part-label soil-label">Soil</span>
      </a>
    </div>
    <div class="purpose">
      <div class="kicker">About the project</div>
      <h2>Our aim</h2>
      <p>We want to learn how to care for plants by observing them closely. A drooping leaf might make us reach for the watering can. But what if the soil is already wet?</p>
      <p>Kaushal Bodh helps us investigate. We can identify parts of a plant, record the conditions around it and compare our observations with what that species needs.</p>
      <a class="study-link" href="?plant=spinach#analysis">Read our spinach study <i data-lucide="arrow-up-right"></i></a>
    </div>
  </section>
  <section id="how">
    <div class="part-of-project">
      <div class="kicker">Using the website</div>
      <h2>How it works</h2>
      <ol>
        <li><i data-lucide="scan-line"></i><h3>Find your plant</h3><p>Scan the tag beside a plant with your phone camera or choose a plant from the library. Each tag opens that plant’s page.</p></li>
        <li><i data-lucide="box"></i><h3>Explore in 3D</h3><p>Drag to turn the model, then tap a leaf. Find the midrib and follow its branching veins on a real leaf.</p></li>
        <li><i data-lucide="clipboard-check"></i><h3>Compare conditions</h3><p>Open <b>Sample data</b> to enter your observations. Check light, moisture, temperature and soil pH against the care guide.</p></li>
      </ol>
      <p class="tag-note"><i data-lucide="leaf"></i><span>Making a tag for your plant? Select <b>Get QR code</b> on its page. The code stores a link to your saved readings. Print a new tag when you change them.</span></p>
    </div>
  </section>
  <section id="library" class="part-of-project">
    <div class="kicker">Interactive field guide</div>
    <h2>Plant library</h2>
    <div class="specimen-list">${h}</div>
  </section>
</main>
<footer><div><a class="brand" href="#introduction"><img src="./mark.svg" alt="">Kaushal Bodh</a><a href="#introduction">Back to top <i data-lucide="arrow-up"></i></a></div></footer>`),n({icons:{ArrowRight:s,ArrowUpRight:c,ArrowUp:l,Gamepad2:d,Menu:f,X:e,Leaf:t,ScanLine:p,Box:r,ClipboardCheck:u,LibraryBig:o,Sprout:i}});var g=document.querySelector(`#menu`);function _(e){g.setAttribute(`aria-expanded`,String(e)),m.classList.toggle(`menu-open`,e)}g.addEventListener(`click`,()=>_(!m.classList.contains(`menu-open`))),document.addEventListener(`click`,e=>{g.contains(e.target)||_(!1)}),document.addEventListener(`keydown`,e=>{e.key===`Escape`&&m.classList.contains(`menu-open`)&&(_(!1),g.focus())});var v=Array.from(m.querySelectorAll(`a[href^="#"]`));function y(){let e=v.filter(e=>document.querySelector(e.hash).getBoundingClientRect().top<=m.offsetHeight+50).pop();for(let t of v)t===e?t.setAttribute(`aria-current`,`location`):t.removeAttribute(`aria-current`)}window.addEventListener(`scroll`,y,{passive:!0}),location.hash&&document.getElementById(location.hash.slice(1))?.scrollIntoView(),y(),function(){let e=document.querySelector(`#track`),t=e.querySelector(`canvas`),n=t.getContext(`2d`),r=document.querySelector(`#play`),i=document.querySelector(`#jump`),a=document.querySelector(`#game-status`),o=document.querySelector(`#score`),s=`ready`,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=[];try{p=Number(localStorage.getItem(`kb-dino-best`))||0}catch{}function _(e,t,r,i,a){n.fillStyle=a,n.fillRect(Math.round(e),Math.round(t),r,i)}function v(){let e=u?-1:Math.floor(f/8)%2,t=`#123c36`,r=`#36b692`,i=`#81e1aa`,a=`#197866`,o=`#ffefae`,s=34-u;n.save(),n.translate(Math.round(l),Math.round(s)),_(-1,27+u,34,1,`#42663065`),e===0?(_(9,22,6,6,t),_(12,25,6,3,t),_(10,23,4,3,a),_(18,22,6,4,t),_(21,23,5,3,t),_(19,22,4,2,r)):(_(10,21,5,5,t),_(7,23,5,3,t),_(10,22,4,2,a),_(17,22,6,e<0?4:6,t),_(20,e<0?23:25,6,3,t),_(18,23,4,e<0?1:3,r)),_(7,16,14,7,t),_(10,13,14,10,t),_(11,21,10,3,t),_(3,16,8,5,t),_(1,14,4,6,t),_(0,12,3,5,t),_(1,14,1,2,r),_(2,16,3,2,r),_(4,17,7,3,a),_(8,17,12,5,r),_(11,14,12,8,r),_(12,21,8,2,a),_(18,15,5,5,o),_(16,19,5,3,o),_(12,18,2,2,i),_(9,18,1,1,i),_(22,16,5,3,t),_(22,16,4,2,r),_(10,5,5,5,t),_(11,6,3,3,`#ffb34d`),_(14,1,5,6,t),_(15,2,3,4,`#ffb34d`),_(20,0,4,4,t),_(21,1,2,3,`#ffb34d`),_(13,4,15,10,t),_(16,2,10,12,t),_(23,7,9,7,t),_(16,10,14,6,t),_(14,5,13,8,r),_(16,3,9,9,r),_(16,3,9,1,i),_(14,5,2,6,i),_(25,8,6,4,r),_(18,12,12,2,o),_(20,14,7,1,o),_(19,6,5,5,`#fffdf0`),_(21,6,3,5,t),_(21,6,1,1,`#fff`),_(29,9,1,1,t),_(25,12,6,1,t),_(17,11,3,1,`#ffaf7a`),_(12,12,6,3,t),_(14,14,8,3,t),_(6,11,8,3,t),_(3,10,5,4,t),_(4,11,4,2,`#e94a36`),_(7,12,8,1,`#ff8060`),_(13,13,5,2,`#ef442b`),_(15,15,6,1,`#fb6e3c`),n.restore()}function y(e,t){let n=`#553529`,r=`#e3542e`,i=`#fff4ca`,a=t?16:13,o=62-a;_(e-1,61,17,1,`#57743388`),_(e+4,o+7,7,a-7,n),_(e+5,o+8,5,a-9,i),_(e+8,o+8,2,a-9,`#d89c59`),_(e,o+4,15,5,n),_(e+2,o+2,11,6,n),_(e+4,o,7,5,n),_(e+1,o+5,13,3,r),_(e+3,o+3,9,5,r),_(e+5,o+1,5,4,r),_(e+2,o+7,11,1,`#af3722`),_(e+5,o+2,3,2,i),_(e+10,o+5,2,2,i),_(e+2,o+5,2,1,i),t&&(_(e+14,57,5,5,n),_(e+15,58,3,3,i),_(e+12,56,9,3,n),_(e+14,54,5,3,n),_(e+13,56,7,2,r),_(e+15,55,3,2,i))}function b(){n.clearRect(0,0,c,t.height),_(0,62,c,16,`#8e5637`),_(0,62,c,3,`#d2e878`),_(0,65,c,3,`#6c9d3d`),_(0,68,c,2,`#744730`);for(let e=0;e<c+20;e+=13){let t=e-Math.floor(f%13);_(t,64,4,2,`#95c04b`),_(t+4,66,6,3,`#598832`),_(t+1,70,4,2,`#bd8150`),_(t+6,74,5,2,`#70432d`),_(t+8,72,3,1,`#aa6b42`),_(t-2,76,4,2,`#9f6642`)}for(let e of g)y(e.x,e.large);if(s===`running`&&!u)for(let e=0;e<3;e++){let t=(f*.048+e/3)%1;_(l+8-22*t,61-7*t,3-t*2,2-t,`#fff3b9`)}v(),o.textContent=`Score `+Math.floor(f/10)+`  ·  Best `+p}function x(t){s=t,e.dataset.mode=s,r.querySelector(`span`).textContent={ready:`Play Dino Run`,running:`Pause game`,paused:`Resume game`,over:`Play again`}[s],o.hidden=s===`ready`,a.textContent=s===`over`?`Game over · `+Math.floor(f/10)+` points`:s===`paused`?`Paused`:``,cancelAnimationFrame(h),s===`running`&&(m=performance.now(),h=requestAnimationFrame(T)),b()}function S(){u=d=f=0;let e=Math.max(c*.62,l+112);g.splice(0,g.length,{x:e,large:!0},{x:e+Math.max(116,c*.4),large:!1})}function C(){s===`running`?x(`paused`):(s===`over`&&S(),x(`running`))}function w(){s!==`running`&&C(),u<=0&&(d=190)}function T(e){let t=Math.min((e-m)/1e3,.04);m=e;let n=Math.min(235,Math.max(95,c*.3)+f/55,Math.max(110,c*.47)),r=n*t;f+=r,d-=520*t,(u=Math.max(0,u+d*t))||(d=0);for(let e of g)if(e.x-=r,e.x+2<l+25&&e.x+(e.large?19:13)>l+9&&u<(e.large?15:12)){p=Math.max(p,Math.floor(f/10));try{localStorage.setItem(`kb-dino-best`,String(p))}catch{}x(`over`);return}if(g[0].x<-24){g.shift();let e=g[g.length-1];g.push({x:Math.max(c+3,e.x+n*(1.12+Math.random()*.55)),large:Math.random()>.45})}b(),h=requestAnimationFrame(T)}function E(){s===`running`&&x(`paused`)}new ResizeObserver(()=>{let n=Math.round(e.offsetWidth*78/e.offsetHeight);if(!n||n===c)return;let r=c;if(t.width=c=n,t.height=78,l=c*.135,!r||s===`ready`)S();else for(let e of g)e.x*=c/r;b()}).observe(e),r.onclick=()=>{C(),i.focus({preventScroll:!0})},i.onclick=w,e.parentElement.addEventListener(`click`,e=>{s===`running`&&!e.target.closest(`a,button`)&&w()}),window.addEventListener(`keydown`,t=>{t.key===`Escape`?E():t.code!==`Space`&&t.code!==`ArrowUp`||t.altKey||t.ctrlKey||t.metaKey||e.getBoundingClientRect().bottom<100||(t.target===i||t.target===document.body||t.target===document.documentElement)&&(t.preventDefault(),t.repeat||w())}),window.addEventListener(`blur`,E),document.addEventListener(`visibilitychange`,()=>{document.hidden&&E()}),new IntersectionObserver(e=>{e[0].intersectionRatio<.55&&E()},{threshold:.55}).observe(e)}();