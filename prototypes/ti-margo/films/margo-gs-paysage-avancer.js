/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 23 : « Le jeu de la menuisière » (notion « Le rang », micro gs_rang_avancer),
   16/12/2026. Voix (« Go, lance » du 16/12) : manim/voix/margo-gs-avancer-paysage.json.
   Élise est menuisière : un plateau de dix cases (chiffres affichés, exception voulue), un pion rouge, un dé. On compte les sauts, jamais la case de départ.
   Q1 : de quatre, avancer de quatre ? A 7, B 8, C 4 → B. Q2 : de neuf, reculer de trois ? A 7, B 9, C 6 → C.
   Ceinture jaune. Compte à rebours 10 s. Rien à lire sauf les chiffres. Pendant une question : dessins à GAUCHE (x < 520).
   ============================================================ */
FILMS['avancer']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':16.22,'01-avancer':14.025,'02-piege':10.805,'03-reculer':18.34,'04-question':18.645,'04b-reponse':18.715,'05-question':19.285,'05b-reponse':15.42,'06-appris':10.5,'07-abonne':6.1};
  const K=kitCT(outils,DUR,{'00-accroche':1.1,'01-avancer':1.2,'02-piege':1.2,'03-reculer':1.4,'04-question':10.4,'04b-reponse':1.4,'05-question':10.4,'05b-reponse':1.4,'06-appris':1.4},true);
  const {clips,FIN,tab,m,question}=K, [acc,s1,s2,s3,q1,r1,q2,r2,ap,f]=K.t;

  const m0=m('00-accroche'), tEl=m0('Élise'), tBois=m0('bois'), tPion0=m0('pion'), tDe0=m0('dé'), tAv0=m0('avancer'), tRe0=m0('reculer');
  const m1=m('01-avancer'), t2=m1('deux'), tDe1=m1('dé'), t3d=m1('trois'), J1=[m1('trois',3),m1('quatre'),m1('cinq')], tArr=m1('cinq',2);
  const m2=m('02-piege'), tCase=m2('case'), tPas=m2('pas'), tSauts2=m2('sauts'), tPrem=m2('premier'), tDapres=m2("d'après");
  const m3=m('03-reculer'), t7=m3('sept'), tRec=m3('reculer'), t2r=m3('deux'), J3=[m3('six'),m3('cinq')], tAvance=m3("j'avance"), tGrand=m3('grand'), tRecule=m3('recule'), tPetit=m3('petit');
  const mq1=m('04-question'), t4q=mq1('quatre'), tDeQ=mq1('dé'), t4d=mq1('quatre',2), tSurQ=mq1('Sur');
  const mr1=m('04b-reponse'), J4=['cinq','six','sept','huit'].map(w=>mr1(w)), tSi=mr1('Si'), t7r=mr1('sept',2), tDep=mr1('compté'), t4f=mr1('quatre',3);
  const mq2=m('05-question'), t9q=mq2('neuf'), tRecQ=mq2('reculer'), t3q=mq2('trois'), tSurQ2=mq2('Sur');
  const mr2=m('05b-reponse'), J5=['huit','sept','six'].map(w=>mr2(w)), t7f=mr2('Sept',2), t9f=mr2('neuf',2);
  const mA=m('06-appris'), tA1=mA('sauts'), tA2=mA('pas'), tA3=mA('Avancer'), tA4=mA('Reculer');
  const finTitre=m0("l'atelier")-.1;

  /* ---------- dessins locaux (suffixe AV) ---------- */
  function atelierAV(c){ c.fillStyle='#fff4e6'; c.fillRect(-200,-200,1456,1120); c.fillStyle='#ffe3c2'; for(let x=-160;x<1200;x+=104) c.fillRect(x,-10,52,450); c.fillStyle='#a9713a'; c.fillRect(-200,440,1456,600); c.fillStyle='#7c4a1e'; c.fillRect(-200,440,1456,10);
    c.strokeStyle='rgba(92,51,23,.3)'; c.lineWidth=4; for(const y of [500,640,690]){ c.beginPath(); c.moveTo(-200,y); c.quadraticCurveTo(500,y+10,1256,y); c.stroke(); } c.strokeStyle='#f0c987'; c.lineWidth=6; for(const [x,y] of [[-60,690],[150,704],[430,698],[760,702],[980,690]]){ c.beginPath(); c.arc(x,y,13,.4,5); c.stroke(); } }
  function outilsAV(c,x){ c.fillStyle='#d4a373'; c.strokeStyle='#7c4a1e'; c.lineWidth=5; c.beginPath(); c.roundRect(x,60,250,170,8); c.fill(); c.stroke(); c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(x+26,90); c.lineTo(x+150,104); c.lineTo(x+150,130); c.lineTo(x+26,130); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#e03131'; c.beginPath(); c.roundRect(x+148,96,44,40,9); c.fill(); c.stroke(); c.fillStyle='#8a5a2b'; c.fillRect(x+40,172,120,14); c.strokeRect(x+40,172,120,14); c.fillStyle='#868e96'; c.beginPath(); c.roundRect(x+150,154,30,50,5); c.fill(); c.stroke(); }
  function eliseAV(c,x,yBas,s,bras=.3){ personneGS(c,x,yBas,s,{haut:'#e64980',tablier:false,cheveux:'#e8590c',peau:'#f1c27d',bras}); c.save(); c.translate(x,yBas); c.scale(s,s); c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.fillStyle='#8a5a2b'; c.beginPath(); c.roundRect(-35,-250,70,148,10); c.fill(); c.stroke(); c.fillStyle='#a9713a'; c.beginPath(); c.roundRect(-20,-176,40,36,6); c.fill(); c.stroke(); c.fillStyle='#ffd43b'; c.fillRect(6,-196,8,30); c.strokeRect(6,-196,8,30); c.strokeStyle='#495057'; c.lineWidth=4; for(const g of [-15,15]){ c.beginPath(); c.arc(g,-338,12,0,7); c.stroke(); } c.beginPath(); c.moveTo(-3,-338); c.lineTo(3,-338); c.stroke(); c.restore(); }
  /* le plateau : dix cases ; X(n) = le milieu de la case n */
  function plateauAV(c,X,y,w,h,lum=()=>0,{chiffres=1}={}){ c.fillStyle='#8a5a2b'; c.strokeStyle='#5c3317'; c.lineWidth=5; c.beginPath(); c.roundRect(X(1)-w/2-10,y-h/2-12,w*10+20,h+30,14); c.fill(); c.stroke(); for(let n=1;n<=10;n++){ const l=lum(n); c.fillStyle=l>.5?'#ffd43b':l>0?'#ffec99':n%2?'#f8e0bb':'#efcb95'; c.strokeStyle=l>.5?'#e8590c':'#7c4a1e'; c.lineWidth=l>.5?6:3.5; c.beginPath(); c.roundRect(X(n)-w/2+3,y-h/2,w-6,h,8); c.fill(); c.stroke(); if(chiffres){ c.fillStyle='#3b1f0b'; c.font=`900 ${Math.round(w*(n>9?.52:.62))}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(String(n),X(n),y+h*.2); } } }
  function pionAV(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='#e03131'; c.strokeStyle='#7d1515'; c.lineWidth=4; c.beginPath(); c.moveTo(-24,0); c.quadraticCurveTo(-10,-22,-9,-44); c.lineTo(9,-44); c.quadraticCurveTo(10,-22,24,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.ellipse(0,0,26,8,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.arc(0,-56,19,0,7); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.6)'; c.beginPath(); c.arc(-6,-62,5,0,7); c.fill(); c.restore(); }
  /* où est le pion, et les arcs déjà faits : dep = la case de départ, sens = ±1, J = l'instant où la voix dit la case d'arrivée de chaque saut */
  const sautsAV=(T,J,dep,sens,X,yH,h)=>{ const n=nbDitGS(T,J); if(n>=J.length) return [X(dep+sens*n),yH]; const u=douxE(entreE(T,J[n]-.75,J[n])); const a=X(dep+sens*n), b=X(dep+sens*(n+1)); return [a+(b-a)*u,yH-Math.sin(Math.PI*u)*h]; };
  const arcsAV=(c,T,J,dep,sens,X,y,h,coul)=>J.forEach((t,k)=>flecheCT(c,X(dep+sens*k),X(dep+sens*(k+1)),y,entreE(T,t-.75,t),{h,coul}));
  /* le dé : n points, dont `faits` déjà utilisés (gris) */
  function deAV(c,x,y,s,n,faits=0,{z=1,lueur=0}={}){ if(z<=0) return; deCal(c,x,y,s,0,{z,lueur,coul:'#f8e0bb'}); const P=n===3?[[-.26,-.26],[0,0],[.26,.26]]:[[-.24,-.24],[.24,-.24],[-.24,.24],[.24,.24]]; P.forEach(([a,b],i)=>{ c.fillStyle=i<faits?'#d8c3a0':'#c92a2a'; c.beginPath(); c.arc(x+a*s,y+b*s,s*.1*Math.min(1.15,z),0,7); c.fill(); }); }
  /* la case nuage : « recule » = une flèche vers l'arrière */
  function nuageAV(c,x,y,w,z=1){ if(z<=0) return; c.save(); c.translate(x,y); c.scale(Math.min(1.15,z)*w/150,Math.min(1.15,z)*w/150); c.fillStyle='#e9c46a'; c.strokeStyle='#7c4a1e'; c.lineWidth=5; c.beginPath(); c.roundRect(-75,-56,150,112,14); c.fill(); c.stroke(); c.fillStyle='#fff'; for(const [a,b,r] of [[-36,8,24],[-10,-14,28],[24,-10,25],[42,12,20],[4,14,26]]){ c.beginPath(); c.arc(a,b,r,0,7); c.fill(); } c.fillStyle='#e8590c'; c.beginPath(); c.moveTo(-40,4); c.lineTo(-8,-20); c.lineTo(-8,-7); c.lineTo(38,-7); c.lineTo(38,15); c.lineTo(-8,15); c.lineTo(-8,28); c.closePath(); c.fill(); c.restore(); }
  /* avancer : la flèche grossit vers l'avant ; reculer : elle s'amincit vers l'arrière */
  function coinAV(c,x0,x1,y,u,coul){ if(u<=0) return; const v=Math.min(1,u), s=Math.sign(x1-x0), xe=x0+(x1-x0)*v, plus=s>0, h0=plus?9:34, h1=plus?34:9, he=h0+(h1-h0)*v; c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=4; c.beginPath(); c.moveTo(x0,y-h0); c.lineTo(xe,y-he); c.lineTo(xe,y-he-16); c.lineTo(xe+s*46,y); c.lineTo(xe,y+he+16); c.lineTo(xe,y+he); c.lineTo(x0,y+h0); c.closePath(); c.fill(); c.stroke(); }
  const doigtAV=(c,x,y,s=1)=>mainToucheGS(c,x,y,s,{manche:'#1c7ed6'});
  const XG=n=>66+(n-1)*103, YG=570, HG=126, HP=YG-32, XQ=n=>-70+(n-1)*60, YQ=560, HQ=104, VERT='#2f9e44', ORA='#e8590c';

  function dessiner(T){ const c=tab.c; tab.effacer(); atelierAV(c);
    if(T>=ap){ const JA=[0,1,2].map(k=>tA1-.1+k*.45); const tA=T<tA3-.3, tB=T>=tA3-.3&&T<tA4-.3; /* les sauts ; la case de départ barrée ; avancer ; reculer */
      if(tA){ plateauAV(c,XG,YG,103,HG,n=>n===2&&T>=tA2?.3:0); arcsAV(c,T,JA,2,1,XG,HP-70,40,VERT); const [x,y]=sautsAV(T,JA,2,1,XG,HP,60); pionAV(c,x,y,1.15); croixE(c,XG(2),YG+16,84,entreE(T,tA2,tA2+.6)); }
      else if(tB){ const J=[0,1,2].map(k=>tA3+.7+k*.5); plateauAV(c,XG,YG,103,HG); coinAV(c,XG(3),XG(8),230,entreE(T,tA3,tA3+1.4),VERT); arcsAV(c,T,J,4,1,XG,HP-70,40,VERT); const [x,y]=sautsAV(T,J,4,1,XG,HP,60); pionAV(c,x,y,1.15); }
      else { const J=[0,1,2].map(k=>tA4+.7+k*.5); plateauAV(c,XG,YG,103,HG); coinAV(c,XG(8),XG(3),230,entreE(T,tA4,tA4+1.4),ORA); arcsAV(c,T,J,7,-1,XG,HP-70,40,ORA); const [x,y]=sautsAV(T,J,7,-1,XG,HP,60); pionAV(c,x,y,1.15); }
      tab.maj(); return; }
    if(T>=q2){ const enR=T>=r2, n=enR?nbDitGS(T,J5):0, fin=enR&&T>=t7f-.2; if(!enR||!n) eliseAV(c,400,438,.66,.3);
      plateauAV(c,XQ,YQ,60,HQ,k=>!enR?(k===9&&T>=t9q&&T<tRecQ?1:0):fin?(T>=t9f-.2?(k===9?1:k===6?.4:0):k===7?1:k===6?.4:0):n===3&&k===6?1:0);
      if(T>=tRecQ-.2) nuageAV(c,-10,170,150,enR?1:zoom(T,tRecQ-.2,.4)); if(T>=t3q-.1) mainLeveeE(c,170,226,.98,3,'#e64980',{lueur:!enR&&T<t3q+1.4?1:0});
      if(enR) arcsAV(c,T,fin&&T<t9f-.2?J5.slice(0,2):J5,9,-1,XQ,YQ-HQ/2-66,34,ORA); { const [x,y]=enR?sautsAV(T,J5,9,-1,XQ,YQ-22,50):[XQ(9),YQ-22]; if(T>=t9q-.4) pionAV(c,x,y,.86); }
      if(!enR&&T>=tSurQ2) demandeCT(c,300,180,50,zoom(T,tSurQ2,.4)); if(enR&&n===3&&!fin) bulleNbGS(c,XQ(6),350,6,{r:48,z:zoom(T,J5[2],.4),lueur:1});
      tab.maj(); return; }
    if(T>=q1){ const enR=T>=r1, n=enR?nbDitGS(T,J4):0, fin=enR&&T>=tSi-.1; if(!enR||!n) eliseAV(c,400,438,.66,T>=tDeQ?.7:.3);
      plateauAV(c,XQ,YQ,60,HQ,k=>!enR?(k===4&&T>=t4q&&T<tDeQ?1:0):fin?(T>=t4f-.2?(k===4?1:k===8?.4:0):k===7&&T>=t7r-.1?1:k===8?.4:0):n===4&&k===8?1:0);
      if(T>=tDeQ-.1) deAV(c,10,190,130,4,n,{z:enR?1:zoom(T,tDeQ-.1,.4),lueur:!enR&&T>=t4d&&T<t4d+1.4?1:0});
      if(enR) arcsAV(c,T,J4,4,1,XQ,YQ-HQ/2-66,34,VERT); { const [x,y]=enR?sautsAV(T,J4,4,1,XQ,YQ-22,50):[XQ(4),YQ-22]; if(T>=t4q-.4) pionAV(c,x,y,.86); }
      if(enR&&T>=tDep&&T<t4f-.2) croixE(c,XQ(4),YQ+18,60,entreE(T,tDep,tDep+.6)); if(!enR&&T>=tSurQ) demandeCT(c,190,190,50,zoom(T,tSurQ,.4)); if(n===4&&!fin) bulleNbGS(c,XQ(8),330,8,{r:54,z:zoom(T,J4[3],.4),lueur:1});
      tab.maj(); return; }
    if(T>=s3){ const n=nbDitGS(T,J3), regle=T>=tAvance-.2; plateauAV(c,XG,YG,103,HG,k=>regle?0:(k===7&&T>=t7&&!n&&T<tRec)||(n===2&&k===5)?1:0); if(!regle){ if(T>=tRec-.2) nuageAV(c,400,200,230,zoom(T,tRec-.2,.4)); if(T>=t2r-.1) mainLeveeE(c,640,300,1.35,2,'#1c7ed6'); arcsAV(c,T,J3,7,-1,XG,HP-70,40,ORA); const [x,y]=sautsAV(T,J3,7,-1,XG,HP,60); pionAV(c,x,y,1.15); }
      else { const av=T<tRecule-.4, J=(av?[0,1,2].map(k=>tAvance+.9+k*.8):[0,1,2].map(k=>tRecule+.9+k*.8)); coinAV(c,XG(av?3:8),XG(av?8:3),220,entreE(T,av?tAvance:tRecule,(av?tGrand:tPetit)-.2),av?VERT:ORA); arcsAV(c,T,J,av?5:8,av?1:-1,XG,HP-70,40,av?VERT:ORA); const [x,y]=sautsAV(T,J,av?5:8,av?1:-1,XG,HP,60); pionAV(c,x,y,1.15); }
      tab.maj(); return; }
    if(T>=s2){ const J=[tDapres-.1]; plateauAV(c,XG,YG,103,HG,k=>k===2&&T>=tCase-.2&&T<tSauts2-.6?.3:k===3&&T>=tDapres-.1?1:0); deAV(c,250,200,150,3,T>=tDapres-.1?1:0); arcsAV(c,T,J,2,1,XG,HP-70,40,VERT); const tape=T>=tCase-.2&&T<tPas+.8?Math.abs(Math.sin((T-tCase)*5))*26:0; { const [x,y]=sautsAV(T,J,2,1,XG,HP,60); pionAV(c,x,y,1.15); } if(T>=tCase-.2&&T<tPas+.2) doigtAV(c,XG(2)+34,YG+6-tape); croixE(c,XG(2),YG+18,84,T<tPrem+1.6?entreE(T,tPas-.3,tPas+.4):0);
      if(T>=tSauts2-.4&&T<tPrem-.4) for(let k=0;k<3;k++) flecheCT(c,470+k*130,580+k*130,230,entreE(T,tSauts2-.4+k*.3,tSauts2+k*.3),{h:40,coul:VERT}); tab.maj(); return; }
    if(T>=s1){ const n=nbDitGS(T,J1); plateauAV(c,XG,YG,103,HG,k=>(k===2&&T>=t2&&T<tDe1)||(k===5&&T>=tArr-.2)?1:0); eliseAV(c,920,438,.85,.3); if(T>=tDe1-.1) deAV(c,300,210,190,3,n,{z:zoom(T,tDe1-.1,.4),lueur:T>=t3d&&T<t3d+1.6?1:0}); arcsAV(c,T,J1,2,1,XG,HP-70,40,VERT); const [x,y]=sautsAV(T,J1,2,1,XG,HP,60); pionAV(c,x,y,1.15); tab.maj(); return; }
    /* l'accroche : l'atelier, Élise, le plateau tout neuf, le pion et le dé */
    outilsAV(c,60); if(T>=tEl-.4) eliseAV(c,620,438,1,T>=tBois?.35+.35*Math.abs(Math.sin(T*4)):.3); plateauAV(c,XG,YG,103,HG,()=>0); if(T>=tPion0-.2){ const J=[tAv0+.1,tAv0+.6], R=[tRe0+.2,tRe0+.7], [x,y]=T<tRe0-.6?sautsAV(T,J,1,1,XG,HP,60):sautsAV(T,R,3,-1,XG,HP,60); pionAV(c,x,y,1.15*Math.min(1.1,zoom(T,tPion0-.2,.4))); } if(T>=tDe0-.1) deAV(c,900,330,120,3,0,{z:zoom(T,tDe0-.1,.4)});
    tab.maj(); }

  const caseSvg=n=>nbSvgCT('<rect x="6" y="5" width="88" height="82" rx="9" fill="#f8e0bb" stroke="#7c4a1e" stroke-width="6"/>',n,50,66,100,92,'#3b1f0b');
  const questions=[
    question({qc:'04-question',rc:'04b-reponse',bonne:1,phrase:phraseCT(`4 🎲 …${NBSP}?`,[t4q,tDeQ,tSurQ]),pause:phraseCT('👉',[mq1('doigt')]),
      choix:[[caseSvg(7),mq1('sept')],[caseSvg(8),mq1('huit')],[caseSvg(4),mq1('quatre',3)]],reponse:phraseCT('4 → 8',[mr1('quatre'),J4[3],J4[3]])}),
    question({qc:'05-question',rc:'05b-reponse',bonne:2,phrase:phraseCT(`9 ☁️ …${NBSP}?`,[t9q,tRecQ,tSurQ2]),pause:phraseCT('👉',[mq2('doigt')]),
      choix:[[caseSvg(7),mq2('sept')],[caseSvg(9),mq2('neuf',2)],[caseSvg(6),mq2('six')]],reponse:phraseCT('9 → 6',[mr2('neuf'),J5[2],J5[2]])})];
  miniPaysageE(outils,s1-.4,`Avance${NBSP}!<br>Recule${NBSP}!<div style="font-size:150px;margin-top:10px">🎲</div>`);
  return { clips,FIN,titre:'Le jeu de la menuisière',ceinture:1,finTitre,groupes:[],finClip:'07-abonne',cuts:[finTitre,s1,s2,s3,q1,r1,q2,r2,ap,f],
    question:questions[0],questions, jouer:jouerPaysageCT(tab,dessiner,{acc,finTitre,qs:[[q1,r1],[q2,r2]],ap,f}) };
};
