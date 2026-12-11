/* ============================================================
   Série Ti Margo, multiplication, division et calcul multiplicatif CE2 (lot 2 de la fin du CE2) — SHORT 25 : « Le télésiège » (micro ce2_division_defi), 11/12/2026.
   Voix (« go » du 10/12) : manim/voix/margo-md-ce2-division-defi-short.json.
   Au ski : le télésiège a 4 places ; 30 skieurs. Combien de sièges pour monter tout le monde ? A 7, B 26, C 8 → C.
   Réponse : 7 sièges pleins (4 × 7 = 28), 2 skieurs restent, un siège de plus : 8 sièges. Commentaire : 45 skieurs, 6 places par siège.
   Dessins propres à l'épisode (suffixe Md25). Ceinture blanche.
   ============================================================ */

/* Un skieur : (x, yBas), h ; k varie la peau, le bonnet et l'anorak */
function skieurMd25E(c,x,yBas,h,{k=0,z=1}={}){ if(z<=0) return; const s=h/100*Math.min(1.12,z); c.save(); c.translate(x,yBas); c.scale(s,s);
  const PEAU=['#8d5524','#f1c27d','#c68642','#e0ac69','#5c3a1e'][k%5], AN=['#e03131','#1c7ed6','#7048e8','#2b8a3e','#f59f00'][k%5], BO=['#ffd43b','#f783ac','#74c0fc','#ff922b'][k%4];
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-15,-36,12,32,4); c.roundRect(3,-36,12,32,4); c.fill();
  c.strokeStyle='#495057'; c.lineWidth=5; c.lineCap='round'; c.beginPath(); c.moveTo(-26,-2); c.lineTo(26,-2); c.stroke();
  c.fillStyle=AN; c.beginPath(); c.roundRect(-22,-76,44,44,10); c.fill();
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-88,16,0,7); c.fill();
  c.fillStyle=BO; c.beginPath(); c.arc(0,-92,17,Math.PI,2*Math.PI); c.fill(); c.beginPath(); c.arc(0,-112,6,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-6,-87,2.6,0,7); c.arc(6,-87,2.6,0,7); c.fill();
  c.restore(); }
/* Un siège de télésiège : (x, y) la barre où l'on s'assoit, w ; la perche monte au câble ; lueur */
function siegeMd25E(c,x,y,w,{z=1,lueur=0,devant=false}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,y); c.scale(k,k);
  if(!devant){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.roundRect(-w*.58,-118,w*1.16,170,22); c.fill(); }
    c.strokeStyle='#495057'; c.lineWidth=7; c.beginPath(); c.moveTo(0,-120); c.lineTo(0,-70); c.moveTo(-w*.48,-70); c.lineTo(w*.48,-70); c.moveTo(-w*.48,-70); c.lineTo(-w*.48,0); c.moveTo(w*.48,-70); c.lineTo(w*.48,0); c.stroke();
    c.fillStyle='#1c7ed6'; c.beginPath(); c.roundRect(-w*.46,-62,w*.92,30,8); c.fill(); }
  else { c.fillStyle='#1864ab'; c.beginPath(); c.roundRect(-w*.5,-6,w,16,6); c.fill();
    c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.moveTo(-w*.42,10); c.lineTo(-w*.42,38); c.lineTo(w*.42,38); c.lineTo(w*.42,10); c.stroke(); }
  c.restore(); }
/* La montagne enneigée : ciel, sommets entiers, câble, neige */
function montagneMd25E(c){ c.fillStyle='#d0ebff'; c.fillRect(-200,-200,1456,1120);
  c.fillStyle='#adb5bd'; c.beginPath(); c.moveTo(-40,420); c.lineTo(250,150); c.lineTo(540,420); c.closePath(); c.fill(); c.beginPath(); c.moveTo(460,420); c.lineTo(800,120); c.lineTo(1100,420); c.closePath(); c.fill();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.moveTo(250,150); c.lineTo(310,206); c.lineTo(190,206); c.closePath(); c.fill(); c.beginPath(); c.moveTo(800,120); c.lineTo(870,182); c.lineTo(730,182); c.closePath(); c.fill();
  c.fillStyle='#f1f3f5'; c.fillRect(-200,420,1456,700); }

FILMS['division-defi']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':7.165,'01-question':12.255,'01b-reponse':9.57,'02-commentaire':8.23,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tAu0=m0('Au'), tTele0=m0('télésiège'), tQuatre0=m0('quatre'), tNous0=m0('Nous'), t30_0=m0('trente');
  const mq=(w,k=1)=>mot('01-question',w,k), tCombienQ=mq('Combien');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tC=mr('C'), tQuatreR=mr('Quatre'), tFoisR=mr('fois'), tSeptR=mr('sept'), t28R=mr('vingt-huit'), tResteR=mr('reste'), tDeuxR=mr('deux'),
    tUnR=mr('un'), tSiegeR=mr('siège'), tHuitR=mr('Huit'), tSiegesR=mr('sièges');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), t45C=mc('quarante-cinq'), tSixC=mc('six'), tCombienC=mc('combien'), tReponds=mc('Réponds');
  const finTitre=tAu0-.08;

  /* 30 skieurs en file (3 rangées de 10) ; à la réponse, 8 sièges (2 rangées de 4) ; 4 skieurs par siège, 2 dans le dernier */
  const XQ=i=>75+i*100, YQ=[495,600,705], HS=76, HSI=58;
  const XS=[140,400,660,920], YS=[300,480], WS=220;
  const place=(g,s)=>[XS[g%4]+(s-1.5)*50,YS[Math.floor(g/4)]-34];
  const SK=[]; for(let n=0;n<30;n++){ const g=Math.floor(n/4), s=n%4; SK.push({x0:XQ(n%10),y0:YQ[Math.floor(n/10)],dest:place(g,s),attente:n>=28?[n===28?470:586,560]:null,k:n}); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : 45 skieurs, 6 places */
      c.fillStyle='#1b3a4b'; c.fillRect(-200,-200,1456,1120);
      skieurMd25E(c,120,690,110); skieurMd25E(c,936,690,110,{k:2});
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,528,100,62,{z:zoom(T,tToiC,.45),coul:'#e67700'});
      if(T>=t45C) ecrire(c,'45 skieurs',528,250,96*Math.min(1.06,zoom(T,t45C,.4)),CRAIE.blanc);
      if(T>=tSixC) ecrire(c,'6 places par siège',528,380,80*Math.min(1.06,zoom(T,tSixC,.4)),CRAIE.jaune);
      if(T>=tCombienC) etiquetteME(c,`combien de sièges${NBSP}?`,528,520,54,{z:zoom(T,tCombienC,.45),coul:'#c2255c'});
      tab.maj(); return; }

    montagneMd25E(c);
    const enR=T>=r, nS=enR?(T>=tSiegeR?8:7):0;
    if(!enR){ /* un siège d'exemple : 4 places */
      c.strokeStyle='#343a40'; c.lineWidth=5; c.beginPath(); c.moveTo(-60,215); c.lineTo(1116,215); c.stroke();
      if(T>=tTele0){ siegeMd25E(c,528,335,WS,{z:zoom(T,tTele0,.4)}); siegeMd25E(c,528,335,WS,{z:zoom(T,tTele0,.4),devant:true}); }
      if(T>=tQuatre0) for(let s=0;s<4;s++){ c.fillStyle='#fff3bf'; c.strokeStyle='#e67700'; c.lineWidth=4; c.beginPath(); c.arc(528+(s-1.5)*50,300,17*Math.min(1.1,zoom(T,tQuatre0+s*.1,.4)),0,7); c.fill(); c.stroke(); }
      if(T<q&&T>=tQuatre0) etiquetteME(c,'4 places',800,300,58,{z:zoom(T,tQuatre0,.45),coul:'#e67700'}); }
    else { c.strokeStyle='#343a40'; c.lineWidth=5; for(const y of YS){ c.beginPath(); c.moveTo(-60,y-120); c.lineTo(1116,y-120); c.stroke(); }
      for(let g=0;g<nS;g++){ const t=g<7?r+.2+g*.06:tSiegeR; siegeMd25E(c,XS[g%4],YS[Math.floor(g/4)],WS,{z:zoom(T,t,.4),lueur:g===7&&T<tHuitR?1:0}); } }
    /* les skieurs : de la file aux sièges */
    SK.forEach((p,n)=>{ const t=enR||T>=q?0:tNous0+n*.03; if(T<t) return;
      let x=p.x0, y=p.y0, h=HS;
      if(enR){ if(!p.attente){ const tn=r+.5+n*((tQuatreR-.6-r)/28), u=entreE(T,tn,tn+.35); x+=(p.dest[0]-x)*u; y+=(p.dest[1]-y)*u-Math.sin(Math.PI*u)*40; h=HS+(HSI-HS)*u; }
        else { const u1=entreE(T,tResteR,tResteR+.4), u2=entreE(T,tSiegeR+.2,tSiegeR+.7); x+=(p.attente[0]-x)*u1; y+=(p.attente[1]-y)*u1; x+=(p.dest[0]-x)*u2; y+=(p.dest[1]-y)*u2-Math.sin(Math.PI*u2)*40; h=HS+(HSI-HS)*u2; } }
      skieurMd25E(c,x,y,h,{k:p.k,z:enR||T>=q?1:zoom(T,t,.4)}); });
    if(enR) for(let g=0;g<nS;g++) siegeMd25E(c,XS[g%4],YS[Math.floor(g/4)],WS,{devant:true,z:zoom(T,g<7?r+.2+g*.06:tSiegeR,.4)});
    else if(T>=tTele0) siegeMd25E(c,528,335,WS,{z:zoom(T,tTele0,.4),devant:true});
    /* le bandeau du haut, OPAQUE */
    if(T>=t30_0){ c.globalAlpha=enR?1:entreE(T,t30_0-.2,t30_0+.1); c.fillStyle='#343a40'; c.beginPath(); c.roundRect(528-320,25,640,120,60); c.fill(); c.globalAlpha=1;
      if(!enR||T<tQuatreR) ecrire(c,'30 skieurs',528,85,76*(enR?1:Math.min(1.04,zoom(T,t30_0,.4))),CRAIE.blanc);
      else formuleE(c,T,528,85,['4','×','7','=','28'],[tQuatreR,tFoisR,tSeptR,t28R,t28R],96,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]); }
    if(!enR&&T>=q&&T>=tCombienQ) etiquetteME(c,`combien de sièges${NBSP}?`,528,195,50,{z:zoom(T,tCombienQ,.45),coul:'#c2255c',lueur:1});
    if(enR&&T>=tDeuxR&&T<tSiegeR+.2) etiquetteME(c,'reste 2',528,650,58,{z:zoom(T,tDeuxR,.45),coul:'#c2255c',lueur:1});
    if(enR&&T>=tUnR&&T<tHuitR) etiquetteME(c,'un siège de plus',528,650,58,{z:zoom(T,tUnR,.45),coul:'#e67700'});
    if(enR&&T>=tHuitR){ c.fillStyle='#212529'; c.beginPath(); c.roundRect(278,598,500,104,26); c.fill();
      ecrire(c,'8 sièges',528,650,84*Math.min(1.06,zoom(T,tHuitR,.4)),CRAIE.ok); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[phraseE('30 skieurs, 4 places.',[q+.1,q+.1,q+.1,q+.1]),qd('Combien de sièges'),qd('faut-il pour monter'),qd(`tout le monde${NBSP}?`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rep=[phraseE('8 sièges',[tHuitR,tSiegesR])];

  poserMiniature(outils,q-.3,'Combien<br>de sièges&nbsp;?',ardoiseMini([['30 skieurs','#ffd43b'],['4 places'],['= ?']]));
  return { clips,FIN,titre:'Le télésiège',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['7',tq('A'),tq('sept')],['26',tq('B'),tq('vingt-six')],['8',tq('C'),tq('huit')]],
      tete:[[r+.1,'Réponse '],[tC,'C !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansF});
      if(T>=finTitre&&T<f) tiMargoCoteE();

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q) g.montre();
      else if(T<r) g.reflechit();
      else if(T<com){ T>=tHuitR?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
