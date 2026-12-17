/* ============================================================
   Série Ti Margo, problèmes CM2 (lot 6 de la fin du CM2) — SHORT 51 : « Le karaté » (micro probleme_plusieurs_etapes), 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-pb-cm2-probleme-plusieurs-etapes-short.json.
   6 rangées de 8 élèves, 3 équipes égales : A 48, B 16, C 144 → B (6 × 8 = 48, 48 ÷ 3 = 16). ✗ A : tous les élèves ; ✗ C : 48 × 3. À toi : 4 équipes.
   Ceinture blanche. Dessins propres à l'épisode (suffixe PB51).
   ============================================================ */

/* Un texte dont la virgule des nombres décimaux est plus grande et en rouge ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function textePB51(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(?<=\d),(?=\d)/), x0=x;
  l.forEach((m,i)=>{ if(i){ c.font=`800 ${taille*1.22}px "Segoe UI"`; if(trace){ c.fillStyle=cv; c.fillText(',',x,y); } x+=c.measureText(',').width; }
    c.font=`800 ${taille}px "Segoe UI"`; if(trace){ c.fillStyle=coul; c.fillText(m,x,y); } x+=c.measureText(m).width; }); c.restore(); return x-x0; }
/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function lignePB51(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>textePB51(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) textePB51(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqPB51(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>textePB51(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>textePB51(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Ti Margo en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, ≈ 215 px à s = 1 ; mains = où vont les deux mains ; acc = accroupi (px) ; ouverte = bouche bée ; avant / apres = dessins en plus */
function margoPB51(c,x,yBas,s,{coiffe=null,mains=[[-20,-92],[40,-94]],pieds=[[-22,0],[22,0]],acc=0,ouverte=0,a=0,haut=null,apres=null}={}){ c.save(); c.translate(x,yBas); c.rotate(a); c.scale(s,s);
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
/* Un ÉLÈVE en kimono, vu de face : (x, yBas) = les pieds, h = la taille ; coul = la ceinture ; k = la variante (peau, cheveux) */
function elevePB51(c,x,yBas,h,k,coul='#fab005'){ const s=h/100, P=['#f1c9a5','#8d5a35','#c98f5e','#5c3a21','#e0ac69'][k%5], C=['#3b2314','#140d09','#7a3e12','#140d09','#c9962f'][k%5]; c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round'; c.strokeStyle='#868e96'; c.lineWidth=2.5; c.fillStyle='#fff';
  c.beginPath(); c.moveTo(-15,-40); c.lineTo(15,-40); c.lineTo(22,-5); c.lineTo(4,-5); c.lineTo(0,-24); c.lineTo(-4,-5); c.lineTo(-22,-5); c.closePath(); c.fill(); c.stroke(); c.fillStyle=P; for(const a of [-13,13]){ c.beginPath(); c.ellipse(a,-3,8,4,0,0,7); c.fill(); }
  c.strokeStyle='#868e96'; c.lineWidth=13; c.beginPath(); c.moveTo(-14,-60); c.lineTo(-24,-42); c.moveTo(14,-60); c.lineTo(24,-42); c.stroke(); c.strokeStyle='#fff'; c.lineWidth=9; c.stroke(); c.fillStyle=P; for(const a of [-25,25]){ c.beginPath(); c.arc(a,-39,5,0,7); c.fill(); }
  c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=2.5; c.beginPath(); c.roundRect(-18,-68,36,36,7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-9,-68); c.lineTo(3,-46); c.moveTo(9,-68); c.lineTo(-3,-50); c.stroke(); c.fillStyle=coul; c.fillRect(-18,-46,36,7); c.beginPath(); c.moveTo(0,-42); c.lineTo(-7,-28); c.lineTo(-1,-28); c.lineTo(3,-40); c.lineTo(9,-29); c.lineTo(13,-32); c.closePath(); c.fill();
  c.fillStyle=P; c.beginPath(); c.arc(0,-82,15,0,7); c.fill(); c.fillStyle=C; c.beginPath(); c.arc(0,-84,15.5,Math.PI*.98,Math.PI*2.02); c.quadraticCurveTo(0,-92,-15,-83); c.fill(); c.fillStyle='#212529'; for(const a of [-5,5]){ c.beginPath(); c.arc(a,-81,2,0,7); c.fill(); } c.restore(); }
/* Le DOJO : mur clair, panneaux de bois et de papier, tapis vert */
function dojoPB51(c,yS){ c.fillStyle='#fff8e7'; c.fillRect(0,0,1056,yS); c.strokeStyle='#9c6b3f'; c.lineWidth=7; c.beginPath(); for(let a=0;a<=1056;a+=176){ c.moveTo(a,0); c.lineTo(a,yS); } c.moveTo(0,yS*.5); c.lineTo(1056,yS*.5); c.stroke(); c.fillStyle='#9c6b3f'; c.fillRect(0,yS-14,1056,14); c.fillStyle='#a9d18e'; c.fillRect(0,yS,1056,720-yS); c.strokeStyle='#6f9d55'; c.lineWidth=4; c.beginPath(); for(let k=0;k<7;k++){ c.moveTo(528+(k-3)*150,yS); c.lineTo(528+(k-3)*250,720); } for(const b of [.3,.65]){ c.moveTo(0,yS+(720-yS)*b); c.lineTo(1056,yS+(720-yS)*b); } c.stroke(); }

FILMS['probleme-plusieurs-etapes']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':5.185, '01-question':16.575, '01b-reponse':14.065, '02-commentaire':5.415, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['probleme-plusieurs-etapes'];
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la k-ième lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix d'une carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L,k=1)=>A[clip]+CL[clip].filter(x=>x[1]===L)[k-1][0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;font-size:58px!important;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#d9480f', ROUGE='#c92a2a', NOIR='#212529', XC=528;
  const [m0,mq,mr,mc]=clips.map(x=>M(x[0])), R=(L,k)=>lettre('01b-reponse',L,k);
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(0,0,1056,720); };
  const finTitre=m0('Au')-.08, BONNE='B', EQ=['#e03131','#1c7ed6','#2f9e44','#f08c00'];
  /* 6 rangées de 8 élèves : (x, y) = les pieds du premier, dx, dy, h ; vu(j) = la rangée j paraît ; eq(j) = sa ceinture */
  const classe=(c,x,y,dx,dy,h,{vu=()=>1,eq=()=>'#fab005'}={})=>{ for(let j=0;j<6;j++) if(vu(j)) for(let k=0;k<8;k++) elevePB51(c,x+k*dx,y+j*dy,h,j*3+k,eq(j)); };
  /* Ti Margo en kimono blanc, ceinture blanche */
  const kimono=(c,x,y,s,u)=>margoPB51(c,x,y,s,{haut:'#ffffff',mains:[[-46,-100],[70,-128+u*10]],apres:d=>{ d.fillStyle='#fff'; d.strokeStyle='#868e96'; d.lineWidth=3; d.beginPath(); d.roundRect(-34,-88,69,13,5); d.fill(); d.stroke(); d.beginPath(); d.moveTo(2,-78); d.lineTo(-8,-52); d.moveTo(4,-78); d.lineTo(15,-54); d.stroke(); d.beginPath(); d.moveTo(-10,-128); d.lineTo(8,-92); d.moveTo(22,-128); d.lineTo(4,-104); d.stroke(); }});

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqPB51(c,T,t,txt,x,y,taille,coul,o), li=(parts,x,y,taille,o)=>lignePB51(c,T,parts,x,y,taille,o);
    if(T>=r&&T<com){ /* la réponse : 48 élèves, puis 3 équipes de 16 */
      ardoise(c); const t=mr('Six'), tq=mr('quarante-huit'), td=mr('Quarante-huit',2), tt=mr('trois'), tf=mr('seize'), tA=R('A'), tC=R('C'), e=T>=tt-.1?entreE(T,tt-.1,tt+.5):0; for(let g=0;g<3;g++){ const x0=(g*352+16)*e+(264+g*176)*(1-e), w=352*e+176*(1-e); if(T>=tt+.4){ c.strokeStyle=EQ[g]; c.lineWidth=6; c.beginPath(); c.roundRect(g*344+22,14,324,186,14); c.stroke(); }
        for(let k=0;k<16;k++){ const i=g*16+k, jr=Math.floor(i/8), x1=264+(i%8)*76, y1=56+jr*43, x2=g*344+53+(k%8)*37.5, y2=104+Math.floor(k/8)*84; elevePB51(c,x1+(x2-x1)*e,y1+(y2-y1)*e*1,44+16*e,jr*3+i%8,T>=tt?EQ[g]:'#fab005'); } if(T>=tf) et(tf+g*.12,'16',g*344+184,246,48,ORANGE); }
      li([[t,'6 × 8'],[tq,' = '],[tq,'48',BLEU],[tq+.5,' élèves']],255,370,66,{maxW:480}); li([[td,'48 ÷ 3'],[tf,' = '],[tf,'16',VERT]],785,370,80,{maxW:470,lueur:T>=tf&&T<tA?1:0}); et(tA,['✗ A : tous','les élèves'],270,590,58,ROUGE); et(tC,'✗ C : 48 × 3',790,590,58,ROUGE); tab.maj(); return; }
    if(T>=com){ dojoPB51(c,210); classe(c,268,312,74,78,96); et(mc('toi'),`À toi${NBSP}!`,150,80,60,ORANGE); et(mc('quatre'),'et avec 4 équipes égales ?',665,80,56,ROSE,{lueur:1,maxW:680}); tab.maj(); return; }
    if(T<q){ dojoPB51(c,210); const t=m0('six'); classe(c,400,312,84,78,96,{vu:j=>T>=t-.2+j*.1||T<t-.3}); kimono(c,160,700,1.7,Math.sin(T*3)); li([[t,'6 rangées'],[m0('huit'),' de 8 élèves']],XC,90,76,{coul:ORANGE,lueur:1}); tab.maj(); return; }
    dojoPB51(c,210); classe(c,228,352,86,71,92); et(q+.1,'6 rangées de 8',260,75,58,ORANGE); et(mq('trois'),'3 équipes égales',780,75,54,BLEU); et(mq('Combien'),"? élèves par équipe",XC,184,62,ROSE,{lueur:1});
    tab.maj();
  }

  const phraseQ=[ph("Combien d'élèves",mq('Combien'),mq("d'élèves")),ph(`par équipe${NBSP}?`,mq('par'),mq('équipe'))], choix=['48','16','144'];
  const rep=[ph('6 × 8 = 48',mr('Six'),mr('fois'),mr('huit'),mr('quarante-huit')),ph('48 ÷ 3 = 16',mr('Quarante-huit',2),mr('divisé'),mr('trois'),mr('seize'))];
  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`6 rangées de 8,<br>3 équipes égales&nbsp;?`,ardoiseMini([['6 × 8','#ffd43b'],['puis&nbsp;?','#ff8787']]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"Le karaté",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf(BONNE),tBon:lettre('01b-reponse',BONNE)-r,
      phrase:phraseQ,pause:pauseQ,choix:choixDe('01-question',choix),
      tete:[[r+.1,'Réponse '],[lettre('01b-reponse',BONNE),BONNE+' !']],reponse:rep,suite:[] },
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
