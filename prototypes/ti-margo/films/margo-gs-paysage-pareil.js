/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 05 : « Les animaux de la soigneuse » (notion « Comparer des quantités »,
   micro gs_quantite_meme_nombre), 16/12/2026. Voix (« Go, lance » du 16/12) : manim/voix/margo-gs-pareil-paysage.json.
   Sarah, soigneuse au zoo. Trois éléphants énormes, trois fourmis dans la loupe : le même nombre (la taille ne change rien).
   Quatre flamants serrés, quatre écartés : le même nombre (la place ne change rien).
   Q1 : quatre girafes serrées, quatre souris écartées → C (deux mains qui tapent).
   Q2 : six manchots serrés, cinq phoques écartés (rangée plus longue) → A (le manchot).
   Ceinture jaune. Compte à rebours 10 s. Rien à lire sauf les chiffres.
   Grands dessins : pendant une question et sa réponse, la caméra s'approche (tableau visible de x = -103 à 1159) ; la carte
   occupe x > 745 et y < 505 : le petit groupe serré est à sa gauche, la longue rangée passe dessous.
   ============================================================ */

FILMS['pareil']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':13.03,'01-gros-petits':24.085,'02-meme':10.365,'03-place':16.465,'04-question':25.75,'04b-reponse':33.97,
    '05-question':24.94,'05b-reponse':40.67,'06-appris':10.655,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-gros-petits':1.2,'02-meme':1.2,'03-place':1.4,
    '04-question':10.4,'04b-reponse':1.4,'05-question':10.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {mot}=voixDe(A);
  /* chaque mot de la phrase a son instant ; un mot sans instant prend le dernier donné */
  const phraseP=(txt,ts)=>{ const t=[...ts]; while(t.length<txt.split(' ').length) t.push(t[t.length-1]); return phraseE(txt,t); };
  const [acc,gp,mem,pla,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#titre{font-size:52px;} #carte .choix{font-size:60px!important;min-height:100px;line-height:1.08;} #carte .q{font-size:72px!important;line-height:1.12;} #carte #pause{font-size:64px;}'; document.head.append(css);

  /* un compte « Un. Et encore un, ça fait deux… » : mots des nombres, rang de la première occurrence de chacun, rang du premier « encore » */
  const compte=(mf,mots,rangs,e0)=>{ const d=mots.map((w,k)=>mf(w,rangs[k])); return [d,d.map((t,k)=>k===0?t-.55:mf('encore',e0+k-1))]; };
  const m0=(w,k=1)=>mot('00-accroche',w,k), tZoo0=m0('zoo'), tSarah0=m0('Sarah'), tSoigneuse0=m0('soigneuse'), tAnimaux0=m0('animaux'), tMeme0=m0('même');
  const m1=(w,k=1)=>mot('01-gros-petits',w,k), tElephants1=m1('éléphants'), tGros1=m1('gros'), tLoupe1=m1('loupe'), tFourmis1=m1('fourmis');
  const [ditsE,touchE]=compte(m1,['un','deux','trois'],[1,1,1],1), [ditsF,touchF]=compte(m1,['une','deux','trois'],[1,2,2],3);
  const m2=(w,k=1)=>mot('02-meme',w,k), tTrois2=m2('Trois'), tTroisF2=m2('trois',2), tMeme2=m2('même'), tTaille2=m2('taille');
  const m3=(w,k=1)=>mot('03-place',w,k), tIci3=m3('Ici'), tLa3=m3('la',2), tLongue3=m3('longue'), tQuatre3=m3('quatre'), tQuatreB3=m3('quatre',2), tSerres3=m3('Serrés',2), tMeme3=m3('même');
  const mq1=(w,k=1)=>mot('04-question',w,k), tYQ1=mq1('Y'), tNombreQ1=mq1('nombre'), tTapeQ1=mq1('tape');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tC1=mr1('C'), tQuatreG1=mr1('quatre',3), tQuatreS1=mr1('quatre',4), tMeme1=mr1('même'), tGrandes1=mr1('grandes');
  const [ditsG,touchG]=compte(mr1,['une','deux','trois','quatre'],[1,1,1,1],1), [ditsS,touchS]=compte(mr1,['une','deux','trois','quatre'],[5,2,2,2],4);
  const mq2=(w,k=1)=>mot('05-question',w,k), tManchotsQ2=mq2('manchots'), tPhoquesQ2=mq2('phoques'), tYQ2=mq2('Y'), tNombreQ2=mq2('nombre'), tMontreQ2=mq2('Montre');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tA2=mr2('A'), tMets2=mr2('mets'), tReste2=mr2('reste'), tPlus2=mr2('plus'), tCourte2=mr2('courte');
  const [ditsM,touchM]=compte(mr2,['un','deux','trois','quatre','cinq','six'],[1,1,1,1,1,1],1), [ditsP,touchP]=compte(mr2,['un','deux','trois','quatre','cinq'],[7,2,2,2,2],6);
  const mA=(w,k=1)=>mot('06-appris',w,k), tAutantA=mA('autant'), tGrosA=mA('Gros'), tSerresA=mA('serrés');
  const finTitre=tZoo0-.1;

  /* ---------- dessins locaux (suffixe PA) ---------- */
  const halo=(c,x,y,rx,ry,l)=>{ if(l<=0) return; c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,l)})`; c.beginPath(); c.ellipse(x,y,rx,ry,0,0,7); c.fill(); };
  function zooPA(c,{sol=600,barriere=true,arbres=true}={}){ c.fillStyle='#d0ebff'; c.fillRect(-200,-200,1456,1120);
    c.fillStyle='#ffd43b'; c.beginPath(); c.arc(960,80,48,0,7); c.fill();
    if(arbres) for(const [x,r] of [[60,90],[980,80]]){ c.fillStyle='#8a5a2b'; c.fillRect(x-12,sol-200,24,200); c.fillStyle='#40c057'; c.beginPath(); c.arc(x,sol-220,r,0,7); c.fill(); }
    c.fillStyle='#b2f2bb'; c.fillRect(-200,sol,1456,600); c.fillStyle='#8ce99a'; c.fillRect(-200,sol+50,1456,600);
    if(barriere){ c.strokeStyle='#a0663a'; c.lineWidth=8; c.beginPath(); c.moveTo(-40,sol-70); c.lineTo(1100,sol-70); c.moveTo(-40,sol-30); c.lineTo(1100,sol-30); c.stroke();
      c.fillStyle='#8a5a2b'; for(let x=10;x<1080;x+=120) c.fillRect(x-7,sol-95,14,95); } }
  function elephantPA(c,x,yBas,s=1,{lueur=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); halo(c,0,-85,120,100,lueur);
    c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=4;
    for(const dx of [-58,-26,24,54]){ c.beginPath(); c.roundRect(dx-13,-60,26,60,6); c.fill(); c.stroke(); }
    c.beginPath(); c.ellipse(-4,-92,84,52,0,0,7); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(82,-110); c.quadraticCurveTo(116,-60,100,-14); c.lineTo(86,-16); c.quadraticCurveTo(96,-62,66,-96); c.fill(); c.stroke();
    c.beginPath(); c.arc(70,-122,36,0,7); c.fill(); c.stroke();
    c.fillStyle='#ced4da'; c.beginPath(); c.ellipse(46,-118,24,34,-.2,0,7); c.fill(); c.stroke();
    c.fillStyle='#212529'; c.beginPath(); c.arc(84,-130,5,0,7); c.fill();
    c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.moveTo(-86,-96); c.lineTo(-100,-70); c.stroke(); c.restore(); }
  function fourmiPA(c,x,y,s=1,{lueur=0}={}){ c.save(); c.translate(x,y); c.scale(s,s); halo(c,0,0,30,20,lueur);
    c.strokeStyle='#212529'; c.lineWidth=2.5; for(const dx of [-6,0,6]){ c.beginPath(); c.moveTo(dx,0); c.lineTo(dx-6,12); c.moveTo(dx,0); c.lineTo(dx+6,-12); c.stroke(); }
    c.fillStyle='#212529'; c.beginPath(); c.ellipse(-12,0,8,6,0,0,7); c.ellipse(0,0,5,4,0,0,7); c.ellipse(11,-1,6,5,0,0,7); c.fill();
    c.beginPath(); c.moveTo(15,-4); c.lineTo(20,-11); c.stroke(); c.restore(); }
  function loupePA(c,x,y,R){ c.strokeStyle='#8a5a2b'; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(x+R*.72,y+R*.72); c.lineTo(x+R*1.25,y+R*1.25); c.stroke(); c.lineCap='butt';
    c.fillStyle='rgba(231,245,255,.85)'; c.strokeStyle='#495057'; c.lineWidth=12; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.stroke();
    c.fillStyle='#d8f5a2'; c.beginPath(); c.arc(x,y,R-8,.15,Math.PI-.15); c.fill();
    c.strokeStyle='rgba(255,255,255,.8)'; c.lineWidth=8; c.beginPath(); c.arc(x,y,R*.78,3.6,4.4); c.stroke(); }
  function flamantPA(c,x,yBas,s=1,{lueur=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); halo(c,0,-110,60,110,lueur);
    c.strokeStyle='#e64980'; c.lineWidth=5; c.beginPath(); c.moveTo(0,-90); c.lineTo(0,0); c.moveTo(0,-60); c.lineTo(-14,-46); c.lineTo(0,-40); c.stroke();
    c.fillStyle='#faa2c1'; c.strokeStyle='#d6336c'; c.lineWidth=3; c.beginPath(); c.ellipse(-4,-108,36,24,-.15,0,7); c.fill(); c.stroke();
    c.strokeStyle='#faa2c1'; c.lineWidth=11; c.lineCap='round'; c.beginPath(); c.moveTo(22,-118); c.quadraticCurveTo(40,-150,14,-170); c.quadraticCurveTo(-4,-190,16,-200); c.stroke(); c.lineCap='butt';
    c.fillStyle='#faa2c1'; c.beginPath(); c.arc(18,-202,12,0,7); c.fill();
    c.fillStyle='#212529'; c.beginPath(); c.moveTo(26,-206); c.lineTo(40,-198); c.lineTo(28,-194); c.closePath(); c.fill();
    c.beginPath(); c.arc(20,-205,2.5,0,7); c.fill(); c.restore(); }
  function girafePA(c,x,yBas,s=1,{lueur=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); halo(c,0,-140,62,150,lueur);
    c.fillStyle='#fcc419'; c.strokeStyle='#a0612b'; c.lineWidth=3;
    for(const dx of [-24,-10,10,24]){ c.beginPath(); c.roundRect(dx-5,-80,10,80,4); c.fill(); c.stroke(); }
    c.beginPath(); c.ellipse(0,-100,36,30,0,0,7); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(6,-120); c.lineTo(14,-245); c.lineTo(32,-245); c.lineTo(28,-112); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.ellipse(28,-252,24,15,.25,0,7); c.fill(); c.stroke();
    c.fillStyle='#a0612b'; for(const [dx,dy,r] of [[-14,-104,7],[8,-90,6],[14,-112,5],[-2,-120,5],[20,-160,5],[18,-200,5],[24,-228,4]]){ c.beginPath(); c.arc(dx,dy,r,0,7); c.fill(); }
    c.strokeStyle='#a0612b'; c.lineWidth=3; c.beginPath(); c.moveTo(18,-262); c.lineTo(16,-276); c.moveTo(28,-264); c.lineTo(28,-278); c.stroke();
    c.fillStyle='#212529'; c.beginPath(); c.arc(32,-256,3,0,7); c.fill(); c.restore(); }
  function sourisPA(c,x,yBas,s=1,{lueur=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); halo(c,0,-18,44,30,lueur);
    c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.moveTo(-26,-8); c.quadraticCurveTo(-48,-2,-46,-22); c.stroke();
    c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=2.5; c.beginPath(); c.ellipse(0,-16,28,16,0,0,7); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(18,-24); c.lineTo(42,-12); c.lineTo(18,-4); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#ffc9c9'; c.beginPath(); c.arc(14,-32,9,0,7); c.fill(); c.stroke();
    c.fillStyle='#212529'; c.beginPath(); c.arc(28,-17,2.5,0,7); c.arc(42,-12,3,0,7); c.fill(); c.restore(); }
  function manchotPA(c,x,yBas,s=1,{lueur=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); halo(c,0,-50,40,62,lueur);
    c.fillStyle='#f08c00'; c.beginPath(); c.ellipse(-9,-3,10,5,0,0,7); c.ellipse(9,-3,10,5,0,0,7); c.fill();
    c.fillStyle='#212529'; c.beginPath(); c.ellipse(0,-46,26,44,0,0,7); c.fill();
    c.fillStyle='#fff'; c.beginPath(); c.ellipse(0,-40,17,34,0,0,7); c.fill();
    c.fillStyle='#212529'; c.beginPath(); c.arc(0,-86,18,0,7); c.fill();
    c.fillStyle='#fff'; c.beginPath(); c.arc(-6,-89,5,0,7); c.arc(6,-89,5,0,7); c.fill();
    c.fillStyle='#212529'; c.beginPath(); c.arc(-6,-89,2.4,0,7); c.arc(6,-89,2.4,0,7); c.fill();
    c.fillStyle='#f08c00'; c.beginPath(); c.moveTo(-5,-82); c.lineTo(5,-82); c.lineTo(0,-74); c.closePath(); c.fill(); c.restore(); }
  function phoquePA(c,x,yBas,s=1,{lueur=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); halo(c,0,-26,62,36,lueur);
    c.fillStyle='#868e96'; c.strokeStyle='#495057'; c.lineWidth=3;
    c.beginPath(); c.moveTo(-40,-10); c.lineTo(-60,-24); c.lineTo(-58,0); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.ellipse(-4,-18,42,18,0,0,7); c.fill(); c.stroke();
    c.beginPath(); c.ellipse(32,-40,18,16,0,0,7); c.fill(); c.stroke();
    c.beginPath(); c.ellipse(8,-4,12,5,.4,0,7); c.fill();
    c.fillStyle='#212529'; c.beginPath(); c.arc(38,-44,3,0,7); c.arc(48,-37,3.5,0,7); c.fill(); c.restore(); }
  function glacePA(c,x,yBas,w){ c.fillStyle='#e7f5ff'; c.strokeStyle='#74c0fc'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,yBas-6,w,40,10); c.fill(); c.stroke(); }
  function rocherPA(c,x,yBas,w){ c.fillStyle='#ced4da'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.moveTo(x-w/2,yBas+40); c.quadraticCurveTo(x-w/2+10,yBas-8,x,yBas-6); c.quadraticCurveTo(x+w/2-10,yBas-8,x+w/2,yBas+40); c.closePath(); c.fill(); c.stroke(); }
  function eauPA(c,sol){ c.fillStyle='#a5d8ff'; c.fillRect(-200,sol,1456,600); c.strokeStyle='rgba(255,255,255,.6)'; c.lineWidth=4; for(let k=0;k<3;k++){ c.beginPath(); c.moveTo(-40,sol+40+k*50); c.lineTo(1100,sol+40+k*50); c.stroke(); } }
  const lienPA=(c,a,b,u)=>{ if(u<=0) return; u=Math.min(1,u); c.strokeStyle='#e8590c'; c.lineWidth=5; c.setLineDash([12,9]); c.beginPath(); c.moveTo(...a); c.lineTo(a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u); c.stroke(); c.setLineDash([]); };
  const flecheLongPA=(c,x0,x1,y)=>{ c.strokeStyle='#e03131'; c.fillStyle='#e03131'; c.lineWidth=6; c.beginPath(); c.moveTo(x0+16,y); c.lineTo(x1-16,y); c.stroke();
    for(const [x,d] of [[x0,1],[x1,-1]]){ c.beginPath(); c.moveTo(x,y); c.lineTo(x+d*26,y-14); c.lineTo(x+d*26,y+14); c.closePath(); c.fill(); } };
  function tapePA(c,x,y,s,T,{actif=true}={}){ const e=actif?Math.abs(Math.sin(T*6))*40*s:0;
    mainLeveeE(c,x-40*s-e,y,1.6*s,5,'#4dabf7',{a:.35}); mainLeveeE(c,x+40*s+e,y,1.6*s,5,'#4dabf7',{droite:false,a:-.35});
    if(e<10*s){ c.strokeStyle='#ffd43b'; c.lineWidth=6; c.lineCap='round'; for(const [dx,dy] of [[-50,-190],[0,-215],[50,-190]]){ c.beginPath(); c.moveTo(x+dx*.6*s,y+dy*.8*s); c.lineTo(x+dx*s,y+dy*s); c.stroke(); } c.lineCap='butt'; } }

  /* ---------- les scènes ---------- */
  const ELE=[[62,670],[232,395],[402,670]], SE=1.38, LOU=[872,350,212], FOU=[[790,400],[880,270],[955,410]];
  const FLS=[0,1,2,3].map(k=>[40+k*116,322]), FLE=[0,1,2,3].map(k=>[40+k*286,676]), SF=1.32;
  const GIR=[0,1,2,3].map(k=>[30+k*126,428]), SOU=[0,1,2,3].map(k=>[20+k*320,694]);
  const MAN=[0,1,2,3,4,5].map(k=>[-38+k*108,336]), PHO=[0,1,2,3,4].map(k=>[20+k*246,686]);

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris : trois dessins sans texte */
      zooPA(c,{barriere:false,arbres:false});
      if(T>=tAutantA) tapePA(c,720,350,1.25,T,{actif:T<tGrosA});
      if(T>=tGrosA){ elephantPA(c,60,345,1.4*zoom(T,tGrosA,.45)); fourmiPA(c,400,270,3); lienPA(c,[236,190],[352,262],entreE(T,tGrosA+.3,tGrosA+1)); }
      if(T>=tSerresA){ for(let k=0;k<4;k++){ flamantPA(c,-50+k*74,700,1.05); flamantPA(c,520+k*195,700,1.05); } }
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=pla){ /* 03 : flamants serrés, flamants écartés ; quatre et quatre ; ils se rapprochent */
      zooPA(c,{barriere:false,arbres:false,sol:340}); eauPA(c,360);
      const v=douxE(entreE(T,tSerres3,tSerres3+1.4));
      FLS.forEach(([x,y],k)=>{ if(T>=tIci3) flamantPA(c,x,y,SF,{lueur:T>=tIci3&&T<tLa3?.5:(T>=tMeme3?.6:0)}); });
      FLE.forEach(([x,y],k)=>{ if(T>=tLa3){ const xx=x+(FLS[k][0]-x)*v; flamantPA(c,xx,y,SF,{lueur:T>=tLa3&&T<tLongue3+1?.5:(T>=tMeme3?.6:0)}); } });
      if(T>=tLongue3&&T<tSerres3) flecheLongPA(c,FLE[0][0]-50,FLE[3][0]+60,698);
      if(T>=tQuatre3) bulleNbGS(c,600,180,4,{r:78,z:zoom(T,tQuatre3,.45),lueur:T>=tMeme3?1:0});
      if(T>=tQuatreB3) bulleNbGS(c,1076+(600-1076)*v,530,4,{r:78-8*(1-v),z:zoom(T,tQuatreB3,.45),lueur:T>=tMeme3?1:0});
      tab.maj(); return; }
    if(T>=gp){ /* 01-02 : trois éléphants, trois fourmis dans la loupe ; on compte ; c'est le même nombre */
      zooPA(c,{arbres:false,barriere:false,sol:300});
      const enM=T>=mem, liens=()=>{ if(enM&&T>=tMeme2) ELE.forEach(([x,y],i)=>lienPA(c,[x+40,y-130],FOU[i],entreE(T,tMeme2+i*.3,tMeme2+i*.3+.8))); };
      liens(); /* derrière les éléphants */
      ELE.forEach(([x,y],i)=>{ if(T>=tElephants1) elephantPA(c,x,y,SE,{lueur:enM&&T>=tTrois2&&T<tTroisF2+.8?1:(T>=ditsE[i]&&!enM?.3:0)});
        if(!enM&&T>=touchE[i]-.05&&T<touchE[i]+.55) mainToucheGS(c,x+96,y-176,1); });
      if(T>=tLoupe1){ loupePA(c,...LOU); c.save(); c.beginPath(); c.arc(LOU[0],LOU[1],LOU[2]-6,0,7); c.clip(); liens(); c.restore();
        FOU.forEach(([x,y],i)=>{ if(T>=tFourmis1-.2) fourmiPA(c,x,y,3.4,{lueur:enM&&T>=tTroisF2&&T<tTroisF2+1.4?1:(T>=ditsF[i]&&!enM?.5:0)});
          if(!enM&&T>=touchF[i]-.05&&T<touchF[i]+.55) mainToucheGS(c,x+4,y-16,.9); }); }
      const nE=enM?3:nbDitGS(T,ditsE), nF=enM?3:nbDitGS(T,ditsF);
      if(nE) bulleNbGS(c,30,110,nE,{r:72,z:enM?1:zoom(T,ditsE[nE-1],.45),lueur:enM&&T>=tTrois2?1:0});
      if(nF) bulleNbGS(c,600,110,nF,{r:68,z:enM?1:zoom(T,ditsF[nF-1],.45),lueur:enM&&T>=tTroisF2?1:0});
      tab.maj(); return; }
    /* l'accroche : le zoo, Sarah avec son seau ; un éléphant passe derrière */
    zooPA(c);
    if(T>=tAnimaux0){ const u=douxE(entreE(T,tAnimaux0-.2,tAnimaux0+1.4)); girafePA(c,470,610,1.85); elephantPA(c,-60+150*u,660,1.5); flamantPA(c,660,690,1.5); }
    if(T>=tSarah0){ personneGS(c,880,700,1.5,{haut:'#2f9e44',tablier:false,cheveux:'#212529',peau:'#c68a5a',bras:T>=tSoigneuse0&&T<tSoigneuse0+1.6?.6:0});
      seauE(c,1030,700,105); }
    tab.maj();
  }

  /* Q1 (x < 470) : quatre girafes serrées dans l'enclos, quatre souris écartées dans l'herbe */
  function question1(c,T){ const enR=T>=r1; zooPA(c,{sol:440,arbres:false,barriere:false});
    GIR.forEach(([x,y],i)=>{ girafePA(c,x,y,1.36,{lueur:enR&&T>=tMeme1?.8:(enR&&T>=ditsG[i]?.35:0)});
      if(enR&&T>=touchG[i]-.05&&T<touchG[i]+.55&&T<tQuatreG1) mainToucheGS(c,x+2,y-150,.95); });
    SOU.forEach(([x,y],i)=>{ sourisPA(c,x,y,2.2,{lueur:enR&&T>=tMeme1?.8:(enR&&T>=ditsS[i]?.35:0)});
      if(enR&&T>=touchS[i]-.05&&T<touchS[i]+.55&&T<tQuatreG1) mainToucheGS(c,x+4,y-50,.9); });
    if(!enR) return;
    if(T>=tQuatreS1) GIR.forEach(([x,y],i)=>lienPA(c,[x,y+4],[SOU[i][0],SOU[i][1]-96],entreE(T,tQuatreS1+.4+i*.25,tQuatreS1+1.1+i*.25)));
    const nG=nbDitGS(T,ditsG), nS=nbDitGS(T,ditsS);
    if(nG) bulleNbGS(c,600,200,nG,{r:74,z:zoom(T,ditsG[nG-1],.45),lueur:T>=tQuatreG1?1:0});
    if(nS){ const g=entreE(T,tQuatreS1-.05,tQuatreS1+.4); bulleNbGS(c,815-175*g,555-160*g,nS,{r:56,z:zoom(T,ditsS[nS-1],.45),lueur:T>=tQuatreS1?1:0}); }
  }
  /* Q2 (x < 470) : six manchots serrés sur la glace, cinq phoques écartés sur le rocher ; chaque phoque vient sous un manchot */
  function question2(c,T){ const enR=T>=r2; zooPA(c,{sol:250,barriere:false,arbres:false}); eauPA(c,260);
    glacePA(c,232,342,680); rocherPA(c,512,694,1250);
    const v=enR?douxE(entreE(T,tMets2,tMets2+1.6)):0, seul=enR&&T>=tReste2;
    MAN.forEach(([x,y],i)=>{ manchotPA(c,x,y,1.98,{lueur:seul&&i===5?1:(enR&&T>=tPlus2&&T<tCourte2+1?.6:(enR&&T>=ditsM[i]&&T<tMets2?.35:0))});
      if(enR&&T>=touchM[i]-.05&&T<touchM[i]+.55&&T<tMets2) mainToucheGS(c,x+4,y-176,.8); });
    PHO.forEach(([x,y],i)=>{ const px=x+(MAN[i][0]-x)*v, py=y+(486-y)*v, s=1.65-.75*v;
      phoquePA(c,px,py,s,{lueur:enR&&T>=ditsP[i]&&T<tMets2?.35:0});
      if(enR&&T>=touchP[i]-.05&&T<touchP[i]+.55&&T<tMets2) mainToucheGS(c,x+50,y-84,.8); });
    if(!enR) return;
    if(seul){ c.strokeStyle='#e03131'; c.lineWidth=6; c.setLineDash([12,9]); c.beginPath(); c.ellipse(MAN[5][0],MAN[5][1]-102,60,124,0,0,7); c.stroke(); c.setLineDash([]); }
    const nM=nbDitGS(T,ditsM), nP=nbDitGS(T,ditsP);
    if(nM) bulleNbGS(c,656,200,nM,{r:68,z:zoom(T,ditsM[nM-1],.45),lueur:T>=tPlus2?1:0});
    if(nP) bulleNbGS(c,890+(650-890)*v,552,nP,{r:54,z:zoom(T,ditsP[nP-1],.45)});
  }

  /* les choix en dessins */
  const svgGir=`<svg width="70" height="100" viewBox="0 0 70 100" style="vertical-align:middle"><g fill="#fcc419" stroke="#a0612b" stroke-width="2.5"><rect x="14" y="66" width="7" height="32" rx="3"/><rect x="38" y="66" width="7" height="32" rx="3"/><ellipse cx="30" cy="62" rx="22" ry="14"/><path d="M36 54 L42 14 L52 14 L48 56 Z"/><ellipse cx="50" cy="12" rx="14" ry="9"/></g><g fill="#a0612b"><circle cx="22" cy="60" r="4"/><circle cx="34" cy="66" r="3.5"/><circle cx="45" cy="34" r="3"/></g><circle cx="54" cy="10" r="2.2" fill="#212529"/></svg>`;
  const svgSou=`<svg width="100" height="64" viewBox="0 0 100 64" style="vertical-align:middle"><path d="M22 44 Q4 52 6 30" stroke="#868e96" stroke-width="3" fill="none"/><ellipse cx="48" cy="42" rx="28" ry="16" fill="#adb5bd" stroke="#495057" stroke-width="2.5"/><path d="M66 34 L92 46 L66 54 Z" fill="#adb5bd" stroke="#495057" stroke-width="2.5"/><circle cx="62" cy="24" r="9" fill="#ffc9c9" stroke="#495057" stroke-width="2.5"/><circle cx="76" cy="41" r="2.6" fill="#212529"/><circle cx="92" cy="46" r="3" fill="#212529"/></svg>`;
  const svgMan=`<svg width="60" height="100" viewBox="0 0 60 100" style="vertical-align:middle"><ellipse cx="22" cy="96" rx="9" ry="4" fill="#f08c00"/><ellipse cx="38" cy="96" rx="9" ry="4" fill="#f08c00"/><ellipse cx="30" cy="62" rx="24" ry="34" fill="#212529"/><ellipse cx="30" cy="66" rx="15" ry="26" fill="#fff"/><circle cx="30" cy="24" r="16" fill="#212529"/><circle cx="24" cy="21" r="4.5" fill="#fff"/><circle cx="36" cy="21" r="4.5" fill="#fff"/><path d="M25 28 H35 L30 36 Z" fill="#f08c00"/></svg>`;
  const svgPho=`<svg width="120" height="66" viewBox="0 0 120 66" style="vertical-align:middle"><g fill="#868e96" stroke="#495057" stroke-width="2.5"><path d="M24 48 L4 34 L6 60 Z"/><ellipse cx="58" cy="44" rx="40" ry="17"/><ellipse cx="92" cy="22" rx="17" ry="15"/></g><circle cx="97" cy="18" r="3" fill="#212529"/><circle cx="108" cy="26" r="3.5" fill="#212529"/></svg>`;
  const svgTape=`<svg width="120" height="88" viewBox="0 0 120 88" style="vertical-align:middle"><g stroke="#ffd43b" stroke-width="5" stroke-linecap="round"><path d="M60 4 V16"/><path d="M34 10 L42 20"/><path d="M86 10 L78 20"/></g>`+
    `<g transform="translate(56 50) rotate(-18)"><rect x="-26" y="-22" width="26" height="40" rx="10" fill="#f1c27d" stroke="#a0612b" stroke-width="2.5"/><rect x="-24" y="-34" width="8" height="18" rx="4" fill="#f1c27d" stroke="#a0612b" stroke-width="2"/><rect x="-14" y="-38" width="8" height="22" rx="4" fill="#f1c27d" stroke="#a0612b" stroke-width="2"/><rect x="-26" y="16" width="26" height="12" rx="4" fill="#4dabf7"/></g>`+
    `<g transform="translate(64 50) rotate(18) scale(-1 1)"><rect x="-26" y="-22" width="26" height="40" rx="10" fill="#f1c27d" stroke="#a0612b" stroke-width="2.5"/><rect x="-24" y="-34" width="8" height="18" rx="4" fill="#f1c27d" stroke="#a0612b" stroke-width="2"/><rect x="-14" y="-38" width="8" height="22" rx="4" fill="#f1c27d" stroke="#a0612b" stroke-width="2"/><rect x="-26" y="16" width="26" height="12" rx="4" fill="#4dabf7"/></g></svg>`;

  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:10,bonne:2,tBon:tC1-r1,
      phrase:[phraseP('🦒 🐭 ?',[tYQ1,tNombreQ1])],pause:[phraseP('👏',[tTapeQ1])],
      choix:[[svgGir,tqa('A'),tqa('girafe')],[svgSou,tqa('B'),tqa('souris',3)],[svgTape,tqa('C'),tqa('tapent')]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:[phraseP('4 🦒 4 🐭',[tQuatreG1,tQuatreS1])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:10,bonne:0,tBon:tA2-r2,
      phrase:[phraseP('🐧 🦭 ?',[tYQ2,tNombreQ2])],pause:[phraseP('👉 👏',[tMontreQ2])],
      choix:[[svgMan,tqb('A'),tqb('manchot')],[svgPho,tqb('B'),tqb('phoque')],[svgTape,tqb('C'),tqb('tapent')]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseP('6 🐧',[tPlus2,tPlus2])],suite:[] }
  ];

  miniPaysageE(outils,gp+8,`Le même<br>nombre${NBSP}?<div style="font-size:150px;margin-top:10px">🐘🐜</div>`);
  return { clips,FIN,titre:'Les animaux de la soigneuse',ceinture:1,finTitre,groupes:[],finClip:'07-abonne',
    cuts:[finTitre,gp,mem,pla,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      if(T>=q1&&T<ap&&!window.MINI){ scene.x=-30; scene.cacherOmbre=true; cam.x=1.85; cam.y=2.75; cam.d=3.58; cam.e=0; } /* cadrage rapproché */
      if(dansF) scene.x+=.32;
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
