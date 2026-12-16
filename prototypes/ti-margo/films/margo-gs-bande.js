/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 22 : « Les pierres de la rivière » (notion « Le rang », micro gs_rang_bande), 16/12/2026.
   Voix (« Go, lance » du 16/12) : manim/voix/margo-gs-bande-short.json. Huit pierres numérotées ; une vague a effacé le 6 (jamais montré avant la réponse).
   Le nombre effacé ? A 5, B 7, C 6 → C. Parents : dix papiers de 1 à 10, un est retourné.
   Ceinture blanche. Compte à rebours 10 s. Exception voulue : les chiffres des pierres restent affichés.
   ============================================================ */
FILMS['bande']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':9.37,'01-question':16.35,'01b-reponse':11.34,'02-commentaire':11.505,'03-abonne':6.1};
  const K=kitCT(outils,DUR,{'00-accroche':1.2,'01-question':10.4,'01b-reponse':2.2,'02-commentaire':1.6},false);
  const {clips,FIN,tab,m,question}=K, [acc,q,r,com,f]=K.t;
  const m0=m('00-accroche'), tTrav=m0('traverser'), tCraie=m0('craie'), tVague=m0('vague'), tEff=m0('effacé');
  const mq=m('01-question'), DQ=['un','deux','trois','quatre','cinq'].map(w=>mq(w)), tNombre=mq('nombre'), tMouil=mq('mouillée');
  const mr=m('01b-reponse'), t5=mr('cinq'), t6=mr('six'), tRee=mr('réécris'), DR=[mr('six',2),mr('sept'),mr('huit')], tTra=mr('traversé');
  const mc=m('02-commentaire'), tDix=mc('dix'), tRet=mc('retournez-en'), tQuel=mc('quel'), tEcrivez=mc('Écrivez');
  const finTitre=tTrav-.2;

  /* ---------- dessins locaux (suffixe BA) ---------- */
  const XP=i=>100+i*122, YP=520, RP=54;
  function riviereBA(c,T){ c.fillStyle='#d3f9d8'; c.fillRect(-200,-200,1456,1120); c.fillStyle='#8ce99a'; c.fillRect(-200,250,1456,80); c.fillStyle='#69db7c'; for(const [x,r] of [[60,60],[230,44],[480,70],[760,50],[980,66]]){ c.beginPath(); c.arc(x,262,r,Math.PI,0); c.fill(); } for(const [x,y,k] of [[160,290,'#f783ac'],[360,302,'#ffd43b'],[640,288,'#fff'],[880,300,'#f783ac']]){ c.fillStyle=k; for(let p=0;p<5;p++){ const a=p*1.2566; c.beginPath(); c.arc(x+Math.cos(a)*10,y+Math.sin(a)*10,8,0,7); c.fill(); } c.fillStyle='#f59f00'; c.beginPath(); c.arc(x,y,6,0,7); c.fill(); }
    c.fillStyle='#4dabf7'; c.fillRect(-200,330,1456,700); c.strokeStyle='rgba(255,255,255,.6)'; c.lineWidth=6; c.lineCap='round'; for(let k=0;k<13;k++){ const x=((k*173+T*38)%1220)-80, y=366+(k*67)%330; if(Math.abs(y-YP)<76) continue; c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+28,y-14,x+56,y); c.quadraticCurveTo(x+84,y+14,x+112,y); c.stroke(); } c.lineCap='butt'; }
  function pierreBA(c,i,n,{lueur=0,mouille=0,trace=1,coul='#fff'}={}){ const x=XP(i); haloCT(c,x,YP,RP*1.35,RP*1.15,lueur); c.fillStyle='rgba(24,100,171,.45)'; c.beginPath(); c.ellipse(x+2,YP+18,RP*1.1,RP*.78,0,0,7); c.fill(); c.fillStyle=mouille?'#495057':'#868e96'; c.strokeStyle='#343a40'; c.lineWidth=5; c.beginPath(); c.ellipse(x,YP,RP*1.02,RP*.84,0,0,7); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.18)'; c.beginPath(); c.ellipse(x-16,YP-24,24,9,-.3,0,7); c.fill();
    if(mouille){ c.fillStyle='#a5d8ff'; for(const [a,b] of [[-26,6],[4,22],[26,-6]]){ c.beginPath(); c.moveTo(x+a,YP+b-12); c.quadraticCurveTo(x+a+9,YP+b+2,x+a,YP+b+5); c.quadraticCurveTo(x+a-9,YP+b+2,x+a,YP+b-12); c.fill(); } }
    if(n&&trace>0){ c.save(); c.beginPath(); c.rect(x-60,YP-60,120*Math.min(1,trace),120); c.clip(); c.fillStyle=coul; c.font='900 68px "Segoe UI"'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(String(n),x,YP+2); c.restore(); } }
  function piedsBA(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; const V='#74b816', B='#2b5a0a'; /* un petit Ti Margo entier ; (x, y) = le bas de ses pieds */
    c.lineCap='round'; for(const [l,k] of [[17,B],[10,V]]){ c.strokeStyle=k; c.lineWidth=l; c.beginPath(); c.moveTo(-18,-42); c.bezierCurveTo(-46,-22,-72,-40,-64,-62); c.bezierCurveTo(-58,-76,-42,-68,-48,-56); c.stroke(); }
    c.fillStyle=V; c.strokeStyle=B; c.lineWidth=3.5; for(const g of [-1,1]){ c.beginPath(); c.roundRect(g*14-7,-40,14,34,6); c.fill(); c.stroke(); c.beginPath(); c.ellipse(g*16+2,-6,17,7,0,0,7); c.fill(); c.stroke(); }
    for(const g of [-1,1]) for(const [l,k] of [[14,B],[8,V]]){ c.strokeStyle=k; c.lineWidth=l; c.beginPath(); c.moveTo(g*20,-76); c.lineTo(g*36,-60); c.stroke(); }
    c.strokeStyle=B; c.lineWidth=3.5; c.beginPath(); c.ellipse(0,-60,25,34,0,0,7); c.fill(); c.stroke(); c.fillStyle='#ffe066'; c.beginPath(); c.ellipse(0,-56,14,25,0,0,7); c.fill();
    c.fillStyle=V; c.beginPath(); c.ellipse(0,-112,38,27,0,0,7); c.fill(); c.stroke(); for(const g of [-1,1]){ c.fillStyle=V; c.beginPath(); c.arc(g*20,-134,16,0,7); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.arc(g*20,-134,11,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(g*20+3,-132,5.5,0,7); c.fill(); }
    c.strokeStyle='#5c1a0a'; c.lineWidth=4; c.beginPath(); c.arc(0,-114,17,.35,Math.PI-.35); c.stroke(); c.restore(); }
  function vagueBA(c,u){ if(u<=0||u>=1) return; const x=XP(5), h=170*Math.sin(Math.PI*u); c.fillStyle='rgba(116,192,252,.97)'; c.strokeStyle='#1971c2'; c.lineWidth=6; c.beginPath(); c.moveTo(x-78,YP+66); c.quadraticCurveTo(x-72,YP-h*.5,x+6,YP+30-h); c.quadraticCurveTo(x+70,YP+20-h,x+64,YP+54-h*.66); c.quadraticCurveTo(x+34,YP+20-h*.7,x+42,YP); c.quadraticCurveTo(x+52,YP+44,x+82,YP+66); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#fff'; for(const [a,b,k] of [[-2,24,13],[26,18,15],[54,34,12]]){ c.beginPath(); c.arc(x+a,YP+b-h,k,0,7); c.fill(); } }
  function craieBA(c,x,y){ c.save(); c.translate(x,y); c.rotate(-.5); c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.roundRect(-8,-60,16,60,5); c.fill(); c.stroke(); c.restore(); mainToucheGS(c,x+26,y-44,.7,{manche:'#1c7ed6'}); }
  const pierreSvg=n=>nbSvgCT('<ellipse cx="60" cy="46" rx="54" ry="40" fill="#868e96" stroke="#343a40" stroke-width="5"/>',n,60,67,120,92,'#fff',58);
  const sautBA=(T,D,i0)=>{ const n=nbDitGS(T,D), a=n?i0+n-1:i0-1; if(n>=D.length) return [XP(a),YP-40]; const u=entreE(T,D[n]-.34,D[n]), xa=a<0?XP(0)-230:XP(a); return [xa+(XP(a+1)-xa)*u,YP-40-Math.sin(Math.PI*u)*62]; };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ tableCT(c,340); const X=i=>70+i*102, u=entreE(T,tRet,tRet+.6); for(let i=0;i<10;i++){ const t=tDix+i*.12, z=zoom(T,t,.35); if(z<=0) continue; const cache=i===3, k=cache?Math.abs(Math.cos(Math.PI*u)):1, dos=cache&&u>.5; c.save(); c.translate(X(i),510); c.scale(Math.max(.04,k)*Math.min(1.1,z),Math.min(1.1,z)); c.fillStyle=dos?'#ffc9c9':'#fff'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(-46,-62,92,124,8); c.fill(); c.stroke(); if(!dos){ c.fillStyle='#1c7ed6'; c.font=`900 ${i===9?58:72}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(String(i+1),0,4); } c.restore(); }
      if(T>=tRet-.5&&T<tQuel-.2) mainToucheGS(c,X(3)+14,470,1.05,{manche:'#e64980'}); if(T>=tQuel) demandeCT(c,X(3),330,66,zoom(T,tQuel,.4)); tab.maj(); return; }
    riviereBA(c,T); const enR=T>=r;
    if(!enR){ const n=nbDitGS(T,DQ), vu=entreE(T,tVague-.5,tEff+1.1); for(let i=0;i<8;i++) pierreBA(c,i,i===5?'':T>=tCraie-.5+i*.12||T>=q?i+1:'',{mouille:i===5&&T>=tEff,lueur:T<q?0:i===n-1&&T<tNombre?1:i===5&&T>=tMouil-.2&&T<tMouil+2?.8:0});
      if(T<q){ if(T>=tCraie-.5&&T<tVague-.5){ const k=Math.min(7,(T-tCraie+.5)/.12); craieBA(c,XP(Math.floor(k))+18,YP-6); } /* l'écume cache la sixième pierre avant la vague */ if(T<tVague-.1) vagueBA(c,.3+.04*Math.sin(T*4)); else vagueBA(c,.3+.7*vu); }
      else { const [x,y]=T<DQ[0]-.4?[-130,YP-40]:sautBA(T,DQ,0); piedsBA(c,x,y,1); if(T>=tNombre) demandeCT(c,XP(5),YP-160,62,zoom(T,tNombre,.4)); }
      tab.maj(); return; }
    const n=nbDitGS(T,DR), tr=entreE(T,tRee,tRee+.7); for(let i=0;i<8;i++) pierreBA(c,i,i===5?(T>=tRee?6:''):i+1,{mouille:i===5&&T<tRee,trace:i===5?tr:1,lueur:i===4&&T>=t5-.1&&T<t6?1:i===5&&T>=t6-.1&&n<2?1:i===n+4&&n>1?1:0});
    if(T>=t5+.2&&T<tRee-.1) flecheCT(c,XP(4),XP(5),YP-74,entreE(T,t5+.2,t6-.1)); if(T>=t6&&T<DR[0]-.5) bulleNbGS(c,XP(5),YP-268,6,{r:72,z:zoom(T,t6,.4),lueur:1}); if(T>=tRee-.1&&T<tRee+.9) craieBA(c,XP(5)-16+32*tr,YP+4);
    { const fini=entreE(T,tTra-.3,tTra+.1), [x,y]=T<DR[0]-.4?[XP(4),YP-40]:sautBA(T,DR,5); piedsBA(c,x+(1030-x)*fini*(T>=tTra-.3?1:0),y-Math.sin(Math.PI*fini)*60-(fini>=1?180:180*fini),1); }
    tab.maj(); }

  const laQuestion=question({qc:'01-question',rc:'01b-reponse',bonne:2,finR:com,phrase:phraseCT(`5 ➜ …${NBSP}?`,[DQ[4],DQ[4]+.4,tNombre]),pause:phraseCT('📣',[mq('Dis-le')]),
    choix:[[pierreSvg(5),mq('cinq',2)],[pierreSvg(7),mq('sept')],[pierreSvg(6),mq('six')]],reponse:phraseCT('5 → 6',[t5,t6,t6])});
  const miniD=`<svg width="330" height="300" viewBox="0 0 330 300"><rect width="330" height="300" rx="24" fill="#4dabf7"/><path d="M0 24 Q0 0 24 0 H306 Q330 0 330 24 V90 H0 Z" fill="#8ce99a"/>${[[60,190,1],[165,190,2],[270,190,'']].map(([x,y,n])=>`<ellipse cx="${x}" cy="${y+12}" rx="54" ry="42" fill="#1864ab" opacity=".4"/><ellipse cx="${x}" cy="${y}" rx="48" ry="40" fill="${n?'#868e96':'#495057'}" stroke="#343a40" stroke-width="5"/><text x="${x}" y="${y+20}" font-family="Segoe UI" font-weight="900" font-size="58" fill="#fff" text-anchor="middle">${n}</text>`).join('')}<path d="M262 176 q12 18 0 22 q-12 -4 0 -22 M284 188 q10 16 0 18 q-10 -3 0 -18" fill="#a5d8ff"/></svg>`;
  poserMiniature(outils,q-.3,`Quel nombre manque${NBSP}?`,miniD);
  return { clips,FIN,titre:'Les pierres de la rivière',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',cuts:[finTitre,q,r,com,f],question:laQuestion,
    jouer:jouerShortCT(tab,dessiner,{acc,finTitre,q,r,com,f,tFier:t6,tEcrivez}) };
};
