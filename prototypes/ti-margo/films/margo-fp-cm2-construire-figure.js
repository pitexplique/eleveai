/* ============================================================
   Série Ti Margo, figures planes CM2 (lot 10 de la fin du CM2) — SHORT 95 : « Le but à la craie », 19/12/2026 (mère n° 16).
   Voix (« go » du 19/12) : manim/voix/margo-fp-cm2-construire-figure-short.json.
   Un but rectangle 3 m sur 2 m dessiné à la craie : le bas est tracé ; que vérifier pour des poteaux droits ?
   → B un angle droit avec le bas (2 m, pas 3 m). À toi : combien d'angles droits vérifier ?
   Ceinture blanche. Dessins propres à l'épisode (suffixe FP95).
   ============================================================ */

/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqFP95(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteFP95(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteFP95(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Ti Margo en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, ≈ 215 px à s = 1 ; mains = où vont les deux mains ; acc = accroupi (px) ; ouverte = bouche bée ; avant / apres = dessins en plus */
function margoFP95(c,x,yBas,s,{coiffe=null,mains=[[-20,-92],[40,-94]],pieds=[[-22,0],[22,0]],acc=0,ouverte=0,a=0,haut=null,apres=null}={}){ c.save(); c.translate(x,yBas); c.rotate(a); c.scale(s,s);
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
function texteFP95(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* UN POLYGONE RÉGULIER de n côtés, centre (x, y), rayon R (centre → sommet), tourné de rot ; renvoie ses sommets */
function polyFP95(n,x,y,R,rot=0){ return Array.from({length:n},(_,i)=>[x+R*Math.cos(rot+i*2*Math.PI/n),y+R*Math.sin(rot+i*2*Math.PI/n)]); }
function traceFP95(c,P,{fond=null,trait='#8a5a2b',lw=12}={}){ c.beginPath(); P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.closePath(); if(fond){ c.fillStyle=fond; c.fill(); } if(trait){ c.strokeStyle=trait; c.lineWidth=lw; c.lineJoin='round'; c.stroke(); } }
/* DEUX ou TROIS PETITS TRAITS de codage au milieu du segment p → q (n traits, perpendiculaires) */
function codeFP95(c,p,q,n,coul='#c2255c',L=26){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]), ux=(q[0]-p[0])/d, uy=(q[1]-p[1])/d;
  c.strokeStyle=coul; c.lineWidth=7; c.lineCap='round'; for(let i=0;i<n;i++){ const o=(i-(n-1)/2)*14, x=mx+ux*o, y=my+uy*o; c.beginPath(); c.moveTo(x-uy*L/2,y+ux*L/2); c.lineTo(x+uy*L/2,y-ux*L/2); c.stroke(); } }
/* une étiquette posée À CÔTÉ du segment p → q, côté opposé au point g (centre de la figure), à la distance e */
function horsFP95(p,q,g,e){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]); let nx=-(q[1]-p[1])/d, ny=(q[0]-p[0])/d; if((mx-g[0])*nx+(my-g[1])*ny<0){ nx=-nx; ny=-ny; } return [mx+nx*e,my+ny*e]; }
function carreFP95(c,o,a,b,{coul='#1c7ed6',s=40}={}){ const u=[a[0]-o[0],a[1]-o[1]], v=[b[0]-o[0],b[1]-o[1]], nu=Math.hypot(...u), nv=Math.hypot(...v);
  const p1=[o[0]+u[0]/nu*s,o[1]+u[1]/nu*s], p3=[o[0]+v[0]/nv*s,o[1]+v[1]/nv*s], p2=[p1[0]+v[0]/nv*s,p1[1]+v[1]/nv*s];
  c.strokeStyle=coul; c.lineWidth=7; c.lineJoin='miter'; c.beginPath(); c.moveTo(...p1); c.lineTo(...p2); c.lineTo(...p3); c.stroke(); }
/* UN TRAIT tracé de p vers q jusqu'à la fraction k (craie ou feutre) */
function craieFP95(c,p,q,k,coul='#f8f9fa',lw=12){ if(k<=0) return; k=Math.min(1,k); c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.beginPath(); c.moveTo(...p); c.lineTo(p[0]+(q[0]-p[0])*k,p[1]+(q[1]-p[1])*k); c.stroke(); c.lineCap='butt'; }
/* UN BALLON de foot (x, y, rayon R) */
function ballonFP95(c,x,y,R){ c.fillStyle='#fff'; c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); for(let i=0;i<5;i++){ const a=-Math.PI/2+i*2*Math.PI/5; c.lineTo(x+R*.4*Math.cos(a),y+R*.4*Math.sin(a)); } c.closePath(); c.fill(); }

FILMS['construire-figure']=function(outils){
  const NBSP='\u00a0';
  const DUR={"00-accroche":8.16,"01-question":20.09,"01b-reponse":11.31,"02-commentaire":7.31,"03-abonne":6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{"00-accroche":1.4,"01-question":8.4,"01b-reponse":1.6,"02-commentaire":1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['construire-figure'];
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[s.length>14?ix[i]+1:ix[i+1]-1][0]]); };

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;font-size:42px!important;line-height:1.08;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a';
  const m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const finTitre=m0('Pas')-.08, tB=lettre('01b-reponse','B');
  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const GX=288, GY=500, W=480, H=320, P=[[GX,GY],[GX+W,GY],[GX+W,GY-H],[GX,GY-H]], G=[GX+W/2,GY-H/2];
  const kk=(T,t,d=.8)=>Math.max(0,Math.min(1,(T-t)/d));
  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqFP95(c,T,t,txt,x,y,taille,coul,o);
    const lab=(t,txt,p,q2,coul,e=56)=>{ const h=horsFP95(p,q2,G,e); et(t,txt,h[0],h[1],44,coul); };
    if(T<q){ c.fillStyle='#5c6b73'; c.fillRect(0,0,1056,720); c.strokeStyle='#4a5860'; c.lineWidth=3;
      for(let y=0;y<720;y+=60){ c.beginPath(); c.moveTo(0,y); c.lineTo(1056,y); c.stroke(); for(let x=(y/60%2)*60;x<1056;x+=120){ c.beginPath(); c.moveTo(x,y); c.lineTo(x,y+60); c.stroke(); } }
      const AX=70, AY=500, AW=450, AH=300, Q=[[AX,AY],[AX+AW,AY],[AX+AW,AY-AH],[AX,AY-AH]];
      craieFP95(c,Q[0],Q[1],kk(T,m0('rectangle'))); craieFP95(c,Q[0],Q[3],kk(T,m0('trois'))); craieFP95(c,Q[1],Q[2],kk(T,m0('trois'))); craieFP95(c,Q[3],Q[2],kk(T,m0('deux')));
      margoFP95(c,820,600,1.2,{a:.1*Math.max(0,Math.sin(Math.min(T,3)*1.2)),haut:'#fab005'}); ballonFP95(c,680,530,32);
      et(m0('craie'),'un but à la craie',528,80,56,BLEU); et(m0('deux'),'3 m sur 2 m',528,664,50,VERT,{lueur:1}); tab.maj(); return; }
    c.fillStyle='#fff9db'; c.fillRect(0,0,1056,720); craieFP95(c,P[0],P[1],1,'#8a5a2b');
    if(T<r){ c.setLineDash([20,16]); craieFP95(c,P[0],P[3],1,'#adb5bd',8); craieFP95(c,P[1],P[2],1,'#adb5bd',8); c.setLineDash([]);
      lab(q,'3 m',P[0],P[1],BLEU); et(mq('poteaux'),'?',GX-60,GY-H/2,64,ROSE); et(mq('poteaux'),'?',GX+W+60,GY-H/2,64,ROSE);
      et(q,'le bas est tracé',528,80,52,BLEU); et(mq('droits'),`des poteaux bien droits${NBSP}?`,528,664,46,ROSE,{lueur:1}); tab.maj(); return; }
    if(T<com){ const k=kk(T,mr('perpendiculaires')); craieFP95(c,P[0],P[3],k,'#1c7ed6'); craieFP95(c,P[1],P[2],k,'#1c7ed6');
      if(k>=1){ const cl=T<mr('perpendiculaires')+2.4&&Math.sin(T*10)>0?'#e03131':'#5f3dc4'; carreFP95(c,P[0],P[1],P[3],{coul:cl}); carreFP95(c,P[1],P[0],P[2],{coul:cl}); }
      lab(r,'3 m',P[0],P[1],BLEU); lab(mr('deux'),'2 m',P[0],P[3],VERT); lab(mr('deux'),'2 m',P[1],P[2],VERT);
      et(mr('perpendiculaires'),'poteaux perpendiculaires au bas',528,80,44,VERT,{lueur:T<mr('deux')?1:0,maxW:1000});
      et(mr('deux'),'2 m, pas 3 m',528,664,48,ORANGE,{lueur:1});
      if(T>=mr('Tir')){ craieFP95(c,P[3],P[2],1,'#1c7ed6'); ballonFP95(c,G[0],G[1],40); et(mr('Tir'),`Tir${NBSP}!`,528,250,72,ROUGE); }
      tab.maj(); return; }
    craieFP95(c,P[0],P[3],1,'#1c7ed6'); craieFP95(c,P[1],P[2],1,'#1c7ed6'); craieFP95(c,P[3],P[2],1,'#1c7ed6');
    lab(-9,'3 m',P[0],P[1],BLEU); lab(-9,'2 m',P[0],P[3],VERT);
    et(com,`À toi${NBSP}!`,528,80,60,ORANGE); et(mc('combien'),`combien d'angles droits${NBSP}?`,528,664,46,ROSE,{lueur:1});
    tab.maj();
  }
  const phraseQ=[phraseE('Des poteaux',[mq('poteaux')-.2,mq('poteaux')]),phraseE('bien droits :',[mq('bien'),mq('droits')]),phraseE(`que vérifier${NBSP}?`,[mq('que',2),mq('vérifier')])];
  const rep=[phraseE('perpendiculaires',[mr('perpendiculaires')]),phraseE('au bas : 2 m',[mr('au'),mr('bas'),mr('deux')])];
  poserMiniature(outils,q-.3,`Des poteaux<br>bien droits${NBSP}?`,ardoiseMini([["le bas : 3 m","#f8f9fa"],["les poteaux ?","#ffd43b"]]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"Le but à la craie",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf('B'),tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',["ils mesurent 3 m","un angle droit avec\u00a0le\u00a0bas","parallèles au bas"]),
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
