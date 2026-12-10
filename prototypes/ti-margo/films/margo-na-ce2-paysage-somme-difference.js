/* ============================================================
   Série Ti Margo, nombres jusqu'à 10 000 + addition-soustraction CE2 (lot 1 de la fin du CE2) — PAYSAGE 10 : « Les verres du souffleur de verre » (micro ce2_add_sous_vocabulaire), 09/12/2026.
   Voix (« go » du 09/12) : manim/voix/margo-na-ce2-somme-difference-paysage.json.
   Théo, souffleur de verre : 345 verres bleus + 128 verres verts = 473 (les termes, la somme) ; 500 vases à faire, 120 faits : 500 − 120 = 380 (les termes, la différence).
   Q1 : dans 345 + 128 = 473, comment s'appelle 473 ? A un terme, B la somme, C la différence → B. Q2 : la différence entre 900 et 300 ? A 600, B 1 200, C 300 → A.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Na10P).
   ============================================================ */

/* Un verre à pied : (x, yBas) ; h = la hauteur ; coul */
function verreNa10PE(c,x,yBas,h,coul){ c.save(); c.translate(x,yBas); const w=h*.55;
  c.fillStyle=coul; c.globalAlpha=.85; c.beginPath(); c.moveTo(-w/2,-h); c.lineTo(w/2,-h); c.quadraticCurveTo(w*.45,-h*.45,0,-h*.42); c.quadraticCurveTo(-w*.45,-h*.45,-w/2,-h); c.fill();
  c.globalAlpha=1; c.strokeStyle='rgba(255,255,255,.8)'; c.lineWidth=Math.max(2,h*.04); c.beginPath(); c.moveTo(-w*.3,-h*.92); c.quadraticCurveTo(-w*.32,-h*.62,-w*.12,-h*.52); c.stroke();
  c.fillStyle=coul; c.fillRect(-h*.035,-h*.42,h*.07,h*.36); c.beginPath(); c.ellipse(0,-h*.04,w*.4,h*.05,0,0,7); c.fill(); c.restore(); }
/* Un vase : (x, yBas) ; h ; coul */
function vaseNa10PE(c,x,yBas,h,coul){ c.save(); c.translate(x,yBas); const w=h*.6;
  c.fillStyle=coul; c.beginPath(); c.moveTo(-w*.2,-h); c.lineTo(w*.2,-h); c.quadraticCurveTo(w*.15,-h*.75,w*.5,-h*.45); c.quadraticCurveTo(w*.6,-h*.05,w*.25,0); c.lineTo(-w*.25,0); c.quadraticCurveTo(-w*.6,-h*.05,-w*.5,-h*.45); c.quadraticCurveTo(-w*.15,-h*.75,-w*.2,-h); c.fill();
  c.strokeStyle='rgba(255,255,255,.7)'; c.lineWidth=Math.max(2,h*.04); c.beginPath(); c.moveTo(-w*.3,-h*.5); c.quadraticCurveTo(-w*.34,-h*.25,-w*.18,-h*.1); c.stroke(); c.restore(); }
/* Un groupe d'objets (quelques-uns, grands) : (x, yBas) ; dessin(c,x,yBas,h) */
function rangeeNa10PE(c,x,yBas,nb,ecart,h,dessin,z=1){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,yBas); c.scale(k,k);
  for(let i=0;i<nb;i++) dessin(c,(i-(nb-1)/2)*ecart,0,h); c.restore(); }
/* Le four : (x, yBas) ; T fait danser la lueur */
function fourNa10PE(c,x,yBas,s=1,T=0){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='#a0522d'; c.beginPath(); c.moveTo(-150,0); c.lineTo(-150,-180); c.quadraticCurveTo(0,-330,150,-180); c.lineTo(150,0); c.closePath(); c.fill();
  c.strokeStyle='#6f3a1b'; c.lineWidth=3; for(let r=1;r<6;r++){ c.beginPath(); c.moveTo(-150,-r*34); c.lineTo(150,-r*34); c.stroke(); }
  const l=.75+.25*Math.sin(T*7); const g=c.createRadialGradient(0,-110,10,0,-110,90); g.addColorStop(0,`rgba(255,244,140,${l})`); g.addColorStop(.6,'rgba(255,120,30,.95)'); g.addColorStop(1,'rgba(200,40,0,.9)');
  c.fillStyle=g; c.beginPath(); c.arc(0,-110,70,Math.PI,2*Math.PI); c.lineTo(70,-50); c.lineTo(-70,-50); c.closePath(); c.fill();
  c.fillStyle='#495057'; c.fillRect(-170,-40,340,40); c.restore(); }
/* THÉO, le souffleur de verre, de profil : tablier de cuir, il souffle dans la canne (vers la gauche), une boule orange au bout ; souffle (0 → 1) gonfle la boule */
function theoNa10PE(c,x,yBas,s=1,{souffle=0,T=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#e0ac69';
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-36,-200,32,200,8); c.roundRect(4,-200,32,200,8); c.fill();
  c.fillStyle='#1c7ed6'; c.beginPath(); c.roundRect(-52,-420,104,230,26); c.fill(); c.fillStyle='#8a5a2b'; c.beginPath(); c.roundRect(-48,-360,80,200,14); c.fill();
  /* la canne et la boule */
  const r=30+souffle*14; c.strokeStyle='#868e96'; c.lineWidth=9; c.beginPath(); c.moveTo(-40,-452); c.lineTo(-330,-430); c.stroke();
  const g=c.createRadialGradient(-350-r*.3,-430-r*.3,4,-350,-430,r); g.addColorStop(0,'#fff3bf'); g.addColorStop(.5,'#ff922b'); g.addColorStop(1,'#d9480f'); c.fillStyle=g; c.beginPath(); c.arc(-350,-430,r,0,7); c.fill();
  c.strokeStyle=PEAU; c.lineWidth=22; c.lineCap='round'; c.beginPath(); c.moveTo(-30,-400); c.lineTo(-90,-440); c.moveTo(20,-400); c.lineTo(-40,-445); c.stroke();
  c.fillStyle=PEAU; c.fillRect(-12,-452,26,34); c.beginPath(); c.arc(0,-484,42,0,7); c.fill();
  c.fillStyle='#5c3d1e'; c.beginPath(); c.arc(4,-500,44,Math.PI*1.1,Math.PI*2.05); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-18,-488,5,0,7); c.fill();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-40,-462,12+souffle*5,0,7); c.fill();
  c.restore(); }
/* L'atelier : murs de briques, étagère */
function atelierNa10PE(c,T=0,{etagere=true}={}){ c.fillStyle='#5c3d2e'; c.fillRect(-120,-60,1300,820);
  c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=2; for(let r=0;r<14;r++){ c.beginPath(); c.moveTo(-120,r*48); c.lineTo(1180,r*48); c.stroke(); for(let k=0;k<14;k++){ const xx=-120+k*100+(r%2)*50; c.beginPath(); c.moveTo(xx,r*48); c.lineTo(xx,r*48+48); c.stroke(); } }
  c.fillStyle='#868e96'; c.fillRect(-120,600,1300,160);
  if(etagere){ c.fillStyle='#c08550'; c.fillRect(-60,250,440,18); c.fillRect(-60,420,440,18);
    for(let i=0;i<5;i++) verreNa10PE(c,-20+i*85,250,90,'#4dabf7'); for(let i=0;i<5;i++) verreNa10PE(c,-20+i*85,420,90,'#51cf66'); } }

/* Un trait rouge qui barre un nombre sans le cacher : (x, y) le centre, w la largeur, u (0 → 1) */
function barreNa10PE(c,x,y,w,u=1){ if(u<=0) return; c.strokeStyle=CRAIE.faux; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(x-w*.75,y+w*.12); c.lineTo(x-w*.75+w*1.5*Math.min(1,u),y+w*.12-w*.24*Math.min(1,u)); c.stroke(); }

FILMS['somme-difference']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':7.615,'01-somme':15.79,'02-difference':13.935,'03-resultat':6.04,'04-question':18.51,'04b-reponse':6.7,
    '05-question':16.475,'05b-reponse':10.995,'06-appris':9.77,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-somme':1.2,'02-difference':1.2,'03-resultat':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,so,di,re,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:56px!important;min-height:84px;}'; document.head.append(css);
  const n=s=>s.replace(' ',NBSP);
  const BLEU='#4dabf7', VERT='#51cf66', ROSE='#f783ac';

  const m0=(w,k=1)=>mot('00-accroche',w,k), tTheo0=m0('Théo'), tSouffleur0=m0('souffleur'), tCanne0=m0('canne'), tVerres0=m0('verres'), tVases0=m0('vases');
  const m1=(w,k=1)=>mot('01-somme',w,k), t345a=m1('trois'), tBleus1=m1('bleus'), t128a=m1('cent',2), tVerts1=m1('verts'), t345b=m1('Trois',2), tPlus1=m1('plus'), t128b=m1('cent',4), t473=m1('quatre'), tTermes1=m1('termes'), tSomme1=m1('somme');
  const m2=(w,k=1)=>mot('02-difference',w,k), t500a=m2('cinq'), t120a=m2('cent'), t500b=m2('Cinq',2), tMoins2=m2('moins'), t120b=m2('cent',2), t380=m2('trois'), tTermes2=m2('termes'), tDiff2=m2('différence');
  const m3=(w,k=1)=>mot('03-resultat',w,k), tSomme3=m3('somme'), tDiff3=m3('différence'), tCalc3=m3('calculer');
  const mq1=(w,k=1)=>mot('04-question',w,k), t345Q=mq1('trois'), tPlusQ=mq1('plus'), t128Q=mq1('cent',2), tEgaleQ=mq1('égale'), t473Q=mq1('quatre'), tAppelleQ=mq1("s'appelle"), t473Q2=mq1('quatre',2);
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tB1=mr1('B'), t473R=mr1('Quatre'), tAddR=mr1('addition'), tSommeR=mr1('somme');
  const mq2=(w,k=1)=>mot('05-question',w,k), t900Q=mq2('neuf'), t300Q=mq2('trois'), tVasesQ=mq2('vases'), tDiffQ=mq2('différence');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tA2=mr2('A'), tDiffR2=mr2('différence'), t900R=mr2('neuf'), tMoinsR2=mr2('moins'), t300R=mr2('trois'), t600R=mr2('six'), t1200R=mr2('Mille'), tSommeR2=mr2('somme');
  const mA=(w,k=1)=>mot('06-appris',w,k), tTermesA=mA('termes'), tSommeA=mA('somme'), tDiffA=mA('différence');
  const finTitre=tTheo0-.08;

  /* une flèche courbe, d'une étiquette (x0, y0) vers (x1, y1), en couleur */
  const fleche=(c,x0,y0,x1,y1,coul,u=1)=>{ if(u<=0) return; c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=6; c.lineCap='round'; const xm=(x0+x1)/2, ym=(y0+y1)/2;
    c.beginPath(); c.moveTo(x0,y0); c.quadraticCurveTo(xm,ym,x0+(x1-x0)*u,y0+(y1-y0)*u); c.stroke();
    if(u>=1){ const a=Math.atan2(y1-ym,x1-xm); c.beginPath(); c.moveTo(x1,y1); c.lineTo(x1-22*Math.cos(a-.4),y1-22*Math.sin(a-.4)); c.lineTo(x1-22*Math.cos(a+.4),y1-22*Math.sin(a+.4)); c.closePath(); c.fill(); } };
  /* les centres des jetons d'une formule (comme formuleE) */
  const centres=(x0,toks,taille)=>{ const w=toks.map(s=>s.length>1?taille*(.42+.5*s.length):taille*.98), L=w.reduce((a,b)=>a+b,0); let x=x0-L/2; return w.map(v=>{ const cx=x+v/2; x+=v; return cx; }); };

  function lecon(c,T){
    if(T<di){ /* la somme : 345 + 128 = 473 ; les termes, la somme */
      if(T>=t345a){ rangeeNa10PE(c,200,690,4,110,150,(c,x,y,h)=>verreNa10PE(c,x,y,h,BLEU),zoom(T,t345a,.4)); etiquetteME(c,'345 bleus',200,490,54,{z:zoom(T,tBleus1,.45),coul:'#1864ab'}); }
      if(T>=t128a){ rangeeNa10PE(c,640,690,3,110,150,(c,x,y,h)=>verreNa10PE(c,x,y,h,VERT),zoom(T,t128a,.4)); etiquetteME(c,'128 verts',640,490,54,{z:zoom(T,tVerts1,.45),coul:'#2b8a3e'}); }
      const toks=['345','+','128','=','473'], X=centres(528,toks,96);
      if(T>=t345b) formuleE(c,T,528,170,toks,[t345b,tPlus1,t128b,t473,t473],96,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
      if(T>=tTermes1){ const u=entreE(T,tTermes1,tTermes1+.5); etiquetteME(c,'les termes',X[1],350,52,{z:zoom(T,tTermes1,.45),coul:'#1c7ed6'}); fleche(c,X[1]-90,312,X[0],232,'#74c0fc',u); fleche(c,X[1]+90,312,X[2],232,'#74c0fc',u); }
      if(T>=tSomme1){ etiquetteME(c,'la somme',X[4]+40,350,52,{z:zoom(T,tSomme1,.45),coul:'#2b8a3e',lueur:1}); fleche(c,X[4]+40,312,X[4],232,'#8ce99a',entreE(T,tSomme1,tSomme1+.5)); }
      return; }
    if(T<re){ /* la différence : 500 − 120 = 380 */
      if(T>=t500a){ rangeeNa10PE(c,200,690,4,110,150,(c,x,y,h)=>vaseNa10PE(c,x,y,h,ROSE),zoom(T,t500a,.4)); etiquetteME(c,`à faire${NBSP}: 500`,200,490,52,{z:zoom(T,t500a,.45),coul:'#c2255c'}); }
      if(T>=t120a){ rangeeNa10PE(c,640,690,2,110,150,(c,x,y,h)=>vaseNa10PE(c,x,y,h,'#e599f7'),zoom(T,t120a,.4)); etiquetteME(c,`faits${NBSP}: 120`,640,490,52,{z:zoom(T,t120a,.45),coul:'#9c36b5'}); }
      const toks=['500','−','120','=','380'], X=centres(528,toks,96);
      if(T>=t500b) formuleE(c,T,528,170,toks,[t500b,tMoins2,t120b,t380,t380],96,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
      if(T>=tTermes2){ const u=entreE(T,tTermes2,tTermes2+.5); etiquetteME(c,'les termes',X[1],350,52,{z:zoom(T,tTermes2,.45),coul:'#1c7ed6'}); fleche(c,X[1]-90,312,X[0],232,'#74c0fc',u); fleche(c,X[1]+90,312,X[2],232,'#74c0fc',u); }
      if(T>=tDiff2){ etiquetteME(c,'la différence',X[4]+20,350,52,{z:zoom(T,tDiff2,.45),coul:'#c2255c',lueur:1}); fleche(c,X[4]+20,312,X[4],232,'#faa2c1',entreE(T,tDiff2,tDiff2+.5)); }
      return; }
    /* des résultats */
    if(T>=tSomme3){ ecrire(c,`somme${NBSP}:`,80,200,60*zoom(T,tSomme3,.4),'#8ce99a','left'); ecrire(c,'le résultat de',400,200,56,CRAIE.blanc,'left'); ecrire(c,'+',860,200,90,CRAIE.jaune); }
    if(T>=tDiff3){ ecrire(c,`différence${NBSP}:`,80,360,60*zoom(T,tDiff3,.4),'#faa2c1','left'); ecrire(c,'le résultat de',490,360,56,CRAIE.blanc,'left'); ecrire(c,'−',950,360,90,CRAIE.jaune); }
    if(T>=tCalc3) etiquetteME(c,`il faut calculer${NBSP}!`,528,540,52,{z:zoom(T,tCalc3,.45),coul:'#e67700',lueur:1});
  }

  function question1(c,T){ const enR=T>=r1, X=centres(215,['=','473'],88), X1=X[1];
    rangeeNa10PE(c,90,690,3,85,120,(c,x,y,h)=>verreNa10PE(c,x,y,h,BLEU)); rangeeNa10PE(c,380,690,2,85,120,(c,x,y,h)=>verreNa10PE(c,x,y,h,VERT));
    if(T>=t345Q) formuleE(c,T,215,110,['345','+','128'],enR?[0,0,0]:[t345Q,tPlusQ,t128Q],88,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc]);
    if(enR||T>=tEgaleQ) { if(enR||T>=tEgaleQ) ecrire(c,'=',X1-152,262,88*(enR?1:zoom(T,tEgaleQ,.4)),CRAIE.jaune); if(enR||T>=t473Q) formuleE(c,T,X1,262,['473'],enR?[0,0]:[t473Q],88,[enR?CRAIE.ok:CRAIE.blanc]); }
    if(!enR){ if(T>=t473Q2) cercle(c,X1,262,98,CRAIE.jaune,entreE(T,t473Q2,t473Q2+.4)); if(T>=tAppelleQ) ecrire(c,'?',X1+160,262,110*(.92+.08*Math.sin(T*4))*zoom(T,tAppelleQ,.5),CRAIE.jaune); return; }
    c.fillStyle='rgba(140,233,154,.22)'; c.beginPath(); c.arc(X1,262,94,0,7); c.fill(); cercle(c,X1,262,98,CRAIE.ok,1);
    if(T>=tAddR) etiquetteME(c,`résultat d'une addition`,215,418,44,{z:zoom(T,tAddR,.45),coul:'#1c7ed6'});
    if(T>=tSommeR){ etiquetteME(c,'la somme',215,505,50,{z:zoom(T,tSommeR,.45),coul:'#2b8a3e'}); }
  }

  function question2(c,T){ const enR=T>=r2;
    if(!enR){ c.fillStyle='#c08550'; c.fillRect(-60,330,560,16); c.fillRect(-60,600,560,16);
      if(T>=t900Q){ rangeeNa10PE(c,200,330,4,100,130,(c,x,y,h)=>verreNa10PE(c,x,y,h,BLEU),zoom(T,t900Q,.4)); etiquetteME(c,'900 verres',215,395,54,{z:zoom(T,t900Q,.45),coul:'#1864ab'}); }
      if(T>=t300Q){ rangeeNa10PE(c,200,600,3,110,140,(c,x,y,h)=>vaseNa10PE(c,x,y,h,ROSE),zoom(T,t300Q,.4)); etiquetteME(c,'300 vases',215,665,54,{z:zoom(T,tVasesQ,.45),coul:'#c2255c'}); }
      if(T>=tDiffQ) etiquetteME(c,`la différence${NBSP}?`,215,90,56,{z:zoom(T,tDiffQ,.45),coul:'#c2255c',lueur:1});
      return; }
    if(T>=tDiffR2) etiquetteME(c,'la différence',215,90,56,{z:zoom(T,tDiffR2,.45),coul:'#c2255c'});
    if(T>=t900R) formuleE(c,T,215,260,['900','−','300','=','600'],[t900R,tMoinsR2,t300R,t600R,t600R],72);
    if(T>=t1200R){ ecrire(c,n('1 200'),110,450,66,CRAIE.faux); barreNa10PE(c,110,450,130,entreE(T,t1200R,t1200R+.5));
      if(T>=tSommeR2) etiquetteME(c,'la somme',370,450,52,{z:zoom(T,tSommeR2,.45),coul:'#e67700'}); }
  }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      [[tTermesA,`termes${NBSP}: les nombres du calcul`,'#74c0fc'],[tSommeA,`somme${NBSP}: résultat de +`,'#8ce99a'],[tDiffA,`différence${NBSP}: résultat de −`,'#faa2c1']].forEach(([t,s,coul],k)=>{
        if(T>=t) ecrire(c,s,40,220+k*140,60*zoom(T,t,.4),coul,'left'); });
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=so){ lecon(c,T); tab.maj(); return; }
    /* l'accroche : l'atelier, le four, Théo souffle ; les verres et les vases */
    atelierNa10PE(c,T); fourNa10PE(c,960,600,.9,T);
    theoNa10PE(c,800,690,.95,{souffle:.5+.5*Math.sin(T*2),T});
    if(T>=tVases0){ c.fillStyle='#c08550'; c.fillRect(380,560,280,14); for(let i=0;i<3;i++) vaseNa10PE(c,420+i*90,560,100,[ROSE,'#e599f7',BLEU][i]); }
    if(T>=tTheo0&&T<tVerres0) etiquetteME(c,'Théo',560,80,62,{z:zoom(T,tTheo0,.45),coul:'#1c7ed6'});
    if(T>=tSouffleur0&&T<tVerres0) etiquetteME(c,'souffleur de verre',540,180,54,{z:zoom(T,tSouffleur0,.45),coul:'#e67700'});
    if(T>=tCanne0&&T<tVerres0) etiquetteME(c,'la canne',560,500,50,{z:zoom(T,tCanne0,.45),coul:'#495057'});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); qa.jusque('comment'); const phrase1=[qa('Comment s\'appelle'),phraseE('473 ?'.replace(' ',NBSP),[t473Q2])]; qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); qb.jusque('Quelle'); const phrase2=[qb('Quelle est la différence'),qb(`entre ces deux nombres${NBSP}?`)]; qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['un terme',tqa('A'),tqa('terme')],['la somme',tqa('B'),tqa('somme')],['la différence',tqa('C'),tqa('différence')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE('473 : la somme'.replace(' :',NBSP+':'),[t473R,tSommeR,tSommeR])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['600',tqb('A'),tqb('six')],[n('1 200'),tqb('B'),tqb('mille')],['300',tqb('C'),tqb('trois',2)]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseE('900 − 300 = 600',[t900R,tMoinsR2,t300R,t600R,t600R])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tSomme1+.8,'Terme, somme,<br>différence');
  return { clips,FIN,titre:'Les verres du souffleur de verre',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,so,di,re,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      if(dansF) scene.x+=.32;
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
