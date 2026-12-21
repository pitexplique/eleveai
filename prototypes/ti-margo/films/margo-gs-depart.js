/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 31 : « Les bonds du kangourou » (notion « Partager et grouper », micro gs_pb_depart), 20/12/2026.
   Voix (validées le 16/12) : manim/voix/margo-gs-depart-short.json. Dix rochers plats numérotés (exception voulue), en deux rangées de cinq.
   Il a fait trois bonds en avant, il est sur le rocher 10 : d'où est-il parti ? A 7, B 10, C 8 → A. Le rocher d'arrivée n'est jamais compté.
   Parents : une piste de 1 à 10, on avance de deux et on s'arrête sur 6. Ceinture jaune. Compte à rebours 10 s. Rien à lire sauf les chiffres.
   ============================================================ */
FILMS['depart']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':10.995,'01-question':22.06,'01b-reponse':20.455,'02-commentaire':14.935,'03-abonne':6.1};
  const K=kitCT(outils,DUR,{'00-accroche':1.2,'01-question':10.4,'01b-reponse':2.2,'02-commentaire':1.6},false);
  const {clips,FIN,tab,m,question}=K, [acc,q,r,com,f]=K.t;
  const m0=m('00-accroche'), tKang=m0('kangourou'), tBonds0=m0('bonds'), tBoing=m0('Boing'), tSaute=m0('saute'), tPoche=m0('poche');
  const mq=m('01-question'), tTroisQ=mq('trois'), tDixQ=mq('dix'), tDeQ=mq('De');
  const mr=m('01b-reponse'), tPars=mr('pars'), tDixR=mr('dix'), J=[mr('neuf'),mr('huit'),mr('sept')], tParti=mr('parti'), tDix2=mr('dix',2), tHuit2=mr('huit',2), tCompte=mr('compté');
  const mc=m('02-commentaire'), tPiste=mc('piste'), tDeux=mc('deux'), tSix=mc('six'), tDem=mc('Demandez-lui'), tEcrivez=mc('Écrivez');
  const finTitre=tKang-.3;

  /* ---------- dessins locaux (suffixe KG) ---------- */
  const X=n=>118+((n-1)%5)*205, YN=n=>n<6?296:636, ORA='#e8590c', CLAIR='#fff3bf'; /* CLAIR : les bonds à l'envers, bien visibles sur la terre orange */
  function plaineKG(c){ const g=c.createLinearGradient(0,0,0,720); g.addColorStop(0,'#ffe8cc'); g.addColorStop(.32,'#ffd8a8'); c.fillStyle=g; c.fillRect(-200,-200,1456,1120);
    c.fillStyle='#e8590c'; c.beginPath(); c.moveTo(-200,190); c.quadraticCurveTo(300,140,620,180); c.quadraticCurveTo(900,210,1256,160); c.lineTo(1256,900); c.lineTo(-200,900); c.closePath(); c.fill();
    c.fillStyle='#d9480f'; c.fillRect(-200,250,1456,800); c.fillStyle='#c2410c'; for(const [x,y] of [[40,470],[520,450],[980,480],[260,720],[760,712]]){ c.beginPath(); c.ellipse(x,y,26,8,0,0,7); c.fill(); }
    c.strokeStyle='#5c940d'; c.lineWidth=5; for(const x of [20,470,1030]){ for(const a of [-.5,0,.5]){ c.beginPath(); c.moveTo(x,250); c.lineTo(x+Math.sin(a)*30,214); c.stroke(); } } }
  /* relecture 7 : la bulle ne grossit plus que de 8 % (son halo ne sort pas du cadre) ; la lueur suit le contour de l'objet (e = son épaisseur), jamais celle du voisin */
  const zoomKG=(T,t,k)=>Math.min(1.08,zoom(T,t,k));
  const contourKG=(c,l,e,trace)=>{ if(l<=0) return; c.save(); c.setLineDash([]); c.lineJoin='round'; c.fillStyle=c.strokeStyle=`hsl(48 100% ${Math.round(80-18*Math.min(1,l))}%)`; c.lineWidth=2*e; c.beginPath(); trace(); c.stroke(); c.fill(); c.restore(); };
  /* un rocher plat, son numéro à la craie */
  function rocherKG(c,n,l=0){ const x=X(n), y=YN(n); contourKG(c,l*1.4,10,()=>{ c.ellipse(x,y+7,82,38,0,0,7); }); c.fillStyle='#868e96'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.ellipse(x,y+14,80,32,0,0,7); c.fill(); c.stroke();
    c.fillStyle=l>.6?'#fff3bf':'#e9ecef'; c.beginPath(); c.ellipse(x,y,78,28,0,0,7); c.fill(); c.stroke();
    c.fillStyle=l>.6?'#c2255c':'#212529'; c.font=`900 ${n>9?46:54}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(String(n),x,y+3); }
  /* le kangourou de profil, tourné vers l'avant (la droite) ; (x, y) = sous ses pieds ; vol = en plein bond ; salut = il fait signe */
  function kangourouKG(c,x,y,s,{vol=0,salut=0,T=0}={}){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.lineCap='round'; const P='#c8793c', V='#f3d2a8', B='#5c3317';
    c.fillStyle=P; c.strokeStyle=B; c.lineWidth=4;
    c.beginPath(); c.moveTo(-30,-40); c.quadraticCurveTo(-90,-20,-130,vol?-30:0); c.quadraticCurveTo(-90,-6,-20,-20); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-6,-10); c.lineTo(vol?-40:40,vol?-4:0); c.lineTo(vol?-36:44,vol?8:-12); c.lineTo(10,-26); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.ellipse(-2,-46,36,30,0,0,7); c.fill(); c.stroke();
    c.save(); c.translate(6,-108); c.rotate(vol?.5:.28); c.beginPath(); c.ellipse(0,0,40,66,0,0,7); c.fill(); c.stroke(); c.fillStyle=V; c.beginPath(); c.ellipse(16,10,22,46,0,0,7); c.fill();
    c.fillStyle=P; c.beginPath(); c.moveTo(4,22); c.quadraticCurveTo(22,40,40,22); c.stroke(); c.fillStyle='#e0a370'; c.beginPath(); c.arc(24,12,13,0,7); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(29,9,2.8,0,7); c.fill(); c.restore();
    const bras=salut?[[30,-130],[96,-150+Math.sin(T*10)*8]]:[[30,-130],[58,-104]];
    c.save(); c.translate(42,-176); c.fillStyle=P; c.strokeStyle=B; c.lineWidth=4;
    for(const [a,d] of [[-.5,-6],[-.25,8]]){ c.save(); c.translate(d,-20); c.rotate(a); c.beginPath(); c.ellipse(0,-30,11,30,0,0,7); c.fill(); c.stroke(); c.fillStyle='#ffc9c9'; c.beginPath(); c.ellipse(0,-30,5,20,0,0,7); c.fill(); c.fillStyle=P; c.restore(); }
    c.beginPath(); c.ellipse(0,0,28,24,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(30,8,22,14,.2,0,7); c.fill(); c.stroke();
    c.fillStyle='#212529'; c.beginPath(); c.ellipse(50,4,5,4,0,0,7); c.fill(); c.beginPath(); c.arc(10,-6,5,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(11.5,-7.5,1.8,0,7); c.fill();
    c.strokeStyle=B; c.lineWidth=3; c.beginPath(); c.arc(36,14,8,.2,1.6); c.stroke(); c.restore(); c.lineCap='round'; c.strokeStyle=B; c.lineWidth=13; c.beginPath(); c.moveTo(...bras[0]); c.lineTo(...bras[1]); c.stroke(); c.strokeStyle=P; c.lineWidth=7; c.stroke(); c.restore(); }
  /* trois petits arcs en haut : le nombre de bonds ; faits = déjà comptés */
  function troisArcsKG(c,t,T,faits,l=0){ for(let k=0;k<3;k++){ const x=276+k*180; if(T<t+k*.22) continue; if(l>0) haloCT(c,x+72,86,82,50,l); flecheCT(c,x,x+144,110,k<faits?1:entreE(T,t+k*.22,t+.3+k*.22),{h:40,coul:k<faits?ORA:'#adb5bd'}); } }
  const rocherSvg=n=>nbSvgCT('<ellipse cx="62" cy="58" rx="56" ry="26" fill="#868e96" stroke="#495057" stroke-width="4"/><ellipse cx="62" cy="48" rx="54" ry="24" fill="#ced4da" stroke="#495057" stroke-width="4"/>',n,62,64,124,92,'#212529',46);

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* la piste à la craie */ c.fillStyle='#b2f2bb'; c.fillRect(-200,-200,1456,1120); c.fillStyle='#868e96'; c.fillRect(-200,232,1456,520); c.strokeStyle='#dee2e6'; c.lineWidth=8; for(const y of [232,716]){ c.beginPath(); c.moveTo(-200,y); c.lineTo(1256,y); c.stroke(); }
      for(let n=1;n<=10;n++){ const t=tPiste+(n-1)*.1; if(T<t) continue; const x=X(n), y=n<6?354:596, lu=n===6&&T>=tSix, u6=n===6?douxE(entreE(T,tSix-.9,tSix-.4)):0, xn=x-48*u6; c.strokeStyle=lu?'#ffd43b':'#fff'; c.lineWidth=lu?9:6; c.strokeRect(x-94,y-100,188,200); c.fillStyle='#fff'; c.font=`900 ${n>9?112:Math.round(128-32*u6)}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(String(n),xn,y+12); }
      if(T>=tSix-.4) enfantE(c,X(6)+44,684,.76,{k:1,bras:0,T}); if(T>=tDeux-.1) mainLeveeE(c,560,172,1.05,2,'#1c7ed6'); if(T>=tDem) demandeCT(c,880,116,84,zoomKG(T,tDem,.4)); tab.maj(); return; }
    plaineKG(c); const enR=T>=r, n=enR?nbDitGS(T,J.map(t=>t-.05)):0, fin=enR&&T>=tDix2-.1;
    const lum=k=>!enR?(T>=q&&k===10&&T>=tDixQ-.1?1:0):fin?(k===10&&T<tHuit2?1:k===8&&T>=tHuit2?1:k===7?.4:0):n===3&&k===7?1:n>0&&k===10-n?.5:k===10&&T>=tDixR-.1&&n===0?1:0;
    for(let k=1;k<=10;k++) rocherKG(c,k,lum(k));
    if(T<q){ /* il bondit d'un rocher à l'autre, de 1 à 4 */ const B=[tBonds0,tBoing,tSaute+.2,tPoche-.6], nb=nbDitGS(T,B), a=1+nb; let x=X(a), y=YN(a)-14, v=0;
      if(nb<B.length&&T>=B[nb]-.8){ const u=douxE(entreE(T,B[nb]-.8,B[nb])); x=X(a)+(X(a+1)-X(a))*u; y-=Math.sin(Math.PI*u)*40; v=u>0&&u<1?1:0; } kangourouKG(c,x+12,y,.9,{vol:v,T}); tab.maj(); return; }
    kangourouKG(c,X(10)+12,YN(10)-14,.9,{T,salut:enR&&T>=tParti&&T<tDix2});
    if(!enR&&T>=tTroisQ-.1) troisArcsKG(c,tTroisQ-.1,T,0,T<tTroisQ+2?.7:0); if(!enR&&T>=tDeQ) demandeCT(c,940,96,70,zoomKG(T,tDeQ,.4));
    if(enR){ troisArcsKG(c,-9,T,n,0); J.forEach((t,k)=>flecheCT(c,X(10-k)-30,X(9-k)+30,YN(10-k)-40,entreE(T,t-.75,t-.05),{coul:CLAIR,h:46}));
      if(T>=tCompte-.1){ /* relecture 7 : une petite pastille barrée à côté du rocher 10, elle ne cache ni le nombre ni le kangourou */ const u=douxE(entreE(T,tCompte-.1,tCompte+.3)); c.save(); c.translate(1020,577); c.scale(u,u);
        c.fillStyle='#fff'; c.strokeStyle='#e03131'; c.lineWidth=5; c.beginPath(); c.arc(0,0,27,0,7); c.fill(); c.stroke(); c.lineCap='round'; c.lineWidth=8; c.beginPath(); c.moveTo(-11,-11); c.lineTo(11,11); c.moveTo(11,-11); c.lineTo(-11,11); c.stroke(); c.restore(); } }
    tab.maj(); }

  const laQuestion=question({qc:'01-question',rc:'01b-reponse',bonne:0,finR:com,phrase:phraseCT(`🦘 10 …${NBSP}?`,[mq('kangourou'),tDixQ,tDeQ]),pause:phraseCT('👉',[mq('doigt')]),
    choix:[[rocherSvg(7),mq('sept')],[rocherSvg(10),mq('dix',2)],[rocherSvg(8),mq('huit')]],reponse:phraseCT('10 → 7',[tDixR,J[2],J[2]])});
  const rSvg=(x,y,n)=>`<g><ellipse cx="${x}" cy="${y+22}" rx="140" ry="54" fill="#868e96" stroke="#495057" stroke-width="7"/><ellipse cx="${x}" cy="${y}" rx="136" ry="48" fill="#e9ecef" stroke="#495057" stroke-width="7"/><text x="${x}" y="${y+34}" font-family="Segoe UI" font-weight="900" font-size="96" fill="#212529" text-anchor="middle">${n}</text></g>`;
  const kSvg=`<g transform="translate(740 380) scale(1.9)" stroke="#5c3317" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><path d="M-30 -40 Q-90 -20 -130 0 Q-90 -6 -20 -20 Z" fill="#c8793c"/><path d="M-6 -10 L40 0 L44 -12 L10 -26 Z" fill="#c8793c"/><ellipse cx="-2" cy="-46" rx="36" ry="30" fill="#c8793c"/><g transform="translate(6 -108) rotate(16)"><ellipse rx="40" ry="66" fill="#c8793c"/><ellipse cx="16" cy="10" rx="22" ry="46" fill="#f3d2a8" stroke="none"/><circle cx="24" cy="12" r="13" fill="#e0a370"/><circle cx="29" cy="9" r="2.8" fill="#212529" stroke="none"/></g><g transform="translate(42 -176)"><ellipse cx="-6" cy="-50" rx="11" ry="30" fill="#c8793c" transform="rotate(-28 -6 -20)"/><ellipse cx="8" cy="-50" rx="11" ry="30" fill="#c8793c" transform="rotate(-14 8 -20)"/><ellipse rx="28" ry="24" fill="#c8793c"/><ellipse cx="30" cy="8" rx="22" ry="14" fill="#c8793c" transform="rotate(11 30 8)"/><ellipse cx="50" cy="4" rx="5" ry="4" fill="#212529" stroke="none"/><circle cx="10" cy="-6" r="5" fill="#212529" stroke="none"/></g><path d="M30 -130 L58 -104" stroke-width="13"/><path d="M30 -130 L58 -104" stroke="#c8793c" stroke-width="7"/></g>`;
  const miniD=`<svg width="1000" height="540" viewBox="0 0 1000 540"><rect width="1000" height="540" rx="40" fill="#d9480f"/><rect width="1000" height="150" rx="40" fill="#ffd8a8"/><rect y="110" width="1000" height="40" fill="#ffd8a8"/>${rSvg(160,440,8)}${rSvg(460,440,9)}${rSvg(820,440,10)}${kSvg.replace('translate(740 380) scale(1.9)','translate(836 402) scale(1.25)')}<g transform="translate(230 220)"><circle r="78" fill="#fff" stroke="#c2255c" stroke-width="8"/><text y="34" font-family="Segoe UI" font-weight="900" font-size="100" fill="#c2255c" text-anchor="middle">?</text></g></svg>`;
  miniShortGS(outils,q-.3,`Boing${NBSP}!`,miniD);
  return { clips,FIN,titre:'Les bonds du kangourou',ceinture:1,finTitre,groupes:[],finClip:'03-abonne',cuts:[finTitre,q,r,com,f],question:laQuestion,
    jouer:jouerShortCT(tab,dessiner,{acc,finTitre,q,r,com,f,tFier:J[2],tEcrivez}) };
};
