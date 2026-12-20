/* ============================================================
   Série Ti Margo, durées et algorithmique CM2 (lot 12 de la fin du CM2) — SHORT 113 : « Le cadenas du vestiaire », 19/12/2026 (mère n° 21).
   Voix (« go » du 19/12) : manim/voix/margo-ad-cm2-instructions-short.json.
   Pars de 9, double, enlève 5 → B 13 (A 8 : enlève 5 avant de doubler ; C 4 : sans doubler). À toi : invente un code (réponse non donnée).
   Ceinture blanche. Dessins propres à l'épisode (suffixe AD113).
   ============================================================ */

/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqAD113(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteAD113(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteAD113(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Ti Margo en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, ≈ 215 px à s = 1 ; mains = où vont les deux mains ; acc = accroupi (px) ; ouverte = bouche bée ; avant / apres = dessins en plus */
function margoAD113(c,x,yBas,s,{coiffe=null,mains=[[-20,-92],[40,-94]],pieds=[[-22,0],[22,0]],acc=0,ouverte=0,a=0,haut=null,apres=null}={}){ c.save(); c.translate(x,yBas); c.rotate(a); c.scale(s,s);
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
function texteAD113(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* UN POLYGONE RÉGULIER de n côtés, centre (x, y), rayon R (centre → sommet), tourné de rot ; renvoie ses sommets */
function polyAD113(n,x,y,R,rot=0){ return Array.from({length:n},(_,i)=>[x+R*Math.cos(rot+i*2*Math.PI/n),y+R*Math.sin(rot+i*2*Math.PI/n)]); }
function traceAD113(c,P,{fond=null,trait='#8a5a2b',lw=12}={}){ c.beginPath(); P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.closePath(); if(fond){ c.fillStyle=fond; c.fill(); } if(trait){ c.strokeStyle=trait; c.lineWidth=lw; c.lineJoin='round'; c.stroke(); } }
/* DEUX ou TROIS PETITS TRAITS de codage au milieu du segment p → q (n traits, perpendiculaires) */
function codeAD113(c,p,q,n,coul='#c2255c',L=26){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]), ux=(q[0]-p[0])/d, uy=(q[1]-p[1])/d;
  c.strokeStyle=coul; c.lineWidth=7; c.lineCap='round'; for(let i=0;i<n;i++){ const o=(i-(n-1)/2)*14, x=mx+ux*o, y=my+uy*o; c.beginPath(); c.moveTo(x-uy*L/2,y+ux*L/2); c.lineTo(x+uy*L/2,y-ux*L/2); c.stroke(); } }
/* une étiquette posée À CÔTÉ du segment p → q, côté opposé au point g (centre de la figure), à la distance e */
function horsAD113(p,q,g,e){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]); let nx=-(q[1]-p[1])/d, ny=(q[0]-p[0])/d; if((mx-g[0])*nx+(my-g[1])*ny<0){ nx=-nx; ny=-ny; } return [mx+nx*e,my+ny*e]; }
/* ALGORITHMIQUE (commun fin du lot 12, mère n° 21) : quadrillage, flèches, pion de Ti Margo, blocs de programme */
/* QUADRILLAGE de n colonnes × m lignes, coin haut-gauche (x0, y0), carreau k ; fond = couleur du fond (null = aucun) */
function grilleAD113(c,x0,y0,n,m,k,{trait='#adb5bd',fond='#fff',lw=3}={}){ c.save(); if(fond){ c.fillStyle=fond; c.fillRect(x0,y0,n*k,m*k); } c.strokeStyle=trait; c.lineWidth=lw;
  for(let i=0;i<=n;i++){ c.beginPath(); c.moveTo(x0+i*k,y0); c.lineTo(x0+i*k,y0+m*k); c.stroke(); } for(let j=0;j<=m;j++){ c.beginPath(); c.moveTo(x0,y0+j*k); c.lineTo(x0+n*k,y0+j*k); c.stroke(); } c.restore(); }
/* UNE CASE colorée en entier (colonne i, ligne j, depuis 0) */
function caseAD113(c,x0,y0,k,i,j,coul,a=.85){ c.save(); c.globalAlpha=a; c.fillStyle=coul; c.fillRect(x0+i*k+3,y0+j*k+3,k-6,k-6); c.restore(); }
/* UNE FLÈCHE de (x1, y1) à (x2, y2), tracée jusqu'à la fraction p ; pt = pointillés */
function flecheAD113(c,x1,y1,x2,y2,coul='#e8590c',lw=8,p=1,pt=0){ if(p<=0) return; p=Math.min(1,p); const x=x1+(x2-x1)*p, y=y1+(y2-y1)*p, a=Math.atan2(y-y1,x-x1), t=lw*2.6; c.save(); c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=lw; c.lineCap='round';
  if(pt) c.setLineDash([lw*1.6,lw*1.4]); c.beginPath(); c.moveTo(x1,y1); c.lineTo(x-Math.cos(a)*t*.6,y-Math.sin(a)*t*.6); c.stroke(); c.setLineDash([]);
  c.beginPath(); c.moveTo(x,y); c.lineTo(x-Math.cos(a-.45)*t,y-Math.sin(a-.45)*t); c.lineTo(x-Math.cos(a+.45)*t,y-Math.sin(a+.45)*t); c.closePath(); c.fill(); c.restore(); }
/* UN CHEMIN de points [[x,y],…], tracé jusqu'à la fraction p de sa longueur, flèche au bout */
function cheminAD113(c,P,coul='#e8590c',lw=8,p=1,pt=0){ if(p<=0||P.length<2) return; const L=[]; let tot=0; for(let i=1;i<P.length;i++){ const d=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]); L.push(d); tot+=d; }
  let reste=tot*Math.min(1,p); c.save(); c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.lineJoin='round'; if(pt) c.setLineDash([lw*1.6,lw*1.4]);
  let fin=P[0], av=P[0]; c.beginPath(); c.moveTo(...P[0]);
  for(let i=1;i<P.length&&reste>0;i++){ const u=Math.min(1,reste/L[i-1]); av=fin; fin=[P[i-1][0]+(P[i][0]-P[i-1][0])*u,P[i-1][1]+(P[i][1]-P[i-1][1])*u]; c.lineTo(...fin); reste-=L[i-1]; if(u<1) av=P[i-1]; else av=P[i-1]; }
  c.stroke(); c.setLineDash([]); const a=Math.atan2(fin[1]-av[1],fin[0]-av[0]), t=lw*2.6; c.fillStyle=coul; c.beginPath(); c.moveTo(fin[0]+Math.cos(a)*t*.5,fin[1]+Math.sin(a)*t*.5);
  c.lineTo(fin[0]-Math.cos(a-.5)*t,fin[1]-Math.sin(a-.5)*t); c.lineTo(fin[0]-Math.cos(a+.5)*t,fin[1]-Math.sin(a+.5)*t); c.closePath(); c.fill(); c.restore(); }
/* LE PION DE TI MARGO vu d'en haut : tête verte, deux yeux, un nez qui montre où il regarde ; dir = angle (0 = vers le haut, π/2 = vers la droite) */
function pionAD113(c,x,y,r,dir=0){ c.save(); c.translate(x,y); c.rotate(dir); c.fillStyle='#7cc242'; c.strokeStyle='#2b8a3e'; c.lineWidth=r*.12;
  c.beginPath(); c.moveTo(0,-r*1.25); c.lineTo(r*.45,-r*.75); c.lineTo(-r*.45,-r*.75); c.closePath(); c.fillStyle='#2b8a3e'; c.fill();
  c.fillStyle='#7cc242'; c.beginPath(); c.arc(0,0,r*.85,0,7); c.fill(); c.stroke();
  for(const ex of [-.35,.35]){ c.fillStyle='#fff'; c.beginPath(); c.arc(ex*r,-r*.3,r*.26,0,7); c.fill(); c.fillStyle='#1c3f7a'; c.beginPath(); c.arc(ex*r,-r*.38,r*.13,0,7); c.fill(); }
  c.restore(); }
/* UN BLOC DE PROGRAMME (façon Scratch) : rectangle arrondi coloré, texte blanc à gauche ; renvoie sa hauteur */
function blocAD113(c,T,t,x,y,w,txt,coul='#4263eb',taille=40){ if(T<t) return; c.save(); const h=taille*1.6; c.globalAlpha=Math.min(1,(T-t)/.3); c.fillStyle=coul; c.beginPath(); c.roundRect(x,y,w,h,taille*.3); c.fill();
  c.fillStyle='rgba(0,0,0,.18)'; c.fillRect(x+taille*.6,y+h-6,taille*1.2,6); c.fillStyle='#fff'; c.font=`800 ${taille}px "Segoe UI"`; c.textAlign='left'; c.textBaseline='middle';
  let tl=taille; while(c.measureText(txt).width>w-taille*.8&&tl>14){ tl-=1; c.font=`800 ${tl}px "Segoe UI"`; } c.fillText(txt,x+taille*.4,y+h/2+2); c.restore(); }

/* LE VESTIAIRE : une rangée de casiers, le casier de Ti Margo au milieu */
function vestiaireAD113(c){ c.fillStyle='#e9ecef'; c.fillRect(0,0,1056,720); c.fillStyle='#adb5bd'; c.fillRect(0,600,1056,120);
  const coul=['#4dabf7','#ff8787','#69db7c','#ffd43b','#b197fc','#4dabf7']; for(let i=0;i<6;i++){ const x=-60+i*196; c.fillStyle=coul[i]; c.fillRect(x,90,186,510); c.strokeStyle='#495057'; c.lineWidth=5; c.strokeRect(x,90,186,510);
    c.fillStyle='rgba(0,0,0,.25)'; for(let k=0;k<4;k++) c.fillRect(x+40,130+k*22,106,8); c.fillStyle='#495057'; c.fillRect(x+150,330,14,70); } }
/* LE CADENAS À CODE, centre (x, y), taille s ; txt = ce qu'affiche la fenêtre ; ouv = l'anse se lève (0 → 1) */
function cadenasAD113(c,x,y,s,txt,ouv=0){ c.save(); c.translate(x,y); c.scale(s,s); c.strokeStyle='#868e96'; c.lineWidth=22; c.lineCap='round';
  c.beginPath(); c.moveTo(-50,-20-ouv*40); c.lineTo(-50,-80-ouv*40); c.arc(0,-80-ouv*40,50,Math.PI,0); c.lineTo(50,-20-(ouv>0?ouv*40+30:0)); c.stroke();
  c.fillStyle='#f59f00'; c.strokeStyle='#e67700'; c.lineWidth=6; c.beginPath(); c.roundRect(-90,-30,180,160,24); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-66,14,132,72,10); c.fill(); c.fillStyle='#69db7c'; c.font='800 52px Consolas,"Segoe UI"'; const tl=52*Math.min(1,108/c.measureText(txt).width); c.font=`800 ${tl}px Consolas,"Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(txt,0,52); c.restore(); } /* corr-3 (20/12) : le texte réduit pour garder 12 px de marge dans l'écran */
/* LA FEUILLE de notes, lignes bleues */
function feuilleAD113(c,x,y,w,h){ c.fillStyle='#fff'; c.fillRect(x,y,w,h); c.strokeStyle='#a5d8ff'; c.lineWidth=3; for(let yy=y+60;yy<y+h;yy+=55){ c.beginPath(); c.moveTo(x+20,yy); c.lineTo(x+w-20,yy); c.stroke(); }
  c.strokeStyle='#ff8787'; c.beginPath(); c.moveTo(x+70,y); c.lineTo(x+70,y+h); c.stroke(); c.strokeStyle='#868e96'; c.lineWidth=4; c.strokeRect(x,y,w,h); }

FILMS['instructions']=function(outils){
  const NBSP='\u00a0';
  const DUR={"00-accroche":7.56,"01-question":16.06,"01b-reponse":13.62,"02-commentaire":7.31,"03-abonne":6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{"00-accroche":1.4,"01-question":8.4,"01b-reponse":1.6,"02-commentaire":1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['instructions'];
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[s.length>14?ix[i]+1:ix[i+1]-1][0]]); };

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;font-size:42px!important;line-height:1.08;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a';
  const m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const finTitre=m0('cadenas')-.08, tB=lettre('01b-reponse','B');
  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const pr=(T,t,d=.7)=>Math.max(0,Math.min(1,(T-t)/d));
  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqAD113(c,T,t,txt,x,y,taille,coul,o);
    vestiaireAD113(c);
    if(T<q){ cadenasAD113(c,528,400,1.1,'? ?'); et(m0('cadenas'),'mon cadenas à code',528,660,46,BLEU,{maxW:900});
      if(T>=m0('instructions')) et(m0('instructions'),`des instructions${NBSP}!`,528,48,40,VERT,{maxW:900}); /* corr-3b : loin du cadre haut */ tab.maj(); return; }
    if(T<com){ const rep=T>=r; c.fillStyle='rgba(255,255,255,.55)'; c.fillRect(0,0,1056,720); feuilleAD113(c,90,40,876,420);
      const L=[[rep?r+.05:mq('neuf'),'Pars de 9.'],[rep?r+.05:mq('Double'),'Double.'],[rep?r+.05:mq('cinq'),'Enlève 5.']];
      L.forEach(([t,s],i)=>et(t,s,rep?320:528,130+i*120,50,'#212529',{fond:'#fff',maxW:rep?400:800}));
      if(!rep){ cadenasAD113(c,528,580,.75,'? ?'); /* corr-3b : l'anse sous la feuille */ et(mq('code'),`code : ?`,860,600,48,ROSE,{lueur:1}); }
      else { et(mr('dix-huit'),`9 × 2 = 18`,730,250,50,VERT,{fond:'#fff'}); et(mr('treize'),`18 − 5 = 13`,730,370,50,VERT,{fond:'#fff',lueur:T<mr("s'ouvre")+1.2?1:0});
        const ok=T>=mr("s'ouvre"); cadenasAD113(c,930,600,.62,ok?'13':'? ?',pr(T,mr("s'ouvre"),.5));
        if(T>=mr('désordre')) et(mr('désordre'),[`A : 9 − 5 = 4,`,`puis 4 × 2 = 8`],235,580,42,ROUGE,{maxW:360});
        if(T>=mr('doubler')) et(mr('doubler'),[`C : 9 − 5 = 4,`,`sans doubler`],615,580,42,ROUGE,{maxW:360}); }
      tab.maj(); return; }
    c.fillStyle='rgba(255,255,255,.6)'; c.fillRect(0,0,1056,720); et(com,`À${NBSP}toi${NBSP}!`,528,45,44,ORANGE); /* corr-3b : au-dessus des casiers */
    feuilleAD113(c,150,110,756,400); for(let i=0;i<3;i++) et(mc('instructions'),`${i+1}. …`,315,190+i*110,48,'#212529',{fond:'#fff'});
    cadenasAD113(c,528,612,.6,'? ? ?'); et(mc('réponse'),`la réponse${NBSP}?`,860,620,44,ROSE,{lueur:1,maxW:380});
    tab.maj();
  }
  const phraseQ=[phraseE(`Pars de 9. Double. Enlève 5.`,[mq('Pars'),mq('de'),mq('neuf'),mq('Double'),mq('Enlève'),mq('cinq')]),phraseE(`Quel est mon code${NBSP}?`,[mq('Quel'),mq('est'),mq('mon'),mq('code')])];
  const rep=[phraseE(`9 × 2 = 18`,[mr('Neuf'),mr('doublé'),mr('doublé'),mr('dix-huit'),mr('dix-huit')]),phraseE(`18 − 5 = 13`,[mr('Moins'),mr('Moins'),mr('cinq'),mr('treize'),mr('treize')])];
  poserMiniature(outils,q-.3,`Quel est mon code${NBSP}?`,ardoiseMini([["le cadenas du vestiaire","#f8f9fa"],["9 → double → − 5","#ffd43b"]]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"Le cadenas du vestiaire",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf('B'),tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',["8","13","4"]),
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
