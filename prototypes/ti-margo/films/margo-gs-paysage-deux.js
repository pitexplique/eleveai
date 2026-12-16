/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 12 : « Les chaussures du cordonnier » (notion « La comptine des nombres »,
   micro gs_comptine_deux), 16/12/2026. Voix (« Go, lance » du 16/12) : manim/voix/margo-gs-deux-paysage.json.
   Hugo est cordonnier : les chaussures vont par deux. On chuchote un (petite bulle grise), on dit deux tout fort (grande bulle).
   Q1 : deux, quatre, six… ? A 7, B 8, C 10 → B. Q2 : quatre paires de sandales ? A 4, B 6, C 8 → C.
   Ceinture jaune. Compte à rebours 10 s. Rien à lire sauf les chiffres. 
   GRANDS DESSINS (16/12 au soir) : cinq paires sur deux étagères ; caméra rapprochée pendant les questions (visible : x de -95 à 730).
   ============================================================ */
FILMS['deux']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':13.61,'01-chuchoter':17.83,'02-paires':9.57,'03-loin':7.545,'04-question':17.025,'04b-reponse':11.635,'05-question':15.775,'05b-reponse':11.165,'06-appris':11.55,'07-abonne':6.1};
  const K=kitCT(outils,DUR,{'00-accroche':1.1,'01-chuchoter':1.2,'02-paires':1.2,'03-loin':1.4,'04-question':10.4,'04b-reponse':1.4,'05-question':10.4,'05b-reponse':1.4,'06-appris':1.4},true);
  const {clips,FIN,tab,m,question}=K, [acc,s1,s2,s3,q1,r1,q2,r2,ap,f]=K.t;

  const m0=m('00-accroche'), tHugo=m0('Hugo'), tRepare=m0('répare'), tPar=m0('par');
  const m1=m('01-chuchoter'), D1=[m1('un',3),...['deux','trois','quatre','cinq','six','sept','huit','neuf','dix'].map(w=>m1(w))], tFort=m1('fort',2);
  const m2=m('02-paires'), D2=['deux','quatre','six','huit','dix'].map(w=>m2(w)), tDixF=m2('dix',2);
  const m3=m('03-loin'), tEta=m3("l'étagère"), D3=['douze','quatorze','seize','dix-huit','vingt'].map(w=>m3(w));
  const mq1=m('04-question'), B1=[mq1('deux',3),mq1('quatre'),mq1('six')], tQuel=mq1('Quel');
  const mr1=m('04b-reponse'), t6r=mr1('six'), t7r=mr1('sept'), t8r=mr1('huit'), t7f=mr1('sept',2), t10r=mr1('dix');
  const mq2=m('05-question'), tPaires2=mq2('paires'), tComb2=mq2('Combien');
  const mr2=m('05b-reponse'), B2=['deux','quatre','six','huit'].map(w=>mr2(w)), tHuitF=mr2('huit',2), tQuatreF=mr2('quatre',2), tSandF=mr2('sandales',2);
  const mA=m('06-appris'), tChuA=mA('chuchote'), tDisA=mA('dis'), DA=[mA('deux',3),...['quatre','six','huit','dix'].map(w=>mA(w))];
  const finTitre=m0("l'atelier")-.2;

  /* ---------- dessins locaux (suffixe DE) ---------- */
  function atelierDE(c,{sol=640,outilsMur=true}={}){ c.fillStyle='#f3e3cf'; c.fillRect(-200,-200,1456,1120); c.fillStyle='#e6cfae'; for(let x=-40;x<1100;x+=130) c.fillRect(x,0,8,sol);
    if(outilsMur){ c.lineCap='round'; for(const [x,a] of [[640,.2],[720,-.15]]){ c.save(); c.translate(x,120); c.rotate(a); c.strokeStyle='#a0663a'; c.lineWidth=12; c.beginPath(); c.moveTo(0,-20); c.lineTo(0,70); c.stroke(); c.fillStyle='#495057'; c.beginPath(); c.roundRect(-32,-42,64,26,6); c.fill(); c.restore(); } c.lineCap='butt'; }
    c.fillStyle='#b08968'; c.fillRect(-200,sol,1456,600); c.fillStyle='#7f5539'; c.fillRect(-200,sol,1456,10); }
  const planche=(c,x0,x1,y)=>{ c.fillStyle='#8a5a2b'; c.strokeStyle='#5c3317'; c.lineWidth=4; c.beginPath(); c.roundRect(x0,y,x1-x0,22,5); c.fill(); c.stroke(); };
  /* une chaussure de profil : (x, yBas) = le milieu de la semelle ; ≈ 84 de large à s = 1 */
  function chaussureDE(c,x,yBas,s,coul,{lueur=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); haloCT(c,0,-24,54,38,lueur); c.fillStyle=coul; c.strokeStyle='#343a40'; c.lineWidth=3.5;
    c.beginPath(); c.moveTo(-38,-8); c.lineTo(-38,-48); c.quadraticCurveTo(-20,-56,-4,-48); c.quadraticCurveTo(6,-28,26,-26); c.quadraticCurveTo(44,-22,42,-8); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-42,-10,88,10,4); c.fill(); c.strokeStyle='#fff'; c.lineWidth=3.5; for(const k of [0,1,2]){ c.beginPath(); c.moveTo(-8+k*9,-44+k*7); c.lineTo(-18+k*9,-34+k*7); c.stroke(); } c.restore(); }
  function botteDE(c,x,yBas,s,coul,{lueur=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); haloCT(c,0,-50,44,62,lueur); c.fillStyle=coul; c.strokeStyle='#343a40'; c.lineWidth=3.5; c.beginPath(); c.moveTo(-22,-6); c.lineTo(-22,-100); c.lineTo(10,-100); c.lineTo(10,-38); c.quadraticCurveTo(34,-34,32,-6); c.closePath(); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.5)'; c.fillRect(-18,-94,24,9); c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-26,-9,62,9,4); c.fill(); c.restore(); }
  /* une sandale vue de dessus, posée debout contre le mur : la semelle, deux brides, la boucle ; cote = -1 (pied gauche) ou 1 (pied droit) */
  function sandaleDE(c,x,yBas,s,coul,{lueur=0,cote=1}={}){ c.save(); c.translate(x,yBas); c.scale(s*cote,s); haloCT(c,0,-46,40,56,lueur); c.strokeStyle='#5c3317'; c.lineWidth=3.5; c.fillStyle='#e6b980';
    c.beginPath(); c.moveTo(0,-2); c.bezierCurveTo(-24,-2,-20,-34,-21,-50); c.bezierCurveTo(-24,-76,-18,-94,-4,-95); c.bezierCurveTo(16,-95,27,-78,24,-56); c.bezierCurveTo(21,-38,22,-2,0,-2); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='#343a40'; c.lineWidth=3; c.fillStyle=coul; c.beginPath(); c.moveTo(-26,-78); c.quadraticCurveTo(2,-90,29,-74); c.lineTo(28,-56); c.quadraticCurveTo(2,-70,-25,-58); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.roundRect(-24,-34,47,13,5); c.fill(); c.stroke(); c.fillStyle='#ffd43b'; c.beginPath(); c.roundRect(12,-36,11,17,3); c.fill(); c.stroke(); c.restore(); }
  const CP=['#e03131','#1c7ed6','#2f9e44','#f08c00','#9c36b5'], CP2=['#f783ac','#15aabf','#82c91e','#868e96','#e8590c'];
  /* cinq paires en grand : trois en haut, deux en bas */
  const PP=[[128,310],[528,310],[928,310],[328,670],[728,670]];
  const etagereDE=(c,coul,lum=()=>0)=>{ for(const y of [310,670]) planche(c,-100,1156,y); const S=[]; coul.forEach((k,i)=>{ for(const j of [0,1]) S.push([PP[i][0]+(j?94:-98),PP[i][1],k,lum(i,j)]); });
    S.forEach(([x,y,k,l])=>haloCT(c,x+2,y-48,98,76,l)); S.forEach(([x,y,k])=>chaussureDE(c,x,y,1.82,k)); };
  const borne=z=>Math.min(1.08,z);
  const bulleDE=(c,T,i,n,t,o={})=>{ if(T>=t) bulleNbGS(c,PP[i][0]+(o.dx||0),PP[i][1]-192,n,{r:o.r||70,z:borne(zoom(T,t,.4)),lueur:o.lueur||0}); };
  const P4=k=>[115+(k%2)*390,k<2?335:690];
  /* Hugo : cheveux courts, tablier de cuir */
  function hugoDE(c,x,yBas,s,{bras=0}={}){ c.save(); c.beginPath(); c.rect(x-300*s,yBas-394*s,600*s,400*s); c.clip(); personneGS(c,x,yBas,s,{haut:'#2b8a3e',tablier:false,cheveux:'#5c3b1e',peau:'#e0a370',bras}); c.restore();
    c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#8a5a2b'; c.strokeStyle='#5c3317'; c.lineWidth=3; c.beginPath(); c.roundRect(-36,-254,72,150,10); c.fill(); c.stroke(); c.lineWidth=6; c.beginPath(); c.moveTo(-28,-252); c.lineTo(-20,-288); c.moveTo(28,-252); c.lineTo(20,-288); c.stroke(); c.restore(); }
  const griseDE=(c,x,y,n,T,t,alpha)=>{ if(T<t) return; c.save(); c.globalAlpha=alpha; bulleNbGS(c,x,y,n,{r:46,z:borne(zoom(T,t,.4)),coul:'#868e96'}); c.restore(); };
  const cercleDE=(c,x,y,rx,ry,u)=>{ if(u<=0) return; c.strokeStyle='#c2255c'; c.lineWidth=8; c.beginPath(); c.ellipse(x,y,rx,ry,0,-Math.PI/2,-Math.PI/2+6.29*Math.min(1,u)); c.stroke(); };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ atelierDE(c,{outilsMur:false});
      if(T<DA[0]-.4){ /* une petite bulle, une grande ; les cases qui s'allument de deux en deux */
        chaussureDE(c,300,590,3.3,'#e03131',{lueur:T>=tChuA&&T<tDisA?.7:0}); chaussureDE(c,720,590,3.3,'#e03131',{lueur:T>=tDisA?.8:0});
        if(T>=tChuA) bulleNbGS(c,300,260,' ',{r:62,coul:'#868e96',z:zoom(T,tChuA,.4)}); if(T>=tDisA) bulleNbGS(c,720,200,' ',{r:140,z:zoom(T,tDisA,.4)}); }
      else { etagereDE(c,CP,i=>T>=DA[i]?.7:0); DA.forEach((t,i)=>bulleDE(c,T,i,2*(i+1),t)); }
      tab.maj(); return; }
    if(T>=q2){ const enR=T>=r2; atelierDE(c,{sol:712,outilsMur:false}); planche(c,-140,700,335); planche(c,-140,700,690); /* deux étagères, deux paires chacune */
      for(let k=0;k<4;k++) if(enR||T>=tPaires2-.4+k*.12){ const [x,y]=P4(k);
        for(const j of [0,1]) sandaleDE(c,x+(j?62:-62),y,1.82,CP[k],{cote:j?1:-1,lueur:enR&&((T>=B2[k]&&T<tQuatreF)||T>=tSandF)?.7:0});
        if(enR&&T>=B2[k]) bulleNbGS(c,x,y-262,2*(k+1),{r:59,z:Math.min(1.04,zoom(T,B2[k],.4)),lueur:k===3&&T>=tHuitF?1:0});
        if(enR&&T<tSandF) cercleDE(c,x,y-88,140,104,entreE(T,tQuatreF+k*.25,tQuatreF+.3+k*.25)); }
      if(!enR&&T>=tComb2) demandeCT(c,310,250,62,zoom(T,tComb2,.4)); tab.maj(); return; }
    if(T>=q1){ const enR=T>=r1; atelierDE(c,{sol:712,outilsMur:false}); planche(c,-140,700,335); planche(c,-140,700,690);
      for(let k=0;k<4;k++){ const [x,y]=P4(k), vu=enR||T>=(k<3?B1[k]-.3:tQuel-.2); if(!vu) continue;
        const lum=j=>{ if(!enR) return 0; if(k===2) return T>=t6r&&T<t7r?.6:0; if(k<3) return 0; return j?(T>=t8r&&T<t7f?.8:0):((T>=t7r&&T<t8r)||(T>=t7f&&T<t10r)?.7:0); };
        for(const j of [0,1]) botteDE(c,x+(j?62:-72),y,1.8,CP[k],{lueur:lum(j)});
        if(k<3) bulleNbGS(c,x,y-262,2*(k+1),{r:59,z:enR?1:Math.min(1.04,zoom(T,B1[k],.4))}); else if(!enR) demandeCT(c,x,y-262,59,Math.min(1.04,zoom(T,tQuel,.4)));
        else { griseDE(c,x-118,y-262,7,T,t7r,T>=t8r&&T<t7f?.5:1); if(T>=t8r) bulleNbGS(c,x,y-262,8,{r:59,z:Math.min(1.04,zoom(T,t8r,.4)),lueur:1}); } }
      tab.maj(); return; }
    if(T>=s3){ atelierDE(c,{outilsMur:false}); /* l'étagère d'à côté arrive en glissant */
      const u=douxE(entreE(T,tEta-.4,tEta+.6)), dx=1100*u;
      if(u<1){ c.save(); c.translate(-dx,0); etagereDE(c,CP); D2.forEach((t,i)=>bulleDE(c,T,i,2*(i+1),t)); c.restore(); }
      if(u>0){ c.save(); c.translate(1100-dx,0); etagereDE(c,CP2,i=>T>=D3[i]?.7:0); D3.forEach((t,i)=>bulleDE(c,T,i,12+2*i,t)); c.restore(); }
      tab.maj(); return; }
    if(T>=s2){ atelierDE(c,{outilsMur:false}); etagereDE(c,CP,i=>T>=tDixF?.8:T>=D2[i]?.6:0); D2.forEach((t,i)=>bulleDE(c,T,i,2*(i+1),t,{lueur:i===4&&T>=tDixF?1:0})); tab.maj(); return; }
    if(T>=s1){ atelierDE(c,{outilsMur:false}); etagereDE(c,CP,(i,j)=>{ const t=D1[2*i+j]; return T>=t&&T<t+.7?.8:0; });
      for(let k=0;k<10;k++){ const i=k>>1, t=D1[k]; if(k%2===0) griseDE(c,PP[i][0]-100,PP[i][1]-176,k+1,T,t,T>=D1[k+1]?.5:1); else bulleDE(c,T,i,k+1,t,{dx:62,r:70,lueur:T>=tFort?.8:0}); }
      tab.maj(); return; }
    /* l'accroche : l'atelier, Hugo à l'établi, les étagères */
    atelierDE(c); for(const [y,C] of [[250,CP],[520,CP2]]){ planche(c,14,590,y); for(const l of [1,0]) for(let i=0;i<2;i++) for(const j of [0,1]){ const x=158+i*288+(j?64:-68); if(l) haloCT(c,x+2,y-34,70,52,T>=tPar?.6:0); else chaussureDE(c,x,y,1.2,C[i]); } }
    if(T>=tHugo-.1) hugoDE(c,850,712,1.36,{bras:T>=tRepare&&T<tPar?.5+.3*Math.sin(T*7):.2});
    c.fillStyle='#a0663a'; c.strokeStyle='#5c3317'; c.lineWidth=5; c.beginPath(); c.roundRect(606,566,440,30,6); c.fill(); c.stroke(); c.fillStyle='#5c3317'; c.fillRect(626,596,22,130); c.fillRect(1004,596,22,130); chaussureDE(c,706,566,1.75,'#8a5a2b',{lueur:T>=tRepare&&T<tRepare+1.5?.6:0});
    tab.maj(); }

  const questions=[
    question({qc:'04-question',rc:'04b-reponse',bonne:1,phrase:phraseCT(`2 4 6 …${NBSP}?`,[...B1,tQuel]),pause:phraseCT('📣',[mq1('Dis-le')]),
      choix:[[botteSvgCT(7,'#ffd43b'),mq1('sept')],[botteSvgCT(8,'#ff8787'),mq1('huit')],[botteSvgCT(10,'#74c0fc'),mq1('dix')]],reponse:phraseCT('6 → 8',[t6r,t8r,t8r])}),
    question({qc:'05-question',rc:'05b-reponse',bonne:2,phrase:phraseCT(`👡 …${NBSP}?`,[tComb2,tComb2+.6]),pause:phraseCT('📣',[mq2('Compte')]),
      choix:[[mainsSvgGS(4),mq2('quatre',2)],[mainsSvgGS(6),mq2('six')],[mainsSvgGS(8),mq2('huit')]],reponse:phraseCT('8 👡',[tHuitF,tHuitF])})];
  miniPaysageE(outils,s2+6,`De deux<br>en deux${NBSP}!<div style="font-size:150px;margin-top:10px">👟👟</div>`);
  /* Pendant une question et sa réponse, la caméra s'approche : Ti Margo est hors champ */
  const joue=jouerPaysageCT(tab,dessiner,{acc,finTitre,qs:[[q1,r1],[q2,r2]],ap,f});
  const jouer=(P,T,cam)=>{ joue(P,T,cam); if(T>=q1&&T<ap&&!window.MINI){ scene.x=-30; scene.cacherOmbre=true; cam.x=1.85; cam.y=2.75; cam.d=3.58; cam.e=0; } else scene.cacherOmbre=false; };
  return { clips,FIN,titre:'Les chaussures du cordonnier',ceinture:1,finTitre,groupes:[],finClip:'07-abonne',cuts:[finTitre,s1,s2,s3,q1,r1,q2,r2,ap,DA[0]-.4,f],
    question:questions[0],questions, jouer };
};
