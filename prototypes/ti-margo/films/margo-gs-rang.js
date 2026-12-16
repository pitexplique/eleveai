/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 20 : « Les couleurs de la chenille » (notion « Le rang », micro gs_rang_compter), 16/12/2026.
   Voix (« Go, lance » du 16/12) : manim/voix/margo-gs-rang-short.json. La tête (jamais comptée), puis jaune, rouge, bleue, violette, orange, rose.
   La quatrième boule ? A violette, B bleue, C orange → A. Parents : un doudou sur une marche de l'escalier.
   Ceinture jaune. Compte à rebours 10 s. Rien à lire sauf les chiffres.
   ============================================================ */
FILMS['rang']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':6.215,'01-question':16.71,'01b-reponse':17.215,'02-commentaire':10.695,'03-abonne':6.1};
  const K=kitCT(outils,DUR,{'00-accroche':1.2,'01-question':10.4,'01b-reponse':2.2,'02-commentaire':1.6},false);
  const {clips,FIN,tab,m,question}=K, [acc,q,r,com,f]=K.t;
  const m0=m('00-accroche'), tChen=m0('chenille'), tBoules=m0('boules');
  const mq=m('01-question'), tTeteQ=mq('tête'), tQuat=mq('quatrième'), tBouleQ=mq('boule');
  const mr=m('01b-reponse'), P=['Première','Deuxième','Troisième','Quatrième'].map(w=>mr(w)), tVio=mr('violette'), tSi=mr('Si'), tBleu2=mr('bleue',2), tTete=mr('tête'), tOr=mr('orange'), tCinq=mr('cinquième');
  const mc=m('02-commentaire'), tDoudou=mc('doudou'), tMarche=mc('marche'), tQuelle=mc('quelle'), tEcrivez=mc('Écrivez');
  const finTitre=tChen-.4;

  /* ---------- dessins locaux (suffixe RG) ---------- */
  const COUL={jaune:'#ffd43b',rouge:'#e03131',bleue:'#1c7ed6',violette:'#9c36b5',orange:'#fd7e14',rose:'#ff8fc7'}, ORD=['jaune','rouge','bleue','violette','orange','rose'];
  const XB=i=>344+i*121, YB=390, RB=97, XT=146, RT=132, YI=i=>i%2?268:462; /* grosses boules : le corps ondule, l'ordre se lit toujours de gauche à droite */
  function feuilleRG(c){ c.fillStyle='#d3f9d8'; c.fillRect(-200,-200,1456,1120); c.fillStyle='rgba(255,255,255,.6)'; for(const [x,y,r] of [[120,90,40],[820,70,54],[960,170,30],[430,60,24]]){ c.beginPath(); c.arc(x,y,r,0,7); c.fill(); }
    c.fillStyle='#51cf66'; c.strokeStyle='#2b8a3e'; c.lineWidth=6; c.beginPath(); c.moveTo(-120,560); c.quadraticCurveTo(120,440,520,480); c.quadraticCurveTo(900,500,1170,560); c.quadraticCurveTo(860,800,460,770); c.quadraticCurveTo(60,760,-120,560); c.closePath(); c.fill(); c.stroke();
    c.lineWidth=5; c.beginPath(); c.moveTo(-120,560); c.quadraticCurveTo(500,620,1170,560); c.stroke(); for(const x of [120,320,520,720,900]){ c.beginPath(); c.moveTo(x,586); c.quadraticCurveTo(x+50,640,x+110,690); c.stroke(); } }
  function chenilleRG(c,T,lum,{zoomK=-1,z=1,lueurT=0,gigote=0}={}){ const yy=i=>YI(i)+Math.sin(T*(gigote?9:2)+i*.9)*(gigote?12:4); c.strokeStyle='#495057'; c.lineWidth=46; c.lineJoin='round'; c.beginPath(); c.moveTo(XT,YB); for(let i=0;i<6;i++) c.lineTo(XB(i),yy(i)); c.stroke(); c.lineJoin='miter';
    for(let i=0;i<6;i++) haloCT(c,XB(i),yy(i),RB*1.26,RB*1.26,lum(i)*1.6);
    for(let i=4;i>=0;i-=2){ c.strokeStyle='#495057'; c.lineWidth=12; c.lineCap='round'; for(const d of [-34,34]){ c.beginPath(); c.moveTo(XB(i)+d,yy(i)+RB-12); c.lineTo(XB(i)+d*1.2,yy(i)+RB+26); c.stroke(); } c.lineCap='butt'; }
    for(let j=5;j>=0;j--){ const i=j, k=i===zoomK?z:1; c.fillStyle=COUL[ORD[i]]; c.strokeStyle='rgba(0,0,0,.5)'; c.lineWidth=5; c.beginPath(); c.arc(XB(i),yy(i),RB*k,0,7); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.45)'; c.beginPath(); c.ellipse(XB(i)-36*k,yy(i)-42*k,20*k,14*k,-.6,0,7); c.fill(); }
    /* la tête : plus grosse, verte, un visage et des antennes */
    haloCT(c,XT,YB,RT*1.25,RT*1.3,lueurT*1.6); c.strokeStyle='#2b8a3e'; c.lineWidth=9; c.lineCap='round'; for(const g of [-1,1]){ c.beginPath(); c.moveTo(XT+g*42,YB-118); c.quadraticCurveTo(XT+g*50,YB-176,XT+g*84,YB-196); c.stroke(); c.fillStyle='#e8590c'; c.beginPath(); c.arc(XT+g*84,YB-198,18,0,7); c.fill(); } c.lineCap='butt';
    c.fillStyle='#a9e34b'; c.strokeStyle='#2b8a3e'; c.lineWidth=7; c.beginPath(); c.arc(XT,YB,RT,0,7); c.fill(); c.stroke();
    for(const g of [-1,1]){ c.fillStyle='#fff'; c.strokeStyle='#343a40'; c.lineWidth=4; c.beginPath(); c.ellipse(XT+g*46,YB-28,31,37,0,0,7); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(XT+g*46,YB-22,14,0,7); c.fill(); c.fillStyle='rgba(255,120,120,.55)'; c.beginPath(); c.arc(XT+g*84,YB+32,19,0,7); c.fill(); }
    c.strokeStyle='#212529'; c.lineWidth=7; c.beginPath(); c.arc(XT,YB+26,48,.25,Math.PI-.25); c.stroke(); }
  const doigtRG=(c,x,y,s=1)=>mainToucheGS(c,x,y,s,{manche:'#1c7ed6'});
  /* le doigt sur une boule : par-dessus pour celles du haut, par-dessous pour celles du bas */
  const doigtBRG=(c,i)=>{ if(i%2){ doigtRG(c,XB(i),YI(i)-RB+14); return; } c.save(); c.translate(XB(i),YI(i)+RB-14); c.scale(1,-1); doigtRG(c,0,0); c.restore(); };
  const bouleSvg=k=>`<svg width="96" height="92" viewBox="0 0 96 92" style="vertical-align:middle"><circle cx="48" cy="46" r="40" fill="${COUL[k]}" stroke="#343a40" stroke-width="5"/><ellipse cx="34" cy="30" rx="10" ry="7" fill="#fff" opacity=".5"/></svg>`;
  function lapinRG(c,x,yBas,s,z=1){ if(z<=0) return; c.save(); c.translate(x,yBas); c.scale(s*Math.min(1.12,z),s*Math.min(1.12,z)); c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=4; const A=f=>{ c.beginPath(); f(); c.fill(); c.stroke(); }; for(const d of [-18,18]) A(()=>c.ellipse(d,-186,12,38,d*.006,0,7)); for(const d of [-26,26]) A(()=>c.ellipse(d,-12,20,14,0,0,7)); for(const d of [-1,1]) A(()=>c.ellipse(d*42,-62,14,24,d*-.5,0,7)); A(()=>c.ellipse(0,-52,40,46,0,0,7)); A(()=>c.arc(0,-128,42,0,7)); c.fillStyle='#212529'; c.beginPath(); c.arc(-15,-134,5,0,7); c.fill(); c.beginPath(); c.arc(15,-134,5,0,7); c.fill(); c.beginPath(); c.arc(0,-120,6,0,7); c.fill(); c.beginPath(); c.arc(0,-114,10,.3,2.8); c.stroke(); c.restore(); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ c.fillStyle='#fff4e6'; c.fillRect(-200,-200,1456,1120); c.fillStyle='#ffe8cc'; for(let x=-40;x<1100;x+=120) c.fillRect(x,0,60,700); c.fillStyle='#b08968'; c.fillRect(-200,690,1456,300);
      for(let i=0;i<5;i++){ const x=110+i*190, y=690-(i+1)*114; c.fillStyle='#d4a373'; c.strokeStyle='#7c4a1e'; c.lineWidth=5; c.beginPath(); c.rect(x,y,1000,114); c.fill(); c.stroke(); c.fillStyle='#e9c9a0'; c.beginPath(); c.rect(x-10,y,1010,18); c.fill(); c.stroke(); }
      lapinRG(c,110+2*190+92,690-3*114+2,1.42,zoom(T,tDoudou,.4)); if(T>=tQuelle) demandeCT(c,220,200,104,zoom(T,tQuelle,.4)); tab.maj(); return; }
    feuilleRG(c); const enR=T>=r, n=enR?nbDitGS(T,P):0;
    if(!enR){ const t0=T<q&&T>=tBoules?Math.floor((T-tBoules)/.3):-1; chenilleRG(c,T,i=>i===t0?.9:0,{lueurT:T>=tTeteQ&&T<tTeteQ+1.8?.9:0,gigote:T<q&&T<tBoules}); if(T>=tTeteQ&&T<tQuat-.8) doigtRG(c,XT,YB-136); if(T>=tBouleQ) demandeCT(c,XT,632,68,zoom(T,tBouleQ,.4)); tab.maj(); return; }
    const lum=i=>T>=tOr-.2?(i===4?1:i===3?.4:0):T>=tBleu2-.2?(i===2?1:i===3?.4:0):i===n-1?1:i<n?.25:0;
    chenilleRG(c,T,lum,{zoomK:3,z:T>=tVio&&T<tSi?1.16:1,lueurT:T>=tTete&&T<tOr-.2?.8:0,gigote:T>=tVio+.6&&T<tSi});
    if(n&&T<tSi-.2){ doigtBRG(c,n-1); } else if(T>=tTete&&T<tOr-.3){ croixE(c,XT,YB,150,entreE(T,tTete+.1,tTete+.7)); } else if(T>=tOr-.2) doigtBRG(c,4);
    tab.maj(); }

  const laQuestion=question({qc:'01-question',rc:'01b-reponse',bonne:0,finR:com,phrase:phraseCT(`🐛 4 …${NBSP}?`,[mq('couleur'),tQuat,tBouleQ]),pause:phraseCT('👉',[mq('doigt')]),
    choix:[[bouleSvg('violette'),mq('violette')],[bouleSvg('bleue'),mq('bleue')],[bouleSvg('orange'),mq('orange')]],reponse:phraseCT('4 → 🟣',[P[3],tVio,tVio])});
  const miniD=`<svg width="1000" height="536" viewBox="0 0 1000 536"><rect width="1000" height="536" rx="40" fill="#d3f9d8"/><path d="M20 470 Q500 380 980 470 Q500 576 20 470 Z" fill="#51cf66" stroke="#2b8a3e" stroke-width="8"/><path d="M180 330 L420 400 L560 210 L710 400 L860 210" fill="none" stroke="#495057" stroke-width="40"/>${[['rose',860,210],['bleue',710,400],['rouge',560,210],['jaune',420,400]].map(([k,x,y])=>`<circle cx="${x}" cy="${y}" r="106" fill="${COUL[k]}" stroke="#343a40" stroke-width="8"/>`).join('')}<path d="M130 180 L100 70 M230 180 L260 70" stroke="#2b8a3e" stroke-width="12"/><circle cx="98" cy="64" r="20" fill="#e8590c"/><circle cx="262" cy="64" r="20" fill="#e8590c"/><circle cx="180" cy="310" r="152" fill="#a9e34b" stroke="#2b8a3e" stroke-width="10"/>${[128,232].map(x=>`<ellipse cx="${x}" cy="275" rx="34" ry="42" fill="#fff" stroke="#343a40" stroke-width="6"/><circle cx="${x}" cy="282" r="17" fill="#212529"/>`).join('')}<path d="M110 350 Q180 430 250 350" fill="none" stroke="#212529" stroke-width="11"/></svg>`;
  miniShortGS(outils,q-.3,`Quelle${NBSP}couleur${NBSP}?`,miniD);
  return { clips,FIN,titre:'Les couleurs de la chenille',ceinture:1,finTitre,groupes:[],finClip:'03-abonne',cuts:[finTitre,q,r,com,f],question:laQuestion,
    jouer:jouerShortCT(tab,dessiner,{acc,finTitre,q,r,com,f,tFier:tVio,tEcrivez}) };
};
