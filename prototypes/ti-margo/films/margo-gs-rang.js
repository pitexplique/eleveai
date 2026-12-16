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
  const XB=i=>338+i*126, YB=450, RB=62, XT=152, RT=104;
  function feuilleRG(c){ c.fillStyle='#d3f9d8'; c.fillRect(-200,-200,1456,1120); c.fillStyle='rgba(255,255,255,.6)'; for(const [x,y,r] of [[120,90,40],[820,70,54],[960,170,30],[430,60,24]]){ c.beginPath(); c.arc(x,y,r,0,7); c.fill(); }
    c.fillStyle='#51cf66'; c.strokeStyle='#2b8a3e'; c.lineWidth=6; c.beginPath(); c.moveTo(-120,560); c.quadraticCurveTo(120,420,520,470); c.quadraticCurveTo(900,500,1170,560); c.quadraticCurveTo(860,800,460,770); c.quadraticCurveTo(60,760,-120,560); c.closePath(); c.fill(); c.stroke();
    c.lineWidth=5; c.beginPath(); c.moveTo(-120,560); c.quadraticCurveTo(500,620,1170,560); c.stroke(); for(const x of [120,320,520,720,900]){ c.beginPath(); c.moveTo(x,586); c.quadraticCurveTo(x+50,640,x+110,690); c.stroke(); } }
  function chenilleRG(c,T,lum,{zoomK=-1,z=1,lueurT=0,gigote=0}={}){ const yy=i=>YB+26+Math.sin(T*(gigote?9:2)+i*.9)*(gigote?14:4);
    for(let i=0;i<6;i++) haloCT(c,XB(i),yy(i),RB*1.45,RB*1.5,lum(i));
    for(let i=5;i>=0;i--){ c.strokeStyle='#495057'; c.lineWidth=9; c.lineCap='round'; for(const d of [-20,20]){ c.beginPath(); c.moveTo(XB(i)+d,yy(i)+RB-8); c.lineTo(XB(i)+d*1.2,yy(i)+RB+20); c.stroke(); } c.lineCap='butt'; }
    for(let j=5;j>=0;j--){ const i=j, k=i===zoomK?z:1; c.fillStyle=COUL[ORD[i]]; c.strokeStyle='rgba(0,0,0,.5)'; c.lineWidth=5; c.beginPath(); c.arc(XB(i),yy(i),RB*k,0,7); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.45)'; c.beginPath(); c.ellipse(XB(i)-22*k,yy(i)-26*k,13*k,9*k,-.6,0,7); c.fill(); }
    /* la tête : plus grosse, verte, un visage et des antennes */
    haloCT(c,XT,YB,RT*1.4,RT*1.5,lueurT); c.strokeStyle='#2b8a3e'; c.lineWidth=9; c.lineCap='round'; for(const g of [-1,1]){ c.beginPath(); c.moveTo(XT+g*34,YB-90); c.quadraticCurveTo(XT+g*40,YB-150,XT+g*70,YB-170); c.stroke(); c.fillStyle='#e8590c'; c.beginPath(); c.arc(XT+g*70,YB-172,15,0,7); c.fill(); } c.lineCap='butt';
    c.fillStyle='#a9e34b'; c.strokeStyle='#2b8a3e'; c.lineWidth=7; c.beginPath(); c.arc(XT,YB,RT,0,7); c.fill(); c.stroke();
    for(const g of [-1,1]){ c.fillStyle='#fff'; c.strokeStyle='#343a40'; c.lineWidth=4; c.beginPath(); c.ellipse(XT+g*36,YB-22,24,29,0,0,7); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(XT+g*36,YB-17,11,0,7); c.fill(); c.fillStyle='rgba(255,120,120,.55)'; c.beginPath(); c.arc(XT+g*66,YB+26,15,0,7); c.fill(); }
    c.strokeStyle='#212529'; c.lineWidth=7; c.beginPath(); c.arc(XT,YB+20,38,.25,Math.PI-.25); c.stroke(); }
  const doigtRG=(c,x,y,s=1)=>mainToucheGS(c,x,y,s,{manche:'#1c7ed6'});
  const bouleSvg=k=>`<svg width="96" height="92" viewBox="0 0 96 92" style="vertical-align:middle"><circle cx="48" cy="46" r="40" fill="${COUL[k]}" stroke="#343a40" stroke-width="5"/><ellipse cx="34" cy="30" rx="10" ry="7" fill="#fff" opacity=".5"/></svg>`;
  function lapinRG(c,x,yBas,s,z=1){ if(z<=0) return; c.save(); c.translate(x,yBas); c.scale(s*Math.min(1.12,z),s*Math.min(1.12,z)); c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=4; const A=f=>{ c.beginPath(); f(); c.fill(); c.stroke(); }; for(const d of [-18,18]) A(()=>c.ellipse(d,-186,12,38,d*.006,0,7)); for(const d of [-26,26]) A(()=>c.ellipse(d,-12,20,14,0,0,7)); for(const d of [-1,1]) A(()=>c.ellipse(d*42,-62,14,24,d*-.5,0,7)); A(()=>c.ellipse(0,-52,40,46,0,0,7)); A(()=>c.arc(0,-128,42,0,7)); c.fillStyle='#212529'; c.beginPath(); c.arc(-15,-134,5,0,7); c.fill(); c.beginPath(); c.arc(15,-134,5,0,7); c.fill(); c.beginPath(); c.arc(0,-120,6,0,7); c.fill(); c.beginPath(); c.arc(0,-114,10,.3,2.8); c.stroke(); c.restore(); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ c.fillStyle='#fff4e6'; c.fillRect(-200,-200,1456,1120); c.fillStyle='#ffe8cc'; for(let x=-40;x<1100;x+=120) c.fillRect(x,0,60,680); c.fillStyle='#b08968'; c.fillRect(-200,670,1456,300);
      for(let i=0;i<5;i++){ const x=170+i*170, y=670-(i+1)*92; c.fillStyle='#d4a373'; c.strokeStyle='#7c4a1e'; c.lineWidth=5; c.beginPath(); c.rect(x,y,1000,92); c.fill(); c.stroke(); c.fillStyle='#e9c9a0'; c.beginPath(); c.rect(x-10,y,1010,18); c.fill(); c.stroke(); }
      lapinRG(c,170+2*170+82,670-3*92+2,.95,zoom(T,tDoudou,.4)); if(T>=tQuelle) demandeCT(c,250,220,90,zoom(T,tQuelle,.4)); tab.maj(); return; }
    feuilleRG(c); const enR=T>=r, n=enR?nbDitGS(T,P):0;
    if(!enR){ const t0=T<q&&T>=tBoules?Math.floor((T-tBoules)/.3):-1; chenilleRG(c,T,i=>i===t0?.9:0,{lueurT:T>=tTeteQ&&T<tTeteQ+1.8?.9:0,gigote:T<q&&T<tBoules}); if(T>=tTeteQ&&T<tQuat-.8) doigtRG(c,XT,YB-112); if(T>=tBouleQ) demandeCT(c,600,180,84,zoom(T,tBouleQ,.4)); tab.maj(); return; }
    const lum=i=>T>=tOr-.2?(i===4?1:i===3?.4:0):T>=tBleu2-.2?(i===2?1:i===3?.4:0):i===n-1?1:i<n?.25:0;
    chenilleRG(c,T,lum,{zoomK:3,z:T>=tVio&&T<tSi?1.16:1,lueurT:T>=tTete&&T<tOr-.2?.8:0,gigote:T>=tVio+.6&&T<tSi});
    if(n&&T<tSi-.2){ const u=n<4?douxE(entreE(T,P[n]-.4,P[n])):0; doigtRG(c,XB(n-1+u),YB-52); } else if(T>=tTete&&T<tOr-.3){ croixE(c,XT,YB,120,entreE(T,tTete+.1,tTete+.7)); } else if(T>=tOr-.2) doigtRG(c,XB(4),YB-52);
    tab.maj(); }

  const laQuestion=question({qc:'01-question',rc:'01b-reponse',bonne:0,finR:com,phrase:phraseCT(`🐛 4 …${NBSP}?`,[mq('couleur'),tQuat,tBouleQ]),pause:phraseCT('👉',[mq('doigt')]),
    choix:[[bouleSvg('violette'),mq('violette')],[bouleSvg('bleue'),mq('bleue')],[bouleSvg('orange'),mq('orange')]],reponse:phraseCT('4 → 🟣',[P[3],tVio,tVio])});
  const miniD=`<svg width="330" height="300" viewBox="0 0 330 300"><rect width="330" height="300" rx="24" fill="#d3f9d8"/><path d="M10 226 Q160 180 320 226 Q160 320 10 226 Z" fill="#51cf66" stroke="#2b8a3e" stroke-width="5"/>${['rose','bleue','rouge','jaune'].map((k,i)=>`<circle cx="${286-i*46}" cy="178" r="30" fill="${COUL[k]}" stroke="#343a40" stroke-width="4"/>`).join('')}<circle cx="84" cy="160" r="52" fill="#a9e34b" stroke="#2b8a3e" stroke-width="5"/><circle cx="66" cy="150" r="9" fill="#212529"/><circle cx="102" cy="150" r="9" fill="#212529"/><path d="M62 174 Q84 198 106 174" fill="none" stroke="#212529" stroke-width="5"/><path d="M66 112 L52 80 M102 112 L116 80" stroke="#2b8a3e" stroke-width="5"/><circle cx="52" cy="78" r="8" fill="#e8590c"/><circle cx="116" cy="78" r="8" fill="#e8590c"/></svg>`;
  poserMiniature(outils,q-.3,`Quelle${NBSP}couleur${NBSP}?`,miniD);
  return { clips,FIN,titre:'Les couleurs de la chenille',ceinture:1,finTitre,groupes:[],finClip:'03-abonne',cuts:[finTitre,q,r,com,f],question:laQuestion,
    jouer:jouerShortCT(tab,dessiner,{acc,finTitre,q,r,com,f,tFier:tVio,tEcrivez}) };
};
