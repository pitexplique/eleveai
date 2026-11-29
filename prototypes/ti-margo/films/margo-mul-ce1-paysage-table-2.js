/* ============================================================
   Série Ti Margo, multiplication CE1 — PAYSAGE 05 : « Le magasin de chaussures » (micro ce1_table_2), 29/11/2026.
   Voix (validée) : manim/voix/margo-mul-ce1-table-2-paysage.json.
   Le vendeur range 6 paires : de 2 en 2 (2, 4, 6, 8, 10, 12, bonds sur une droite), 6 × 2 = 12 ; la table de 2 = les doubles : 6 × 2 = 6 + 6.
   Questions : 8 × 2 → C (16) ; 2 × ? = 14 → B (7). « × » écrit, la voix dit « fois ». Ceinture blanche.
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */
/* Une formule écrite mot à mot (comme formuleE), mais chaque morceau prend au moins sa vraie largeur */
function formuleM(c,T,x0,y,toks,ts,taille=90,cols=null){ c.font=`800 ${taille}px "Segoe UI"`;
  const w=toks.map(s=>Math.max(s.length>1?taille*(.42+.5*s.length):taille*.98,c.measureText(s).width+taille*.32)), L=w.reduce((a,b)=>a+b,0);
  let x=x0-L/2; toks.forEach((s,k)=>{ const cx=x+w[k]/2; x+=w[k]; if(T<ts[k]) return; const fin=k===toks.length-1;
    ecrire(c,s,cx,y,taille*(fin?1.08*zoom(T,ts[k],.4):1),cols?cols[k]:(fin?CRAIE.ok:CRAIE.blanc)); }); }

/* Une chaussure de sport vue de côté : (x, yBas) = le milieu de la semelle ; longueur ≈ 100 × s ; dir = 1 pointe à droite ; chausson = pompon */
function chaussureE_t2(c,x,yBas,s,coul,{dir=1,z=1,lueur=0,chausson=false}={}){ if(z<=0) return; const q=s*Math.min(1.12,z);
  c.save(); c.translate(x,yBas); c.scale(q*dir,q);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.ellipse(0,-26,64,42,0,0,7); c.fill(); }
  c.fillStyle=chausson?'#fff0f6':'#f8f9fa'; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=3;
  c.beginPath(); c.roundRect(-50,-12,100,12,6); c.fill(); c.stroke();
  c.fillStyle=coul; c.beginPath(); c.moveTo(-48,-12); c.lineTo(-46,-52); c.quadraticCurveTo(-30,-58,-14,-50); c.lineTo(10,-32); c.quadraticCurveTo(44,-30,50,-12); c.closePath(); c.fill(); c.stroke();
  if(chausson){ c.fillStyle='#fff'; c.beginPath(); c.arc(22,-34,11,0,7); c.fill(); c.stroke(); }
  else { c.strokeStyle='#fff'; c.lineWidth=3; for(let i=0;i<3;i++){ c.beginPath(); c.moveTo(-18+i*9,-44+i*4); c.lineTo(-8+i*9,-46+i*4); c.stroke(); }
    c.fillStyle='rgba(255,255,255,.8)'; c.beginPath(); c.moveTo(-40,-22); c.quadraticCurveTo(-10,-30,20,-20); c.quadraticCurveTo(-10,-24,-40,-18); c.fill(); }
  c.restore(); }
/* Une paire : (x, yBas) = le milieu ; les deux chaussures côte à côte ; lg / ld = lueur de la gauche / de la droite */
function paireE_t2(c,x,yBas,s,coul,{z=1,lueur=0,lg=0,ld=0,chausson=false}={}){ if(z<=0) return;
  chaussureE_t2(c,x-54*s,yBas,s,coul,{z,lueur:Math.max(lueur,lg),chausson}); chaussureE_t2(c,x+54*s,yBas,s,coul,{z,lueur:Math.max(lueur,ld),chausson}); }

/* eleveE plafonne son échelle à 1,15 (zk) : ici, un élève à n'importe quelle échelle s */
function eleveGrandE_t2(c,x,yBas,s,coul,o={}){ c.save(); c.translate(x,yBas); c.scale(s,s); eleveE(c,0,0,1,coul,o); c.restore(); }

FILMS['table-2']=function(outils){
  const DUR={'00-accroche':7.975,'01-bonds':9.995,'02-resultat':3.06,'03-doubles':6.395,'04-question':11.345,'04b-reponse':6.93,
    '05-question':11.145,'05b-reponse':10.7,'06-appris':8.435,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-bonds':1,'02-resultat':1,'03-doubles':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,bd,rs,db,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:66px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tAu=m0('Au'), tVendeur=m0('vendeur'), tSix0=m0('six'), tPaires0=m0('paires'), tCombien0=m0('Combien'), tDe0=m0('de',2), tCh0=m0('chaussures',2);
  const m1=(w,n=1)=>mot('01-bonds',w,n), tUne=m1('Une'), tDeux1=m1('deux'), tLa=m1('La'), tTable=m1('table'), tDe1=m1('de'), tDeuxT=m1('deux',2),
    tCompter=m1('compter'), tDeB=m1('de',2), tDeuxB=m1('deux',3), tEn=m1('en'), tDeuxB2=m1('deux',4),
    tN=[m1('deux',5),m1('quatre'),m1('six'),m1('huit'),m1('dix'),m1('douze')];
  const m2=(w,n=1)=>mot('02-resultat',w,n), tSix2=m2('Six'), tFois2=m2('fois'), tDeux2=m2('deux'), tDouze2=m2('douze'), tCh2=m2('chaussures');
  const m3=(w,n=1)=>mot('03-doubles',w,n), tLa3=m3('La'), tTable3=m3('table'), tDeux3=m3('deux'), tDoubles=m3('doubles'), tSix3=m3('Six'), tFois3=m3('fois'), tDeux3b=m3('deux',2),
    tSix3b=m3('six',2), tPlus3=m3('plus'), tSix3c=m3('six',3);
  const mq1=(w,n=1)=>mot('04-question',w,n), tHuitQ=mq1('Huit'), tFoisQ=mq1('fois'), tDeuxQ=mq1('deux');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tRC=mr1('C'), tDouble1=mr1('double'), tDe1r=mr1('de'), tHuit1=mr1('huit'), tSeize1=mr1('seize'), tHuit1b=mr1('huit',2), tFois1=mr1('fois'), tDeux1r=mr1('deux'), tSeize1b=mr1('seize',2);
  const mq2=(w,n=1)=>mot('05-question',w,n), tDeuxQ2=mq2('Deux'), tFoisQ2=mq2('fois'), tCombienQ2=mq2('combien'), tEgaleQ2=mq2('égale'), t14Q=mq2('quatorze');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tRB=mr2('B'), tN2=[mr2('Deux'),mr2('quatre'),mr2('six'),mr2('huit'),mr2('dix'),mr2('douze'),mr2('quatorze')],
    tSept2=mr2('sept'), tFoisS=mr2('fois'), tD2r=mr2('deux',2), tF2r=mr2('fois',2), tS2r=mr2('sept',2), t14r=mr2('quatorze',2);
  const mA=(w,n=1)=>mot('06-appris',w,n);
  const finTitre=tAu-.08;

  /* le magasin : mur, deux étagères (3 paires chacune), le vendeur à droite */
  const SY=[300,480], PXs=[150,380,610], COUL=['#e03131','#1c7ed6','#f08c00','#2f9e44','#ae3ec9','#0c8599','#e64980','#fab005'];
  const PP=k=>[PXs[k%3],SY[Math.floor(k/3)]];
  function magasin(c){ c.fillStyle='#d0ebff'; c.fillRect(0,0,1056,720);
    c.fillStyle='rgba(255,255,255,.45)'; for(let x=0;x<1056;x+=96) c.fillRect(x,0,48,720);
    c.fillStyle='#c5a47e'; c.fillRect(0,600,1056,120);
    SY.forEach(y=>{ c.fillStyle='#8a5a2b'; c.fillRect(30,y,760,18); c.fillStyle='#6f4520'; c.fillRect(30,y+18,760,8); }); }
  function vendeur(c,T){ if(T<tVendeur) return; eleveGrandE_t2(c,920,640,2.5,'#2f9e44',{k:2,z:zoom(T,tVendeur,.4)}); }
  /* la droite des bonds de 2 : 0 → 12 */
  const DX=k=>90+k*56, DY=670;
  function droite(c,T){ c.strokeStyle=CRAIE.blanc; c.lineWidth=5; c.beginPath(); c.moveTo(DX(0)-20,DY); c.lineTo(DX(12)+20,DY); c.stroke();
    for(let n=0;n<=12;n++){ c.lineWidth=n%2?3:5; c.beginPath(); c.moveTo(DX(n),DY-(n%2?8:14)); c.lineTo(DX(n),DY+(n%2?8:14)); c.stroke(); }
    ecrire(c,'0',DX(0),DY+36,34,CRAIE.gris);
    tN.forEach((t,k)=>{ if(T<t-.45) return; arcSautE(c,[DX(2*k),DY-8],[DX(2*k+2),DY-8],entreE(T,t-.45,t),46,CRAIE.jaune);
      if(T>=t) ecrire(c,String(2*k+2),DX(2*k+2),DY+36,38*zoom(T,t,.4),CRAIE.jaune); }); }
  function paires(c,T){
    for(let k=0;k<6;k++){ const [x,y]=PP(k), t=tSix0+k*.1; if(T<t) continue;
      const enB=T>=bd&&T<rs, lu=enB?((k===0&&T>=tUne&&T<tLa)||(T>=tN[k]&&T<rs)?.8:0):0;
      const lg=T>=db&&T<q1&&T>=tSix3b?.9:0, ld=T>=db&&T<q1&&T>=tSix3c?.9:0;
      paireE_t2(c,x,y,1,COUL[k],{z:zoom(T,t,.4),lueur:lu,lg,ld});
      if(enB&&T>=tN[k]) rondNombreE(c,String(2*k+2),x,y+60,32,{z:zoom(T,tN[k],.5),coul:CRAIE.ok});
      else if(enB&&k===0&&T>=tDeux1&&T<tN[0]) rondNombreE(c,'2',x,y+60,32,{z:zoom(T,tDeux1,.5)}); } }

  /* question 1 : 8 paires de chaussons (4 rangées de 2), à gauche */
  function question1(c,T){ const rep=T>=r1;
    for(let k=0;k<8;k++){ const x=k%2?345:135, y=300+Math.floor(k/2)*112, t=tHuitQ+k*.06; if(T<t) continue;
      const lg=rep&&T>=tHuit1?.9:0, ld=rep&&T>=tHuit1+.45?.9:0;
      paireE_t2(c,x,y,.9,COUL[k],{z:zoom(T,t,.4),chausson:true,lg:rep&&T<tHuit1b?lg:0,ld:rep&&T<tHuit1b?ld:0,lueur:rep&&T>=tHuit1b?.6:0}); }
    if(!rep){ bandeauE(c,250,80,420,110,entreE(T,tHuitQ-.2,tHuitQ+.1));
      formuleM(c,T,250,80,['8','×','2','=','?'],[tHuitQ,tFoisQ,tDeuxQ,tDeuxQ+.3,tDeuxQ+.3],88,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune]); return; }
    if(T>=tDouble1){ bandeauE(c,250,80,440,104,entreE(T,tDouble1-.2,tDouble1+.1));
      formuleM(c,T,250,80,['8','+','8','=','16'],[tDouble1,tDe1r,tHuit1,tSeize1,tSeize1],78,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]); }
    if(T>=tHuit1b){ bandeauE(c,250,190,440,104,entreE(T,tHuit1b-.2,tHuit1b+.1));
      formuleM(c,T,250,190,['8','×','2','=','16'],[tHuit1b,tFois1,tDeux1r,tSeize1b,tSeize1b],78,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]); } }

  /* question 2 : 2 × ? = 14 ; une paire, combien de fois pour 14 ? Réponse : 7 paires comptées de 2 en 2 */
  function question2(c,T){ const rep=T>=r2;
    bandeauE(c,250,80,460,110,rep?1:entreE(T,tDeuxQ2-.2,tDeuxQ2+.1));
    if(!rep) formuleM(c,T,250,80,['2','×','?','=','14'],[tDeuxQ2,tFoisQ2,tCombienQ2,tEgaleQ2,t14Q],88,[CRAIE.blanc,CRAIE.jaune,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc]);
    else formuleM(c,T,250,80,['2','×',T>=tS2r?'7':'?','=','14'],[r2,r2,r2,r2,r2],88,[CRAIE.blanc,CRAIE.jaune,T>=tS2r?CRAIE.ok:CRAIE.jaune,CRAIE.blanc,CRAIE.blanc]);
    if(!rep){
      if(T>=tDeuxQ2){ paireE_t2(c,140,420,1.3,COUL[1],{z:zoom(T,tDeuxQ2,.4)}); rondNombreE(c,'2',140,490,38,{z:zoom(T,tDeuxQ2,.5)}); }
      if(T>=tCombienQ2) ecrire(c,'× ?',370,380,96*zoom(T,tCombienQ2,.5),CRAIE.jaune);
      return; }
    for(let k=0;k<7;k++){ const x=k<4?170:412, y=260+(k%4)*118; if(T<tN2[k]) continue;
      paireE_t2(c,x,y,.75,COUL[k],{z:zoom(T,tN2[k],.4),lueur:T>=tSept2&&T<tD2r?.6:0});
      rondNombreE(c,String(2*k+2),x-(k<4?122:116),y-22,30,{z:zoom(T,tN2[k],.5),coul:k===6?CRAIE.ok:CRAIE.jaune}); }
    if(T>=tSept2){ bandeauE(c,390,600,180,84,1); ecrire(c,'7 fois',390,600,54*zoom(T,tSept2,.4),CRAIE.ok); } }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=mA('Je')){ ecrire(c,'1.',110,200,70*zoom(T,mA('Je'),.4),CRAIE.jaune); formuleM(c,T,330,200,['de','2','en','2'],[mA('de'),mA('deux'),mA('en'),mA('deux',2)],70,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.jaune]); }
      if(T>=mA('Fois')){ ecrire(c,'2.',110,360,70*zoom(T,mA('Fois'),.4),CRAIE.jaune);
        formuleM(c,T,502,360,['×','2',"c'est",'le','double'],[mA('Fois'),mA('deux',3),mA("c'est"),mA('le'),mA('double')],70,[CRAIE.jaune,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]); }
      if(T>=mA('Six')){ ecrire(c,'3.',110,520,70*zoom(T,mA('Six'),.4),CRAIE.jaune);
        formuleM(c,T,486,520,['6','×','2','=','6','+','6','=','12'],[mA('Six'),mA('fois',2),mA('deux',4),mA('six',2),mA('six',2),mA('plus'),mA('six',3),mA('douze'),mA('douze')],70,
          [CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]); }
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }

    magasin(c); vendeur(c,T); paires(c,T);
    if(T>=bd&&T<rs) droite(c,T);
    if(T<bd){
      if(T>=tSix0){ bandeauE(c,330,90,400,110,entreE(T,tSix0-.2,tSix0+.1)); ecrire(c,'6 paires',330,90,80*zoom(T,tSix0,.4),CRAIE.jaune); }
      if(T>=tCombien0){ bandeauE(c,400,620,780,100,entreE(T,tCombien0-.2,tCombien0+.1));
        formuleM(c,T,400,620,['combien','de','chaussures','?'],[tCombien0,tDe0,tCh0,tCh0],56,[CRAIE.jaune,CRAIE.jaune,CRAIE.jaune,CRAIE.jaune]); }
    } else if(T<rs){
      if(T>=tUne&&T<tLa){ bandeauE(c,410,90,560,110,entreE(T,tUne-.2,tUne+.1)); formuleM(c,T,410,90,['1','paire',':','2'],[tUne,mot('01-bonds','paire'),tDeux1,tDeux1],76,[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune]); }
      if(T>=tLa){ bandeauE(c,410,90,700,110,entreE(T,tLa-.2,tLa+.1));
        formuleM(c,T,410,90,['la','table','de','2'],[tLa,tTable,tDe1,tDeuxT],76,[CRAIE.jaune,CRAIE.jaune,CRAIE.jaune,CRAIE.jaune]); }
      if(T>=tDeB&&T<tN[0]){ bandeauE(c,410,210,420,100,entreE(T,tDeB-.2,tDeB+.1));
        formuleM(c,T,410,210,['de','2','en','2'],[tDeB,tDeuxB,tEn,tDeuxB2],70,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.jaune]); }
    } else if(T<db){
      bandeauE(c,410,90,560,110,entreE(T,tSix2-.2,tSix2+.1));
      formuleM(c,T,410,90,['6','×','2','=','12'],[tSix2,tFois2,tDeux2,tDouze2,tDouze2],92,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
      if(T>=tCh2){ bandeauE(c,410,620,440,90,entreE(T,tCh2-.2,tCh2+.1)); ecrire(c,'12 chaussures',410,620,60*zoom(T,tCh2,.4),CRAIE.ok); }
    } else {
      bandeauE(c,440,90,860,110,entreE(T,tTable3-.2,tTable3+.1));
      formuleM(c,T,440,90,['table','de','2',':','les','doubles'],[tTable3,tTable3,tDeux3,tDoubles,tDoubles,tDoubles],60,[CRAIE.jaune,CRAIE.jaune,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
      if(T>=tSix3){ bandeauE(c,410,620,640,100,entreE(T,tSix3-.2,tSix3+.1));
        formuleM(c,T,410,620,['6','×','2','=','6','+','6'],[tSix3,tFois3,tDeux3b,tSix3b,tSix3b,tPlus3,tSix3c],78,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune,CRAIE.ok]); } }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tRC-r1,
      phrase:[phraseE('8 × 2 = ?',[tHuitQ,tFoisQ,tDeuxQ,tDeuxQ,tDeuxQ])],pause:pause1,
      choix:[['14',tqa('A'),tqa('quatorze')],['10',tqa('B'),tqa('dix')],['16',tqa('C'),tqa('seize')]],
      tete:[[r1+.1,'Réponse '],[tRC,'C !']],reponse:[phraseE('8 × 2 = 16',[tHuit1b,tFois1,tDeux1r,tSeize1b,tSeize1b])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tRB-r2,
      phrase:[phraseE('2 × ? = 14',[tDeuxQ2,tFoisQ2,tCombienQ2,tEgaleQ2,t14Q])],pause:pause2,
      choix:[['8',tqb('A'),tqb('huit')],['7',tqb('B'),tqb('sept')],['12',tqb('C'),tqb('douze')]],
      tete:[[r2+.1,'Réponse '],[tRB,'B !']],reponse:[phraseE('2 × 7 = 14',[tD2r,tF2r,tS2r,t14r,t14r])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-resultat')-.4,'La table<br>de 2 :<br>6 × 2 ?');
  return { clips,FIN,titre:'Le magasin de chaussures',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,bd,rs,db,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=tDouze2&&T<db+.5)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
