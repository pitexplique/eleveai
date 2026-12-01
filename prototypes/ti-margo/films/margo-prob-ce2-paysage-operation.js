/* ============================================================
   Série Ti Margo, problèmes CE2 — PAYSAGE 01 : « Les letchis de l'agricultrice » (micro ce2_probleme_choisir_operation), 29/11/2026.
   Voix (validée) : manim/voix/margo-prob-ce2-operation-paysage.json.
   Nadia range 48 letchis par paquets de 6 : 8 paquets, 48 ÷ 6 = 8 ; vérification 8 × 6 = 48.
   Les quatre opérations : réunir +, enlever −, groupes pareils ×, partager ÷.
   Questions : 7 cagettes de 9 ananas → C (une multiplication, 63) ; 120 bananes, 45 vendues → A (une soustraction, 75).
   Questions et réponses à x < 480 (la carte est à droite).
   ============================================================ */

/* L'agricultrice (centre du bas x, yBas ; ≈ 360 px à s = 1) : chapeau de paille, salopette verte */
function agricultriceP1E(c,x,yBas,s=1,{T=0,peau='#a0673a'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='#5c3d0a'; c.beginPath(); c.ellipse(-17,-7,21,10,0,0,7); c.ellipse(17,-7,21,10,0,0,7); c.fill();
  c.fillStyle='#2b8a3e'; c.fillRect(-27,-150,23,142); c.fillRect(4,-150,23,142);
  c.fillStyle='#ffe066'; c.beginPath(); c.roundRect(-42,-262,84,124,18); c.fill();
  c.fillStyle='#2b8a3e'; c.beginPath(); c.roundRect(-34,-210,68,72,8); c.fill(); c.fillRect(-30,-262,10,56); c.fillRect(20,-262,10,56);
  const hx=60+3*Math.sin(T*2);
  c.strokeStyle='#ffe066'; c.lineWidth=17; c.lineCap='round'; c.beginPath(); c.moveTo(-38,-246); c.lineTo(-54,-160); c.moveTo(38,-246); c.lineTo(hx,-180); c.stroke();
  c.lineCap='butt'; c.fillStyle=peau; c.beginPath(); c.arc(-54,-154,10,0,7); c.arc(hx,-174,10,0,7); c.fill();
  c.fillStyle=peau; c.fillRect(-9,-280,18,22); c.beginPath(); c.arc(0,-306,35,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.ellipse(0,-300,38,42,0,Math.PI*1.05,Math.PI*1.95); c.fill(); c.beginPath(); c.ellipse(34,-280,10,34,-.2,0,7); c.fill();
  for(const sx of [-1,1]){ c.beginPath(); c.arc(sx*12,-304,4.5,0,7); c.fill(); }
  c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.arc(0,-294,13,.2*Math.PI,.8*Math.PI); c.stroke();
  c.fillStyle='#f4d35e'; c.strokeStyle='#c9a227'; c.lineWidth=3; c.beginPath(); c.ellipse(0,-334,72,14,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.roundRect(-34,-368,68,36,[16,16,4,4]); c.fill(); c.stroke(); c.fillStyle='#e03131'; c.fillRect(-34,-346,68,8);
  c.restore(); }
/* Un letchi (centre x, y ; r) */
function letchiP1E(c,x,y,r,{z=1,lueur=0}={}){ if(z<=0) return; r*=Math.min(1.15,z);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.arc(x,y,r*1.5,0,7); c.fill(); }
  c.fillStyle='#c92a2a'; c.strokeStyle='#862e1c'; c.lineWidth=2; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.25)'; for(const [u,v] of [[-.4,-.3],[.2,-.45],[.35,.1],[-.1,.3]]){ c.beginPath(); c.arc(x+u*r,y+v*r,r*.16,0,7); c.fill(); } }
/* Un arbre à letchis */
function arbreP1E(c,x,yBas,s=1){ c.fillStyle='#6b4a2b'; c.fillRect(x-14*s,yBas-130*s,28*s,130*s);
  c.fillStyle='#2b8a3e'; for(const [u,v,r] of [[-60,-170,70],[50,-180,72],[0,-230,78],[-20,-150,60],[40,-130,50]]){ c.beginPath(); c.arc(x+u*s,yBas+v*s,r*s,0,7); c.fill(); }
  for(const [u,v] of [[-70,-150],[30,-200],[70,-150],[-20,-240],[0,-140]]) for(let i=0;i<4;i++) letchiP1E(c,x+(u+(i%2)*14)*s,yBas+(v+Math.floor(i/2)*14)*s,8*s); }
/* Un ananas (centre x, yBas ; h) */
function ananasP1E(c,x,yBas,h,{z=1}={}){ if(z<=0) return; h*=Math.min(1.15,z); const w=h*.5;
  c.fillStyle='#2f9e44'; for(const a of [-.5,0,.5]){ c.beginPath(); c.moveTo(x,yBas-h*.62); c.lineTo(x+Math.sin(a)*h*.3-w*.1,yBas-h); c.lineTo(x+w*.12,yBas-h*.62); c.fill(); }
  c.fillStyle='#f59f00'; c.strokeStyle='#a35f00'; c.lineWidth=1.5; c.beginPath(); c.ellipse(x,yBas-h*.31,w/2,h*.31,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(x-w*.35,yBas-h*.5); c.lineTo(x+w*.35,yBas-h*.15); c.moveTo(x+w*.35,yBas-h*.5); c.lineTo(x-w*.35,yBas-h*.15); c.stroke(); }
/* Une cagette (centre x, yBas ; w) avec 9 ananas */
function cagetteP1E(c,x,yBas,w,{z=1,lueur=0}={}){ if(z<=0) return; zk(c,x,yBas,z); lueurE(c,0,-w*.35,w*.65,w*.5,lueur);
  for(let i=0;i<3;i++) ananasP1E(c,-w*.3+i*w*.3,-w*.2,w*.62);
  c.fillStyle='#d9a066'; c.strokeStyle='#8a5a2b'; c.lineWidth=3; for(let i=0;i<3;i++){ c.fillRect(-w/2,-w*.36+i*w*.12,w,w*.09); c.strokeRect(-w/2,-w*.36+i*w*.12,w,w*.09); }
  c.restore(); }
/* Un régime de bananes */
function regimeP1E(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s); c.strokeStyle='#5c3d0a'; c.lineWidth=8; c.beginPath(); c.moveTo(0,-90); c.lineTo(0,60); c.stroke();
  c.fillStyle='#fcc419'; c.strokeStyle='#e67700'; c.lineWidth=2; for(let r=0;r<4;r++) for(let i=0;i<5;i++){ const a=-1+i*.5, yy=-60+r*34;
    c.beginPath(); c.ellipse(Math.sin(a)*34,yy+Math.cos(a)*4,9,22,a*.6,0,7); c.fill(); c.stroke(); } c.restore(); }
/* Un petit tableau d'opération (x, y du coin, w, h) : symbole + mot + mini dessin */
function caseOpP1E(c,x,y,w,h,sym,mot,dessin,{z=1,lueur=0}={}){ if(z<=0) return; zk(c,x+w/2,y+h/2,z);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.3*lueur})`; c.beginPath(); c.roundRect(-w/2-10,-h/2-10,w+20,h+20,22); c.fill(); }
  c.strokeStyle=CRAIE.blanc; c.lineWidth=5; c.fillStyle='rgba(255,255,255,.08)'; c.beginPath(); c.roundRect(-w/2,-h/2,w,h,18); c.fill(); c.stroke();
  ecrire(c,sym,-w/2+60,-h/2+62,110,CRAIE.jaune); ecrire(c,mot,-w/2+115,-h/2+62,Math.min(54,560/mot.length),CRAIE.blanc,'left'); dessin(c,0,h/2-60); c.restore(); }

FILMS['operation']=function(outils){
  const DUR={'00-accroche':11.21,'01-histoire':10.025,'02-quatre':12.89,'03-verifier':5.79,'04-question':20.35,'04b-reponse':7.805,
    '05-question':20.11,'05b-reponse':8.225,'06-appris':9.93,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-histoire':1.2,'02-quatre':1,'03-verifier':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,hi,qu,ve,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:50px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tJe=m0('Je'), tNadia=m0('Nadia'), tQH0=m0('quarante-huit'), tPaquets0=m0('paquets'), tSix0=m0('six'), tCombien0=m0('Combien');
  const mh=(w,n=1)=>mot('01-histoire',w,n), tFait=mh('fait'), tDivisionH=mh('division'), tQHH=mh('Quarante-huit'), tDiviseH=mh('divisé'), tSixH=mh('six'), tHuitH=mh('huit');
  const mq=(w,n=1)=>mot('02-quatre',w,n), tReunir=mq('Réunir'), tEnlever=mq('Enlever'), tGroupes=mq('groupes'), tPartager=mq('Partager');
  const mv=(w,n=1)=>mot('03-verifier',w,n), tHuitV=mv('huit'), tFoisV=mv('fois'), tSixV=mv('six'), tQHV=mv('quarante-huit');
  const mq1=(w,n=1)=>mot('04-question',w,n), tSeptQ=mq1('sept'), tNeufQ=mq1('neuf'), tAnanasQ=mq1('ananas');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tC1=mr1('C'), tSept1=mr1('Sept',2), tFois1=mr1('fois'), tNeuf1=mr1('neuf',2), tSTr1=mr1('soixante-trois');
  const mq2=(w,n=1)=>mot('05-question',w,n), tCentQ=mq2('cent'), tVend=mq2('vend'), tQCQ=mq2('quarante-cinq'), tCombienQ2=mq2('Combien');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2=mr2('A'), tMoinsDit=mr2('moins'), tCent2=mr2('Cent'), tMoins2=mr2('moins',2), tQC2=mr2('quarante-cinq'), tSQ2=mr2('soixante-quinze');
  const mA=(w,n=1)=>mot('06-appris',w,n), tReunirA=mA('Réunir'), tEnleverA=mA('enlever'), tGroupesA=mA('groupes'), tPartagerA=mA('partager');
  const finTitre=tJe-.08;

  /* les 48 letchis : 4 rangées de 10 + 8 ; puis 8 paquets de 6 (2 rangées de 4 paquets) */
  const posGrille=i=>[230+(i%10)*66,150+Math.floor(i/10)*66];
  const PQ=k=>[160+(k%4)*245,180+Math.floor(k/4)*215];
  const posPaquet=i=>{ const k=Math.floor(i/6), j=i%6, [px,py]=PQ(k); return [px-58+(j%3)*58,py-26+Math.floor(j/3)*54]; };
  function letchis48(c,T,{u=1,lueurK=-1,t0=null,zT=null}={}){
    for(let i=0;i<48;i++){ const [gx,gy]=posGrille(i), [px,py]=posPaquet(i), x=gx+(px-gx)*u, y=gy+(py-gy)*u;
      letchiP1E(c,x,y,22+3*u,{z:zT==null?1:zoom(T,zT+i*.015,.35)}); }
    if(u>=1) for(let k=0;k<8;k++){ const [px,py]=PQ(k); c.strokeStyle=k===lueurK?CRAIE.jaune:'rgba(248,249,250,.8)'; c.lineWidth=5; c.beginPath(); c.roundRect(px-108,py-76,216,152,26); c.stroke(); } }
  const D_OPS=[
    ['+','réunir',(c,x,y)=>{ for(let i=0;i<3;i++) pointE(c,x-120+i*34,y,'#74c0fc'); for(let i=0;i<2;i++) pointE(c,x+50+i*34,y,'#ffa8a8'); ecrire(c,'→',x-10,y,40,CRAIE.blanc); }],
    ['−','enlever',(c,x,y)=>{ for(let i=0;i<5;i++) pointE(c,x-90+i*42,y,'#74c0fc'); croixE(c,x+78,y,40); croixE(c,x+36,y,40); }],
    ['×','groupes pareils',(c,x,y)=>{ for(let g=0;g<3;g++){ c.strokeStyle='rgba(248,249,250,.7)'; c.lineWidth=3; c.beginPath(); c.roundRect(x-150+g*104,y-24,90,48,14); c.stroke(); for(let i=0;i<2;i++) pointE(c,x-122+g*104+i*34,y,'#8ce99a'); } }],
    ['÷','partager',(c,x,y)=>{ for(let g=0;g<2;g++){ assietteCraie(c,x-80+g*160,y+10,130); for(let i=0;i<3;i++) pointE(c,x-114+g*160+i*34,y,'#ffd43b'); } }]];
  function quatreCases(c,T,ts,lue=-1){ D_OPS.forEach(([s,m,d],i)=>{ if(T<ts[i]) return; caseOpP1E(c,60+(i%2)*478,60+Math.floor(i/2)*300,458,270,s,m,d,{z:Math.min(1,zoom(T,ts[i],.4)),lueur:i===lue?.7:0}); }); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ quatreCases(c,T,[tReunirA,tEnleverA,tGroupesA,tPartagerA]); tab.maj(); return; }
    if(T>=q2){ /* 120 bananes, 45 vendues : la barre */
      [[90,200],[240,190],[390,200]].forEach(([x,y],k)=>{ if(T>=tCentQ+k*.1) regimeP1E(c,x,y,Math.min(1,zoom(T,tCentQ+k*.1,.4))*1.1); });
      if(T>=tCentQ){ const sq=T>=r2&&T>=tSQ2; barreE(c,30,345,440,88,{tout:'120',parts:[],taille:60});
        part_P1(c,30,440*45/120,451,88,T>=tQCQ?'45':null,'rgba(255,135,135,.45)');
        part_P1(c,30+440*45/120,440*75/120,451,88,sq?'75':(T>=tCombienQ2?'?':null),'rgba(252,196,25,.3)',T>=tCombienQ2&&!sq); }
      if(T>=tVend) ecrire(c,'vendues',30+440*45/240,580,44,'#ffa8a8');
      if(T>=r2&&T>=tCent2) formuleE(c,T,240,640,['120','−','45','=','75'],[tCent2,tMoins2,tQC2,tSQ2,tSQ2],60,[CRAIE.blanc,CRAIE.blanc,'#ffa8a8',CRAIE.blanc,CRAIE.ok]);
      tab.maj(); return; }
    if(T>=q1){ /* 7 cagettes de 9 ananas */
      [[85,250],[200,250],[315,250],[430,250],[140,400],[255,400],[370,400]].forEach(([x,y],k)=>{ const t=tSeptQ+k*.1; if(T>=t) cagetteP1E(c,x,y,105,{z:T>=r1?1:zoom(T,t,.4),lueur:T>=r1&&T>=tSept1&&T<tSTr1?.6:0}); });
      if(T>=tSeptQ) rondNombreE(c,'7',36,72,28,{z:zoom(T,tSeptQ,.5)});
      if(T>=tNeufQ) ecrire(c,'9 ananas par cagette',276,72,38*Math.min(1,zoom(T,tNeufQ,.4)),CRAIE.blanc);
      if(T>=r1&&T>=tSept1) formuleE(c,T,240,520,['7','×','9','=','63'],[tSept1,tFois1,tNeuf1,tSTr1,tSTr1],70,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
      if(T>=r1&&T>=tSTr1) ecrire(c,'63 ananas',240,620,60*Math.min(1,zoom(T,tSTr1,.4)),CRAIE.ok);
      tab.maj(); return; }
    if(T>=ve){ letchis48(c,T,{u:1}); formuleE(c,T,528,650,['8','×','6','=','48'],[tHuitV,tFoisV,tSixV,tQHV,tQHV],80,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
      if(T>=tQHV+.8) ecrire(c,'✔',800,650,80,CRAIE.ok); tab.maj(); return; }
    if(T>=qu){ quatreCases(c,T,[tReunir,tEnlever,tGroupes,tPartager],T>=tPartager?3:-1); tab.maj(); return; }
    if(T>=hi){ /* on range en paquets de 6 */
      const u=douxE(entreE(T,tFait,tFait+1.6)); letchis48(c,T,{u});
      if(T>=tQHH){ bandeauE(c,528,640,560,110,1); formuleE(c,T,528,640,['48','÷','6','=','8'],[tQHH,tDiviseH,tSixH,tHuitH,tHuitH],84,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]); }
      if(T>=tHuitH) ecrire(c,'8 paquets',528,545,60*Math.min(1,zoom(T,tHuitH,.4)),CRAIE.ok);
      else if(T>=tDivisionH-.3) ecrire(c,'une division',528,545,60*Math.min(1,zoom(T,tDivisionH-.3,.4)),CRAIE.jaune);
      tab.maj(); return; }

    /* le verger */
    c.fillStyle='#d0ebff'; c.fillRect(0,0,1056,720); c.fillStyle='#8ce99a'; c.fillRect(0,470,1056,250);
    arbreP1E(c,560,480,1.1); arbreP1E(c,900,480,1.2);
    c.strokeStyle='#8a5a2b'; c.lineWidth=10; c.beginPath(); c.moveTo(380,700); c.lineTo(470,290); c.moveTo(440,700); c.lineTo(520,300); c.stroke();
    c.lineWidth=7; for(let i=0;i<6;i++){ const y=650-i*65; c.beginPath(); c.moveTo(380+(700-y)*90/410,y); c.lineTo(440+(700-y)*80/400,y); c.stroke(); }
    if(T>=tNadia-.3) agricultriceP1E(c,190,705,1.45,{T});
    /* le panier : 48 letchis */
    c.fillStyle='#c08550'; c.strokeStyle='#8a5a2b'; c.lineWidth=5; c.beginPath(); c.moveTo(600,560); c.lineTo(1000,560); c.lineTo(960,690); c.lineTo(640,690); c.closePath(); c.fill(); c.stroke();
    for(let i=0;i<48;i++){ const t=tQH0+i*.015; if(T<t) continue; letchiP1E(c,632+(i%12)*30+(Math.floor(i/12)%2)*14,548-Math.floor(i/12)*24,15,{z:zoom(T,t,.3)}); }
    if(T>=tQH0) rondNombreE(c,'48',800,380,46,{z:zoom(T,tQH0,.5)});
    if(T>=tSix0){ bandeauE(c,800,80,440,100,1); ecrire(c,'paquets de 6',800,84,58*Math.min(1,zoom(T,tSix0,.4)),CRAIE.jaune); }
    if(T>=tCombien0) rondNombreE(c,'?',525,80,44,{z:zoom(T,tCombien0,.5)});
    tab.maj();
  }
  function part_P1(c,x0,L,y,h,txt,coul,q=false){ c.fillStyle=coul; c.strokeStyle=CRAIE.blanc; c.lineWidth=6; c.beginPath(); c.roundRect(x0,y,L,h,8); c.fill(); c.stroke();
    if(txt!=null){ if(q){ c.fillStyle='rgba(255,212,59,.3)'; c.beginPath(); c.arc(x0+L/2,y+h/2,h*.6,0,7); c.fill(); } ecrire(c,txt,x0+L/2,y+h/2+3,60,txt==='?'?CRAIE.jaune:CRAIE.blanc); } }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); qa.jusque('Combien'); const phrase1=[qa("Combien d'ananas ?")]; phrase1.push(qa('Quelle opération ?')); qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); qb.jusque('Combien'); const phrase2=[qb('Combien lui en reste-t-il ?')]; phrase2.push(qb('Quelle opération ?')); qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['une addition',tqa('A'),tqa('addition')],['une division',tqa('B'),tqa('division')],['une multiplication',tqa('C'),tqa('multiplication')]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:[phraseE('7 × 9 = 63',[tSept1,tFois1,tNeuf1,tSTr1,tSTr1])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['une soustraction',tqb('A'),tqb('soustraction')],['une multiplication',tqb('B'),tqb('multiplication')],['une addition',tqb('C'),tqb('addition')]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseE('120 − 45 = 75',[tCent2,tMoins2,tQC2,tSQ2,tSQ2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tHuitH+.8,'Quelle<br>opération ?');
  return { clips,FIN,titre:"Les letchis de l'agricultrice",ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,hi,qu,ve,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) ((T>=tHuitH&&T<qu)||T>=tQHV)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
