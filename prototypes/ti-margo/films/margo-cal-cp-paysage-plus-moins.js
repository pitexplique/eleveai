/* ============================================================
   Série Ti Margo, calcul CP — PAYSAGE 14 : « Le pion du jeu » (micro cp_calcul_plus_moins_1_2_10), 28/11/2026.
   Voix (validée) : manim/voix/margo-cal-cp-plus-moins-paysage.json.
   Le pion de Ti Margo sur la case 24 : + 1 → 25 ; + 2 → 26 ; + 10 : une barre de dix arrive, 24 + 10 = 34 (2 → 3 dizaines).
   Questions : 37 + 10 → B (47) ; le pion recule de deux, 50 − 2 → A (48). Ceinture blanche.
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */

/* Le pion de Ti Margo : une tête de margouillat verte sur un socle, (x, y) = le bas du socle */
function pionE_pmp(c,x,y,r,{lueur=0}={}){
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.arc(x,y-r*1.2,r*1.9,0,7); c.fill(); }
  c.fillStyle='#2b8a3e'; c.beginPath(); c.ellipse(x,y-r*.15,r*.95,r*.3,0,0,7); c.fill();
  c.fillStyle='#40c057'; c.beginPath(); c.moveTo(x-r*.55,y-r*.2); c.lineTo(x-r*.3,y-r*1); c.lineTo(x+r*.3,y-r*1); c.lineTo(x+r*.55,y-r*.2); c.closePath(); c.fill();
  const yt=y-r*1.6;
  c.fillStyle='#51cf66'; c.strokeStyle='#2b8a3e'; c.lineWidth=4; c.beginPath(); c.ellipse(x,yt,r,r*.82,0,0,7); c.fill(); c.stroke();
  for(const sx of [-1,1]){ c.fillStyle='#51cf66'; c.beginPath(); c.arc(x+sx*r*.48,yt-r*.62,r*.42,0,7); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.arc(x+sx*r*.48,yt-r*.62,r*.3,0,7); c.fill();
    c.fillStyle='#212529'; c.beginPath(); c.arc(x+sx*r*.45,yt-r*.58,r*.15,0,7); c.fill(); }
  c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.arc(x,yt+r*.05,r*.45,.2*Math.PI,.8*Math.PI); c.stroke(); }
/* Une file de cases numérotées de n0 à n1 : la case n a son milieu à X(n) ; w = la largeur d'une case ; hi = { n: lueur } */
function casesE_pmp(c,x0,y,w,h,n0,n1,{hi={},taille=40}={}){ const X=n=>x0+(n-n0+.5)*w;
  c.fillStyle='#8a5a2b'; c.beginPath(); c.roundRect(x0-10,y-10,(n1-n0+1)*w+20,h+20,14); c.fill();
  for(let n=n0;n<=n1;n++){ const x=x0+(n-n0)*w;
    c.fillStyle=['#ffe066','#a5d8ff','#b2f2bb','#ffc9c9'][(n-n0)%4]; c.fillRect(x+3,y+3,w-6,h-6);
    if(hi[n]>0){ c.fillStyle=`rgba(255,146,43,${.5*hi[n]})`; c.fillRect(x+3,y+3,w-6,h-6); }
    ecrire(c,String(n),x+w/2,y+h/2+2,taille,'#343a40'); }
  return X; }
/* Un petit saut en arc au-dessus des cases, avec son étiquette (« + 1 », « − 1 ») */
function sautE_pmp(c,xa,xb,y,txt,u=1){ if(u<=0) return; const h=Math.abs(xb-xa)*.45+20;
  c.strokeStyle='#e8590c'; c.lineWidth=5; c.beginPath(); c.moveTo(xa,y); c.quadraticCurveTo((xa+xb)/2,y-h*2*Math.min(1,u),xb,y); c.stroke();
  const d=Math.sign(xb-xa); c.fillStyle='#e8590c'; c.beginPath(); c.moveTo(xb,y); c.lineTo(xb-d*16,y-14); c.lineTo(xb-d*2,y-20); c.closePath(); c.fill();
  ecrire(c,txt,(xa+xb)/2,y-h-26,42,'#e8590c'); }

FILMS['plus-moins']=function(outils){
  const DUR={'00-accroche':7.845,'01-plus1':6.02,'02-plus2':5.185,'03-plus10':9.13,'04-question':11.525,'04b-reponse':9.355,
    '05-question':14.355,'05b-reponse':5.65,'06-appris':8.705,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-plus1':1,'02-plus2':1,'03-plus10':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,p1,p2,p10,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();

  const m0=(w,n=1)=>mot('00-accroche',w,n), tMon=m0('Mon'), tPion=m0('pion'), tV24a=m0('vingt-quatre'), tUne0=m0("d'une"), tDeux0=m0('deux'), tDix0=m0('dix');
  const m1=(w,n=1)=>mot('01-plus1',w,n), tSuivant=m1('suivant'), tV24b=m1('Vingt-quatre'), tP1=m1('plus',2), tUn2=m1('un',2), tV25=m1('vingt-cinq');
  const m2=(w,n=1)=>mot('02-plus2',w,n), tPlus2=m2('Plus'), tDeux2=m2('deux'), tApres=m2('après'), tV25b=m2('Vingt-cinq'), tV26=m2('vingt-six');
  const mz=(w,n=1)=>mot('03-plus10',w,n), tDixZ=mz('dix'), tAjoute=mz("j'ajoute"), tDizaine=mz('dizaine'), tChiffre=mz('chiffre'), tChange=mz('change'),
    tV24z=mz('Vingt-quatre'), tPz=mz('plus',2), tDz=mz('dix',2), tT34=mz('trente-quatre');
  const mq1=(w,n=1)=>mot('04-question',w,n), tT37=mq1('Trente-sept'), tPq=mq1('plus'), tDq=mq1('dix');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), tAj=mr1("J'ajoute"), tQd=mr1('quatre'), tSept=mr1('sept'), tQ47=mr1('Quarante-sept'), tPas=mr1('Pas'), tT38=mr1('trente-huit');
  const mq2=(w,n=1)=>mot('05-question',w,n), tJe=mq2('Je'), tRecule=mq2('recule'), tDe=mq2('de'), tDeuxq=mq2('deux'), tCinquante=mq2('Cinquante'), tMoins=mq2('moins'), tDeuxq2=mq2('deux',2);
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2=mr2('A'), tRec2=mr2('recule'), tQ49=mr2('quarante-neuf'), tQ48=mr2('quarante-huit');
  const mA=(w,n=1)=>mot('06-appris',w,n), tPlusA=mA('Plus'), tAvanceA=mA("j'avance"), tPlus10=mA('Plus',3), tChiffreA=mA('chiffre');
  const finTitre=tMon-.08;
  const pas=(T,t,d=.45)=>douxE(Math.min(1,Math.max(0,(T-t)/d)));

  /* barres de dix + cubes ; la barre n° b − 1 « arrive » (arr : 0 → 1) ; les cubes sont rangés par lignes de `ligne` */
  function blocs(c,x0,yBas,s,b,u,{arr=1,zb=()=>1,zu=()=>1,lb=()=>0,lu=()=>0,ligne=10,alpha=1}={}){
    for(let i=0;i<b;i++){ const x=x0+s/2+i*s*1.35;
      if(i===b-1&&arr<1){ c.save(); c.globalAlpha=.3+.7*arr; barreDixE(c,x,yBas,s,zb(i),lb(i)); c.restore(); }
      else { c.save(); c.globalAlpha=i===b-1?alpha:1; barreDixE(c,x,yBas,s,zb(i),lb(i)); c.restore(); } }
    const xs=x0+s/2+b*s*1.35+s*.5;
    for(let i=0;i<u;i++){ const col=i%ligne, lig=Math.floor(i/ligne); cubeUniteE(c,xs+col*s*1.25,yBas-lig*s*1.25,s,zu(i),lu(i)); } }

  function plateau(c){ c.fillStyle='#fff4e6'; c.fillRect(0,0,1056,720); c.fillStyle='#d0bfff'; c.fillRect(0,600,1056,120); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){
      if(T>=tPlusA-.2) ecrire(c,'+ 1, + 2 : j\'avance',528,110,72*zoom(T,tPlusA-.2,.4),CRAIE.jaune);
      if(T>=tAvanceA+.2){ const X=casesE_pmp(c,248,300,80,70,24,30,{taille:36}); sautE_pmp(c,X(24),X(25),296,'+ 1',pas(T,tAvanceA+.2,.4)); sautE_pmp(c,X(26),X(28),296,'+ 2',pas(T,tAvanceA+.7,.4)); }
      if(T>=tPlus10-.2) ecrire(c,'+ 10, − 10 :',528,480,72*zoom(T,tPlus10-.2,.4),CRAIE.jaune);
      if(T>=tChiffreA-.2) ecrire(c,'les dizaines changent',528,580,66*zoom(T,tChiffreA-.2,.4),CRAIE.blanc);
      tab.maj(); return; }
    if(T>=q2){ /* le pion sur 50, il recule de deux */
      plateau(c);
      const X=casesE_pmp(c,24,380,72,84,47,52,{taille:40,hi:{49:T>=r2&&T>=tQ49-.2&&T<tQ48?.8:0,48:T>=r2&&T>=tQ48-.2?.8:0}});
      const a=T>=r2?pas(T,tQ49-.55):0, b=T>=r2?pas(T,tQ48-.55):0, xp=X(50)-72*a-72*b, hop=Math.sin(Math.PI*a)*40+Math.sin(Math.PI*b)*40;
      if(T>=r2){ sautE_pmp(c,X(50),X(49),256,'− 1',a); sautE_pmp(c,X(49),X(48),256,'− 1',b); }
      pionE_pmp(c,xp,374-hop,44,{lueur:T>=r2&&T>=tQ48&&T<tQ48+1?.7:0});
      if(T<r2){
        if(T>=tRecule){ bandeauE(c,240,560,440,96,entreE(T,tRecule-.25,tRecule)); ecrire(c,'je recule de 2',240,562,56*zoom(T,tDeuxq,.4),CRAIE.jaune); }
        if(T>=tCinquante){ bandeauE(c,240,100,400,100,entreE(T,tCinquante-.25,tCinquante)); formuleE(c,T,240,102,['50','−','2','=','?'],[tCinquante,tMoins,tDeuxq2,tDeuxq2+.3,tDeuxq2+.3],72,[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune]); }
      } else { bandeauE(c,240,100,420,100,1); formuleE(c,T,240,102,['50','−','2','=','48'],[r2+.1,r2+.1,r2+.1,tQ48,tQ48],72); }
      tab.maj(); return; }
    if(T>=q1){ /* 3 barres et 7 cubes ; une barre arrive : 37 + 10 ? */
      c.fillStyle='#2f4858'; c.fillRect(0,0,1056,720);
      const arr=T>=r1?pas(T,tAj,.7):0;
      blocs(c,40,560,36,4,7,{arr,ligne:4,zb:i=>zoom(T,q1+.3+i*.12,.4),zu:i=>zoom(T,q1+.8+i*.06,.4),
        lb:i=>T>=r1&&((i===3&&T>=tAj&&T<tAj+1.2)||(T>=tQd&&T<tSept))?.6:0, lu:()=>T>=r1&&T>=tSept&&T<tQ47?.6:0});
      if(T<r1&&T>=tDq) ecrire(c,'+ 10',40+36/2+3*36*1.35,160,56*zoom(T,tDq,.4),CRAIE.jaune);
      if(T<r1){ if(T>=tT37){ bandeauE(c,240,72,420,96,entreE(T,tT37-.25,tT37)); formuleE(c,T,240,74,['37','+','10','=','?'],[tT37,tPq,tDq,tDq+.3,tDq+.3],70,[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune]); } }
      else {
        bandeauE(c,240,72,440,96,1); formuleE(c,T,240,74,['37','+','10','=','47'],[r1+.1,r1+.1,r1+.1,tQ47,tQ47],70);
        if(T>=tQd) rondNombreE(c,'4 d',110,630,42,{z:zoom(T,tQd,.5)});
        if(T>=tSept) rondNombreE(c,'7 u',340,630,42,{z:zoom(T,tSept,.5)});
        if(T>=tPas){ ecrire(c,'38',390,310,72*zoom(T,tPas,.4),CRAIE.faux); croixE(c,390,310,90,entreE(T,tT38,tT38+.4)); }
      }
      tab.maj(); return; }
    if(T>=p10){ /* 2 barres et 4 cubes ; une barre arrive : 24 + 10 = 34 */
      c.fillStyle='#2f4858'; c.fillRect(0,0,1056,720);
      const arr=pas(T,tAjoute,.8);
      blocs(c,250,600,48,3,4,{arr,zb:i=>i===2?(T>=tDixZ?zoom(T,tDixZ,.4):0):zoom(T,p10+.2+i*.12,.4),zu:i=>zoom(T,p10+.5+i*.06,.4),
        lb:i=>i===2&&T>=tAjoute&&T<tDizaine+.8?.6:0});
      if(T<tAjoute+.6&&T>=tDixZ) ecrire(c,'+ 10',250+24+2*48*1.35,60,56,CRAIE.jaune);
      if(T>=tChiffre){ bandeauE(c,528,665,640,90,entreE(T,tChiffre-.25,tChiffre)); ecrire(c,'2 → 3 dizaines',528,667,62*zoom(T,tChiffre,.4),CRAIE.jaune); }
      if(T>=tV24z){ bandeauE(c,528,72,600,104,entreE(T,tV24z-.25,tV24z)); formuleE(c,T,528,74,['24','+','10','=','34'],[tV24z,tPz,tDz,tT34,tT34],88); }
      tab.maj(); return; }

    /* le plateau de jeu : cases 20 → 31 ; le pion sur 24, puis + 1, + 2 */
    plateau(c);
    const X=casesE_pmp(c,24,400,84,96,20,31,{taille:44,hi:{24:T<tUne0?(T>=tV24a?.6:0):0,25:(T>=tV25-.1&&T<p2)||(T>=tV25b-.1&&T<tV26)?.8:0,26:T>=tV26-.1?.8:0}});
    let xp=X(24), hop=0;
    if(T>=p1&&T<p2){ const a=pas(T,tV25-.5); xp=X(24)+84*a; hop=Math.sin(Math.PI*a)*50; sautE_pmp(c,X(24),X(25),270,'+ 1',a); }
    if(T>=p2){ const back=pas(T,p2-.6,.4), a=pas(T,tV25b-.5), b=pas(T,tV26-.5);
      xp=X(25)-84*back+84*a+84*b; hop=Math.sin(Math.PI*a)*50+Math.sin(Math.PI*b)*50;
      sautE_pmp(c,X(24),X(25),270,'+ 1',a); sautE_pmp(c,X(25),X(26),270,'+ 1',b); }
    if(T>=tPion-.3) pionE_pmp(c,xp,396-hop,48,{lueur:T>=tPion&&T<tPion+.8?.6:0});
    if(T<p1){
      if(T>=tUne0) rondNombreE(c,'+ 1',300,590,52,{z:zoom(T,tUne0,.5)});
      if(T>=tDeux0) rondNombreE(c,'+ 2',528,590,52,{z:zoom(T,tDeux0,.5)});
      if(T>=tDix0) rondNombreE(c,'+ 10',756,590,58,{z:zoom(T,tDix0,.5)}); }
    if(T>=p1&&T<p2&&T>=tV24b){ bandeauE(c,528,120,560,110,entreE(T,tV24b-.25,tV24b)); formuleE(c,T,528,122,['24','+','1','=','25'],[tV24b,tP1,tUn2,tV25,tV25],90); }
    if(T>=p1&&T<p2&&T>=tSuivant-.3&&T<tV24b) { bandeauE(c,528,120,780,110,1); ecrire(c,'le nombre suivant',528,122,66*zoom(T,tSuivant-.3,.4),CRAIE.jaune); }
    if(T>=p2&&T>=tPlus2){ bandeauE(c,528,120,560,110,entreE(T,tPlus2-.25,tPlus2)); formuleE(c,T,528,122,['24','+','2','=','26'],[tPlus2,tPlus2,tDeux2,tV26,tV26],90); }
    if(T>=p2&&T>=tApres-.3&&T<tV25b+.3){ bandeauE(c,528,620,600,90,1); ecrire(c,'deux nombres après',528,622,58,CRAIE.jaune); }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); const phrase1=[phraseE('37 + 10 ?',[tT37,tPq,tDq])]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); const phrase2=[phraseE('Je recule de 2.',[tJe,tRecule,tDe,tDeuxq]),phraseE('50 − 2 ?',[tCinquante,tMoins,tDeuxq2])]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['38',tqa('A'),tqa('trente-huit')],['47',tqa('B'),tqa('quarante-sept')],['27',tqa('C'),tqa('vingt-sept')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE('37 + 10 = 47',[tAj,tAj,tAj,tQ47,tQ47])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['48',tqb('A'),tqb('quarante-huit')],['40',tqb('B'),tqb('quarante')],['52',tqb('C'),tqb('cinquante-deux')]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseE('50 − 2 = 48',[tRec2,tRec2,tRec2,tQ48,tQ48])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-plus1')-.4,'Plus 1, plus 2,<br>plus 10');
  return { clips,FIN,titre:'Le pion du jeu',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,p1,p2,p10,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=tT34&&T<q1)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
