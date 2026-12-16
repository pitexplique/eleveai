/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 14 : « Les moutons du pré » (notion « Composer les nombres »,
   micro gs_compo_composer), 16/12/2026. Voix (« Go, lance » du 16/12) : manim/voix/margo-gs-composer-short.json.
   Quatre moutons blancs et trois moutons noirs : combien en tout ? A 7, B 4, C 8 → A. Parents : trois pâtes et trois boutons.
   Ceinture blanche. Compte à rebours 10 s. Rien à lire sauf les chiffres.
   ============================================================ */
FILMS['composer']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':9.01,'01-question':16.575,'01b-reponse':24.66,'02-commentaire':10.53,'03-abonne':6.1};
  const K=kitCT(outils,DUR,{'00-accroche':1.2,'01-question':10.4,'01b-reponse':2.2,'02-commentaire':1.6},false);
  const {clips,FIN,tab,m,question}=K, [acc,q,r,com,f]=K.t;
  const m0=m('00-accroche'), tPre=m0('pré'), tBl0=m0('blancs'), tNo0=m0('noirs'), tEns=m0('mettent');
  const mq=m('01-question'), tQ4=mq('Quatre'), tQ3=mq('trois'), tComb=mq('Combien');
  const mr=m('01b-reponse'), D=[mr('Un'),mr('deux'),mr('trois'),mr('quatre'),mr('cinq'),mr('six'),mr('sept')], E=[D[0]-.3,...[1,2,3,4,5,6].map(k=>mr('encore',k))], F=[mr('Quatre',2),mr('trois',2),mr('sept',2)], tSeuls=mr('Quatre',3);
  const mc=m('02-commentaire'), tPates=mc('trois'), tBout=mc('trois',2), tComC=mc('combien'), tEcrivez=mc('Écrivez');
  const finTitre=tPre-.3;

  /* ---------- dessins locaux (suffixe MO) ---------- */
  function preMO(c){ c.fillStyle='#d0ebff'; c.fillRect(-200,-200,1456,1120); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(930,150,52,0,7); c.fill();
    c.fillStyle='#b2f2bb'; c.beginPath(); c.ellipse(200,420,520,190,0,0,7); c.fill(); c.fillStyle='#8ce99a'; c.beginPath(); c.ellipse(900,450,560,180,0,0,7); c.fill(); c.fillStyle='#69db7c'; c.fillRect(-200,390,1456,700);
    c.strokeStyle='#2f9e44'; c.lineWidth=4; for(let k=0;k<36;k++){ const x=(k*173)%1060,y=420+(k*67)%290; c.beginPath(); c.moveTo(x-7,y-12); c.lineTo(x,y); c.lineTo(x+7,y-12); c.stroke(); }
    c.fillStyle='#b5834f'; c.strokeStyle='#7c4a1e'; c.lineWidth=3; for(let x=20;x<1060;x+=124){ c.beginPath(); c.roundRect(x,292,18,104,5); c.fill(); c.stroke(); } for(const y of [312,352]){ c.beginPath(); c.roundRect(-20,y,1100,14,4); c.fill(); c.stroke(); } }
  /* un mouton : (x, yBas) = les pattes ; hauteur ≈ 130 s */
  function moutonMO(c,x,yBas,s,noir,{l=0,dir=1,T=0,k=0}={}){ c.save(); c.translate(x,yBas); haloCT(c,0,-66*s,104*s,84*s,l); c.scale(dir*s,s); const laine=noir?'#495057':'#fff', bord=noir?'#212529':'#adb5bd', peau=noir?'#212529':'#5c4a3d';
    c.fillStyle=peau; for(const dx of [-38,-16,16,36]) c.fillRect(dx-5,-34,10,34);
    c.fillStyle=laine; c.strokeStyle=bord; c.lineWidth=5; for(const [a,b,d] of [[-50,-62,24],[-30,-86,26],[4,-94,28],[36,-82,25],[52,-58,22],[30,-40,24],[-4,-36,26],[-36,-40,24]]){ c.beginPath(); c.arc(a,b,d,0,7); c.fill(); c.stroke(); } c.beginPath(); c.ellipse(0,-64,54,34,0,0,7); c.fill();
    const h=Math.sin(T*1.6+k)*3; c.save(); c.translate(66,-84+h); c.fillStyle=noir?'#343a40':'#f1d9c0'; c.strokeStyle=bord; c.lineWidth=3; c.beginPath(); c.ellipse(-20,-8,15,7,.5,0,7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(0,0,19,25,-.25,0,7); c.fill(); c.stroke(); c.fillStyle=laine; c.beginPath(); c.arc(-6,-22,14,0,7); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.arc(5,-4,5.5,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(6,-4,3,0,7); c.fill(); c.strokeStyle=noir?'#ced4da':'#7a4a2a'; c.lineWidth=2.5; c.beginPath(); c.arc(7,8,6,.3,2.2); c.stroke(); c.restore(); c.restore(); }
  /* séparés : les blancs d'un côté, les noirs de l'autre ; ensemble : un seul troupeau */
  const SEP=[[122,474],[366,474],[122,700],[366,700],[812,474],[682,700],[928,700]], ENS=[[253,474],[515,474],[122,700],[384,700],[777,474],[646,700],[908,700]];
  const placeMO=(i,u)=>[SEP[i][0]+(ENS[i][0]-SEP[i][0])*u,SEP[i][1]+(ENS[i][1]-SEP[i][1])*u];
  function troupeauMO(c,T,u,lum,s=1.4){ const P=SEP.map((_,i)=>[...placeMO(i,u),i]).sort((a,b)=>a[1]-b[1]||a[0]-b[0]); for(const [x,y,i] of P) moutonMO(c,x,y,s,i>3,{l:lum(i),dir:u<=.5&&i>3?-1:1,T,k:i}); }
  function pateMO(c,x,y,s){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='#ffe066'; c.strokeStyle='#c98a2b'; c.lineWidth=4; c.beginPath(); c.moveTo(-50,-32); c.lineTo(0,-10); c.lineTo(50,-32); c.lineTo(42,0); c.lineTo(50,32); c.lineTo(0,10); c.lineTo(-50,32); c.lineTo(-42,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-9,-8); c.lineTo(-9,8); c.moveTo(9,-8); c.lineTo(9,8); c.stroke(); c.restore(); }
  function boutonMO(c,x,y,r,coul){ c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=4; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke(); c.beginPath(); c.arc(x,y,r*.74,0,7); c.stroke(); c.fillStyle='#fff'; for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]]){ c.beginPath(); c.arc(x+a*r*.24,y+b*r*.24,r*.13,0,7); c.fill(); c.stroke(); } }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ tableCT(c,330); [[124,436],[230,602],[342,436]].forEach(([x,y],i)=>{ const t=tPates+i*.15; if(T>=t) pateMO(c,x,y,2.05*Math.min(1.04,zoom(T,t,.4))); });
      [[704,436],[808,602],[912,436]].forEach(([x,y],i)=>{ const t=tBout+i*.15; if(T>=t) boutonMO(c,x,y,82*Math.min(1.04,zoom(T,t,.4)),['#4dabf7','#51cf66','#ff8787'][i]); });
      if(T>=tComC) demandeCT(c,528,164,108,zoom(T,tComC,.4)); tab.maj(); return; }
    preMO(c);
    if(T<q){ const u=douxE(entreE(T,tEns-.2,tEns+1)); troupeauMO(c,T,u,i=>T>=tEns?0:i<4?(T>=tBl0-.4&&T<tNo0-.4?.8:0):(T>=tNo0-.4?.8:0)); tab.maj(); return; }
    if(T<r){ troupeauMO(c,T,0,i=>T>=tComb?0:i<4?(T>=tQ4&&T<tQ3-.1?.8:0):(T>=tQ3?.8:0)); if(T>=tComb) demandeCT(c,528,132,100,zoom(T,tComb,.4)); tab.maj(); return; }
    const n=nbDitGS(T,D), u=douxE(entreE(T,r+.2,r+1.4));
    troupeauMO(c,T,u,i=>T>=tSeuls?(i<4?.8:0):T>=F[2]?.5:T>=F[1]?(i>3?.9:0):T>=F[0]?(i<4?.9:0):i===n-1?.95:i<n?.22:0);
    const k=E.filter(t=>T>=t).length-1; if(k>=0&&T<D[6]+.5){ const [x,y]=placeMO(k,u); mainToucheGS(c,x-8,y-146,1.1,{manche:'#1c7ed6'}); }
    if(n) bulleNbGS(c,930,136,n,{r:100,z:zoom(T,T>=F[2]?F[2]:D[n-1],.4),lueur:n===7&&T<tSeuls?1:0});
    tab.maj(); }

  const laQuestion=question({qc:'01-question',rc:'01b-reponse',bonne:0,finR:com,phrase:phraseCT(`🐑 …${NBSP}?`,[tComb,tComb+.6]),pause:phraseCT('✋',[mq('Montre-le')]),
    choix:[[mainsSvgGS(7),mq('sept')],[mainsSvgGS(4),mq('quatre',2)],[mainsSvgGS(8),mq('huit')]],reponse:phraseCT(`🐑${NBSP}${NBSP}7`,[D[6]])});
  const mini1=(x,y,n)=>{ const L=n?'#495057':'#fff', B=n?'#212529':'#adb5bd'; return `<g transform="translate(${x} ${y}) scale(${n?-1.3:1.3} 1.3)"><path d="M-38 -34 V0 M-16 -34 V0 M16 -34 V0 M36 -34 V0" stroke="${n?'#212529':'#5c4a3d'}" stroke-width="10"/><g fill="${L}" stroke="${B}" stroke-width="5">${[[-50,-62,24],[-30,-86,26],[4,-94,28],[36,-82,25],[52,-58,22],[30,-40,24],[-4,-36,26],[-36,-40,24]].map(([a,b,d])=>`<circle cx="${a}" cy="${b}" r="${d}"/>`).join('')}</g><ellipse cy="-64" rx="54" ry="34" fill="${L}"/><g transform="translate(66 -84)"><g fill="${n?'#343a40':'#f1d9c0'}" stroke="${B}" stroke-width="3"><ellipse rx="15" ry="7" transform="translate(-20 -8) rotate(28)"/><ellipse rx="19" ry="25" transform="rotate(-14)"/></g><circle cx="-6" cy="-22" r="14" fill="${L}" stroke="${B}" stroke-width="3"/><circle cx="5" cy="-4" r="5.5" fill="#fff"/><circle cx="6" cy="-4" r="3" fill="#212529"/><path d="M12.7 9.8 Q9.6 15.4 3.5 12.9" stroke="${n?'#ced4da':'#7a4a2a'}" stroke-width="2.8" fill="none" stroke-linecap="round"/></g></g>`; };
  const miniD=`<svg width="1000" height="536" viewBox="0 0 1000 536"><rect width="1000" height="536" rx="40" fill="#d0ebff"/><path d="M0 170 Q500 50 1000 170 V496 A40 40 0 0 1 960 536 H40 A40 40 0 0 1 0 496 Z" fill="#69db7c"/>${[[116,240,0],[340,240,0],[116,484,0],[340,484,0],[770,240,1],[658,484,1],[882,484,1]].map(a=>mini1(...a)).join('')}</svg>`;
  miniShortGS(outils,q-.3,`Combien de moutons en tout${NBSP}?`,miniD);
  return { clips,FIN,titre:'Les moutons du pré',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',cuts:[finTitre,q,r,com,f],question:laQuestion,
    jouer:jouerShortCT(tab,dessiner,{acc,finTitre,q,r,com,f,tFier:D[6],tEcrivez}) };
};
