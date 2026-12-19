/* ============================================================
   Série Ti Margo, figures planes CM2 (lot 10 de la fin du CM2) — SHORT 90 : « La cible du tir à l'arc », 19/12/2026.
   Voix (« go » du 19/12) : manim/voix/margo-fp-cm2-cercle-short.json.
   Le rond jaune : rayon 6 cm → diamètre 6 × 2 = 12 cm (C). À toi : une assiette de diamètre 24 cm, son rayon ?
   Ceinture blanche. Dessins propres à l'épisode (suffixe FP90).
   ============================================================ */

/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqFP90(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteFP90(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteFP90(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Ti Margo en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, ≈ 215 px à s = 1 ; mains = où vont les deux mains ; acc = accroupi (px) ; ouverte = bouche bée ; avant / apres = dessins en plus */
function margoFP90(c,x,yBas,s,{coiffe=null,mains=[[-20,-92],[40,-94]],pieds=[[-22,0],[22,0]],acc=0,ouverte=0,a=0,haut=null,apres=null}={}){ c.save(); c.translate(x,yBas); c.rotate(a); c.scale(s,s);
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
function texteFP90(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* UN POLYGONE RÉGULIER de n côtés, centre (x, y), rayon R (centre → sommet), tourné de rot ; renvoie ses sommets */
function polyFP90(n,x,y,R,rot=0){ return Array.from({length:n},(_,i)=>[x+R*Math.cos(rot+i*2*Math.PI/n),y+R*Math.sin(rot+i*2*Math.PI/n)]); }
function traceFP90(c,P,{fond=null,trait='#8a5a2b',lw=12}={}){ c.beginPath(); P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.closePath(); if(fond){ c.fillStyle=fond; c.fill(); } if(trait){ c.strokeStyle=trait; c.lineWidth=lw; c.lineJoin='round'; c.stroke(); } }
/* DEUX ou TROIS PETITS TRAITS de codage au milieu du segment p → q (n traits, perpendiculaires) */
function codeFP90(c,p,q,n,coul='#c2255c',L=26){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]), ux=(q[0]-p[0])/d, uy=(q[1]-p[1])/d;
  c.strokeStyle=coul; c.lineWidth=7; c.lineCap='round'; for(let i=0;i<n;i++){ const o=(i-(n-1)/2)*14, x=mx+ux*o, y=my+uy*o; c.beginPath(); c.moveTo(x-uy*L/2,y+ux*L/2); c.lineTo(x+uy*L/2,y-ux*L/2); c.stroke(); } }
/* une étiquette posée À CÔTÉ du segment p → q, côté opposé au point g (centre de la figure), à la distance e */
function horsFP90(p,q,g,e){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]); let nx=-(q[1]-p[1])/d, ny=(q[0]-p[0])/d; if((mx-g[0])*nx+(my-g[1])*ny<0){ nx=-nx; ny=-ny; } return [mx+nx*e,my+ny*e]; }
/* LA CIBLE : anneaux blanc, noir, bleu, rouge, jaune ; centre (x, y), rayon R */
function cibleFP90(c,x,y,R){ [['#f8f9fa',1],['#212529',.8],['#4dabf7',.6],['#e03131',.4],['#ffd43b',.2]].forEach(([k,f])=>{ c.fillStyle=k; c.beginPath(); c.arc(x,y,R*f,0,7); c.fill(); }); }
/* UN SEGMENT coloré avec deux petits bouts */
function segFP90(c,p,q,coul,lw=10){ c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.beginPath(); c.moveTo(...p); c.lineTo(...q); c.stroke(); }
function pointFP90(c,x,y,coul='#212529'){ c.fillStyle=coul; c.beginPath(); c.arc(x,y,11,0,7); c.fill(); }

FILMS['cercle']=function(outils){
  const NBSP='\u00a0';
  const DUR={"00-accroche":6.54,"01-question":17.58,"01b-reponse":8.265,"02-commentaire":8.785,"03-abonne":6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{"00-accroche":1.4,"01-question":8.4,"01b-reponse":1.6,"02-commentaire":1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['cercle'];
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[s.length>14?ix[i]+1:ix[i+1]-1][0]]); };

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;font-size:42px!important;line-height:1.08;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a';
  const m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const finTitre=m0('Au')-.08, tB=lettre('01b-reponse','C');
  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const CX=528, CY=380, R=204;
  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqFP90(c,T,t,txt,x,y,taille,coul,o);
    if(T>=com){ c.fillStyle='#d9a066'; c.fillRect(0,0,1056,720);
      c.fillStyle='rgba(0,0,0,.15)'; c.beginPath(); c.arc(CX+10,375,222,0,7); c.fill(); c.fillStyle='#f8f9fa'; c.strokeStyle='#ced4da'; c.lineWidth=6; c.beginPath(); c.arc(CX,365,220,0,7); c.fill(); c.stroke(); c.beginPath(); c.arc(CX,365,150,0,7); c.stroke();
      if(T>=mc('diamètre')){ c.setLineDash([16,10]); segFP90(c,[CX-220,365],[CX+220,365],'#c2255c',8); c.setLineDash([]); pointFP90(c,CX,365); et(mc('vingt-quatre'),'24 cm',CX,310,46,ROSE); }
      et(mc('toi'),`À toi${NBSP}!`,528,70,60,ORANGE); et(mc('Quel'),`son rayon${NBSP}?`,528,655,54,BLEU,{lueur:1});
      tab.maj(); return; }
    if(T<q){ c.fillStyle='#d3f9d8'; c.fillRect(0,0,1056,720); c.fillStyle='#69db7c'; c.fillRect(0,560,1056,160);
      c.fillStyle='#8a5a2b'; c.fillRect(250,420,18,180); c.fillRect(460,420,18,180); cibleFP90(c,364,330,175);
      margoFP90(c,820,600,1.15,{mains:[[-70,-140],[-10,-140]],apres:k=>{ k.strokeStyle='#8a5a2b'; k.lineWidth=8; k.beginPath(); k.arc(-30,-140,90,Math.PI*.62,Math.PI*1.38); k.stroke(); k.strokeStyle='#adb5bd'; k.lineWidth=2; k.beginPath(); k.moveTo(-30+90*Math.cos(Math.PI*.62),-140-90*Math.sin(Math.PI*.62)*-1); k.lineTo(-10,-140); k.lineTo(-30+90*Math.cos(Math.PI*1.38),-140+90*Math.sin(Math.PI*1.38)); k.stroke(); }});
      et(m0('cible'),'la cible',364,80,56,BLEU); et(m0('jaune'),'en plein dans le jaune !',528,660,48,ORANGE,{lueur:1}); tab.maj(); return; }
    c.fillStyle='#fff9db'; c.fillRect(0,0,1056,720); c.fillStyle='#ffd43b'; c.strokeStyle='#e67700'; c.lineWidth=8; c.beginPath(); c.arc(CX,CY,R,0,7); c.fill(); c.stroke();
    const enR=T>=r;
    if(enR&&T>=mr('diamètre')) segFP90(c,[CX-R,CY],[CX,CY],'#e64980');
    if(T>=mq('rayon')) segFP90(c,[CX,CY],[CX+R,CY],enR&&T>=mr('diamètre')?'#e64980':'#1c7ed6');
    pointFP90(c,CX,CY);
    if(T>=mq('centimètres')) et(mq('centimètres'),'6 cm',CX+R/2,CY-46,44,BLEU);
    if(enR&&T>=mr('deux')) et(mr('deux'),'6 cm',CX-R/2,CY-46,44,BLEU);
    if(!enR){ et(mq('rond'),'le rond jaune',528,70,50,BLEU); et(mq('Combien'),`son diamètre${NBSP}?`,528,664,52,ROSE,{lueur:1}); tab.maj(); return; }
    et(mr('six'),'6 × 2 = 12',528,70,54,VERT,{lueur:T<mr('Dans')?1:0});
    et(mr('douze'),`diamètre${NBSP}: 12 cm`,528,664,48,ROSE,{lueur:1});
    if(T>=mr('mille')){ const k=lisse(entreE(T,mr('mille')-.1,mr('mille')+.3)), ay=CY-6-300*(1-k); c.strokeStyle='#5c3a1e'; c.lineWidth=8; c.beginPath(); c.moveTo(CX,ay); c.lineTo(CX,ay-170); c.stroke();
      c.fillStyle='#e03131'; c.beginPath(); c.moveTo(CX,ay-150); c.lineTo(CX-18,ay-185); c.lineTo(CX+18,ay-185); c.closePath(); c.fill(); }
    tab.maj();
  }
  const phraseQ=[phraseE('Combien mesure',[mq('Combien'),mq('mesure')]),phraseE(`son diamètre${NBSP}?`,[mq('son'),mq('diamètre')])];
  const rep=[phraseE('6 × 2 = 12 cm',[mr('six'),mr('fois'),mr('deux',2),mr('douze')-.1,mr('douze'),mr('centimètres')])];
  poserMiniature(outils,q-.3,`Combien mesure<br>son diamètre${NBSP}?`,ardoiseMini([["rayon : 6 cm","#f8f9fa"],["diamètre ?","#ffd43b"]]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"La cible du tir à l'arc",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf('C'),tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',["6 cm","3 cm","12 cm"]),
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
