/* ============================================================
   Série Ti Margo, problèmes CE1 — PAYSAGE 04 : « La tournée de la factrice » (micro ce1_probleme_deux_etapes), 29/11/2026.
   Voix (validée) : manim/voix/margo-prob-ce1-deux-etapes-paysage.json.
   60 lettres (6 paquets de 10) ; 1re rue : 20 partent, 60 − 20 = 40 ; 2e rue : 15 partent, 40 − 15 = 25.
   Le « 40 » de l'étape 1 est relié au « 40 » de l'étape 2 (flèche).
   Questions : 28 colis + 14 − 30 → B (12) ; 45 timbres − 12 + 20 → C (53).
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */

/* Lou, la factrice : casquette et veste bleues, bande jaune, sacoche en bandoulière ; (x, yBas) = les pieds ; ≈ 380 px à s = 1 */
function factriceOp4E(c,x,yBas,s=1,{z=1,salut=0,T=0}={}){ if(z<=0) return; c.save(); c.translate(x,yBas); c.scale(s*Math.min(1.1,z),s*Math.min(1.1,z));
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-34,-20,30,20,6); c.roundRect(4,-20,30,20,6); c.fill();
  c.fillStyle='#1c3d6e'; c.fillRect(-30,-128,26,110); c.fillRect(4,-128,26,110);
  c.fillStyle='#1971c2'; c.strokeStyle='rgba(0,0,0,.3)'; c.lineWidth=3; c.beginPath(); c.roundRect(-48,-268,96,150,22); c.fill(); c.stroke();
  c.fillStyle='#fcc419'; c.fillRect(-48,-160,96,12);
  /* la sacoche en bandoulière */
  c.strokeStyle='#5c3a1e'; c.lineWidth=8; c.beginPath(); c.moveTo(-36,-262); c.lineTo(36,-150); c.stroke();
  c.fillStyle='#8a5a2b'; c.strokeStyle='#5c3a1e'; c.lineWidth=3; c.beginPath(); c.roundRect(14,-162,58,48,8); c.fill(); c.stroke();
  c.fillStyle='#fff'; c.fillRect(24,-170,32,10);
  const a=salut*(.9+.25*Math.sin(T*7));
  c.strokeStyle='#1971c2'; c.lineWidth=22; c.lineCap='round';
  c.beginPath(); c.moveTo(-44,-246); c.lineTo(-64,-160); c.stroke();
  c.beginPath(); c.moveTo(44,-246); c.lineTo(44+30*Math.cos(-.9*a+1.2),-246+90*Math.sin(1.2-1.9*a)); c.stroke(); c.lineCap='butt';
  c.fillStyle='#e0ac69'; c.beginPath(); c.arc(-66,-150,13,0,7); c.arc(44+32*Math.cos(-.9*a+1.2),-246+96*Math.sin(1.2-1.9*a),13,0,7); c.fill();
  c.fillStyle='#e0ac69'; c.beginPath(); c.arc(0,-304,34,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-12,-308,4.5,0,7); c.arc(12,-308,4.5,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.arc(0,-296,12,.3,2.8); c.stroke();
  c.fillStyle='#a0522d'; c.beginPath(); c.ellipse(-30,-290,12,26,.2,0,7); c.ellipse(30,-290,12,26,-.2,0,7); c.fill();
  /* la casquette */
  c.fillStyle='#1864ab'; c.beginPath(); c.arc(0,-322,36,Math.PI,0); c.fill(); c.fillRect(-36,-326,90,10);
  c.fillStyle='#fcc419'; c.fillRect(-10,-348,20,10);
  c.restore(); }
/* Le vélo jaune avec ses sacoches (x = milieu, yBas = le sol, w = longueur) */
function veloOp4E(c,x,yBas,w){ const r=w*.2; c.strokeStyle='#343a40'; c.lineWidth=7;
  for(const s of [-1,1]){ c.beginPath(); c.arc(x+s*w*.32,yBas-r,r,0,7); c.stroke(); }
  c.strokeStyle='#fab005'; c.lineWidth=10; c.beginPath(); c.moveTo(x-w*.32,yBas-r); c.lineTo(x-w*.05,yBas-r*2.2); c.lineTo(x+w*.24,yBas-r*2.2); c.lineTo(x+w*.32,yBas-r);
  c.moveTo(x-w*.05,yBas-r*2.2); c.lineTo(x,yBas-r); c.lineTo(x-w*.32,yBas-r); c.moveTo(x+w*.24,yBas-r*2.2); c.lineTo(x+w*.27,yBas-r*2.8); c.stroke();
  c.fillStyle='#212529'; c.fillRect(x-w*.12,yBas-r*2.45,w*.14,10); c.fillRect(x+w*.2,yBas-r*2.9,w*.14,10);
  c.fillStyle='#fcc419'; c.strokeStyle='#e67700'; c.lineWidth=3; c.beginPath(); c.roundRect(x-w*.46,yBas-r*2.4,w*.3,r*1.1,10); c.fill(); c.stroke(); }
/* Une enveloppe (centre, largeur) */
function enveloppeOp4E(c,x,y,w,{z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.1,z), h=w*.64; c.save(); c.translate(x,y); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.roundRect(-w/2-8,-h/2-8,w+16,h+16,10); c.fill(); }
  c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=2.5; c.beginPath(); c.rect(-w/2,-h/2,w,h); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(-w/2,-h/2); c.lineTo(0,h*.08); c.lineTo(w/2,-h/2); c.stroke();
  c.fillStyle='#e03131'; c.fillRect(w/2-w*.22,-h/2+4,w*.16,h*.24); c.restore(); }
/* Un paquet de 10 lettres tenu par un élastique (centre, largeur) */
function paquetLettresOp4E(c,x,y,w,{z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.1,z); c.save(); c.translate(x,y); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.roundRect(-w/2-10,-w*.45,w+20,w*.9,12); c.fill(); }
  for(let i=9;i>=0;i--) enveloppeOp4E(c,(i-4.5)*2.4,(i-4.5)*-3.2,w*.86);
  c.fillStyle='#e03131'; c.fillRect(-5,-w*.36,10,w*.72); c.restore();
  ecrire(c,'10',x,y+w*.48,w*.26,'#1864ab'); }
/* La boîte aux lettres jaune sur son poteau */
function boiteAuxLettresOp4E(c,x,yBas){ c.fillStyle='#868e96'; c.fillRect(x-6,yBas-120,12,120);
  c.fillStyle='#fcc419'; c.strokeStyle='#e67700'; c.lineWidth=4; c.beginPath(); c.roundRect(x-42,yBas-190,84,72,[30,30,6,6]); c.fill(); c.stroke();
  c.fillStyle='#343a40'; c.fillRect(x-24,yBas-166,48,8); }
/* Un colis (centre, côté) et un timbre (centre, côté) */
function colisOp4E(c,x,y,a,{z=1,lueur=0,coul='#e9c46a',terne=0}={}){ if(z<=0) return; const k=Math.min(1.1,z); c.save(); c.translate(x,y); c.scale(k,k); c.globalAlpha=terne?.25:1;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.6*lueur})`; c.fillRect(-a/2-4,-a/2-4,a+8,a+8); }
  c.fillStyle=coul; c.strokeStyle='#a67c2e'; c.lineWidth=2.5; c.fillRect(-a/2+2,-a/2+2,a-4,a-4); c.strokeRect(-a/2+2,-a/2+2,a-4,a-4);
  c.fillStyle='rgba(166,124,46,.55)'; c.fillRect(-3,-a/2+2,6,a-4); c.globalAlpha=1; c.restore(); }
function timbreOp4E(c,x,y,a,coul,{z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.1,z); c.save(); c.translate(x,y); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.6*lueur})`; c.fillRect(-a/2-4,-a/2-4,a+8,a+8); }
  c.fillStyle='#fff'; c.fillRect(-a/2+1,-a/2+1,a-2,a-2); c.fillStyle=coul; c.fillRect(-a/2+6,-a/2+6,a-12,a-12);
  c.fillStyle='rgba(255,255,255,.7)'; c.beginPath(); c.arc(0,0,a*.16,0,7); c.fill();
  c.fillStyle='#1e3a2c'; for(let i=0;i<4;i++){ const u=-a/2+a*(i+.5)/4; for(const [px,py] of [[u,-a/2],[u,a/2],[-a/2,u],[a/2,u]]){ c.beginPath(); c.arc(px,py,2.6,0,7); c.fill(); } } c.restore(); }
/* Un rond à 3 signes (−20, +14) : texte plus petit pour qu'il tienne dans le rond */
function rond3Op4(c,txt,x,y,r,z,coul){ if(z<=0) return; rondNombreE(c,'',x,y,r,{z,coul}); ecrire(c,txt,x,y+r*.08,r*.92*Math.min(1.15,z),coul); }
/* Deux calculs l'un sous l'autre : le résultat de la ligne 1 juste au-dessus du 1er nombre de la ligne 2 (flèche) */
const posTokOp4=(toks,x0,taille)=>{ const w=toks.map(s=>s.length>1?taille*(.42+.5*s.length):taille*.98), L=w.reduce((a,b)=>a+b,0); let x=x0-L/2; return w.map(v=>{ const cx=x+v/2; x+=v; return cx; }); };
function deuxLignesOp4E(c,T,x1,y1,y2,l1,l2,taille,{lab1=-1,lab2=-1,fleche=-1,labX=null}={}){
  const p1=posTokOp4(l1.toks,x1,taille), x2=x1, p2=posTokOp4(l2.toks,x2,taille);
  if(lab1>=0&&T>=lab1) ecrire(c,'étape 1',labX!=null?labX:x1-330*taille/80,y1,44*taille/80*zoom(T,lab1,.4),CRAIE.jaune);
  if(T>=l1.ts[0]) formuleE(c,T,x1,y1,l1.toks,l1.ts,taille,l1.cols);
  if(lab2>=0&&T>=lab2) ecrire(c,'étape 2',labX!=null?labX:x1-330*taille/80,y2,44*taille/80*zoom(T,lab2,.4),CRAIE.jaune);
  if(l2.ts&&T>=l2.ts[0]) formuleE(c,T,x2,y2,l2.toks,l2.ts,taille,l2.cols);
  if(fleche>=0&&T>=fleche){ /* le résultat de la ligne 1 descend vers le 1er nombre de la ligne 2 */
    const u=entreE(T,fleche,fleche+.5), xa=p1[p1.length-1]-taille*.25, ya=y1+taille*.5, xb=p2[0]+taille*.25, yb=y2-taille*.62;
    const xu=xa+(xb-xa)*u, yu=ya+(yb-ya)*u;
    c.strokeStyle=CRAIE.jaune; c.fillStyle=CRAIE.jaune; c.lineWidth=5; c.beginPath(); c.moveTo(xa,ya); c.lineTo(xu,yu); c.stroke();
    if(u>=1){ const an=Math.atan2(yb-ya,xb-xa); c.beginPath(); c.moveTo(xb+Math.cos(an)*6,yb+Math.sin(an)*6);
      c.lineTo(xb-Math.cos(an-.45)*20,yb-Math.sin(an-.45)*20); c.lineTo(xb-Math.cos(an+.45)*20,yb-Math.sin(an+.45)*20); c.closePath(); c.fill(); } } }

FILMS['deux-etapes']=function(outils){
  const DUR={'00-accroche':15.41,'01-etape1':5.48,'02-etape2':6.055,'03-deux':9.77,'04-question':22.21,'04b-reponse':12.32,
    '05-question':17.68,'05b-reponse':10.485,'06-appris':8.02,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-etape1':1.2,'02-etape2':1.2,'03-deux':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,e1,e2,de,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tJe=m0('Je'), tLou0=m0('Lou'), tSacoche0=m0('sacoche'), tSoixante0=m0('soixante'), tVingt0=m0('vingt'), tPremiere0=m0('première'), tQuinze0=m0('quinze'), tCombien0=m0('Combien');
  const m1=(w,n=1)=>mot('01-etape1',w,n), tEtape1=m1('Étape'), tRue1=m1('rue'), tSoixante1=m1('Soixante'), tMoins1=m1('moins'), tVingt1=m1('vingt'), tQuarante1=m1('quarante');
  const m2=(w,n=1)=>mot('02-etape2',w,n), tEtape2=m2('Étape'), tPars2=m2('pars'), tQuarante2=m2('quarante'), tQuarante2b=m2('quarante',2), tMoins2=m2('moins'), tQuinze2=m2('quinze'), tVingtC2=m2('vingt-cinq');
  const m3=(w,n=1)=>mot('03-deux',w,n), tChange3=m3('change'), tResultat3=m3('résultat'), tSert3=m3('sert'), tVingtC3=m3('vingt-cinq');
  const mq1=(w,n=1)=>mot('04-question',w,n), tVingtHQ=mq1('vingt-huit'), tQuatorzeQ=mq1('quatorze'), tTrenteQ=mq1('trente');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), tEtape1r=mr1('Étape'), tVingtH1=mr1('vingt-huit'), tPlus1r=mr1('plus'), tQuatorze1=mr1('quatorze'), tQuaranteD1=mr1('quarante-deux'), tEtape2r=mr1('Étape',2), tQuaranteD1b=mr1('quarante-deux',2), tMoins1r=mr1('moins'), tTrente1=mr1('trente'), tDouze1=mr1('douze'), tA1=mr1('A');
  const mq2=(w,n=1)=>mot('05-question',w,n), tQuaranteCQ=mq2('quarante-cinq'), tDouzeQ=mq2('douze'), tVingtQ=mq2('vingt');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), tEtape1r2=mr2('Étape'), tQuaranteC2=mr2('quarante-cinq'), tMoins2r=mr2('moins'), tDouze2=mr2('douze'), tTrenteT2=mr2('trente-trois'), tEtape2r2=mr2('Étape',2), tTrenteT2b=mr2('trente-trois',2), tPlus2r=mr2('plus'), tVingt2=mr2('vingt'), tCinquanteT2=mr2('cinquante-trois');
  const mA=(w,n=1)=>mot('06-appris',w,n), tChangeA=mA('change'), tEtapesA=mA('étapes'), tResultatA=mA('résultat'), tSertA=mA('sert');
  const finTitre=tJe-.08;

  /* les 6 paquets (2 rangées de 3) ; étape 1 : les paquets 4 et 5 partent ; étape 2 : le paquet 3 part, et le paquet 2 s'ouvre (5 lettres partent, 5 restent) */
  const PQ=[[590,355],[750,355],[910,355],[590,520],[750,520],[910,520]], PW=120;
  function lettres(c,T){
    const lu=T>=de&&T>=tVingtC3&&T<q1?.7:0;
    PQ.forEach(([x,y],i)=>{ const t=tSoixante0+i*.12; if(T<t-.2) return; let px=x, py=y, al=1;
      const part=(i>=4&&T>=e1)?tRue1+(i-4)*.25:(i===3&&T>=e2?tQuinze2:null);
      if(part!=null&&T>=part){ const u=entreE(T,part,part+1); if(u>=1) return; px=x+(1030-x)*u; py=y+(470-y)*u-Math.sin(u*Math.PI)*80; al=1-u*u; }
      if(i===2&&T>=e2&&T>=tQuinze2){ /* le paquet ouvert : 5 lettres restent, 5 partent */
        for(let j=0;j<10;j++){ let ex=x-52+(j%5)*26, ey=y-24+Math.floor(j/5)*48, a2=1;
          if(j>=5){ const u=entreE(T,tQuinze2+(j-5)*.1,tQuinze2+(j-5)*.1+1); if(u>=1) continue; ex=ex+(1030-ex)*u; ey=ey+(470-ey)*u-Math.sin(u*Math.PI)*60; a2=1-u*u; }
          c.globalAlpha=a2; enveloppeOp4E(c,ex,ey,46,{lueur:j<5?lu:0}); c.globalAlpha=1; }
        return; }
      c.globalAlpha=al; paquetLettresOp4E(c,px,py,PW,{z:zoom(T,t-.2,.4),lueur:(i<2?lu:0)||(T<e1&&T>=tVingt0&&i>=4?.7:0)||(T<e1&&T>=tQuinze0&&i===3?.7:0)}); c.globalAlpha=1; }); }

  /* question 1 : les colis en rangées de 10 ; 28, +14 (verts), puis 30 partent (les 30 derniers) → 12 */
  const grille=(k)=>[42+(k%10)*44,190+Math.floor(k/10)*50];
  function colis(c,T){
    for(let k=0;k<42;k++){ const neuf=k>=28, t=neuf?tQuatorzeQ+(k-28)*.05:tVingtHQ+k*.03; if(T<t) continue;
      const parti=T>=r1&&k>=12&&T>=tMoins1r+(41-k)*.02; const [x,y]=grille(k);
      colisOp4E(c,x,y,40,{z:T>=r1?1:zoom(T,t,.3),coul:neuf?'#b2f2bb':'#e9c46a',terne:parti,lueur:T>=r1&&k<12&&T>=tDouze1?.8:0});
      if(parti) croixE(c,x,y,30,1); }
    if(T>=tVingtHQ) rondNombreE(c,'28',90,95,40,{z:zoom(T,tVingtHQ,.5)});
    if(T>=tQuatorzeQ) rond3Op4(c,'+14',240,95,40,zoom(T,tQuatorzeQ,.5),CRAIE.ok);
    if(T>=tTrenteQ) rond3Op4(c,'−30',390,95,40,zoom(T,tTrenteQ,.5),'#ff8787');
    if(T>=r1) deuxLignesOp4E(c,T,290,505,592,{toks:['28','+','14','=','42'],ts:[tVingtH1,tPlus1r,tQuatorze1,tQuaranteD1,tQuaranteD1],cols:[CRAIE.blanc,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.jaune]},
      {toks:['42','−','30','=','12'],ts:T>=tQuaranteD1b?[tQuaranteD1b,tMoins1r,tTrente1,tDouze1,tDouze1]:null,cols:[CRAIE.jaune,CRAIE.blanc,'#ff8787',CRAIE.blanc,CRAIE.ok]},
      54,{fleche:tQuaranteD1b,lab1:tEtape1r,lab2:tEtape2r,labX:60});
    if(T>=r1&&T>=tA1) ecrire(c,'A : arrêté trop tôt !',240,672,40*zoom(T,tA1,.4),CRAIE.gris);
  }
  /* question 2 : 45 timbres (rangées de 10), j'en vends 12 (les 12 derniers partent), puis 20 arrivent */
  const COUL_T=['#4dabf7','#ff8787','#69db7c','#ffd43b','#b197fc'];
  function timbres(c,T){
    for(let k=0;k<53;k++){ const [x,y]=grille(k);
      if(k<45){ const t=tQuaranteCQ+k*.025; if(T<t) continue; if(k>=33&&T>=r2&&T>=tMoins2r+(44-k)*.03){ const u=entreE(T,tMoins2r+(44-k)*.03,tMoins2r+(44-k)*.03+.5); if(u>=1&&!(T>=tPlus2r)) { croixE(c,x,y,28,1); continue; } if(u>=1) continue; c.globalAlpha=1-u; }
        timbreOp4E(c,x,y,40,COUL_T[k%5],{z:T>=r2?1:zoom(T,t,.3),lueur:T>=r2&&T>=tCinquanteT2?.6:0}); c.globalAlpha=1; }
      else if(T>=r2&&T>=tPlus2r){ const j=k-33, t=tPlus2r+j*.04; }
    }
    if(T>=r2&&T>=tPlus2r) for(let j=0;j<20;j++){ const k=33+j, t=tPlus2r+j*.04; if(T<t) continue; const [x,y]=grille(k); timbreOp4E(c,x,y,40,'#20c997',{z:zoom(T,t,.3),lueur:T>=tCinquanteT2?.6:0}); }
    if(T>=tQuaranteCQ) rondNombreE(c,'45',90,95,40,{z:zoom(T,tQuaranteCQ,.5)});
    if(T>=tDouzeQ) rond3Op4(c,'−12',240,95,40,zoom(T,tDouzeQ,.5),'#ff8787');
    if(T>=tVingtQ) rond3Op4(c,'+20',390,95,40,zoom(T,tVingtQ,.5),CRAIE.ok);
    if(T>=r2) deuxLignesOp4E(c,T,290,505,592,{toks:['45','−','12','=','33'],ts:[tQuaranteC2,tMoins2r,tDouze2,tTrenteT2,tTrenteT2],cols:[CRAIE.blanc,CRAIE.blanc,'#ff8787',CRAIE.blanc,CRAIE.jaune]},
      {toks:['33','+','20','=','53'],ts:T>=tTrenteT2b?[tTrenteT2b,tPlus2r,tVingt2,tCinquanteT2,tCinquanteT2]:null,cols:[CRAIE.jaune,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.ok]},
      54,{fleche:tTrenteT2b,lab1:tEtape1r2,lab2:tEtape2r2,labX:60});
  }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* deux étapes ; le résultat de la 1re sert à la 2e */
      if(T>=tChangeA) ecrire(c,"l'histoire change 2 fois : 2 étapes",528,150,58*zoom(T,tChangeA,.4),CRAIE.blanc);
      if(T>=tEtapesA) deuxLignesOp4E(c,T,560,330,500,{toks:['60','−','20','=','40'],ts:Array(5).fill(tEtapesA),cols:[CRAIE.blanc,CRAIE.blanc,'#ff8787',CRAIE.blanc,CRAIE.jaune]},
        {toks:['40','−','15','=','25'],ts:Array(5).fill(tEtapesA+.4),cols:[CRAIE.jaune,CRAIE.blanc,'#ff8787',CRAIE.blanc,CRAIE.ok]},92,{lab1:tEtapesA,lab2:tEtapesA+.4,fleche:tSertA,labX:150});
      tab.maj(); return; }
    if(T>=q2){ timbres(c,T); tab.maj(); return; }
    if(T>=q1){ colis(c,T); tab.maj(); return; }

    /* une rue tranquille */
    c.fillStyle='#e7f5ff'; c.fillRect(0,0,1056,720);
    for(const [x,w,h,coul] of [[560,170,300,'#ffe3e3'],[760,190,260,'#fff3bf'],[960,170,320,'#d3f9d8']]){ c.fillStyle=coul; c.fillRect(x-w/2,640-h,w,h); c.fillStyle='#c92a2a'; c.beginPath(); c.moveTo(x-w/2-10,640-h); c.lineTo(x,640-h-60); c.lineTo(x+w/2+10,640-h); c.closePath(); c.fill(); }
    c.fillStyle='#adb5bd'; c.fillRect(0,640,1056,80);
    if(T>=e1) boiteAuxLettresOp4E(c,1010,640);
    veloOp4E(c,330,650,300);
    factriceOp4E(c,110,690,1.12,{z:zoom(T,tLou0-.3,.4),salut:T>=tLou0&&T<tLou0+1.6?1:0,T});
    lettres(c,T);
    if(T<e1){
      if(T>=tSoixante0) rondNombreE(c,'60',750,228,46,{z:zoom(T,tSoixante0,.5)});
      if(T>=tVingt0) rond3Op4(c,'−20',560,75,46,zoom(T,tVingt0,.5),'#ff8787');
      if(T>=tPremiere0) ecrire(c,'1re rue',560,145,40*zoom(T,tPremiere0,.4),'#c92a2a');
      if(T>=tQuinze0) rond3Op4(c,'−15',780,75,46,zoom(T,tQuinze0,.5),'#ff8787');
      if(T>=tQuinze0) ecrire(c,'2e rue',780,145,40*zoom(T,tQuinze0,.4),'#c92a2a');
      if(T>=tCombien0) rondNombreE(c,'?',980,75,46,{z:zoom(T,tCombien0,.5),coul:'#e8590c'}); }
    else { bandeauE(c,600,120,880,230,1);
      deuxLignesOp4E(c,T,640,65,175,{toks:['60','−','20','=','40'],ts:[tSoixante1,tMoins1,tVingt1,tQuarante1,tQuarante1],cols:[CRAIE.blanc,CRAIE.blanc,'#ff8787',CRAIE.blanc,CRAIE.jaune]},
        {toks:['40','−','15','=','25'],ts:T>=e2&&T>=tQuarante2b?[tQuarante2b,tMoins2,tQuinze2,tVingtC2,tVingtC2]:null,cols:[CRAIE.jaune,CRAIE.blanc,'#ff8787',CRAIE.blanc,CRAIE.ok]},
        70,{lab1:tEtape1,lab2:T>=e2?tEtape2:-1,fleche:T>=de?tResultat3:(T>=e2?tPars2:-1),labX:265}); }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); qa.jusque('Combien'); const phrase1=[qa('Combien de colis restent au bureau ?')]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); qb.jusque('Combien'); const phrase2=[qb('Combien de timbres a‑t‑elle ?')]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['42',tqa('A'),tqa('quarante-deux')],['12',tqa('B'),tqa('douze')],['72',tqa('C'),tqa('soixante-douze')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE('28 + 14 = 42',[tVingtH1,tPlus1r,tQuatorze1,tQuaranteD1,tQuaranteD1]),phraseE('42 − 30 = 12',[tQuaranteD1b,tMoins1r,tTrente1,tDouze1,tDouze1])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['13',tqb('A',2),tqb('treize')],['77',tqb('B'),tqb('soixante-dix-sept')],['53',tqb('C'),tqb('cinquante-trois')]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE('45 − 12 = 33',[tQuaranteC2,tMoins2r,tDouze2,tTrenteT2,tTrenteT2]),phraseE('33 + 20 = 53',[tTrenteT2b,tPlus2r,tVingt2,tCinquanteT2,tCinquanteT2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('03-deux')-.5,'Deux<br>étapes');
  return { clips,FIN,titre:'La tournée de la factrice',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,e1,e2,de,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=de&&T>=tVingtC3)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
