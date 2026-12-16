/* ============================================================
   Série Ti Margo, division et moitiés CM2 (lot 4 de la fin du CM2) — SHORT 30 : « Les castors » (micro division_sens), 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-dv-cm2-division-sens-short.json.
   4 castors se partagent 24 branches : 24 ÷ 4 ? A 20, B 6, C 28 → B (4 × 6 = 24) ; ✗ A 24 − 4 ; ✗ C 24 + 4. À toi : 36 branches.
   Dessins propres à l'épisode (suffixe DV30). Ceinture blanche.
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleDV30(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`;
  let ws=parts.map(p=>c.measureText(p[1]).width), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W);
  if(k<1){ taille*=k; c.font=`800 ${taille}px "Segoe UI"`; ws=parts.map(p=>c.measureText(p[1]).width); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.textAlign='left'; c.textBaseline='middle'; let xx=x-W/2;
  parts.forEach((p,i)=>{ if(T>=p[0]){ c.fillStyle=p[2]||coul; c.fillText(p[1],xx,y+taille*.04); } xx+=ws[i]; }); c.restore(); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqDV30(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Un CASTOR debout, de face : (x, yBas) = les pattes ; ≈ 170 px à s = 1 */
function castorDV30(c,x,yBas,s=1,T=0){ c.save(); c.translate(x,yBas); c.scale(s,s); c.rotate(.025*Math.sin(T*2.4+x)); c.lineJoin='round';
  c.fillStyle='#4a3323'; c.strokeStyle='#2f1f14'; c.lineWidth=3; c.save(); c.translate(52,-26); c.rotate(.9); c.beginPath(); c.ellipse(0,0,19,40,0,0,7); c.fill(); c.stroke(); c.strokeStyle='#7a5a42'; c.lineWidth=2; for(let k=-2;k<3;k++){ c.beginPath(); c.moveTo(-15,k*13); c.lineTo(15,k*13+6); c.stroke(); } c.restore();
  c.fillStyle='#8d5a34'; c.strokeStyle='#5c3a20'; c.lineWidth=3.5; c.beginPath(); c.ellipse(0,-58,46,56,0,0,7); c.fill(); c.stroke(); c.fillStyle='#c99a6b'; c.beginPath(); c.ellipse(0,-50,28,38,0,0,7); c.fill();
  c.fillStyle='#3d2a1c'; c.beginPath(); c.ellipse(-22,-5,19,9,0,0,7); c.ellipse(22,-5,19,9,0,0,7); c.fill();
  c.fillStyle='#8d5a34'; for(const d of [-1,1]){ c.beginPath(); c.arc(d*30,-154,11,0,7); c.fill(); c.stroke(); }
  c.beginPath(); c.ellipse(0,-126,42,37,0,0,7); c.fill(); c.stroke(); c.fillStyle='#d9b08c'; c.beginPath(); c.ellipse(0,-112,25,17,0,0,7); c.fill();
  c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=2; c.beginPath(); c.rect(-9,-105,9,14); c.rect(0,-105,9,14); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.ellipse(0,-122,9,6,0,0,7); c.fill(); for(const d of [-17,17]){ c.beginPath(); c.arc(d,-136,5,0,7); c.fill(); } c.fillStyle='#fff'; c.beginPath(); c.arc(-15,-138,1.8,0,7); c.arc(19,-138,1.8,0,7); c.fill();
  c.strokeStyle='#5c3a20'; c.lineWidth=13; c.lineCap='round'; c.beginPath(); c.moveTo(-36,-82); c.lineTo(-20,-58); c.moveTo(36,-82); c.lineTo(20,-58); c.stroke(); c.restore(); }
/* Une BRANCHE couchée, (x, y) = le milieu ; L = sa longueur */
function brancheDV30(c,x,y,L=110,a=0){ c.save(); c.translate(x,y); c.rotate(a); c.lineCap='round'; c.strokeStyle='#5c3a1e'; c.lineWidth=15; c.beginPath(); c.moveTo(-L/2,0); c.lineTo(L/2,0); c.stroke(); c.strokeStyle='#a9713f'; c.lineWidth=10; c.stroke();
  c.fillStyle='#f3d9a4'; c.beginPath(); c.ellipse(L/2,0,4,6,0,0,7); c.fill(); c.strokeStyle='#5c3a1e'; c.lineWidth=5; c.beginPath(); c.moveTo(-L*.1,-3); c.lineTo(L*.02,-13); c.stroke(); c.fillStyle='#69db7c'; c.beginPath(); c.ellipse(L*.05,-16,8,4.5,-.6,0,7); c.fill(); c.restore(); }
/* La RIVIÈRE : ciel, forêt, eau, la hutte de branches, la berge */
function riviereDV30(c,T){ c.fillStyle='#d0ebff'; c.fillRect(0,0,1056,240); for(let k=0;k<10;k++){ const x=k*118-10; c.fillStyle=k%2?'#2f9e44':'#2b8a3e'; c.beginPath(); c.moveTo(x-64,232); c.lineTo(x,80+(k%3)*16); c.lineTo(x+64,232); c.closePath(); c.fill(); }
  c.fillStyle='#4dabf7'; c.fillRect(0,228,1056,120); c.strokeStyle='#a5d8ff'; c.lineWidth=4; for(let k=0;k<6;k++){ const x=((k*210+T*22)%1200)-70; c.beginPath(); c.moveTo(x,262+(k%3)*28); c.quadraticCurveTo(x+25,253+(k%3)*28,x+50,262+(k%3)*28); c.stroke(); }
  c.fillStyle='#8ecf6a'; c.fillRect(0,340,1056,380); c.fillStyle='#b08968'; c.fillRect(0,336,1056,10); }
function hutteDV30(c,x,y){ c.save(); c.translate(x,y); c.fillStyle='#6b4a2b'; c.beginPath(); c.arc(0,0,92,Math.PI,0); c.closePath(); c.fill(); c.strokeStyle='#a9713f'; c.lineWidth=9; c.lineCap='round'; for(let k=0;k<9;k++){ const a=Math.PI+.2+k*.34, b=Math.min(2*Math.PI-.12,a+1); c.beginPath(); c.moveTo(Math.cos(a)*84,Math.sin(a)*84); c.lineTo(Math.cos(b)*44,Math.sin(b)*44); c.stroke(); } c.fillStyle='#2f1f14'; c.beginPath(); c.arc(0,0,27,Math.PI,0); c.fill(); c.restore(); }

FILMS['division-sens']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.81, '01-question':14.85, '01b-reponse':10.93, '02-commentaire':5.21, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['division-sens'];
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix de la carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;font-size:58px!important;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', XG=528;
  const m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(0,0,1056,720); };
  const finTitre=m0('Quatre')-.08, PX=j=>165+j*242;
  const tasB=k=>{ const r=Math.floor(k/6), i=k%6; return [288+i*96,588-r*36]; }, tas36=k=>[144+(k%9)*96,580-Math.floor(k/9)*34];
  const part=k=>{ const j=k%4, i=Math.floor(k/4); return [PX(j),590-i*27]; };

  function dessiner(T){ const c=tab.c; tab.effacer(); riviereDV30(c,T); const et=(t,txt,x,y,taille,coul,o)=>etiqDV30(c,T,t,txt,x,y,taille,coul,o);
    const enR=T>=r&&T<com;
    hutteDV30(c,528,300);
    for(let j=0;j<4;j++) castorDV30(c,PX(j),enR?425:455,enR?1:1.06,T);
    const u=k=>enR?entreE(T,r+.6+k*.1,r+1.2+k*.1):0;
    if(T>=com){ for(let k=0;k<36;k++) brancheDV30(c,...tas36(k),70,((k%3)-1)*.06); } else if(T>=m0('vingt-quatre')-.2) for(let k=0;k<24;k++){ const e=u(k), q=e*e*(3-2*e), a=tasB(k), b=part(k); brancheDV30(c,a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q-Math.sin(q*Math.PI)*40,70+46*q,(1-q)*((k%3)-1)*.06); }
    if(T<q){ et(m0('castors'),'4 castors',270,80,58,BLEU); et(m0('barrage'),'leur barrage',770,80,54,VERT); et(m0('vingt-quatre'),'24 branches',XG,665,58,ORANGE,{lueur:1}); tab.maj(); return; }
    if(T>=com){ et(mc('toi'),`À toi${NBSP}!`,XG,75,58,ORANGE); formuleDV30(c,T,[[mc('trente-six'),'36 branches'],[mc('trente-six'),` ÷ 4 = ?`]],XG,660,58,{coul:ROSE,lueur:1}); tab.maj(); return; }
    if(!enR){ formuleDV30(c,T,[[q,'24 ÷ 4 = ?']],XG,75,66,{coul:BLEU}); et(mq('Combien'),`combien chacun${NBSP}?`,XG,662,56,ROSE,{lueur:1}); tab.maj(); return; }
    formuleDV30(c,T,[[mr('Vingt-quatre'),'24'],[mr('divisé'),' ÷ '],[mr('quatre'),'4'],[mr('six'),' = 6',VERT]],275,75,66,{lueur:T>=mr('six')&&T<mr('quatre',2)?1:0});
    formuleDV30(c,T,[[mr('quatre',2),'4'],[mr('fois'),' × '],[mr('six',2),'6'],[mr('vingt-quatre',2),' = 24']],780,75,66);
    if(T>=mr('six')) for(let j=0;j<4;j++){ c.fillStyle='#fff9db'; c.strokeStyle='#2b8a3e'; c.lineWidth=5; const z=Math.min(1.1,zoom(T,mr('six'),.4)); c.beginPath(); c.arc(PX(j)+102,505,30*z,0,7); c.fill(); c.stroke(); ecrire(c,'6',PX(j)+102,507,44*z,VERT); }
    et(mr('soustrait')-.3,'✗ A : 24 − 4',275,662,50,ROUGE); et(mr('ajoute')-.3,'✗ C : 24 + 4',780,662,50,ROUGE);
    tab.maj();
  }

  const rep=[phraseE('24 ÷ 4 = 6',[mr('Vingt-quatre'),mr('divisé'),mr('quatre'),mr('six'),mr('six')]),phraseE('6 branches chacun',[mr('six'),mr('branches'),mr('chacun')])];
  poserMiniature(outils,q-.3,`4 castors,<br>24 branches${NBSP}?`,ardoiseMini([['24 ÷ 4 = ?','#ffd43b'],['20, 6 ou 28 ?']]));
  const qd=dit('01-question'); qd(`Question${NBSP}!`);
  qd.jusque('même'); const phraseQ=[qd('Même nombre'),qd('de branches.'),qd(`Combien chacun${NBSP}?`)];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:'Les castors',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:lettre('01b-reponse','B')-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',['20','6','28']),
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
