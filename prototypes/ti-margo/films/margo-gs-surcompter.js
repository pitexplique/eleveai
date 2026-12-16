/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 18 : « Les fourmis rentrent à la maison » (notion « Composer les nombres »,
   micro gs_calcul_surcompter), 16/12/2026. Voix (« Go, lance » du 16/12) : manim/voix/margo-gs-surcompter-short.json.
   Cinq fourmis déjà rentrées, trois arrivent : combien ? A 8, B 5, C 7 → A. Parents : quatre raisins cachés, deux à côté.
   Ceinture jaune. Compte à rebours 10 s. Rien à lire sauf les chiffres.
   ============================================================ */
FILMS['surcompter']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':7.395,'01-question':21.4,'01b-reponse':19.75,'02-commentaire':11.145,'03-abonne':6.1};
  const K=kitCT(outils,DUR,{'00-accroche':1.2,'01-question':10.4,'01b-reponse':2.2,'02-commentaire':1.6},false);
  const {clips,FIN,tab,m,question}=K, [acc,q,r,com,f]=K.t;
  const m0=m('00-accroche'), tGoutte=m0('goutte'), tVite=m0('Vite');
  const mq=m('01-question'), t5=mq('Cinq'), tVois=mq('vois'), t3=mq('Trois'), tComb=mq('Combien'), tTete=mq('tête');
  const mr=m('01b-reponse'), t5r=mr('Cinq'), D=[mr('six'),mr('sept'),mr('huit')], tH=mr('Huit',2), tF7=mr('Sept',2), tF5=mr('cinq',2);
  const mc=m('02-commentaire'), tQu=mc('quatre'), tSous=mc('bol'), tDeux=mc('deux'), tComC=mc('Combien'), tEcrivez=mc('Écrivez');
  const finTitre=m0('goutte')-.5, GRIS='#868e96';

  /* ---------- dessins locaux (suffixe FO) ---------- */
  const SOL=620, TROU=[640,566];
  function foretFO(c){ const g=c.createLinearGradient(0,0,0,SOL); g.addColorStop(0,'#b7dcc0'); g.addColorStop(1,'#e6f4df'); c.fillStyle=g; c.fillRect(-200,-200,1456,1120); for(const [x,w] of [[-30,90],[200,60],[420,80],[960,100]]){ c.fillStyle='#9db08c'; c.fillRect(x,-200,w,SOL+200); c.fillStyle='rgba(80,100,70,.25)'; c.fillRect(x+w*.62,-200,w*.14,SOL+200); }
    c.fillStyle='#8fc98f'; c.beginPath(); c.ellipse(528,SOL+10,900,60,0,Math.PI,0); c.fill(); c.fillStyle='#b98a5a'; c.fillRect(-200,SOL,1456,400); c.fillStyle='#8a6238'; c.fillRect(-200,SOL,1456,7); c.fillStyle='#a37546'; for(let k=0;k<22;k++){ c.beginPath(); c.ellipse(-20+k*52,SOL+34+(k*37)%50,9,5,0,0,7); c.fill(); } c.strokeStyle='#4f9a4f'; c.lineWidth=5; c.lineCap='round'; for(let k=0;k<12;k++){ const x=[20,60,470,500,1010,1040][k%6]+(k>5?14:0); c.beginPath(); c.moveTo(x,SOL+4); c.quadraticCurveTo(x+(k%2?10:-10),SOL-24,x+(k%2?18:-18),SOL-40-(k*7)%18); c.stroke(); } c.lineCap='butt'; }
  function fourmiliereFO(c,l=0){ haloCT(c,790,470,262,225,l); c.fillStyle='#a8723c'; c.strokeStyle='#6b4420'; c.lineWidth=6; c.beginPath(); c.moveTo(528,SOL+4); c.bezierCurveTo(590,470,690,282,790,280); c.bezierCurveTo(900,284,1000,470,1050,SOL+4); c.closePath(); c.fill(); c.stroke(); for(let k=0;k<46;k++){ const u=((k*61)%97)/97, v=((k*37)%89)/89, y=330+v*270, d=60+(y-280)*.62, x=790+(u*2-1)*d; c.save(); c.translate(x,y); c.rotate(k*1.7); c.strokeStyle=['#7d5227','#c99762','#5f7f3a'][k%3]; c.lineWidth=5; c.beginPath(); c.moveTo(-13,0); c.lineTo(13,0); c.stroke(); c.restore(); }
    c.fillStyle='#3b2410'; c.strokeStyle='#6b4420'; c.lineWidth=6; c.beginPath(); c.ellipse(TROU[0]+6,TROU[1]+8,58,50,0,0,7); c.fill(); c.stroke(); }
  /* une fourmi tournée vers la droite ; (x, y) = les pattes */
  function fourmiFO(c,x,y,s,T,{marche=0,l=0,alpha=1}={}){ c.save(); c.globalAlpha=alpha; c.translate(x,y); haloCT(c,0,-36*s,86*s,66*s,l); c.scale(s,s); c.strokeStyle='#4a1d0b'; c.lineWidth=5; c.lineCap='round'; const p=marche?Math.sin(T*20)*9:0; for(const [a,d] of [[-12,-26],[0,2],[12,28]]){ const w=a===0?-p:p; c.beginPath(); c.moveTo(a,-32); c.lineTo(a+d*.7,-20); c.lineTo(a+d+w,0); c.stroke(); } c.lineWidth=4; c.beginPath(); c.moveTo(46,-58); c.quadraticCurveTo(56,-84,72,-84); c.moveTo(38,-60); c.quadraticCurveTo(42,-90,56,-96); c.stroke(); c.lineCap='butt';
    c.lineWidth=3; c.fillStyle='#8c3a16'; c.beginPath(); c.ellipse(-40,-40,32,22,-.15,0,7); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.25)'; c.beginPath(); c.ellipse(-46,-49,14,6,-.2,0,7); c.fill(); c.fillStyle='#a3481f'; c.beginPath(); c.ellipse(2,-36,18,13,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.arc(38,-44,20,0,7); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.arc(44,-49,7.5,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(46,-49,3.8,0,7); c.fill(); c.strokeStyle='#4a1d0b'; c.beginPath(); c.arc(44,-39,8,.2,1.8); c.stroke(); c.restore(); }
  /* elle court jusqu'au trou et disparaît dedans */
  function rentreFO(c,x,s,u,T,l=0){ if(u>=1) return; const a=Math.min(1,u/.8), X=x+(TROU[0]-x)*a, Y=SOL-2-12*a, S=s*(1-.35*Math.max(0,u-.55)/.45); fourmiFO(c,X,Y,S,T,{marche:u>0,l,alpha:u>.8?1-(u-.8)/.2:1}); }
  function pluieFO(c,T,u){ if(u<=0) return; c.strokeStyle=`rgba(51,112,184,${.5*u})`; c.lineWidth=4; c.beginPath(); for(let k=0;k<58;k++){ const z=n=>{ const s=Math.sin(k*12.9898+n*78.233)*43758.5453; return s-Math.floor(s); }, v=620+z(1)*240, x=z(2)*1180-40, y=((z(3)*860+T*v)%860)-90; c.moveTo(x,y); c.lineTo(x-7,y+32); } c.stroke(); }
  const croixFO=(c,x,y,d,z)=>{ if(z<=0) return; c.save(); c.globalAlpha=.6*Math.min(1,z); c.strokeStyle='#e03131'; c.lineWidth=d*.15; c.lineCap='round'; c.beginPath(); c.moveTo(x-d,y-d); c.lineTo(x+d,y+d); c.moveTo(x+d,y-d); c.lineTo(x-d,y+d); c.stroke(); c.restore(); };
  function raisinFO(c,x,y,d,k,l=0,z=1){ if(z<=0) return; haloCT(c,x,y,d*1.5,d*1.5,l); c.fillStyle='rgba(0,0,0,.2)'; c.beginPath(); c.ellipse(x+4,y+d*.9,d*.9,d*.25,0,0,7); c.fill(); c.fillStyle='#8e44ad'; c.strokeStyle='#4a1466'; c.lineWidth=4; c.beginPath(); c.ellipse(x,y,d*.92*z,d*z,.15*(k?1:-1),0,7); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.55)'; c.beginPath(); c.ellipse(x-d*.32,y-d*.4,d*.2,d*.3,.5,0,7); c.fill(); }
  const PX=[474,286,98], PENSEE=[170,140,104,40,352], COMPTE=[790,130,90];

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ c.fillStyle='#fff4e0'; c.fillRect(-200,-200,1456,1120); c.fillStyle='#ffe3b8'; for(let x=-180;x<1256;x+=120) c.fillRect(x,-200,56,1120); c.fillStyle='#d4a373'; c.strokeStyle='#8a5a2b'; c.lineWidth=6; c.fillRect(-200,480,1456,500); c.beginPath(); c.moveTo(-200,480); c.lineTo(1256,480); c.stroke();
      /* le bol retourné : on ne voit pas ce qu'il cache */
      const l=T>=tQu-.1&&T<tDeux-.6?.7:0; haloCT(c,320,510,270,190,l); c.fillStyle='rgba(0,0,0,.18)'; c.beginPath(); c.ellipse(326,606,226,26,0,0,7); c.fill(); c.fillStyle='#4dabf7'; c.strokeStyle='#1864ab'; c.lineWidth=6; c.beginPath(); c.moveTo(110,590); c.bezierCurveTo(116,440,200,372,262,366); c.lineTo(378,366); c.bezierCurveTo(440,372,524,440,530,590); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#74c0fc'; c.beginPath(); c.roundRect(254,344,132,28,8); c.fill(); c.stroke(); c.fillStyle='#e7f5ff'; c.beginPath(); c.roundRect(98,580,444,26,13); c.fill(); c.stroke(); c.strokeStyle='rgba(255,255,255,.8)'; c.lineWidth=9; c.beginPath(); c.moveTo(150,530); c.quadraticCurveTo(320,566,490,530); c.stroke();
      if(T>=tQu) bulleNbGS(c,320,190,4,{r:88,z:zoom(T,tQu,.4),coul:'#2f9e44'}); for(let i=0;i<2;i++) raisinFO(c,694+i*186,540,74,i,T>=tDeux-.1&&T<tComC-.3?.7:0,Math.min(1.1,zoom(T,tDeux-.4+i*.2,.35))); if(T>=tComC) demandeCT(c,770,190,92,zoom(T,tComC,.4)); tab.maj(); return; }
    foretFO(c); const enR=T>=r, n=enR?nbDitGS(T,D):0, gr=enR&&T>=tF7-.1;
    fourmiliereFO(c,enR?(T>=tH-.1&&!gr?.8:0):T>=t5-.1&&T<tVois+.4&&T>=q?.8:0);
    if(T<q){ /* la grosse goutte, puis elles rentrent en courant */
      for(let i=0;i<2;i++){ const t=tVite-.7+i*.9; if(T>=t) rentreFO(c,-110,1.24,entreE(T,t,t+2),T); }
      const u=entreE(T,tGoutte-.5,tGoutte+.45), w=u*u; if(u<1) goutteE(c,330,-20+620*w,0,44); else { const e=entreE(T,tGoutte+.45,tGoutte+1.1); if(e<1){ c.save(); c.globalAlpha=1-e; c.strokeStyle='#1971c2'; c.lineWidth=7; c.beginPath(); c.ellipse(330,SOL-4,30+110*e,8+18*e,0,0,7); c.stroke(); c.restore(); for(const g of [-1,0,1]) goutteE(c,330+g*80*e,SOL-30-90*Math.sin(Math.PI*e)+(g?20:0),0,13*(1-e*.6)); } }
      pluieFO(c,T,.45*entreE(T,tVite,tVite+2)); tab.maj(); return; }
    for(let i=0;i<3;i++){ if(enR){ const t=D[i]-1.4; rentreFO(c,PX[i],1.18,entreE(T,t,t+1.35),T); } else { const t=t3-.9+i*.22, u=entreE(T,t,t+1.2); if(u>0) fourmiFO(c,-120+(PX[i]+120)*(1-(1-u)*(1-u)),SOL-2,1.18,T,{marche:u<1,l:T>=t3+.5&&T<tComb-.3?.7:0}); } }
    pluieFO(c,T,enR?.35+.65*entreE(T,tH-.6,tH+.6):.35);
    if(enR) penseeCT(c,PENSEE[0],PENSEE[1],PENSEE[2],5,PENSEE[3],PENSEE[4],{z:1+.1*Math.max(0,1-Math.abs(T-t5r-.3)*3)});
    else if(T>=t5){ const u=douxE(entreE(T,tTete-.9,tTete)); if(u<1) bulleNbGS(c,COMPTE[0]+(PENSEE[0]-COMPTE[0])*u,COMPTE[1]+(PENSEE[1]-COMPTE[1])*u-50*Math.sin(Math.PI*u),5,{r:84,z:zoom(T,t5,.4),lueur:u>0?.9:0}); else penseeCT(c,PENSEE[0],PENSEE[1],PENSEE[2],5,PENSEE[3],PENSEE[4],{z:zoom(T,tTete,.35)}); }
    if(!enR&&T>=tComb) demandeCT(c,480,140,78,zoom(T,tComb,.4));
    if(n&&!gr) bulleNbGS(c,COMPTE[0],COMPTE[1],5+n,{r:COMPTE[2],z:zoom(T,T>=tH?tH:D[n-1],.4),lueur:n===3?1:0});
    if(gr){ if(T>=tF5){ bulleNbGS(c,COMPTE[0],COMPTE[1],5,{r:COMPTE[2],z:zoom(T,tF5,.4),coul:GRIS}); croixFO(c,COMPTE[0],COMPTE[1],62,zoom(T,tF5+.5,.4)); } else if(T>=tF7) bulleNbGS(c,COMPTE[0],COMPTE[1],7,{r:COMPTE[2],z:zoom(T,tF7,.4),coul:GRIS}); }
    if(enR&&(!gr||T>=tF5-.3)) mainLeveeE(c,480,236,1.2,gr?1:n,gr?GRIS:'#1c7ed6',{lueur:n&&!gr?.8:0});
    tab.maj(); }

  const laQuestion=question({qc:'01-question',rc:'01b-reponse',bonne:0,finR:com,phrase:phraseCT(`🐜 …${NBSP}?`,[tComb,tComb+.6]),pause:phraseCT('💭',[tTete]),
    choix:[[mainsSvgGS(8),mq('huit')],[mainsSvgGS(5),mq('cinq',3)],[mainsSvgGS(7),mq('sept')]],reponse:phraseCT(`🐜${NBSP}${NBSP}8`,[D[2]])});
  const fo=(x,y)=>`<g transform="translate(${x} ${y}) scale(1.2)"><path d="M-12 -32 L-30 -20 L-38 0 M0 -32 L2 0 M12 -32 L30 -20 L40 0 M46 -58 Q56 -84 72 -84" stroke="#4a1d0b" stroke-width="5" fill="none"/><ellipse cx="-40" cy="-40" rx="32" ry="22" fill="#8c3a16"/><ellipse cx="2" cy="-36" rx="18" ry="13" fill="#a3481f"/><circle cx="38" cy="-44" r="20" fill="#a3481f"/><circle cx="44" cy="-49" r="7.5" fill="#fff"/><circle cx="46" cy="-49" r="3.8" fill="#212529"/></g>`;
  const miniD=`<svg width="1000" height="560" viewBox="0 0 1000 560"><rect width="1000" height="560" rx="40" fill="#d8eed4"/><path d="M60 0 H130 V470 H60 Z M330 0 H390 V470 H330 Z" fill="#9db08c"/><path d="M0 466 H1000 V520 A40 40 0 0 1 960 560 H40 A40 40 0 0 1 0 520 Z" fill="#b98a5a"/><path d="M590 468 C640 350 700 226 780 222 C860 226 930 350 980 468 Z" fill="#a8723c" stroke="#6b4420" stroke-width="8"/><ellipse cx="672" cy="428" rx="50" ry="42" fill="#3b2410"/><circle cx="790" cy="112" r="92" fill="#fff" stroke="#1c7ed6" stroke-width="12"/><text x="790" y="157" font-family="Segoe UI" font-weight="900" font-size="124" text-anchor="middle" fill="#1c7ed6">5</text>${[[106,468],[300,468],[494,468]].map(([x,y])=>fo(x,y)).join('')}</svg>`;
  miniShortGS(outils,q-.3,`Combien de fourmis${NBSP}?`,miniD);
  return { clips,FIN,titre:'Les fourmis rentrent à la maison',ceinture:1,finTitre,groupes:[],finClip:'03-abonne',cuts:[finTitre,q,r,com,f],question:laQuestion,
    jouer:jouerShortCT(tab,dessiner,{acc,finTitre,q,r,com,f,tFier:D[2],tEcrivez}) };
};
