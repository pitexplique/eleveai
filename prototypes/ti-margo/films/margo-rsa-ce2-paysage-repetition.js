/* ============================================================
   Série Ti Margo, repérage, symétrie et algorithmique CE2 (lot 6 de la fin du CE2) — PAYSAGE 84 : « Les étoiles de la sérigraphe » (micro ce2_algo_repetition), 14/12/2026.
   Voix (« go » du 14/12) : manim/voix/margo-rsa-ce2-repetition-paysage.json.
   Élodie, sérigraphe (tablier taché d'encre, raclette), imprime des motifs sur un long tissu posé sur un quadrillage.
   Répéter = un raccourci d'écriture ; tout le bloc est répété ; répéter 3 fois avancer de 2 = 3 × 2 = 6 (pas 3 + 2).
   Q1 : répéter 4 fois : imprimer une étoile, avancer de 3 cases ; en tout ? A 7, B 4, C 12 → C (4 × 3 = 12 ; ✗ 4 + 3 ; ✗ 4 étoiles).
   Q2 : 5 cœurs, un toutes les 2 cases ; quel programme ? → B (répéter 5 fois : imprimer, avancer de 2) ; A 2 cœurs seulement ; C au même endroit.
   Questions et réponses à x < 512. Ceinture blanche. Suffixe Et84P.
   ============================================================ */

/* L'atelier d'impression : mur clair, grande table */
function atelierEt84PE(c){ c.fillStyle='#fff4e6'; c.fillRect(-100,0,1260,720); c.fillStyle='#e9ecef'; c.fillRect(-100,610,1260,110);
  c.fillStyle='rgba(0,0,0,.05)'; for(let x=-60;x<1160;x+=160) c.fillRect(x,0,6,610); }
/* Un long tissu quadrillé : n cases de côté s, (x, y) = coin haut gauche */
function tissuEt84P(c,x,y,s,n,{fond='#f8f9fa'}={}){ c.fillStyle='rgba(0,0,0,.15)'; c.fillRect(x+5,y+7,n*s,s); c.fillStyle=fond; c.fillRect(x,y,n*s,s);
  c.strokeStyle='#adb5bd'; c.lineWidth=3; for(let i=0;i<=n;i++){ c.beginPath(); c.moveTo(x+i*s,y); c.lineTo(x+i*s,y+s); c.stroke(); } c.strokeStyle='#868e96'; c.lineWidth=4; c.strokeRect(x,y,n*s,s); }
function etoileEt84P(c,x,y,r,{coul='#f59f00',alpha=1}={}){ c.save(); c.globalAlpha=alpha; c.fillStyle=coul; c.beginPath();
  for(let k=0;k<10;k++){ const a=-Math.PI/2+k*Math.PI/5, R=k%2?r*.45:r; c.lineTo(x+Math.cos(a)*R,y+Math.sin(a)*R); } c.closePath(); c.fill(); c.restore(); }
function coeurEt84P(c,x,y,r,{coul='#e03131',alpha=1,pointilles=false}={}){ c.save(); c.globalAlpha=alpha; c.beginPath();
  c.moveTo(x,y+r*.9); c.bezierCurveTo(x-r*1.4,y-r*.1,x-r*.7,y-r*1.1,x,y-r*.35); c.bezierCurveTo(x+r*.7,y-r*1.1,x+r*1.4,y-r*.1,x,y+r*.9); c.closePath();
  if(pointilles){ c.strokeStyle=coul; c.lineWidth=3; c.setLineDash([6,5]); c.stroke(); c.setLineDash([]); } else { c.fillStyle=coul; c.fill(); } c.restore(); }
/* Le cadre de sérigraphie (bois, toile tendue) posé sur une case : centre (x, y), côté s */
function cadreEt84P(c,x,y,s){ c.save(); c.strokeStyle='#8a5a2b'; c.lineWidth=Math.max(5,s*.12); c.fillStyle='rgba(255,255,255,.35)'; c.beginPath(); c.rect(x-s*.48,y-s*.48,s*.96,s*.96); c.fill(); c.stroke(); c.restore(); }
function etiquetteLignesEt84P(c,lignes,x,y,taille,{fond='#fff9db',coul='#212529',bord='#868e96',z=1,lueur=0}={}){ if(z<=0) return;
  const k=Math.min(1.15,z), t=taille*k, n=lignes.length; c.save(); c.font=`800 ${Math.round(t)}px "Segoe UI"`;
  const w=Math.max(...lignes.map(l=>c.measureText(l).width))+t*.8, pas=t*1.18, h=pas*n+t*.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,t*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle=bord; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,t*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; lignes.forEach((l,i)=>c.fillText(l,x,y+(i-(n-1)/2)*pas+t*.04)); c.restore(); }
/* ÉLODIE, la sérigraphe : chignon, tablier taché d'encre, raclette tenue à deux mains */
function elodieEt84PE(c,x,yBas,s=1,{T=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#f1c27d';
  c.fillStyle='#343a40'; c.fillRect(-44,-170,36,170); c.fillRect(8,-170,36,170);
  c.fillStyle='#4263eb'; c.beginPath(); c.roundRect(-70,-400,140,250,30); c.fill();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-56,-350,112,262,14); c.fill();
  for(const [dx,dy,r,col] of [[-25,-300,12,'#e64980'],[20,-250,15,'#15aabf'],[-10,-180,10,'#fab005'],[28,-150,9,'#7048e8'],[-30,-220,7,'#15aabf']]){ c.fillStyle=col; c.beginPath(); c.arc(dx,dy,r,0,7); c.fill(); }
  const lv=Math.sin(T*1.8)*14; c.strokeStyle='#4263eb'; c.lineWidth=28; c.lineCap='round';
  c.beginPath(); c.moveTo(-60,-380); c.lineTo(-110,-300); c.lineTo(-160+lv,-290); c.stroke(); c.beginPath(); c.moveTo(60,-380); c.lineTo(10,-300); c.lineTo(-90+lv,-288); c.stroke();
  /* la raclette : manche bois, lame caoutchouc noire */
  c.fillStyle='#b07a3f'; c.beginPath(); c.roundRect(-190+lv,-300,140,22,8); c.fill(); c.fillStyle='#212529'; c.fillRect(-200+lv,-278,160,12);
  c.fillStyle=PEAU; c.beginPath(); c.arc(-160+lv,-290,16,0,7); c.arc(-90+lv,-288,16,0,7); c.fill();
  c.fillStyle=PEAU; c.fillRect(-14,-432,28,34); c.beginPath(); c.arc(0,-470,50,0,7); c.fill();
  c.fillStyle='#6b3e1f'; c.beginPath(); c.arc(0,-486,52,Math.PI*1.03,Math.PI*1.97); c.fill(); c.beginPath(); c.arc(8,-528,22,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-18,-468,6,0,7); c.arc(18,-468,6,0,7); c.fill();
  c.strokeStyle='#5c3d1e'; c.lineWidth=4; c.beginPath(); c.arc(0,-450,14,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }

FILMS['repetition']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':11.455,'01-repeter':8.535,'02-bloc':8.165,'03-multiplier':8.815,'04-question':18.685,'04b-reponse':11.665,
    '05-question':23.38,'05b-reponse':17.585,'06-appris':10.025,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-repeter':1.2,'02-bloc':1.2,'03-multiplier':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,re,bl,mu,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#titre{font-size:52px;} #carte .choix{font-size:40px!important;min-height:86px;line-height:1.08;} #carte .q{font-size:42px!important;line-height:1.12;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tElodie0=m0('Élodie'), tSeri0=m0('sérigraphe'), tCadre0=m0('cadre'), tTissu0=m0('tissu'), tMeme0=m0('même');
  const m1=(w,k=1)=>mot('01-repeter',w,k), tTrois1=m1('trois'), tRep1=m1('répéter'), tRacc1=m1('raccourci');
  const m2=(w,k=1)=>mot('02-bloc',w,k), tInt2=m2("l'intérieur"), tInstr2=m2('instructions'), tImpr2=m2('imprimer'), tAv2=m2('avancer');
  const m3=(w,k=1)=>mot('03-multiplier',w,k), tRep3=m3('Répéter'), tCases3=m3('cases'), tTrois3=m3('trois',2), tFois3=m3('fois',2), tDeux3=m3('deux',2), tSix3=m3('six'), tAdd3=m3("n'additionne");
  const mq1=(w,k=1)=>mot('04-question',w,k), tRepQ1=mq1('répéter'), tToutQ1=mq1('tout');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tC1=mr1('C'), tQuatre1=mr1('Quatre'), tFois1=mr1('fois'), tTrois1R=mr1('trois'), tDouze1=mr1('douze'), tSept1=mr1('Sept'),
    tQuatreP1=mr1('quatre',2), tPlus1=mr1('plus'), tTroisP1=mr1('trois',2), tQuatreE1=mr1('quatre',3), tEtoiles1=mr1("d'étoiles");
  const mq2=(w,k=1)=>mot('05-question',w,k), tCinqQ2=mq2('cinq'), tDeuxQ2=mq2('deux'), tProgQ2=mq2('programme');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tB2=mr2('B'), tCinq2=mr2('Cinq'), tCases2=mr2('cases'), tEch2=mr2('échangé'), tSeul2=mr2('seulement'), tOublie2=mr2('oublie'), tEndroit2=mr2('endroit');
  const mA=(w,k=1)=>mot('06-appris',w,k), tRaccA=mA('raccourci'), tBlocA=mA('bloc'), tRepA=mA('répéter',2), tTroisA=mA('trois',2), tSixA=mA('six');
  const finTitre=tElodie0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e', ROUGE='#c92a2a';
  const OR='#ffa94d', BL='#74c0fc', J=CRAIE.jaune;
  const blocI=(c,x,y,w,h,txt,o={})=>blocRSA(c,x,y,w,h,txt,{coul:/imprimer/.test(txt)?'#d6336c':COUL_BLOC_RSA.mouvement,dir:/avancer/.test(txt)?'d':null,...o});
  /* le blocRepeterRSA met ses blocs en bleu : on repeint « imprimer » en rose par-dessus (même géométrie) */
  const repeter=(c,x,y,w,n,dedans,o={})=>{ const hT=o.hTete||72, hb=o.hb||64; const H=blocRepeterRSA(c,x,y,w,n,dedans,o);
    dedans.forEach((b,i)=>{ if(/imprimer/.test(b.txt)) blocRSA(c,x+36,y+hT+12+i*(hb+12),w-52,hb,b.txt,{coul:'#d6336c',enCours:b.enCours||0,taille:b.taille}); }); return H; };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tRaccA) ecrire(c,`répéter${NBSP}: un raccourci d'écriture`,528,200,56,OR);
      if(T>=tBlocA) ecrire(c,'tout le bloc est répété',528,330,62,BL);
      if(T>=tRepA) ecrire(c,'répéter 3 fois avancer de 2',528,460,56,J);
      if(T>=tTroisA) ecrire(c,T>=tSixA?'3 × 2 = 6':'3 × 2',528,570,70,J);
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=mu){ /* 03 : répéter 3 fois avancer de 2 : le cadre avance par bonds 2, 4, 6 ; 3 × 2 = 6 */
      atelierEt84PE(c); repeter(c,230,40,600,3,[{txt:'avancer de 2 cases',taille:36}],{hTete:64,hb:60,taille:36,tour:0});
      const s=90, x0=213, y0=330; tissuEt84P(c,x0,y0,s,7);
      const ts=[tRep3+.6,tRep3+1.3,tCases3+.3]; let p=0; ts.forEach((t,k)=>{ const u=douxE(entreE(T,t,t+.5)); if(u>0) p=2*k+2*u; });
      ts.forEach((t,k)=>{ if(T>=t+.5) ecrire(c,String(2*(k+1)),x0+(2*(k+1)+.5)*s,y0+s+40,44,VERT); });
      cadreEt84P(c,x0+(p+.5)*s,y0+s/2,s);
      if(T>=tTrois3){ const sx=T>=tSix3?'3 × 2 = 6':(T>=tDeux3?'3 × 2':(T>=tFois3?'3 ×':'3')); ecrire(c,sx,528,560,80,VERT); }
      if(T>=tAdd3) etiquetteME(c,'pas 3 + 2',870,560,52,{z:zoom(T,tAdd3,.45),coul:ROUGE});
      tab.maj(); return; }
    if(T>=bl){ /* 02 : tout ce qui est dans le bloc est répété ; deux instructions */
      atelierEt84PE(c);
      repeter(c,250,110,560,3,[{txt:'imprimer',taille:40,enCours:T>=tImpr2&&T<tAv2?1:0},{txt:'avancer de 2 cases',taille:40,enCours:T>=tAv2?1:0}],{hTete:78,hb:72,taille:40,enCours:T>=tInt2&&T<tImpr2?1:0});
      if(T>=tInstr2) etiquetteME(c,'2 instructions à l’intérieur',528,600,52,{z:zoom(T,tInstr2,.45),coul:ORANGE});
      tab.maj(); return; }
    if(T>=re){ /* 01 : six blocs à gauche, le même programme en « répéter 3 fois » à droite */
      atelierEt84PE(c);
      for(let k=0;k<6;k++) blocI(c,40,110+k*82,400,66,k%2?'avancer de 2 cases':'imprimer',{taille:32,enCours:T>=tTrois1&&T<tRep1&&Math.floor((T-tTrois1)*3)%3===Math.floor(k/2)?1:0});
      if(T>=tRep1){ ecrire(c,'=',500,330,80,'#495057'); repeter(c,560,190,460,3,[{txt:'imprimer',taille:32},{txt:'avancer de 2 cases',taille:32}],{hTete:66,hb:62,taille:34,z:zoom(T,tRep1,.45)}); }
      if(T>=tRacc1) etiquetteME(c,"un raccourci d'écriture",790,560,46,{z:zoom(T,tRacc1,.45),coul:VERT,lueur:1});
      tab.maj(); return; }
    /* l'accroche : l'atelier, le long tissu quadrillé, les étoiles imprimées, Élodie et sa raclette */
    atelierEt84PE(c); const s=80, x0=40, y0=480; tissuEt84P(c,x0,y0,s,8,{fond:'#fff'});
    const n=Math.min(4,Math.floor(Math.max(0,T-acc-1)/2.2)+1); for(let k=0;k<n;k++) etoileEt84P(c,x0+(2*k+.5)*s,y0+s/2,s*.36);
    cadreEt84P(c,x0+(2*(n-1)+.5)*s,y0+s/2,s);
    elodieEt84PE(c,880,640,.88,{T});
    if(T>=tElodie0) etiquetteME(c,'Élodie',880,80,58,{z:zoom(T,tElodie0,.45),coul:BLEU});
    if(T>=tSeri0) etiquetteME(c,'sérigraphe',360,100,60,{z:zoom(T,tSeri0,.45),coul:ORANGE});
    if(T>=tCadre0) etiquetteME(c,'un cadre et de l’encre',360,250,48,{z:zoom(T,tCadre0,.45),coul:ROSE});
    if(T>=tMeme0) etiquetteME(c,'le même geste',360,380,52,{z:zoom(T,tMeme0,.45),coul:VERT,lueur:1});
    tab.maj();
  }
  /* Q1 (x < 512) : répéter 4 fois : imprimer une étoile, avancer de 3 cases ; le tissu de 13 cases */
  function question1(c,T){ const enR=T>=r1, s=37, x0=16, y0=366, N=13;
    atelierEt84PE(c);
    const ts=[r1+.9,r1+1.6,r1+2.3,r1+3.0], it=enR?ts.filter(t=>T>=t).length:0;
    repeter(c,30,104,450,4,[{txt:'imprimer une étoile',taille:30,enCours:enR&&it>0&&T<ts[3]+.6?1:0},{txt:'avancer de 3 cases',taille:30,enCours:enR&&it>0&&T<ts[3]+.6?1:0}],{hTete:58,hb:52,taille:32,tour:0});
    tissuEt84P(c,x0,y0,s,N,{fond:'#fff'});
    let p=0; ts.forEach((t,k)=>{ if(!enR) return; if(T>=t) etoileEt84P(c,x0+(3*k+.5)*s,y0+s/2,s*.4); const u=douxE(entreE(T,t+.15,t+.55)); if(u>0) p=3*k+3*u; });
    if(enR) ts.forEach((t,k)=>{ if(T>=t+.55) ecrire(c,String(3*(k+1)),x0+(3*(k+1)+.5)*s,y0+s+28,30,VERT); });
    cadreEt84P(c,x0+(p+.5)*s,y0+s/2,s);
    if(!enR){ if(T>=tToutQ1) etiquetteME(c,`en tout${NBSP}?`,256,42,46,{z:zoom(T,tToutQ1,.45),coul:ROSE,lueur:1}); return; }
    if(T>=tQuatre1){ const sx=T>=tDouze1?'4 × 3 = 12':(T>=tTrois1R?'4 × 3':(T>=tFois1?'4 ×':'4')); ecrire(c,sx,256,515,76,VERT); }
    if(T>=tSept1) etiquetteME(c,T>=tTroisP1?'✗ 7 = 4 + 3':(T>=tPlus1?'✗ 7 = 4 +':(T>=tQuatreP1?'✗ 7 = 4':'✗ 7')),256,600,42,{z:zoom(T,tSept1,.45),coul:ROUGE});
    if(T>=tQuatreE1) etiquetteME(c,T>=tEtoiles1?`✗ 4${NBSP}: 4 étoiles`:'✗ 4',256,676,38,{z:zoom(T,tQuatreE1,.45),coul:ROUGE});
  }
  /* Q2 (x < 512) : 5 cœurs, un toutes les 2 cases ; en réponse, B s'exécute ; A : 2 cœurs ; C : au même endroit */
  function question2(c,T){ const enR=T>=r2, s=50, x0=50, N=9, yB=200, yA=300, yC=440;
    atelierEt84PE(c);
    if(T>=tCinqQ2||enR) etiquetteME(c,'5 cœurs',256,48,48,{z:enR?1:zoom(T,tCinqQ2,.45),coul:ROUGE});
    if(T>=tDeuxQ2||enR) etiquetteME(c,'un toutes les 2 cases',256,122,42,{z:enR?1:zoom(T,tDeuxQ2,.45),coul:BLEU});
    tissuEt84P(c,x0,yB,s,N,{fond:'#fff'});
    if(!enR){ for(let k=0;k<5;k++) coeurEt84P(c,x0+(2*k+.5)*s,yB+s/2,s*.34,{pointilles:true,coul:'#e03131'}); cadreEt84P(c,x0+.5*s,yB+s/2,s);
      if(T>=tProgQ2) etiquetteME(c,`quel programme${NBSP}?`,256,330,48,{z:zoom(T,tProgQ2,.45),coul:ROSE,lueur:1}); return; }
    /* B : 5 fois imprimer puis avancer de 2 */
    const ts=[0,1,2,3,4].map(k=>tCinq2+.3+k*((tCases2-tCinq2)/5)); let p=0;
    ts.forEach((t,k)=>{ if(T>=t) coeurEt84P(c,x0+(2*k+.5)*s,yB+s/2,s*.34); const u=douxE(entreE(T,t+.2,t+.6)); if(u>0) p=Math.min(N-1,2*k+2*u); });
    cadreEt84P(c,x0+(p+.5)*s,yB+s/2,s); choixSurDessinRSA(c,'B',x0-24,yB+s/2,{cote:[0,0],r:18,coul:'#2f9e44'});
    if(T>=tEch2){ tissuEt84P(c,x0,yA,s,N,{fond:'#fff'}); choixSurDessinRSA(c,'A',x0-24,yA+s/2,{cote:[0,0],r:18});
      coeurEt84P(c,x0+.5*s,yA+s/2,s*.34); if(T>=tEch2+.5) coeurEt84P(c,x0+5.5*s,yA+s/2,s*.34);
      if(T>=tSeul2) etiquetteME(c,`✗ A${NBSP}: 2 cœurs seulement`,256,yA+s+44,36,{z:zoom(T,tSeul2,.45),coul:ROUGE}); }
    if(T>=tOublie2){ tissuEt84P(c,x0,yC,s,N,{fond:'#fff'}); choixSurDessinRSA(c,'C',x0-24,yC+s/2,{cote:[0,0],r:18});
      const u=entreE(T,tOublie2,tOublie2+1.5); for(let k=0;k<5;k++) if(u*5>k) coeurEt84P(c,x0+.5*s+(k-2)*1.5,yC+s/2+(k-2)*1.2,s*(.34+k*.03),{alpha:.75});
      c.fillStyle='rgba(201,42,42,.35)'; if(u>=1){ c.beginPath(); c.arc(x0+.5*s,yC+s/2,s*.55,0,7); c.fill(); }
      if(T>=tEndroit2) etiquetteME(c,`✗ C${NBSP}: au même endroit`,256,yC+s+46,36,{z:zoom(T,tEndroit2,.45),coul:ROUGE}); }
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); qa.jusque('cases').saute(1); const phrase1=[qa('De combien de cases'),qa('le cadre avance-t-il'),qa(`en tout${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); qb.jusque('Quel'); const phrase2=[qb('Quel programme'),qb(`choisir${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['7',tqa('A'),tqa('sept')],['4',tqa('B'),tqa('quatre',2)],['12',tqa('C'),tqa('douze')]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:[phraseE('4 × 3 = 12',[tQuatre1,tFois1,tTrois1R,tDouze1,tDouze1])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[[`répéter 2 fois${NBSP}:<br>imprimer,<br>avancer de 5`,tqb('A'),tqb('cases',2)],[`répéter 5 fois${NBSP}:<br>imprimer,<br>avancer de 2`,tqb('B'),tqb('cases',3)],[`répéter 5 fois${NBSP}:<br>imprimer`,tqb('C'),tqb('imprimer',4)]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],reponse:[phraseE('répéter 5 fois',[mr2('répète'),mr2('cinq',2),mr2('fois')])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,bl+4,'Répéter<br>3 fois');
  return { clips,FIN,titre:'Les étoiles de la sérigraphe',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,re,bl,mu,q1,r1,q2,r2,ap,f],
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
