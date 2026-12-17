/* ============================================================
   Série Ti Margo, échelles CM2 (lot 8 de la fin du CM2) — SHORT 74 : « Les gnous », 18/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-pe-cm2-echelle-defi-short.json.
   1 cm → 100 km, aller 4,5 cm, retour 3,5 cm : A 108 (100 + 8), B 800, C 450 (l'aller) → B. À toi : 1 cm → 200 km, 800 km.
   Ceinture blanche. Dessins propres à l'épisode (suffixe PE74).
   ============================================================ */

/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formulePE74(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>textePE74(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) textePE74(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqPE74(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>textePE74(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>textePE74(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Ti Margo en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, ≈ 215 px à s = 1 ; mains = où vont les deux mains ; acc = accroupi (px) ; ouverte = bouche bée ; avant / apres = dessins en plus */
function margoPE74(c,x,yBas,s,{coiffe=null,mains=[[-20,-92],[40,-94]],pieds=[[-22,0],[22,0]],acc=0,ouverte=0,a=0,haut=null,apres=null}={}){ c.save(); c.translate(x,yBas); c.rotate(a); c.scale(s,s);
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
function textePE74(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* Une RÈGLE : x = le zéro (posé au bord de l'objet), y = le bord gradué (en haut), u = les px d'un centimètre (tous égaux), n = le nombre de centimètres */
function reglePE74(c,x,y,u,n,h=66){ const m=Math.max(22,u*.22); c.fillStyle='#ffe8a3'; c.strokeStyle='#8a6d00'; c.lineWidth=4; c.beginPath(); c.roundRect(x-m,y,n*u+2*m,h,6); c.fill(); c.stroke(); c.strokeStyle='#343a40'; c.lineCap='butt';
  for(let k=0;k<=n*10+.01;k++){ if(k%5&&u<90) continue; c.lineWidth=k%10?2.5:5; c.beginPath(); c.moveTo(x+k*u/10,y+2); c.lineTo(x+k*u/10,y+h*(k%10?k%5?.16:.26:.36)); c.stroke(); } for(let k=0;k<=n;k++) ecrire(c,String(k),x+k*u,y+h*.68,h*.48,'#212529'); ecrire(c,'cm',x+u*.5,y+h*.7,h*.32,'#6c5b1e'); }
/* Une FEUILLE de plan */
function papierPE74(c,x,y,w,h,co='#fff'){ c.fillStyle='rgba(0,0,0,.28)'; c.fillRect(x+8,y+8,w,h); c.fillStyle=co; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.rect(x,y,w,h); c.fill(); c.stroke(); }
const ORPE74='#ffc078', VIPE74='#f7ebc6';
/* Un GNOU qui marche vers la droite, ≈ 210 px de long à s = 1 ; (x, yBas) */
function gnouPE74(c,x,yBas,s,p=0,co='#6f6a73'){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round'; const tr='#37333b', d=13*Math.sin(p); c.strokeStyle='#4d4852'; c.lineWidth=13; for(const [a,e] of [[-58,-d],[40,d],[-74,d],[56,-d]]){ c.beginPath(); c.moveTo(a,-70); c.quadraticCurveTo(a+e*.3,-38,a+e,-4); c.stroke(); } c.strokeStyle=tr; c.lineWidth=7; c.beginPath(); c.moveTo(-86,-112); c.quadraticCurveTo(-112,-84,-100,-44); c.stroke();
  c.fillStyle=co; c.lineWidth=3.5; c.beginPath(); c.moveTo(-90,-100); c.quadraticCurveTo(-84,-130,-30,-126); c.quadraticCurveTo(30,-150,70,-138); c.quadraticCurveTo(96,-132,112,-112); c.lineTo(134,-70); c.quadraticCurveTo(130,-54,112,-58); c.lineTo(88,-88); c.quadraticCurveTo(76,-58,44,-58); c.quadraticCurveTo(-40,-50,-78,-64); c.quadraticCurveTo(-94,-76,-90,-100); c.fill(); c.stroke(); c.fillStyle='#2b282f'; c.beginPath(); c.moveTo(26,-142); c.quadraticCurveTo(66,-156,94,-132); c.lineTo(66,-104); c.quadraticCurveTo(50,-126,26,-142); c.fill(); c.beginPath(); c.moveTo(90,-84); c.lineTo(84,-44); c.lineTo(104,-62); c.fill(); c.strokeStyle='#4d4852'; c.lineWidth=4; for(const k of [-20,0,20]){ c.beginPath(); c.moveTo(k,-128); c.lineTo(k-4,-96); c.stroke(); }
  c.strokeStyle='#1f1c22'; c.lineWidth=7; c.beginPath(); c.moveTo(92,-134); c.quadraticCurveTo(66,-140,72,-164); c.moveTo(102,-128); c.quadraticCurveTo(128,-134,118,-160); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.arc(108,-104,4.5,0,7); c.fill(); c.fillStyle='#111'; c.beginPath(); c.arc(109,-104,2.8,0,7); c.fill(); c.restore(); }
function savanePE74(c){ c.fillStyle='#ffe3b0'; c.fillRect(0,0,1056,330); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(900,230,56,0,7); c.fill(); c.fillStyle='#dcb45a'; c.fillRect(0,320,1056,400); c.fillStyle='#5f3b1c'; c.fillRect(606,220,14,110); c.fillStyle='#5f8a3a'; c.beginPath(); c.ellipse(613,212,96,22,0,0,7); c.ellipse(650,190,60,16,0,0,7); c.fill(); }
const chapeauPE74=c=>{ c.fillStyle='#d8a657'; c.strokeStyle='#7a5a1f'; c.lineWidth=4; c.beginPath(); c.ellipse(16,-208,62,11,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-18,-210); c.quadraticCurveTo(-14,-250,16,-250); c.quadraticCurveTo(48,-250,52,-210); c.closePath(); c.fill(); c.stroke(); };
function traitPE74(c,x0,x1,y,co){ c.strokeStyle=c.fillStyle=co; c.lineWidth=12; c.lineCap='butt'; c.beginPath(); c.moveTo(x0,y); c.lineTo(x1,y); c.stroke(); for(const x of [x0,x1]){ c.beginPath(); c.arc(x,y,13,0,7); c.fill(); } }

FILMS['echelle-defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':6.605,'01-question':25.6,'01b-reponse':14.28,'02-commentaire':11.755,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['echelle-defi'];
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
  const finTitre=m0('Chaque')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqPE74(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formulePE74(c,T,parts,x,y,taille,o);
    const enR=T>=r&&T<com;
    if(T<q){ savanePE74(c); const v=T*9; for(let j=0;j<4;j++) for(let i=0;i<9-j;i++) gnouPE74(c,300+i*(88+j*24)-j*30+v*(.6+j*.15),395+j*72+(i%2)*10,.42+j*.14,T*5+i+j,(i+j)%3?'#6f6a73':'#85746a'); c.fillStyle='#9c8a76'; c.strokeStyle='#5e5145'; c.lineWidth=5; c.beginPath(); c.moveTo(-10,730); c.lineTo(-10,470); c.quadraticCurveTo(60,430,190,446); c.quadraticCurveTo(290,470,320,730); c.fill(); c.stroke(); margoPE74(c,150,456,1.15,{mains:[[4,-92],[60,-100]],apres:chapeauPE74}); c.save(); c.translate(150+44*1.15,456-88*1.15); c.rotate(-.06); papierPE74(c,-34,-34,92,70,VIPE74); c.strokeStyle='#e03131'; c.lineWidth=5; c.beginPath(); c.moveTo(-20,18); c.quadraticCurveTo(14,-34,44,8); c.stroke(); c.restore(); et(m0('voyage'),'un immense voyage',700,80,58,ORANGE); tab.maj(); return; }
    c.fillStyle='#1f3b2c'; c.fillRect(0,0,1056,720);
    if(T>=com){ et(mc('toi'),`À toi${NBSP}!`,XG,62,54,ORANGE); papierPE74(c,60,120,936,250,VIPE74); gnouPE74(c,185,330,.85,T*4); gnouPE74(c,415,330,.85,T*4+2); c.strokeStyle='#c2255c'; c.lineWidth=8; c.lineCap='butt'; c.setLineDash([18,14]); c.beginPath(); c.moveTo(580,300); c.lineTo(940,300); c.stroke(); c.setLineDash([]); ecrire(c,T>=mc('Combien')?'? cm':'?',760,225,84,'#c2255c'); fo([[mc('un'),'1 cm',BLEU],[mc('représente'),'  →  '],[mc('deux'),'200 km',ORANGE]],285,465,56); et(mc('huit'),'800 km en vrai',795,465,54,ORANGE,{maxW:470}); et(mc('Combien'),`combien de centimètres${NBSP}?`,XG,620,62,ROSE,{lueur:1}); tab.maj(); return; }
    const u=118, x0=70; if(!enR){ papierPE74(c,24,20,4.5*u+92,400,VIPE74); traitPE74(c,x0,x0+4.5*u,72,'#1c7ed6'); if(T>=mq('quatre')) reglePE74(c,x0,94,u,4.5,72); traitPE74(c,x0,x0+3.5*u,262,'#ae3ec9'); if(T>=mq('trois')) reglePE74(c,x0,284,u,3.5,72); fo([[mq('un'),'1 cm',BLEU],[mq('représente'),' → '],[mq('cent'),'100 km',ORANGE]],850,80,44); et(mq("L'aller"),T>=mq('quatre')?["l'aller :",'4,5 cm']:"l'aller",850,205,46,BLEU); et(mq('retour'),T>=mq('trois')?['le retour :','3,5 cm']:'le retour',850,350,46,'#862e9c'); et(mq('Quelle'),`quelle distance en tout, en vrai${NBSP}?`,XG,570,58,ROSE,{lueur:1,maxW:890}); tab.maj(); return; }
    const U=116, X=64, t8=mr('huit'), tk=mr('huit',3); papierPE74(c,20,18,1016,186,VIPE74); { traitPE74(c,X,X+4.5*U,85,'#1c7ed6'); ecrire(c,"l'aller",X+2.25*U,50,42,'#1864ab'); } { traitPE74(c,X+4.5*U,X+8*U,85,'#ae3ec9'); ecrire(c,'le retour',X+6.25*U,50,42,'#862e9c'); } if(T>=t8) reglePE74(c,X,112,U,8,74);
    fo([[mr('Quatre'),'4,5',BLEU],[mr('plus'),' + '],[mr('trois'),'3,5','#862e9c'],[t8,' = 8 cm']],XG,292,74); fo([[mr('Huit',2),'8'],[mr('fois'),' × '],[mr('cent'),'100'],[tk,' = 800 km',VERT]],XG,440,82,{lueur:T>=tk&&T<mr('ajoute')-.3?1:0}); et(mr('ajoute'),'✗ A : 100 + 8',250,625,50,ROUGE); et(mr('compte'),"✗ C : l'aller seulement",765,625,42,ROUGE,{maxW:510});
    tab.maj();
  }

  const qd=dit('01-question');
  const phraseQ=[phraseE('Aller : 4,5 cm.',[mq("L'aller"),mq("L'aller"),mq('quatre'),mq('centimètres')]),phraseE('Retour : 3,5 cm.',[mq('retour'),mq('retour'),mq('trois'),mq('trois')]),phraseE(`Distance en vrai${NBSP}?`,[mq('distance'),mq('en',2),mq('vrai')])];
  const rep=[phraseE('8 × 100 = 800',[mr('Huit',2),mr('fois'),mr('cent'),mr('huit',3),mr('huit',3)])];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`Aller et retour&nbsp;:<br>combien de km${NBSP}?`,ardoiseMini([["1 cm","#ffd43b"],["→ 100 km","#ff8787"]]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"Les gnous",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf('B'),tBon:lettre('01b-reponse','B')-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',["108 km","800 km","450 km"]),
      tete:[[r+.1,'Réponse '],[lettre('01b-reponse','B'),'B !']],reponse:rep,suite:[] },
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
