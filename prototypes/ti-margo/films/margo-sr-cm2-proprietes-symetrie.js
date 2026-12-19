/* ============================================================
   Série Ti Margo, symétrie et repérage CM2 (lot 11 de la fin du CM2) — SHORT 100 : « Le miroir du gymnase », 19/12/2026 (mère n° 18).
   Voix (« go » du 19/12) : manim/voix/margo-sr-cm2-proprietes-symetrie-short.json.
   Ti Margo à 2 m du miroir : à quelle distance d'elle est son reflet ? → C 4 m (2 devant + 2 derrière). À toi : la main droite levée, le reflet lève quelle main ? (réponse non donnée).
   Ceinture blanche. Dessins propres à l'épisode (suffixe SR100). Vue de côté : miroir x = 528, 1 m = 150 px, sol y = 560.
   ============================================================ */

/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqSR100(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteSR100(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteSR100(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Ti Margo en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, ≈ 215 px à s = 1 ; mains = où vont les deux mains ; acc = accroupi (px) ; ouverte = bouche bée ; avant / apres = dessins en plus */
function margoSR100(c,x,yBas,s,{coiffe=null,mains=[[-20,-92],[40,-94]],pieds=[[-22,0],[22,0]],acc=0,ouverte=0,a=0,haut=null,apres=null}={}){ c.save(); c.translate(x,yBas); c.rotate(a); c.scale(s,s);
  const V='#7cc242', VF='#2b8a3e', JA='#ffe066'; c.lineCap='round'; c.lineJoin='round'; const pied=(px,py,i)=>{ const gx=acc?px*1.9:px*1.1, gy=acc?-52:-40; c.strokeStyle=i?V:VF; c.lineWidth=17; c.beginPath(); c.moveTo(0,-62+acc); c.quadraticCurveTo(gx,gy,px,py-8); c.stroke(); c.fillStyle=i?V:VF; c.beginPath(); c.ellipse(px+8,py-5,17,8,0,0,7); c.fill(); };
  c.strokeStyle=V; c.lineWidth=18; c.beginPath(); c.moveTo(-22,-70+acc); c.quadraticCurveTo(-95,-60+acc*.6,-100,-20); c.quadraticCurveTo(-102,6,-76,4); c.stroke();
  c.strokeStyle=VF; c.lineWidth=3; c.beginPath(); c.moveTo(-22,-80+acc); c.quadraticCurveTo(-106,-70+acc*.6,-110,-20); c.stroke();
  pieds.forEach(([px,py],i)=>pied(px,py,i)); c.translate(0,acc);
  c.strokeStyle=haut||VF; c.lineWidth=13; c.beginPath(); c.moveTo(-14,-122); c.lineTo(...mains[0]); c.stroke(); c.fillStyle=VF; c.beginPath(); c.arc(...mains[0],9,0,7); c.fill();
  c.fillStyle=haut||V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(0,-98,34,50,.06,0,7); c.fill(); c.stroke();
  if(!haut){ c.fillStyle=JA; c.beginPath(); c.ellipse(8,-94,18,38,.06,0,7); c.fill(); }
  c.strokeStyle=haut||V; c.lineWidth=13; c.beginPath(); c.moveTo(16,-122); c.lineTo(...mains[1]); c.stroke(); c.fillStyle=V; c.beginPath(); c.arc(...mains[1],9,0,7); c.fill();
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(16,-166,44,34,0,0,7); c.fill(); c.stroke();
  for(const [ex,ey] of [[-2,-196],[34,-195]]){ c.fillStyle=V; c.beginPath(); c.arc(ex,ey,17,0,7); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex,ey-1,12,0,7); c.fill(); c.fillStyle='#1c3f7a'; c.beginPath(); c.arc(ex+3,ey,7,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(ex+5,ey-3,2.5,0,7); c.fill(); }
  if(coiffe==='bonnet'){ c.fillStyle='#e03131'; c.strokeStyle='#a61e1e'; c.lineWidth=3; c.beginPath(); c.moveTo(-18,-206); c.quadraticCurveTo(-14,-246,16,-246); c.quadraticCurveTo(46,-246,50,-206); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.roundRect(-22,-214,76,14,7); c.arc(16,-250,10,0,7); c.fill(); }
  if(ouverte){ c.fillStyle='#5c1f0e'; c.beginPath(); c.ellipse(34,-150,13,12,0,0,7); c.fill(); c.fillStyle='#ff8787'; c.beginPath(); c.ellipse(34,-145,8,5,0,0,7); c.fill(); }
  else { c.strokeStyle='#5c1f0e'; c.lineWidth=5; c.beginPath(); c.arc(30,-160,18,.1*Math.PI,.75*Math.PI); c.stroke(); }
  if(apres) apres(c); c.restore(); }
/* Un texte, avec la virgule des nombres décimaux plus grande et en rouge, et « ¤ » dessiné comme la lettre x en italique, en couleur ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteSR100(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* UN POLYGONE RÉGULIER de n côtés, centre (x, y), rayon R (centre → sommet), tourné de rot ; renvoie ses sommets */
function polySR100(n,x,y,R,rot=0){ return Array.from({length:n},(_,i)=>[x+R*Math.cos(rot+i*2*Math.PI/n),y+R*Math.sin(rot+i*2*Math.PI/n)]); }
function traceSR100(c,P,{fond=null,trait='#8a5a2b',lw=12}={}){ c.beginPath(); P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.closePath(); if(fond){ c.fillStyle=fond; c.fill(); } if(trait){ c.strokeStyle=trait; c.lineWidth=lw; c.lineJoin='round'; c.stroke(); } }
/* DEUX ou TROIS PETITS TRAITS de codage au milieu du segment p → q (n traits, perpendiculaires) */
function codeSR100(c,p,q,n,coul='#c2255c',L=26){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]), ux=(q[0]-p[0])/d, uy=(q[1]-p[1])/d;
  c.strokeStyle=coul; c.lineWidth=7; c.lineCap='round'; for(let i=0;i<n;i++){ const o=(i-(n-1)/2)*14, x=mx+ux*o, y=my+uy*o; c.beginPath(); c.moveTo(x-uy*L/2,y+ux*L/2); c.lineTo(x+uy*L/2,y-ux*L/2); c.stroke(); } }
/* une étiquette posée À CÔTÉ du segment p → q, côté opposé au point g (centre de la figure), à la distance e */
function horsSR100(p,q,g,e){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]); let nx=-(q[1]-p[1])/d, ny=(q[0]-p[0])/d; if((mx-g[0])*nx+(my-g[1])*ny<0){ nx=-nx; ny=-ny; } return [mx+nx*e,my+ny*e]; }
/* LE MUR ET LE SOL DU GYMNASE, l'espalier à gauche, le miroir (cadre gris) en x */
function gymSR100(c,ax){ c.fillStyle='#fff4e6'; c.fillRect(0,0,1056,720); c.fillStyle='#e8c39e'; c.fillRect(0,560,1056,160);
  c.strokeStyle='#c99a6b'; c.lineWidth=3; for(let x=-40;x<1100;x+=110){ c.beginPath(); c.moveTo(x,560); c.lineTo(x+60,720); c.stroke(); }
  c.strokeStyle='#a9713a'; c.lineWidth=10; for(const x of [30,110]){ c.beginPath(); c.moveTo(x,150); c.lineTo(x,560); c.stroke(); }
  c.lineWidth=7; for(let y=180;y<560;y+=46){ c.beginPath(); c.moveTo(30,y); c.lineTo(110,y); c.stroke(); }
  c.fillStyle='rgba(165,216,255,.35)'; c.fillRect(ax+14,130,1056-ax-14,430);
  c.fillStyle='#adb5bd'; c.fillRect(ax-14,120,28,450); c.fillStyle='#e7f5ff'; c.fillRect(ax-6,128,12,434); }
/* UNE FLÈCHE double horizontale de x0 à x1 en y */
function flecheSR100(c,x0,x1,y,coul){ c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(x0+16,y); c.lineTo(x1-16,y); c.stroke();
  for(const [x,s] of [[x0,1],[x1,-1]]){ c.beginPath(); c.moveTo(x,y); c.lineTo(x+s*26,y-14); c.lineTo(x+s*26,y+14); c.closePath(); c.fill(); } }

FILMS['proprietes-symetrie']=function(outils){
  const NBSP='\u00a0';
  const DUR={"00-accroche":5.05,"01-question":16.02,"01b-reponse":11.675,"02-commentaire":7.395,"03-abonne":6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{"00-accroche":1.4,"01-question":8.4,"01b-reponse":1.6,"02-commentaire":1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['proprietes-symetrie'];
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[s.length>14?ix[i]+1:ix[i+1]-1][0]]); };

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;font-size:42px!important;line-height:1.08;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a';
  const m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const finTitre=m0('miroir')-.08, tB=lettre('01b-reponse','C');
  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const AX=528, MT=150, SOL=560, ROSEF='#e64980';
  /* Ti Margo (tenue de gym) en x ; reflet = son symétrique par rapport au miroir, un peu pâle */
  const margo=(c,x,o={})=>margoSR100(c,x,SOL,1.4,{haut:ROSEF,...o});
  const reflet=(c,x,o={})=>{ c.save(); c.globalAlpha=.7; c.translate(2*AX,0); c.scale(-1,1); margo(c,x,o); c.restore(); };
  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqSR100(c,T,t,txt,x,y,taille,coul,o);
    gymSR100(c,AX);
    if(T<q){ const sa=Math.sin(T*3); const mains=[[-30+sa*20,-190],[60,-200-sa*20]];
      margo(c,AX-MT*1.2,{mains}); reflet(c,AX-MT*1.2,{mains});
      et(m0('miroir'),'le grand miroir du gymnase',528,70,50,BLEU,{maxW:1000}); tab.maj(); return; }
    if(T<com){ const rep=T>=r; margo(c,AX-2*MT); flecheSR100(c,AX-2*MT,AX,600,BLEU); et(mq('deux'),'2 m',AX-MT,600,40,BLEU,{fond:'#fff'});
      if(!rep){ et(mq('miroir'),'2 m du miroir',528,70,48,BLEU,{maxW:1000}); et(mq('quelle'),`à quelle distance de moi, mon reflet${NBSP}?`,528,664,40,ROSE,{lueur:1,maxW:1000}); }
      else { const vu=T>=mr('derrière')||Math.sin(T*9)>0; if(vu) reflet(c,AX-2*MT);
        if(T>=mr('derrière')){ flecheSR100(c,AX,AX+2*MT,600,ROSE); et(mr('derrière'),'2 m',AX+MT,600,40,ROSE,{fond:'#fff'}); }
        et(mr('derrière'),'2 m derrière le miroir',528,70,46,ROSE,{maxW:1000});
        if(T>=mr('plus')){ flecheSR100(c,AX-2*MT,AX+2*MT,672,VERT); et(mr('plus'),'2 + 2 = 4 m',528,672,46,VERT,{lueur:1}); } }
      tab.maj(); return; }
    margo(c,AX-2*MT,{mains:T>=mc('droite')?[[-40,-250],[40,-94]]:[[-20,-92],[40,-94]]});
    if(T>=mc('droite')) et(mc('droite'),'main droite',AX-2*MT+20,150,36,BLEU,{maxW:300});
    et(com,`À toi${NBSP}!`,528,70,60,ORANGE); et(mc('reflet'),'?',AX+2*MT,380,110,ROSE,{lueur:1});
    et(mc('quelle'),`mon reflet lève quelle main${NBSP}?`,528,664,44,ROSE,{lueur:1,maxW:1000});
    tab.maj();
  }
  const phraseQ=[phraseE('Je suis à 2 m du miroir.',[mq('Je'),mq('suis'),mq('à'),mq('deux'),mq('mètres'),mq('du'),mq('miroir')]),phraseE(`À quelle distance de moi est mon reflet${NBSP}?`,[mq('à',2),mq('quelle'),mq('distance'),mq('de'),mq('moi'),mq('est'),mq('mon'),mq('reflet')])];
  const rep=[phraseE('2 m devant, 2 m derrière :',[mr('deux',2),mr('mètres',2),mr('devant'),mr('devant'),mr('devant'),mr('devant'),mr('devant')]),phraseE('2 + 2 = 4 m',[mr('deux',3),mr('plus'),mr('deux',4),mr('quatre'),mr('quatre'),mr('mètres',3)])];
  poserMiniature(outils,q-.3,`À quelle distance, mon reflet${NBSP}?`,ardoiseMini([["le miroir du gymnase","#f8f9fa"],["à quelle distance, mon reflet ?","#ffd43b"]]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"Le miroir du gymnase",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf('C'),tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',["2 m","1 m","4 m"]),
      tete:[[r+.1,'Réponse '],[tB,'C !']],reponse:rep,suite:[] },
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
      else if(T<com) g.montre();
      else if(T<f){ T<tRepC?g.montre():g.ouvre(); }
      else g.ouvre();
      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
