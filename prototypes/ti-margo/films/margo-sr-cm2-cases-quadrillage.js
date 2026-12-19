/* ============================================================
   Série Ti Margo, symétrie et repérage CM2 (lot 11 de la fin du CM2) — SHORT 102 : « L'échiquier », 19/12/2026 (mère n° 18).
   Voix (« go » du 19/12) : manim/voix/margo-sr-cm2-cases-quadrillage-short.json.
   Le cavalier en colonne g, ligne 1 : le nom de sa case ? → B g1 (la lettre, puis le chiffre). À toi : 8 colonnes, 8 lignes, combien de cases ? (réponse non donnée).
   Ceinture blanche. Dessins propres à l'épisode (suffixe SR102). Échiquier : case 60 px, coin haut gauche (288, 100) ; lettres a → h en minuscules.
   ============================================================ */

/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqSR102(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteSR102(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteSR102(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Ti Margo en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, ≈ 215 px à s = 1 ; mains = où vont les deux mains ; acc = accroupi (px) ; ouverte = bouche bée ; avant / apres = dessins en plus */
function margoSR102(c,x,yBas,s,{coiffe=null,mains=[[-20,-92],[40,-94]],pieds=[[-22,0],[22,0]],acc=0,ouverte=0,a=0,haut=null,apres=null}={}){ c.save(); c.translate(x,yBas); c.rotate(a); c.scale(s,s);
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
function texteSR102(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* UN POLYGONE RÉGULIER de n côtés, centre (x, y), rayon R (centre → sommet), tourné de rot ; renvoie ses sommets */
function polySR102(n,x,y,R,rot=0){ return Array.from({length:n},(_,i)=>[x+R*Math.cos(rot+i*2*Math.PI/n),y+R*Math.sin(rot+i*2*Math.PI/n)]); }
function traceSR102(c,P,{fond=null,trait='#8a5a2b',lw=12}={}){ c.beginPath(); P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.closePath(); if(fond){ c.fillStyle=fond; c.fill(); } if(trait){ c.strokeStyle=trait; c.lineWidth=lw; c.lineJoin='round'; c.stroke(); } }
/* DEUX ou TROIS PETITS TRAITS de codage au milieu du segment p → q (n traits, perpendiculaires) */
function codeSR102(c,p,q,n,coul='#c2255c',L=26){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]), ux=(q[0]-p[0])/d, uy=(q[1]-p[1])/d;
  c.strokeStyle=coul; c.lineWidth=7; c.lineCap='round'; for(let i=0;i<n;i++){ const o=(i-(n-1)/2)*14, x=mx+ux*o, y=my+uy*o; c.beginPath(); c.moveTo(x-uy*L/2,y+ux*L/2); c.lineTo(x+uy*L/2,y-ux*L/2); c.stroke(); } }
/* une étiquette posée À CÔTÉ du segment p → q, côté opposé au point g (centre de la figure), à la distance e */
function horsSR102(p,q,g,e){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]); let nx=-(q[1]-p[1])/d, ny=(q[0]-p[0])/d; if((mx-g[0])*nx+(my-g[1])*ny<0){ nx=-nx; ny=-ny; } return [mx+nx*e,my+ny*e]; }
/* L'ÉCHIQUIER : 8 × 8 cases de s px, coin (x0, y0), lettres en bas, chiffres à gauche ; teinte(col, ligne) → couleur ou null */
function echiquierSR102(c,x0,y0,s,teinte=()=>null){ c.fillStyle='#8a5a2b'; c.fillRect(x0-14,y0-14,8*s+28,8*s+28);
  for(let i=0;i<8;i++) for(let r=1;r<=8;r++){ const x=x0+i*s, y=y0+(8-r)*s; c.fillStyle=(i+r)%2?'#f8f0e3':'#b58863'; c.fillRect(x,y,s,s); const t=teinte(i,r); if(t){ c.fillStyle=t; c.fillRect(x,y,s,s); } }
  c.fillStyle='#212529'; c.font=`800 ${s*.55}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle';
  for(let i=0;i<8;i++) c.fillText('abcdefgh'[i],x0+(i+.5)*s,y0+8*s+s*.55); for(let r=1;r<=8;r++) c.fillText(String(r),x0-s*.55,y0+(8-r+.5)*s); }
function cavalierSR102(c,x,y,s){ c.save(); c.fillStyle='#212529'; c.font=`${s}px "Segoe UI Symbol"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText('♞',x,y); c.restore(); }

FILMS['cases-quadrillage']=function(outils){
  const NBSP='\u00a0';
  const DUR={"00-accroche":6.43,"01-question":14.935,"01b-reponse":9.035,"02-commentaire":8.84,"03-abonne":6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{"00-accroche":1.4,"01-question":8.4,"01b-reponse":1.6,"02-commentaire":1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['cases-quadrillage'];
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[s.length>14?ix[i]+1:ix[i+1]-1][0]]); };

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;font-size:42px!important;line-height:1.08;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a';
  const m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const finTitre=m0('échecs')-.08, tB=lettre('01b-reponse','B');
  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const X0=304, Y0=108, S=56, /* 19/12 (2) : échiquier plus petit, loin du titre et des étiquettes du bas */ ctr=(i,r)=>[X0+(i+.5)*S,Y0+(8-r+.5)*S];
  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqSR102(c,T,t,txt,x,y,taille,coul,o);
    c.fillStyle='#e7f5ff'; c.fillRect(0,0,1056,720);
    if(T<q){ echiquierSR102(c,X0,Y0,S); cavalierSR102(c,...ctr(1,8),54); cavalierSR102(c,...ctr(6,8),54);
      et(m0('nom'),'chaque case a un nom',528,48,46,BLEU,{maxW:1000}); et(m0('lettre'),'une lettre',300,672,42,VERT); et(m0('chiffre'),'puis un chiffre',760,672,42,ORANGE); tab.maj(); return; }
    if(T<com){ const rep=T>=r, tc=rep?mr('colonne'):1e9, tl=rep?mr('ligne'):1e9, tg=rep?mr('g'):1e9, ts=rep?mr('saute'):1e9;
      echiquierSR102(c,X0,Y0,S,(i,l)=>T>=tg&&i===6&&l===1?'rgba(240,101,149,.85)':T>=tl&&l===1?'rgba(255,169,77,.55)':T>=tc&&i===6?'rgba(105,219,124,.55)':null);
      let p=ctr(6,1); if(T>=ts){ const k=Math.min(1,(T-ts)/.6), a=ctr(6,1), b=ctr(5,3); p=[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k-Math.sin(k*Math.PI)*90]; }
      cavalierSR102(c,...p,54);
      if(!rep){ et(mq('colonne'),'la colonne et la ligne',528,48,44,BLEU,{maxW:1000}); et(mq('Comment'),`le nom de sa case${NBSP}?`,528,672,44,ROSE,{lueur:1,maxW:1000}); }
      else { et(mr('lettre'),[`d'abord la lettre, puis le chiffre`],528,48,40,VERT,{maxW:1000}); if(T>=tg) et(tg,'g1',528,662,50,ROSE,{lueur:1}); }
      tab.maj(); return; }
    echiquierSR102(c,X0,Y0,S);
    et(com,`À toi${NBSP}!`,528,46,50,ORANGE); et(mc('colonnes'),'8 colonnes',130,300,38,VERT,{maxW:200}); et(mc('lignes'),'8 lignes',926,300,38,ORANGE,{maxW:200});
    et(mc('Combien'),`combien de cases${NBSP}?`,528,662,42,ROSE,{lueur:1,maxW:1000});
    tab.maj();
  }
  const phraseQ=[phraseE('Regarde la colonne et la ligne.',[mq('Regarde'),mq('la'),mq('colonne'),mq('et'),mq('la',2),mq('ligne')]),phraseE(`Comment s'appelle la case de mon cavalier${NBSP}?`,[mq('Comment'),mq("s'appelle"),mq('la',3),mq('case'),mq('de'),mq('mon'),mq('cavalier')])];
  const rep=[phraseE('la lettre, puis le chiffre :',[mr('La'),mr('lettre'),mr('puis'),mr('le'),mr('chiffre'),mr('chiffre')]),phraseE('g1',[mr('g')])];
  poserMiniature(outils,q-.3,`Le nom de cette case${NBSP}?`,ardoiseMini([["l'échiquier","#f8f9fa"],["le nom de la case du cavalier ?","#ffd43b"]]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"L'échiquier",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf('B'),tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',["1g","g1","h1"]),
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
