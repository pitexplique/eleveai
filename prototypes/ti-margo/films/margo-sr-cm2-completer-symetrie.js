/* ============================================================
   Série Ti Margo, symétrie et repérage CM2 (lot 11 de la fin du CM2) — SHORT 98 : « Le terrain de foot », 19/12/2026 (mère n° 17).
   Voix (« go » du 19/12) : manim/voix/margo-sr-cm2-completer-symetrie-short.json.
   La ligne du milieu est l'axe ; le but gauche est collé au bord gauche : où dessiner l'autre ? → C collé au bord droit.
   À toi : le rond central, à compléter ou déjà symétrique ? (réponse non donnée).
   Ceinture blanche. Dessins propres à l'épisode (suffixe SR98).
   ============================================================ */

/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqSR98(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteSR98(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteSR98(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Ti Margo en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, ≈ 215 px à s = 1 ; mains = où vont les deux mains ; acc = accroupi (px) ; ouverte = bouche bée ; avant / apres = dessins en plus */
function margoSR98(c,x,yBas,s,{coiffe=null,mains=[[-20,-92],[40,-94]],pieds=[[-22,0],[22,0]],acc=0,ouverte=0,a=0,haut=null,apres=null}={}){ c.save(); c.translate(x,yBas); c.rotate(a); c.scale(s,s);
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
function texteSR98(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* UN POLYGONE RÉGULIER de n côtés, centre (x, y), rayon R (centre → sommet), tourné de rot ; renvoie ses sommets */
function polySR98(n,x,y,R,rot=0){ return Array.from({length:n},(_,i)=>[x+R*Math.cos(rot+i*2*Math.PI/n),y+R*Math.sin(rot+i*2*Math.PI/n)]); }
function traceSR98(c,P,{fond=null,trait='#8a5a2b',lw=12}={}){ c.beginPath(); P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.closePath(); if(fond){ c.fillStyle=fond; c.fill(); } if(trait){ c.strokeStyle=trait; c.lineWidth=lw; c.lineJoin='round'; c.stroke(); } }
/* DEUX ou TROIS PETITS TRAITS de codage au milieu du segment p → q (n traits, perpendiculaires) */
function codeSR98(c,p,q,n,coul='#c2255c',L=26){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]), ux=(q[0]-p[0])/d, uy=(q[1]-p[1])/d;
  c.strokeStyle=coul; c.lineWidth=7; c.lineCap='round'; for(let i=0;i<n;i++){ const o=(i-(n-1)/2)*14, x=mx+ux*o, y=my+uy*o; c.beginPath(); c.moveTo(x-uy*L/2,y+ux*L/2); c.lineTo(x+uy*L/2,y-ux*L/2); c.stroke(); } }
/* une étiquette posée À CÔTÉ du segment p → q, côté opposé au point g (centre de la figure), à la distance e */
function horsSR98(p,q,g,e){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]); let nx=-(q[1]-p[1])/d, ny=(q[0]-p[0])/d; if((mx-g[0])*nx+(my-g[1])*ny<0){ nx=-nx; ny=-ny; } return [mx+nx*e,my+ny*e]; }
/* LE TERRAIN vu d'en haut : x0..x1, y0..y1 ; droite = trace aussi la moitié droite ; rond = 'demi' | 'plein' */
function terrainSR98(c,x0,y0,x1,y1,{droite=false,rond='demi',bordD=true}={}){ const xm=(x0+x1)/2, ym=(y0+y1)/2;
  for(let i=0;i<8;i++){ c.fillStyle=i%2?'#51cf66':'#40c057'; c.fillRect(x0+(x1-x0)*i/8,y0,(x1-x0)/8,y1-y0); }
  c.strokeStyle='#f8f9fa'; c.lineWidth=6; c.lineJoin='miter';
  c.beginPath(); c.moveTo(xm,y0); c.lineTo(x0,y0); c.lineTo(x0,y1); c.lineTo(xm,y1); c.stroke();
  c.strokeRect(x0,ym-110,140,220); c.strokeRect(x0,ym-55,50,110);
  c.beginPath(); c.arc(xm,ym,90,Math.PI/2,Math.PI*1.5); c.stroke();
  if(droite){ c.beginPath(); c.moveTo(xm,y0); c.lineTo(x1,y0); c.lineTo(x1,y1); c.lineTo(xm,y1); c.stroke(); c.strokeRect(x1-140,ym-110,140,220); c.strokeRect(x1-50,ym-55,50,110); }
  else if(bordD){ c.save(); c.setLineDash([10,14]); c.globalAlpha=.6; c.beginPath(); c.moveTo(xm,y0); c.lineTo(x1,y0); c.lineTo(x1,y1); c.lineTo(xm,y1); c.stroke(); c.restore(); }
  if(rond==='plein'){ c.beginPath(); c.arc(xm,ym,90,-Math.PI/2,Math.PI/2); c.stroke(); } }
/* UN BUT vu d'en haut, collé à x (côté = -1 : à gauche de x, 1 : à droite), centré en y */
function butSR98(c,x,y,cote,{coul='#f8f9fa',a=1,trait=null}={}){ c.save(); c.globalAlpha=a; const w=38, h=110, x0=cote<0?x-w:x;
  c.fillStyle='rgba(255,255,255,.35)'; c.fillRect(x0,y-h/2,w,h); c.strokeStyle=coul; c.lineWidth=8; c.strokeRect(x0,y-h/2,w,h);
  c.strokeStyle='rgba(255,255,255,.7)'; c.lineWidth=2; for(let k=1;k<4;k++){ c.beginPath(); c.moveTo(x0,y-h/2+k*h/4); c.lineTo(x0+w,y-h/2+k*h/4); c.stroke(); }
  if(trait){ c.setLineDash([8,8]); c.strokeStyle=trait; c.lineWidth=5; c.strokeRect(x0,y-h/2,w,h); }
  c.restore(); }
function axeSR98(c,x,y0,y1){ c.save(); c.setLineDash([22,14]); c.lineCap='round'; c.strokeStyle='#f8f9fa'; c.lineWidth=16; c.beginPath(); c.moveTo(x,y0); c.lineTo(x,y1); c.stroke(); c.strokeStyle='#2b8a3e'; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(x,y0); c.lineTo(x,y1); c.stroke(); c.restore(); }
/* double flèche horizontale de x0 à x1 */
function flecheSR98(c,x0,x1,y,coul){ c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=6; c.beginPath(); c.moveTo(x0+14,y); c.lineTo(x1-14,y); c.stroke();
  for(const [x,s] of [[x0,1],[x1,-1]]){ c.beginPath(); c.moveTo(x,y); c.lineTo(x+s*22,y-12); c.lineTo(x+s*22,y+12); c.closePath(); c.fill(); } }

FILMS['completer-symetrie']=function(outils){
  const NBSP='\u00a0';
  const DUR={"00-accroche":6.145,"01-question":20.42,"01b-reponse":9.295,"02-commentaire":8.225,"03-abonne":6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{"00-accroche":1.4,"01-question":8.4,"01b-reponse":1.6,"02-commentaire":1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['completer-symetrie'];
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[s.length>14?ix[i]+1:ix[i+1]-1][0]]); };

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;font-size:42px!important;line-height:1.08;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a';
  const m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const finTitre=m0('Je')-.08, tB=lettre('01b-reponse','C');
  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const X0=66, X1=990, Y0=140, Y1=540, XM=528, YM=340;
  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqSR98(c,T,t,txt,x,y,taille,coul,o);
    c.fillStyle='#2f9e44'; c.fillRect(0,0,1056,720);
    if(T<q){ terrainSR98(c,X0,Y0,X1,Y1,{bordD:false}); butSR98(c,X0,YM,-1);
      margoSR98(c,800,600,1.1,{a:.1*Math.max(0,Math.sin(Math.min(T,3)*1.2)),haut:'#e03131'});
      et(m0('terrain'),'le terrain de foot',528,70,56,BLEU); et(m0('moitié'),'seulement la moitié gauche',528,664,46,ORANGE,{lueur:1}); tab.maj(); return; }
    if(T<com){ const rep=T>=r; terrainSR98(c,X0,Y0,X1,Y1,{droite:rep&&T>=mr('collé')}); axeSR98(c,XM,Y0-30,Y1+30); butSR98(c,X0,YM,-1);
      if(!rep){ /* 19/12 : A sur la ligne, B nettement à droite (ils se superposaient) */ butSR98(c,XM-19,YM,1,{a:.9,coul:'rgba(255,255,255,.2)',trait:'#ffd43b'}); butSR98(c,XM+70,YM,1,{a:.9,coul:'rgba(255,255,255,.2)',trait:'#ffd43b'}); butSR98(c,X1,YM,1,{a:.9,coul:'rgba(255,255,255,.2)',trait:'#ffd43b'});
        et(mq('A'),'A',XM,YM-95,38,ROSE,{fond:'#fff3bf'}); et(mq('B'),'B',XM+89,YM+95,38,ROSE,{fond:'#fff3bf'}); et(mq('C'),'C',X1-40,YM-95,38,ROSE,{fond:'#fff3bf'});
        et(mq("l'axe"),'ligne du milieu = axe',528,70,50,VERT); et(mq('Où'),`où dessiner l'autre but${NBSP}?`,528,664,46,ROSE,{lueur:1}); }
      else { const vu=T>=mr('collé')||Math.sin(T*9)>0; if(vu) butSR98(c,X1,YM,1,{coul:T<mr('collé')?'#ffd43b':'#f8f9fa'});
        if(T>=mr('loin')){ flecheSR98(c,X0,XM,500,'#fff3bf'); } if(T>=mr('symétrique')) flecheSR98(c,XM,X1,500,'#fff3bf');
        et(mr('loin'),`au plus loin de l'axe`,528,664,44,BLEU,{maxW:1000}); et(mr('collé'),'collé au bord droit',528,70,52,VERT,{lueur:1});
        if(T>=mr('Coup')) et(mr('Coup'),`Coup d'envoi${NBSP}!`,290,588,36,ROUGE) /* 19/12 (2) : sous le terrain, entre la ligne de fond et « au plus loin » (il cachait la surface) */; }
      tab.maj(); return; }
    terrainSR98(c,X0,Y0,X1,Y1,{droite:true}); axeSR98(c,XM,Y0-30,Y1+30); butSR98(c,X0,YM,-1); butSR98(c,X1,YM,1);
    et(com,`À toi${NBSP}!`,528,70,60,ORANGE); et(mc('central'),'?',XM+150,YM,80,ROSE,{lueur:1}); et(mc('compléter'),`le compléter, ou déjà symétrique${NBSP}?`,528,664,42,ROSE,{lueur:1,maxW:1000});
    tab.maj();
  }
  const phraseQ=[phraseE('Mon but est collé au bord gauche.',[mq('Mon'),mq('but'),mq('est',2),mq('collé'),mq('au'),mq('bord'),mq('gauche',2)]),phraseE(`Où dessiner l'autre but${NBSP}?`,[mq('Où'),mq('dessiner'),mq("l'autre"),mq('but',2)])];
  const rep=[phraseE(`au plus loin de l'axe :`,[mr('au'),mr('plus'),mr('loin'),mr('de'),mr("l'axe"),mr("l'axe")]),phraseE('collé au bord droit',[mr('collé'),mr('au',2),mr('bord'),mr('droit')])];
  poserMiniature(outils,q-.3,`Où va l'autre but${NBSP}?`,ardoiseMini([["le terrain de foot","#f8f9fa"],["où va l'autre but ?","#ffd43b"]]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"Le terrain de foot",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf('C'),tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',["au milieu du terrain","juste à droite de la ligne du milieu","collé au bord droit"]),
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
