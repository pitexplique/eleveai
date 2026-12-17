/* ============================================================
   Série Ti Margo, échelles CM2 (lot 8 de la fin du CM2) — SHORT 71 : « Le tyrannosaure », 18/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-pe-cm2-echelle-short.json.
   1 cm → 2 m, figurine de 6 cm : A 8 m (6 + 2), B 12 cm (l'unité), C 12 m → C. À toi : diplodocus de 13 cm.
   Ceinture blanche. Dessins propres à l'épisode (suffixe PE71).
   ============================================================ */

/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formulePE71(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>textePE71(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) textePE71(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqPE71(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>textePE71(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>textePE71(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Ti Margo en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, ≈ 215 px à s = 1 ; mains = où vont les deux mains ; acc = accroupi (px) ; ouverte = bouche bée ; avant / apres = dessins en plus */
function margoPE71(c,x,yBas,s,{coiffe=null,mains=[[-20,-92],[40,-94]],pieds=[[-22,0],[22,0]],acc=0,ouverte=0,a=0,haut=null,apres=null}={}){ c.save(); c.translate(x,yBas); c.rotate(a); c.scale(s,s);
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
function textePE71(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* Une RÈGLE : x = le zéro (posé au bord de l'objet), y = le bord gradué (en haut), u = les px d'un centimètre (tous égaux), n = le nombre de centimètres */
function reglePE71(c,x,y,u,n,h=66){ const m=Math.max(22,u*.22); c.fillStyle='#ffe8a3'; c.strokeStyle='#8a6d00'; c.lineWidth=4; c.beginPath(); c.roundRect(x-m,y,n*u+2*m,h,6); c.fill(); c.stroke(); c.strokeStyle='#343a40'; c.lineCap='butt';
  for(let k=0;k<=n*10+.01;k++){ if(k%5&&u<90) continue; c.lineWidth=k%10?2.5:5; c.beginPath(); c.moveTo(x+k*u/10,y+2); c.lineTo(x+k*u/10,y+h*(k%10?k%5?.16:.26:.36)); c.stroke(); } for(let k=0;k<=n;k++) ecrire(c,String(k),x+k*u,y+h*.68,h*.48,'#212529'); ecrire(c,'cm',x+u*.5,y+h*.7,h*.32,'#6c5b1e'); }
/* Une COTE : une double flèche de (x0, y) à (x1, y) et son texte, au-dessus (s = -1) ou en dessous (s = 1) */
function cotePE71(c,x0,x1,y,txt,coul='#ffc078',taille=50,s=-1){ c.strokeStyle=c.fillStyle=coul; c.lineWidth=6; c.lineCap='butt'; c.beginPath(); c.moveTo(x0+10,y); c.lineTo(x1-10,y); c.moveTo(x0,y-18); c.lineTo(x0,y+18); c.moveTo(x1,y-18); c.lineTo(x1,y+18); c.stroke(); for(const [x,d] of [[x0,1],[x1,-1]]){ c.beginPath(); c.moveTo(x+d*3,y); c.lineTo(x+d*26,y-13); c.lineTo(x+d*26,y+13); c.fill(); } if(txt) ecrire(c,txt,(x0+x1)/2,y+s*taille*.85,taille,coul); }
const BLPE71='#a5d8ff', ORPE71='#ffc078';
/* Le TYRANNOSAURE, du bout de la queue (x) au museau : L px de long exactement ; yBas = le sol */
function trexPE71(c,x,yBas,L,ombre=0){ const s=L/600, co=ombre?'#3f4a56':'#c9782f', fo=ombre?'#343e49':'#a35a1c', tr=ombre?'#343e49':'#6b3a10'; c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round'; c.lineWidth=5;
  const jambe=(dx,f)=>{ c.fillStyle=f; c.strokeStyle=tr; c.beginPath(); c.moveTo(225+dx,-205); c.quadraticCurveTo(215+dx,-120,262+dx,-96); c.lineTo(232+dx,-34); c.lineTo(240+dx,0); c.lineTo(322+dx,0); c.quadraticCurveTo(318+dx,-24,276+dx,-28); c.lineTo(304+dx,-92); c.quadraticCurveTo(352+dx,-130,346+dx,-200); c.fill(); c.stroke(); }; jambe(52,fo);
  c.fillStyle=co; c.strokeStyle=tr; c.beginPath(); c.moveTo(2,-226); c.quadraticCurveTo(120,-232,215,-268); c.quadraticCurveTo(300,-304,372,-316); c.quadraticCurveTo(408,-340,424,-384); c.quadraticCurveTo(440,-424,486,-420); c.quadraticCurveTo(556,-412,590,-384); c.quadraticCurveTo(600,-372,598,-350); c.lineTo(508,-346); c.lineTo(576,-326); c.quadraticCurveTo(570,-304,508,-306); c.quadraticCurveTo(470,-300,462,-262); c.quadraticCurveTo(448,-186,372,-166); c.quadraticCurveTo(270,-148,208,-178); c.quadraticCurveTo(110,-202,2,-226); c.fill(); c.stroke();
  if(!ombre){ c.fillStyle='#f6d7a8'; c.beginPath(); c.moveTo(462,-258); c.quadraticCurveTo(446,-190,372,-170); c.quadraticCurveTo(425,-205,434,-262); c.fill(); c.fillStyle='#fff'; for(let k=0;k<6;k++){ c.beginPath(); c.moveTo(518+k*13,-348); c.lineTo(531+k*13,-349); c.lineTo(525+k*13,-334); c.fill(); } c.beginPath(); c.arc(492,-388,10,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(495,-388,5.5,0,7); c.fill(); c.strokeStyle='#8a4a14'; c.lineWidth=9; for(let k=0;k<6;k++){ c.beginPath(); c.moveTo(150+k*42,-236-k*11); c.lineTo(160+k*42,-206-k*8); c.stroke(); } }
  jambe(0,co); c.strokeStyle=tr; c.lineWidth=20; c.beginPath(); c.moveTo(436,-244); c.lineTo(468,-222); c.lineTo(486,-236); c.stroke(); c.strokeStyle=co; c.lineWidth=13; c.stroke(); c.restore(); }
/* Le DIPLODOCUS, L px de long exactement */
function diploPE71(c,x,yBas,L){ const s=L/1300; c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round'; c.strokeStyle='#2c5f6b'; c.lineWidth=7; const pat=(a,f)=>{ c.fillStyle=f; c.beginPath(); c.moveTo(a-34,-190); c.lineTo(a-30,0); c.lineTo(a+34,0); c.lineTo(a+38,-190); c.fill(); c.stroke(); }; pat(590,'#4b93a3'); pat(800,'#4b93a3'); c.fillStyle='#66b2c2'; c.beginPath(); c.moveTo(4,-96); c.quadraticCurveTo(250,-120,430,-240); c.quadraticCurveTo(620,-350,820,-270); c.quadraticCurveTo(980,-230,1090,-340); c.quadraticCurveTo(1160,-420,1220,-424); c.quadraticCurveTo(1284,-420,1296,-384); c.quadraticCurveTo(1290,-362,1222,-366); c.quadraticCurveTo(1170,-350,1110,-270); c.quadraticCurveTo(1000,-130,850,-130); c.quadraticCurveTo(650,-90,500,-140); c.quadraticCurveTo(300,-70,4,-96); c.fill(); c.stroke(); pat(530,'#66b2c2'); pat(870,'#66b2c2'); c.fillStyle='#212529'; c.beginPath(); c.arc(1236,-396,8,0,7); c.fill(); c.restore(); }
/* Un BUS, L de long */
function busPE71(c,x,yBas,L){ const h=L*.25; c.fillStyle='#2f9e44'; c.strokeStyle='#1b5e2a'; c.lineWidth=4; c.beginPath(); c.roundRect(x,yBas-h,L,h-L*.03,12); c.fill(); c.stroke(); c.fillStyle='#d0ebff'; for(let k=0;k<7;k++){ c.beginPath(); c.rect(x+L*(.03+k*.137),yBas-h*.86,L*.11,h*.38); c.fill(); c.stroke(); } for(const a of [.18,.78]){ c.fillStyle='#212529'; c.beginPath(); c.arc(x+L*a,yBas-L*.035,L*.04,0,7); c.fill(); c.fillStyle='#ced4da'; c.beginPath(); c.arc(x+L*a,yBas-L*.035,L*.017,0,7); c.fill(); } }
function etagPE71(c,y){ c.fillStyle='#ffe8cc'; c.fillRect(0,0,1056,720); c.fillStyle='#ffd8a8'; for(let k=0;k<6;k++) c.fillRect(40+k*180,0,60,720); c.fillStyle='#a47148'; c.strokeStyle='#5f3b1c'; c.lineWidth=5; c.beginPath(); c.rect(-10,y,1076,34); c.fill(); c.stroke(); }

FILMS['echelle']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.375,'01-question':17.175,'01b-reponse':9.35,'02-commentaire':8.97,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['echelle'];
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix de la carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[s.length>14?ix[i]+1:ix[i+1]-1][0]]); };

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;font-size:58px!important;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', GRIS='#495057';
  const XG=528, m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const finTitre=m0('Voici')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqPE71(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formulePE71(c,T,parts,x,y,taille,o);
    const enR=T>=r&&T<com;
    if(T<q){ etagPE71(c,600); trexPE71(c,400,600,600); const a=-1.25+.06*Math.sin(T*2); margoPE71(c,170,600,1.5,{mains:[[-36,-84],[62,-132]]}); c.save(); c.translate(170+93,600-198); c.rotate(a); reglePE71(c,-50,-28,62,3,52); c.restore(); c.fillStyle='#7cc242'; c.beginPath(); c.arc(263,402,15,0,7); c.fill(); fo([[m0('un'),'1 cm',BLEU],[m0('représente'),'  →  '],[m0('deux'),'2 m',ORANGE]],XG,90,86,{lueur:T>=m0('deux')?1:0}); tab.maj(); return; }
    c.fillStyle='#1f3b2c'; c.fillRect(0,0,1056,720);
    if(T>=com){ const u=72, x0=60; et(mc('toi'),`À toi${NBSP}!`,190,62,56,ORANGE); fo([[mc('toi'),'1 cm',BLEU],[mc('toi'),'  →  '],[mc('toi'),'2 m',ORANGE]],XG+160,62,56); diploPE71(c,x0,450,13*u); if(T>=mc('mesure')) reglePE71(c,x0,456,u,13,64); et(mc('treize'),'13 cm',250,628,62,BLEU); et(mc('Et'),`et le vrai${NBSP}?`,680,628,62,ROSE,{lueur:1}); tab.maj(); return; }
    if(!enR){ const u=92, x0=45; trexPE71(c,x0,425,6*u); if(T>=mq('mesure')) reglePE71(c,x0,431,u,6,68); fo([[q,'1 cm',BLEU],[q,' → '],[q,'2 m',ORANGE]],815,110,60); et(mq('six'),['la figurine :','6 cm'],830,265,54,BLEU); et(mq('longueur'),`longueur du vrai tyrannosaure${NBSP}?`,XG,605,58,ROSE,{lueur:1,maxW:890}); tab.maj(); return; }
    const t12=mr('douze'); trexPE71(c,40,335,440,0); if(T<t12) reglePE71(c,40,341,440/6,6,60); else { cotePE71(c,40,480,372,'12 m',ORPE71,54,1); } if(T>=mr('bus')) busPE71(c,40,572,440); fo([[mr('Six'),'6'],[mr('fois'),' × '],[mr('deux'),'2'],[t12,' = 12 m',VERT]],760,150,70,{lueur:T>=t12&&T<mr('ajoute')-.3?1:0}); et(mr('bus'),"aussi long qu'un bus !",770,305,46,ORANGE,{maxW:510});
    et(mr('ajoute'),'✗ A : 6 + 2',270,645,50,ROUGE); et(mr("d'unité"),"✗ B : l'unité !",780,645,50,ROUGE);
    tab.maj();
  }

  const qd=dit('01-question');
  const phraseQ=[phraseE('La figurine : 6 cm.',[mq('figurine'),mq('figurine'),mq('figurine'),mq('six'),mq('six')]),phraseE('Et le vrai',[mq('Quelle'),mq('Quelle'),mq('vrai')]),phraseE(`tyrannosaure${NBSP}?`,[mq('tyrannosaure')])];
  const rep=[phraseE('6 × 2 = 12',[mr('Six'),mr('fois'),mr('deux'),mr('douze'),mr('douze')])];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`Combien mesurait<br>le vrai${NBSP}?`,ardoiseMini([["6 cm","#ffd43b"],["→ ? m","#ff8787"]]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"Le tyrannosaure",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf('C'),tBon:lettre('01b-reponse','C')-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',["8 m","12 cm","12 m"]),
      tete:[[r+.1,'Réponse '],[lettre('01b-reponse','C'),'C !']],reponse:rep,suite:[] },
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
