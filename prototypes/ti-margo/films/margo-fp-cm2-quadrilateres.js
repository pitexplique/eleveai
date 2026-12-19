/* ============================================================
   Série Ti Margo, figures planes CM2 (lot 10 de la fin du CM2) — SHORT 89 : « La table de ping-pong », 19/12/2026.
   Voix (« go » du 19/12) : manim/voix/margo-fp-cm2-quadrilateres-short.json.
   La table vue d'en haut : 4 angles droits, plus longue que large → B rectangle. À toi : un objet de ta maison en forme de rectangle.
   Ceinture blanche. Dessins propres à l'épisode (suffixe FP89).
   ============================================================ */

/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqFP89(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteFP89(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteFP89(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Ti Margo en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, ≈ 215 px à s = 1 ; mains = où vont les deux mains ; acc = accroupi (px) ; ouverte = bouche bée ; avant / apres = dessins en plus */
function margoFP89(c,x,yBas,s,{coiffe=null,mains=[[-20,-92],[40,-94]],pieds=[[-22,0],[22,0]],acc=0,ouverte=0,a=0,haut=null,apres=null}={}){ c.save(); c.translate(x,yBas); c.rotate(a); c.scale(s,s);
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
function texteFP89(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* UN POLYGONE RÉGULIER de n côtés, centre (x, y), rayon R (centre → sommet), tourné de rot ; renvoie ses sommets */
function polyFP89(n,x,y,R,rot=0){ return Array.from({length:n},(_,i)=>[x+R*Math.cos(rot+i*2*Math.PI/n),y+R*Math.sin(rot+i*2*Math.PI/n)]); }
function traceFP89(c,P,{fond=null,trait='#8a5a2b',lw=12}={}){ c.beginPath(); P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.closePath(); if(fond){ c.fillStyle=fond; c.fill(); } if(trait){ c.strokeStyle=trait; c.lineWidth=lw; c.lineJoin='round'; c.stroke(); } }
/* DEUX ou TROIS PETITS TRAITS de codage au milieu du segment p → q (n traits, perpendiculaires) */
function codeFP89(c,p,q,n,coul='#c2255c',L=26){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]), ux=(q[0]-p[0])/d, uy=(q[1]-p[1])/d;
  c.strokeStyle=coul; c.lineWidth=7; c.lineCap='round'; for(let i=0;i<n;i++){ const o=(i-(n-1)/2)*14, x=mx+ux*o, y=my+uy*o; c.beginPath(); c.moveTo(x-uy*L/2,y+ux*L/2); c.lineTo(x+uy*L/2,y-ux*L/2); c.stroke(); } }
/* une étiquette posée À CÔTÉ du segment p → q, côté opposé au point g (centre de la figure), à la distance e */
function horsFP89(p,q,g,e){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]); let nx=-(q[1]-p[1])/d, ny=(q[0]-p[0])/d; if((mx-g[0])*nx+(my-g[1])*ny<0){ nx=-nx; ny=-ny; } return [mx+nx*e,my+ny*e]; }
/* LE PETIT CARRÉ de l'angle droit en o, côtés vers a et b */
function carreFP89(c,o,a,b,{coul='#1c7ed6',s=40}={}){ const u=[a[0]-o[0],a[1]-o[1]], v=[b[0]-o[0],b[1]-o[1]], nu=Math.hypot(...u), nv=Math.hypot(...v);
  const p1=[o[0]+u[0]/nu*s,o[1]+u[1]/nu*s], p3=[o[0]+v[0]/nv*s,o[1]+v[1]/nv*s], p2=[p1[0]+v[0]/nv*s,p1[1]+v[1]/nv*s];
  c.strokeStyle=coul; c.lineWidth=7; c.lineJoin='miter'; c.beginPath(); c.moveTo(...p1); c.lineTo(...p2); c.lineTo(...p3); c.stroke(); }
/* LA TABLE de ping-pong vue d'en haut, rectangle (x0, y0, w, h) ; filet au milieu (dans la largeur) */
function tableFP89(c,x0,y0,w,h){ c.fillStyle='#1864ab'; c.fillRect(x0,y0,w,h); c.strokeStyle='#fff'; c.lineWidth=6; c.strokeRect(x0+8,y0+8,w-16,h-16);
  c.lineWidth=3; c.beginPath(); c.moveTo(x0+8,y0+h/2); c.lineTo(x0+w-8,y0+h/2); c.stroke();
  c.strokeStyle='#212529'; c.lineWidth=8; c.setLineDash([10,8]); c.beginPath(); c.moveTo(x0+w/2,y0-14); c.lineTo(x0+w/2,y0+h+14); c.stroke(); c.setLineDash([]); }

FILMS['quadrilateres']=function(outils){
  const NBSP='\u00a0';
  const DUR={"00-accroche":6.14,"01-question":16.07,"01b-reponse":12.315,"02-commentaire":7.06,"03-abonne":6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{"00-accroche":1.4,"01-question":8.4,"01b-reponse":1.6,"02-commentaire":1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['quadrilateres'];
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[s.length>14?ix[i]+1:ix[i+1]-1][0]]); };

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;font-size:42px!important;line-height:1.08;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a';
  const m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const finTitre=m0('On')-.08, tB=lettre('01b-reponse','B');
  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const X0=168, Y0=215, W=720, H=360, COINS=[[X0,Y0],[X0+W,Y0],[X0+W,Y0+H],[X0,Y0+H]];
  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqFP89(c,T,t,txt,x,y,taille,coul,o);
    if(T>=com){ c.fillStyle='#fff4e6'; c.fillRect(0,0,1056,720); c.fillStyle='#e9c46a'; c.fillRect(0,560,1056,160);
      c.fillStyle='#a5d8ff'; c.fillRect(380,150,280,200); c.strokeStyle='#f8f9fa'; c.lineWidth=14; c.strokeRect(380,150,280,200); c.beginPath(); c.moveTo(520,150); c.lineTo(520,350); c.stroke();
      c.fillStyle='#a0642c'; c.fillRect(780,190,170,370); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(925,380,10,0,7); c.fill();
      c.fillStyle='#8a5a2b'; c.fillRect(60,420,290,160); c.fillStyle='#f783ac'; c.fillRect(70,440,270,100); c.fillStyle='#fff'; c.beginPath(); c.roundRect(80,400,110,50,14); c.fill();
      et(mc('toi'),`À toi${NBSP}!`,528,70,60,ORANGE); et(mc('rectangle'),`un rectangle chez toi${NBSP}?`,528,650,52,ROSE,{lueur:1});
      tab.maj(); return; }
    if(T<q){ c.fillStyle='#e7f5ff'; c.fillRect(0,0,1056,720); c.fillStyle='#ffc078'; c.fillRect(0,560,1056,160);
      c.save(); c.translate(380,0); c.scale(.62,.62); tableFP89(c,0,300,600,333); c.restore();
      margoFP89(c,820,600,1.15,{a:Math.sin(T*3)*.05,mains:[[-60,-110],[44,-150]],apres:k=>{ k.fillStyle='#c92a2a'; k.beginPath(); k.ellipse(60,-196,30,36,.3,0,7); k.fill(); k.fillStyle='#5c3a1e'; k.fillRect(40,-166,12,34); }});
      et(m0('ping-pong'),'le ping-pong',528,80,56,BLEU); et(m0('haut'),'vue d\'en haut',566,652,50,VERT,{lueur:1}); tab.maj(); return; }
    c.fillStyle='#fff9db'; c.fillRect(0,0,1056,720); tableFP89(c,X0,Y0,W,H);
    const enR=T>=r;
    if(T>=mq('angles')) COINS.forEach((o,i)=>carreFP89(c,o,COINS[(i+1)%4],COINS[(i+3)%4],{coul:T<mq('angles')+1.4?`rgba(255,212,59,${.6+.4*Math.sin(T*9)})`:'#ffd43b',s:44}));
    const trait=(p,q2,coul)=>{ c.strokeStyle=coul; c.lineWidth=14; c.lineCap='round'; c.beginPath(); c.moveTo(...p); c.lineTo(...q2); c.stroke(); };
    const lon=enR?T>=mr('Ses'):T>=mq('longue'), lar=enR?T>=mr('Ses'):T>=mq('large');
    if(lon) trait(COINS[0],COINS[1],'#f783ac'); if(lar) trait(COINS[0],COINS[3],'#ffa94d');
    if(lon) et(enR?mr('Ses'):mq('longue'),'long',528,Y0-50,40,ROSE); if(lar) et(enR?mr('Ses'):mq('large'),'large',X0-80,Y0+H/2,40,ORANGE);
    if(!enR){ et(mq('table'),'la table',528,80,52,BLEU); et(mq("Qu'est-ce"),`quelle figure${NBSP}?`,528,664,52,ROSE,{lueur:1}); tab.maj(); return; }
    et(mr('rectangle'),`4 angles droits${NBSP}: rectangle`,528,80,48,VERT,{lueur:T<mr('Ses')?1:0});
    et(mr('égaux'),`4 côtés égaux${NBSP}? non`,528,664,46,ROUGE,{lueur:1});
    tab.maj();
  }
  const phraseQ=[phraseE("Qu'est-ce",[mq("Qu'est-ce")]),phraseE(`que c'est${NBSP}?`,[mq('que',2),mq("c'est")])];
  const rep=[phraseE('4 angles droits :',[mr('Quatre'),mr('angles'),mr('droits')]),phraseE('un rectangle',[mr('un'),mr('rectangle')])];
  poserMiniature(outils,q-.3,`Quelle<br>figure${NBSP}?`,ardoiseMini([["4 angles droits","#f8f9fa"],["plus longue que large","#ffd43b"]]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"La table de ping-pong",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf('B'),tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',["un carré","un rectangle","un losange"]),
      tete:[[r+.1,'Réponse '],[tB,'B !']],reponse:rep,suite:[] },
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
