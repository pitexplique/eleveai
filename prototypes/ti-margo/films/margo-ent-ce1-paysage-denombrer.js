/* ============================================================
   Série Ti Margo, nombres entiers CE1 — PAYSAGE 01 : « Les œufs de l'éleveuse » (micro ce1_entier_denombrer), 30/11/2026.
   Voix (validée) : manim/voix/margo-ent-ce1-denombrer-paysage.json.
   34 œufs en vrac → 3 boîtes de 10 et 4 seuls ; on compte 10, 20, 30, puis 31… 34. 10 boîtes de 10 = un carton de 100.
   Questions : 2 cartons, 5 boîtes, 3 œufs → B (253) ; 4 boîtes et 12 œufs seuls → C (52 : on refait une boîte).
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */

/* Nina, l'éleveuse : bottes, salopette verte, chemise à carreaux, chapeau de paille, panier au bras ; (x, yBas) = les pieds ; ≈ 390 px à s = 1 */
function eleveuseDe1E(c,x,yBas,s=1,{z=1,salut=0,T=0}={}){ if(z<=0) return; c.save(); c.translate(x,yBas); c.scale(s*Math.min(1.1,z),s*Math.min(1.1,z));
  c.fillStyle='#2b8a3e'; c.beginPath(); c.roundRect(-36,-46,32,46,6); c.roundRect(4,-46,32,46,6); c.fill();
  c.fillStyle='#5c940d'; c.fillRect(-30,-130,26,88); c.fillRect(4,-130,26,88);
  c.fillStyle='#e03131'; c.strokeStyle='rgba(0,0,0,.3)'; c.lineWidth=3; c.beginPath(); c.roundRect(-48,-268,96,150,22); c.fill(); c.stroke();
  c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=3; c.beginPath(); for(let k=-40;k<=40;k+=16){ c.moveTo(k,-266); c.lineTo(k,-122); } for(let k=-256;k<-122;k+=16){ c.moveTo(-46,k); c.lineTo(46,k); } c.stroke();
  /* la salopette */
  c.fillStyle='#74b816'; c.strokeStyle='#2b8a3e'; c.lineWidth=3; c.beginPath(); c.roundRect(-40,-206,80,96,10); c.fill(); c.stroke();
  c.fillRect(-34,-262,10,58); c.fillRect(24,-262,10,58); c.fillStyle='#5c940d'; c.beginPath(); c.roundRect(-20,-190,40,30,6); c.fill();
  const a=salut*(.9+.25*Math.sin(T*7));
  c.strokeStyle='#e03131'; c.lineWidth=22; c.lineCap='round';
  c.beginPath(); c.moveTo(-44,-246); c.lineTo(-70,-170); c.stroke();
  c.beginPath(); c.moveTo(44,-246); c.lineTo(44+30*Math.cos(-.9*a+1.2),-246+90*Math.sin(1.2-1.9*a)); c.stroke(); c.lineCap='butt';
  c.fillStyle='#8d5524'; c.beginPath(); c.arc(-72,-160,13,0,7); c.arc(44+32*Math.cos(-.9*a+1.2),-246+96*Math.sin(1.2-1.9*a),13,0,7); c.fill();
  /* le panier au bras gauche, deux œufs dedans */
  c.fillStyle='#fff4e6'; c.strokeStyle='#d9a066'; c.lineWidth=3; for(const dx of [-12,12]){ c.beginPath(); c.ellipse(-80+dx,-150,11,14,0,0,7); c.fill(); c.stroke(); }
  c.fillStyle='#c08550'; c.strokeStyle='#8a5a2b'; c.lineWidth=4; c.beginPath(); c.roundRect(-112,-146,64,44,10); c.fill(); c.stroke();
  c.beginPath(); c.arc(-80,-146,30,Math.PI,0); c.stroke();
  /* la tête */
  c.fillStyle='#8d5524'; c.beginPath(); c.arc(0,-304,34,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-12,-306,4.5,0,7); c.arc(12,-306,4.5,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.arc(0,-296,12,.3,2.8); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-30,-292,12,0,7); c.arc(30,-292,12,0,7); c.fill();
  /* le chapeau de paille */
  c.fillStyle='#f4d58d'; c.strokeStyle='#c9a227'; c.lineWidth=4; c.beginPath(); c.ellipse(0,-330,62,13,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.roundRect(-32,-362,64,34,12); c.fill(); c.stroke(); c.fillStyle='#e03131'; c.fillRect(-32,-340,64,8);
  c.restore(); }
/* Le poulailler : mur de planches, une petite fenêtre, de la paille dorée au sol (à partir de y = 470) */
function poulaillerDe1E(c){ c.fillStyle='#e9c79a'; c.fillRect(0,0,1056,720);
  c.strokeStyle='rgba(138,90,43,.3)'; c.lineWidth=3; for(let y=40;y<470;y+=56){ c.beginPath(); c.moveTo(0,y); c.lineTo(1056,y); c.stroke(); }
  c.fillStyle='#a5d8ff'; c.strokeStyle='#8a5a2b'; c.lineWidth=8; c.beginPath(); c.roundRect(760,70,200,140,10); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(860,70); c.lineTo(860,210); c.moveTo(760,140); c.lineTo(960,140); c.stroke();
  c.fillStyle='#f4d58d'; c.fillRect(0,470,1056,250);
  c.strokeStyle='#e2b84a'; c.lineWidth=3; for(let k=0;k<70;k++){ const x=(k*151)%1056, y=480+(k*67)%230, a=(k%5-2)*.3; c.beginPath(); c.moveTo(x,y); c.lineTo(x+30*Math.cos(a),y+30*Math.sin(a)); c.stroke(); } }
/* Un grand carton de 100 œufs (10 boîtes dedans, on voit leurs bords) : (x, yBas) = le milieu du bas */
function cartonDe1E(c,x,yBas,w,h,{z=1,lueur=0,num='100'}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,yBas); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(-w/2-14,-h-30,w+28,h+44,22); c.fill(); }
  c.fillStyle='#ced4da'; for(let i=0;i<5;i++){ c.beginPath(); c.roundRect(-w/2+8+i*(w-16)/5,-h-12,(w-16)/5-6,22,5); c.fill(); }
  c.fillStyle='#c08550'; c.strokeStyle='#7a4a1e'; c.lineWidth=5; c.beginPath(); c.roundRect(-w/2,-h,w,h,8); c.fill(); c.stroke();
  c.strokeStyle='rgba(122,74,30,.5)'; c.lineWidth=3; c.beginPath(); c.moveTo(-w/2,-h*.82); c.lineTo(w/2,-h*.82); c.stroke();
  if(num){ const t=Math.min(w*.32,h*.42); c.fillStyle='rgba(33,37,41,.78)'; c.beginPath(); c.roundRect(-t*1.15,-h*.45-t*.6,t*2.3,t*1.2,t*.3); c.fill();
    ecrire(c,num,0,-h*.45+t*.05,t,CRAIE.jaune); }
  c.restore(); }
/* Une boîte de 10 œufs, debout (2 colonnes, 5 rangées), pleine : (x, y) = le centre ; pas = la place d'un œuf ; n = le nombre d'œufs dedans */
function boiteDixDe1E(c,x,y,pas,{z=1,lueur=0,n=10}={}){ const pos=boiteOeufsE(c,x,y,2,5,pas,{z,lueur}); if(z<=0) return pos;
  for(let k=0;k<n;k++) oeufE(c,pos[k][0],pos[k][1],pas*.8,{z}); return pos; }
/* Une suite de morceaux de texte écrits mot à mot, centrée sur x (chaque morceau à sa vraie largeur) */
function motsDe1E(c,T,x,y,parts,ts,taille,cols){ c.font=`800 ${taille}px "Segoe UI"`; const w=parts.map(s=>c.measureText(s).width+taille*.32), L=w.reduce((a,b)=>a+b,0);
  let xx=x-L/2; parts.forEach((s,k)=>{ const cx=xx+w[k]/2; xx+=w[k]; if(T>=ts[k]) ecrire(c,s,cx,y,taille,cols?cols[k]:CRAIE.blanc); }); }

FILMS['denombrer']=function(outils){
  const DUR={'00-accroche':12.98,'01-paquets':7.615,'02-compter':12.59,'03-cent':6.76,'04-question':17.94,'04b-reponse':10.295,
    '05-question':15.34,'05b-reponse':9.38,'06-appris':10.425,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-paquets':1.2,'02-compter':1.2,'03-cent':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,pq,co,ce,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:56px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tJe=m0('Je'), tNina0=m0('Nina'), tOeufs0=m0('œufs'), tCombien0=m0('Combien');
  const m1=(w,n=1)=>mot('01-paquets',w,n), tRange=m1('range'), tDix1=m1('Dix'), tTrois1=m1('Trois'), tQuatre1=m1('quatre');
  const m2=(w,n=1)=>mot('02-compter',w,n), tD10=m2('dix',3), tD20=m2('vingt'), tD30=m2('trente'), tPuis2=m2('Puis'),
    t31=m2('trente',2), t32=m2('trente-deux'), t33=m2('trente-trois'), t34=m2('trente-quatre'), t34b=m2('trente-quatre',2);
  const m3=(w,n=1)=>mot('03-cent',w,n), tDix3=m3('Dix'), tDe3=m3('dix'), tFait3=m3('fait'), tCarton3=m3('carton'), tCent3=m3('cent');
  const mq1=(w,n=1)=>mot('04-question',w,n), tDeuxQ=mq1('deux'), tCentQ=mq1('cent'), tCinqQ=mq1('cinq'), tDixQ=mq1('dix'), tTroisQ=mq1('trois');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), tDeux1=mr1('Deux'), tPlus1=mr1('plus'), tCinquante1=mr1('cinquante'), tPlus1b=mr1('plus',2), tTrois1r=mr1('trois'),
    t253=mr1('cinquante-trois'), tUn1=mr1('Un'), tVaut1=mr1('vaut'), tCent1=mr1('cent',2), tPas1=mr1('pas');
  const mq2=(w,n=1)=>mot('05-question',w,n), tQuatreQ=mq2('Quatre'), tDixQ2=mq2('dix'), tDouzeQ=mq2('douze');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), tDouze2=mr2('Douze'), tTrop2=mr2('trop'), tFais2=mr2('fais'), tCinq2=mr2('Cinq'), tDeux2=mr2('deux'), t52=mr2('cinquante-deux');
  const mA=(w,n=1)=>mot('06-appris',w,n), tFaisA=mA('fais'), tDixA=mA('dix'), tDixA2=mA('Dix',2), tCentA=mA('cent'), tCompteA=mA('compte'), tPuisA=mA('puis');
  const finTitre=tJe-.08;

  /* ---- les 34 œufs : en vrac sur la paille, puis rangés (3 boîtes de 10 + 4 seuls) ---- */
  const PAS=56, BX=i=>300+i*165, BY=360;
  const vrac=[]; for(let k=0;k<34;k++) vrac.push([210+((k*137)%800),548+((k*53)%140)]);
  const SEULS=[[760,420],[848,420],[936,420],[1024,420]];
  function lesOeufs(c,T){
    /* les boîtes (dès « range ») */
    const range=T>=tRange;
    const slots=[];
    for(let i=0;i<3;i++){ if(!range) break; const lu=T>=co&&T<tPuis2?((T>=[tD10,tD20,tD30][i])?.8:0):0;
      slots.push(...boiteOeufsE(c,BX(i),BY,2,5,PAS,{z:T>=pq+1?1:zoom(T,tRange+i*.12,.4),lueur:lu})); }
    for(let k=0;k<34;k++){ const [x0,y0]=vrac[k]; let x=x0, y=y0;
      if(range){ const [x1,y1]=k<30?slots[k]:SEULS[k-30]; const t=tRange+.3+k*.06, u=douxE(entreE(T,t,t+.55)); x=x0+(x1-x0)*u; y=y0+(y1-y0)*u-Math.sin(u*Math.PI)*50; }
      if(T<tOeufs0-.2) continue;
      const lu=(k>=30&&T>=co&&T>=[t31,t32,t33,t34][k-30]&&T<ce)?.8:0;
      oeufE(c,x,y,PAS*.9,{z:T>=pq?1:zoom(T,tOeufs0-.2+k*.04,.35),lueur:lu}); }
    if(T>=tDix1&&T<ce) for(let i=0;i<3;i++) rondNombreE(c,'10',BX(i),BY-200,38,{z:zoom(T,tDix1+i*.1,.4),coul:CRAIE.blanc});
    if(T>=tTrois1&&T<co) rondNombreE(c,'3',BX(1),90,44,{z:zoom(T,tTrois1,.5)});
    if(T>=tQuatre1&&T<co) rondNombreE(c,'4',892,330,44,{z:zoom(T,tQuatre1,.5)});
    if(T>=co){ [tD10,tD20,tD30].forEach((t,i)=>{ if(T>=t) ecrire(c,String(10*(i+1)),BX(i),BY+215,76*zoom(T,t,.4),'#2b8a3e'); });
      [t31,t32,t33,t34].forEach((t,i)=>{ if(T>=t) ecrire(c,String(31+i),SEULS[i][0],SEULS[i][1]+(i%2?116:70),44*zoom(T,t,.4),'#2b8a3e'); });
      if(T>=t34b){ bandeauE(c,840,190,330,120,entreE(T,t34b-.2,t34b+.1)); motsDe1E(c,T,840,192,['34','œufs'],[t34b,t34b+.3],80,[CRAIE.jaune,CRAIE.blanc]); } }
  }

  /* ---- question 1 : 2 cartons de 100, 5 boîtes de 10, 3 œufs ---- */
  const XC=[35,265], XQ=k=>-55+k*108, XO=[40,160,280];
  function question1(c,T){ const rep=T>=r1;
    const luC=rep&&T>=tDeux1&&T<tPlus1+.3?.9:0, luB=rep&&T>=tCinquante1&&T<tPlus1b+.2?.9:0, luO=rep&&T>=tTrois1r&&T<t253?.9:0;
    if(T>=tDeuxQ-.2) XC.forEach((x,i)=>cartonDe1E(c,x,300,220,180,{z:rep?1:zoom(T,tDeuxQ-.2+i*.15,.4),lueur:luC,num:T>=tCentQ?'100':''}));
    if(T>=tDeuxQ) rondNombreE(c,'2',440,215,36,{z:zoom(T,tDeuxQ,.5)});
    for(let k=0;k<5;k++){ const t=tCinqQ-.1+k*.1; if(T>=t) boiteDixDe1E(c,XQ(k),462,44,{z:rep?1:zoom(T,t,.4),lueur:luB}); }
    if(T>=tDixQ) for(let k=0;k<5;k++) ecrire(c,'10',XQ(k),330,38*zoom(T,tDixQ,.4),CRAIE.blanc);
    if(T>=tCinqQ) rondNombreE(c,'5',455,462,30,{z:zoom(T,tCinqQ,.5)});
    for(let k=0;k<3;k++){ const t=tTroisQ+k*.1; if(T>=t) oeufE(c,XO[k],652,80,{z:rep?1:zoom(T,t,.4),lueur:luO}); }
    if(T>=tTroisQ) rondNombreE(c,'3',420,652,34,{z:zoom(T,tTroisQ,.5)});
    if(rep&&T>=tDeux1){ const bas=T>=tUn1; bandeauE(c,190,56,540,92,1);
      if(!bas) motsDe1E(c,T,190,58,['200','+','50','+','3','=','253'],[tDeux1,tPlus1,tCinquante1,tPlus1b,tTrois1r,t253,t253],54,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
      else motsDe1E(c,T,190,58,['1 carton','=','100 œufs'],[tUn1,tVaut1,tCent1],52,[CRAIE.jaune,CRAIE.blanc,CRAIE.ok]); }
  }
  /* ---- question 2 : 4 boîtes de 10 et 12 œufs seuls ; réponse : 10 vont dans une 5e boîte ---- */
  const XB2=k=>-55+k*108, O12=[]; for(let k=0;k<12;k++) O12.push([-40+(k%6)*84,k<6?410:505]);
  function question2(c,T){ const rep=T>=r2, cinq=rep&&T>=tFais2;
    for(let k=0;k<4;k++){ const t=tQuatreQ-.1+k*.1; if(T>=t) boiteDixDe1E(c,XB2(k),205,42,{z:rep?1:zoom(T,t,.4)}); }
    if(T>=tDixQ2) for(let k=0;k<(cinq?5:4);k++) ecrire(c,'10',XB2(k),72,36*(k<4?zoom(T,tDixQ2,.4):zoom(T,tFais2,.4)),CRAIE.blanc);
    if(T>=tQuatreQ&&!cinq) rondNombreE(c,'4',455,205,30,{z:zoom(T,tQuatreQ,.5)});
    let slots=null; if(cinq) slots=boiteOeufsE(c,XB2(4),205,2,5,42,{z:zoom(T,tFais2,.4)});
    for(let k=0;k<12;k++){ const t=tDouzeQ+k*.06; if(T<t) continue; let [x,y]=O12[k];
      if(cinq&&k<10){ const tt=tFais2+.3+k*.08, u=douxE(entreE(T,tt,tt+.5)); x+=(slots[k][0]-x)*u; y+=(slots[k][1]-y)*u-Math.sin(u*Math.PI)*40; }
      else if(cinq&&k>=10){ const u=douxE(entreE(T,tFais2+1.2,tFais2+1.8)); x+=([110,230][k-10]-x)*u; y+=(450-y)*u; }
      const lu=rep&&T>=tDouze2&&T<tFais2?.8:(rep&&k>=10&&T>=tDeux2&&T<t52+.5?.8:0);
      oeufE(c,x,y,cinq&&k<10?34:72,{z:rep?1:zoom(T,t,.35),lueur:lu}); }
    if(T>=tDouzeQ&&!(cinq&&T>=tFais2+1.2)) rondNombreE(c,'12',452,458,30,{z:zoom(T,tDouzeQ,.5)});
    if(rep&&T>=tTrop2&&T<tCinq2){ bandeauE(c,190,640,260,96,1); ecrire(c,'trop !',190,642,70*zoom(T,tTrop2,.4),'#ff8787'); }
    if(rep&&T>=tCinq2){ bandeauE(c,190,630,540,160,1); motsDe1E(c,T,190,595,['5 boîtes','et 2 œufs'],[tCinq2,tDeux2],50,[CRAIE.jaune,CRAIE.blanc]);
      if(T>=t52) ecrire(c,'= 52',190,665,62*zoom(T,t52,.4),CRAIE.ok); }
  }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tFaisA) motsDe1E(c,T,528,190,['je fais des paquets de','10'],[tFaisA,tDixA],62,[CRAIE.blanc,CRAIE.jaune]);
      if(T>=tDixA2) motsDe1E(c,T,528,330,['10 paquets de 10','=','100'],[tDixA2,tCentA,tCentA],72,[CRAIE.jaune,CRAIE.blanc,CRAIE.ok]);
      if(T>=tCompteA) motsDe1E(c,T,528,470,['je compte les paquets,','puis les objets seuls'],[tCompteA,tPuisA],54,[CRAIE.blanc,CRAIE.blanc]);
      if(T>=tDixA2) for(let k=0;k<10;k++) boiteDixDe1E(c,123+k*90,630,16,{z:zoom(T,tDixA2+k*.07,.4)});
      tab.maj(); return; }
    if(T>=q2){ c.fillStyle='#1f3b2c'; c.fillRect(0,0,1056,720); question2(c,T); tab.maj(); return; }
    if(T>=q1){ c.fillStyle='#1f3b2c'; c.fillRect(0,0,1056,720); question1(c,T); tab.maj(); return; }

    poulaillerDe1E(c);
    if(T>=ce){ /* 10 boîtes de 10 dans un grand carton de 100 */
      const z=zoom(T,tCarton3,.4);
      if(T>=tCarton3){ c.save(); c.translate(528,560); c.scale(Math.min(1.1,z),Math.min(1.1,z)); c.fillStyle='#a0703c'; c.strokeStyle='#7a4a1e'; c.lineWidth=6;
        c.beginPath(); c.roundRect(-430,-360,860,330,14); c.fill(); c.stroke(); c.restore(); }
      for(let k=0;k<10;k++){ const t=tDix3+k*.1; if(T<t) continue; const x=208+(k%5)*160, y=k<5?260:385;
        boiteOeufsE(c,x,y,5,2,26,{z:zoom(T,t,.4)}).forEach(([a,b])=>oeufE(c,a,b,22,{z:zoom(T,t,.4)})); }
      if(T>=tCarton3){ c.save(); c.translate(528,560); c.scale(Math.min(1.1,z),Math.min(1.1,z)); c.fillStyle='#c08550'; c.strokeStyle='#7a4a1e'; c.lineWidth=6;
        c.beginPath(); c.roundRect(-450,-120,900,140,14); c.fill(); c.stroke(); c.restore();
        if(T>=tCent3){ bandeauE(c,528,510,240,100,1); ecrire(c,'100',528,512,90*zoom(T,tCent3,.4),CRAIE.jaune); } }
      bandeauE(c,528,72,720,104,entreE(T,tDix3-.2,tDix3+.1));
      motsDe1E(c,T,528,74,['10 boîtes','de 10','=','100'],[tDix3,tDe3,tFait3,tCent3],70,[CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
      tab.maj(); return; }
    if(T<pq) pouleE(c,940,600,.55,{assise:1,T});
    eleveuseDe1E(c,110,700,1.35,{z:zoom(T,tNina0-.3,.4),salut:T>=tNina0&&T<tNina0+1.6?1:0,T});
    lesOeufs(c,T);
    if(T>=tCombien0&&T<pq) ecrire(c,'?',620,250,200*zoom(T,tCombien0,.5),'#e67700');
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); qa.jusque('Combien'); const phrase1=[qa("Combien d'œufs ?")]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); qb.jusque('Combien'); const phrase2=[qb("Combien d'œufs ?")]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['10',tqa('A',2),tqa('dix',2)],['253',tqa('B'),tqa('cinquante-trois')],['235',tqa('C'),tqa('trente-cinq')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE('200 + 50 + 3 = 253',[tDeux1,tPlus1,tCinquante1,tPlus1b,tTrois1r,t253,t253])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['412',tqb('A'),tqb('douze',2)],['16',tqb('B'),tqb('seize')],['52',tqb('C'),tqb('cinquante-deux')]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE('5 boîtes et 2 œufs : 52',[tCinq2,tDeux2-.15,tDeux2,t52,t52])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-compter')-.4,'Faire des<br>paquets<br>de 10');
  return { clips,FIN,titre:"Les œufs de l'éleveuse",ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,pq,co,ce,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=t34b&&T<ce)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
