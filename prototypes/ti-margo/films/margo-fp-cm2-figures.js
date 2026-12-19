/* ============================================================
   Série Ti Margo, figures planes CM2 (lot 10 de la fin du CM2) — SHORT 87 : « Les alvéoles des abeilles », 19/12/2026.
   Voix (« go » du 19/12) : manim/voix/margo-fp-cm2-figures-short.json.
   Une alvéole en grand : A hexagone (bonne), B pentagone, C cercle ; côtés numérotés 1 → 6 ; pavage sans trou. À toi : côtés du panneau stop.
   Ceinture blanche. Dessins propres à l'épisode (suffixe FP87).
   ============================================================ */

/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqFP87(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteFP87(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteFP87(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Ti Margo en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, ≈ 215 px à s = 1 ; mains = où vont les deux mains ; acc = accroupi (px) ; ouverte = bouche bée ; avant / apres = dessins en plus */
function margoFP87(c,x,yBas,s,{coiffe=null,mains=[[-20,-92],[40,-94]],pieds=[[-22,0],[22,0]],acc=0,ouverte=0,a=0,haut=null,apres=null}={}){ c.save(); c.translate(x,yBas); c.rotate(a); c.scale(s,s);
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
function texteFP87(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* UN POLYGONE RÉGULIER de n côtés, centre (x, y), rayon R (centre → sommet), tourné de rot ; renvoie ses sommets */
function polyFP87(n,x,y,R,rot=0){ return Array.from({length:n},(_,i)=>[x+R*Math.cos(rot+i*2*Math.PI/n),y+R*Math.sin(rot+i*2*Math.PI/n)]); }
function traceFP87(c,P,{fond=null,trait='#8a5a2b',lw=12}={}){ c.beginPath(); P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.closePath(); if(fond){ c.fillStyle=fond; c.fill(); } if(trait){ c.strokeStyle=trait; c.lineWidth=lw; c.lineJoin='round'; c.stroke(); } }
/* UNE ALVÉOLE de cire (hexagone, côtés en haut et en bas), miel au fond si miel */
function alveoleFP87(c,x,y,R,{miel=true,lw=8}={}){ const P=polyFP87(6,x,y,R,0); traceFP87(c,P,{fond:miel?'#ffc94d':'#fff3bf',trait:'#c98a1b',lw});
  if(miel){ c.fillStyle='rgba(255,255,255,.45)'; c.beginPath(); c.ellipse(x-R*.25,y-R*.3,R*.22,R*.12,-.5,0,7); c.fill(); } }
/* UN PAVAGE d'alvéoles qui se touchent (côté commun), centré en (x, y), nx × ny, rayon R */
function rayonFP87(c,x,y,R,nx,ny,o={}){ const dx=R*1.5, dy=R*Math.sqrt(3); for(let i=0;i<nx;i++) for(let j=0;j<ny;j++){ const cx=x+(i-(nx-1)/2)*dx, cy=y+(j-(ny-1)/2)*dy+(i%2?dy/2:0); alveoleFP87(c,cx,cy,R,o); } }
/* UNE ABEILLE (vue de côté), en (x, y), taille s */
function abeilleFP87(c,x,y,s,t){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='rgba(208,235,255,.85)'; const b=Math.sin(t*40)*.25;
  c.beginPath(); c.ellipse(-4,-16,10,16,-.5+b,0,7); c.fill(); c.beginPath(); c.ellipse(6,-16,10,16,.5-b,0,7); c.fill();
  c.fillStyle='#fab005'; c.beginPath(); c.ellipse(0,0,22,14,0,0,7); c.fill(); c.fillStyle='#212529'; for(const dx of [-6,6]) c.fillRect(dx-3,-13,6,26); c.beginPath(); c.arc(22,-2,8,0,7); c.fill(); c.restore(); }

FILMS['figures']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.535,'01-question':16.145,'01b-reponse':8.55,'02-commentaire':7.77,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['figures'];
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix de la carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[s.length>14?ix[i]+1:ix[i+1]-1][0]]); };

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;font-size:58px!important;} #carte .choix{font-size:42px!important;line-height:1.08;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const finTitre=m0('Dans')-.08, tA=lettre('01b-reponse','A');

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqFP87(c,T,t,txt,x,y,taille,coul,o);
    if(T>=com){ c.fillStyle='#1f3b2c'; c.fillRect(0,0,1056,720);
      c.fillStyle='#adb5bd'; c.fillRect(518,500,20,90);
      const P=polyFP87(8,528,330,175,Math.PI/8); traceFP87(c,P,{fond:'#f8f9fa',trait:null}); traceFP87(c,polyFP87(8,528,330,160,Math.PI/8),{fond:'#e03131',trait:null});
      c.fillStyle='#fff'; c.font='900 104px "Segoe UI"'; c.textAlign='center'; c.textBaseline='middle'; c.fillText('STOP',528,336);
      et(mc('toi'),`À toi${NBSP}!`,528,80,60,ORANGE); et(mc('Combien'),`? côtés`,528,640,56,ROSE,{lueur:1});
      tab.maj(); return; }
    if(T<q){ c.fillStyle='#fff4e6'; c.fillRect(0,0,1056,720); c.fillStyle='#b2f2bb'; c.fillRect(0,600,1056,120);
      /* le cadre de cire, sorti de la ruche */
      c.fillStyle='#a0642c'; c.fillRect(70,150,520,430); c.fillStyle='#fff3bf'; c.fillRect(96,176,468,378);
      c.save(); c.beginPath(); c.rect(96,176,468,378); c.clip(); rayonFP87(c,330,365,44,8,5,{lw:6}); c.restore();
      for(let i=0;i<3;i++){ const t=T*.9+i*2.1; abeilleFP87(c,330+Math.cos(t)*230,170+Math.sin(t*1.3)*60+i*20,1.1,T); }
      const a=Math.sin(T*2)*.05; margoFP87(c,800,590,1.25,{a,mains:[[-62,-120],[-40,-104]],apres:k=>{
        k.fillStyle='rgba(248,249,250,.55)'; k.strokeStyle='#adb5bd'; k.lineWidth=2; k.beginPath(); k.roundRect(-40,-236,112,100,18); k.fill(); k.stroke();
        k.fillStyle='#f1e4c8'; k.strokeStyle='#a68a5b'; k.lineWidth=3; k.beginPath(); k.ellipse(16,-232,78,14,0,0,7); k.fill(); k.stroke(); k.beginPath(); k.ellipse(16,-246,38,20,0,Math.PI,0); k.fill(); k.stroke(); }});
      et(m0('ruche'),'la ruche',330,80,58,BLEU); et(m0('alvéoles'),'les alvéoles',528,652,52,VERT,{lueur:1}); tab.maj(); return; }
    c.fillStyle='#fff9db'; c.fillRect(0,0,1056,720);
    const enR=T>=r, k=enR?lisse(entreE(T,mr('milliers')-.2,mr('milliers')+.6)):0;
    if(k>0){ c.save(); c.globalAlpha=k; c.beginPath(); c.roundRect(48,130,960,470,24); c.clip(); rayonFP87(c,528,390,58,11,6,{lw:6}); c.restore(); }
    const R=200-132*k; alveoleFP87(c,528,390,R,{lw:16-8*k});
    if(!enR){ if(T>=mq('compte')&&T<mq('Quelle')){ const P=polyFP87(6,528,390,R,0); c.strokeStyle=`rgba(230,73,128,${.5+.5*Math.sin(T*8)})`; c.lineWidth=10; P.forEach((p,i)=>{ const p2=P[(i+1)%6]; c.beginPath(); c.moveTo(...p); c.lineTo(...p2); c.stroke(); }); }
      et(mq('alvéole'),'une alvéole',528,74,50,BLEU); et(mq('Quelle'),`quelle figure${NBSP}?`,528,646,52,ROSE,{lueur:1}); tab.maj(); return; }
    if(k<.5){ const P=polyFP87(6,528,390,R,0); for(let i=0;i<6;i++){ const ti=tA+.25+i*(mr('Six')-tA-.25)/6; if(T<ti) continue;
        const p=P[i], p2=P[(i+1)%6], mx=(p[0]+p2[0])/2, my=(p[1]+p2[1])/2, d=Math.hypot(mx-528,my-390), ux=(mx-528)/d, uy=(my-390)/d;
        c.strokeStyle='#e64980'; c.lineWidth=12; c.beginPath(); c.moveTo(...p); c.lineTo(...p2); c.stroke();
        c.fillStyle='#fff'; c.strokeStyle='#e64980'; c.lineWidth=4; c.beginPath(); c.arc(mx+ux*52,my+uy*52,34,0,7); c.fill(); c.stroke();
        c.fillStyle='#c2255c'; c.font='800 44px "Segoe UI"'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(String(i+1),mx+ux*52,my+uy*52+2); } }
    et(mr('Six'),`6 côtés${NBSP}: un hexagone`,528,70,50,VERT,{lueur:T<mr('Les')?1:0});
    et(mr('trou'),'sans laisser de trou',528,656,50,ORANGE,{lueur:1});
    tab.maj();
  }

  const qd=dit('01-question');
  const phraseQ=[phraseE('Quelle figure',[mq('Quelle'),mq('figure')]),phraseE(`est-ce${NBSP}?`,[mq('est-ce')])];
  const rep=[phraseE(`6 côtés${NBSP}: un hexagone`,[mr('Six'),mr('côtés'),mr('un'),mr('hexagone')])];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`Combien<br>de côtés${NBSP}?`,ardoiseMini([["une alvéole","#f8f9fa"],["quelle figure ?","#ffd43b"]]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"Les alvéoles des abeilles",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf('A'),tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',["un hexagone","un pentagone","un cercle"]),
      tete:[[r+.1,'Réponse '],[tA,'A !']],reponse:rep,suite:[] },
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
