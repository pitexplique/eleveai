/* ============================================================
   Série Ti Margo, repérage, symétrie et algorithmique CE2 (lot 6 de la fin du CE2) — PAYSAGE 85 : « La façade de la cordiste » (micro ce2_algo_corriger), 14/12/2026.
   Voix (« go » du 14/12) : manim/voix/margo-rsa-ce2-corriger-paysage.json.
   Sarah, cordiste (casque, harnais, cordes), suspendue devant une façade dont les fenêtres font un quadrillage ; une fenêtre fêlée.
   On teste, on trouve l'instruction fausse, on ne change qu'elle ; trop loin : on demande moins.
   Q1 : descendre de 5, aller à gauche de 3 : une fenêtre trop bas → A descendre de 4 au lieu de 5 (5 − 1 = 4 ; ✗ B le côté était bon ; ✗ C encore plus bas).
   Q2 : répéter 3 fois : avancer de 4 pas, tourner à droite ; le carré n'est pas fermé → B répéter 4 fois.
   Questions et réponses à x < 512. Ceinture blanche. Suffixe Co85P.
   ============================================================ */

function etiquetteLignesCo85P(c,lignes,x,y,taille,{fond='#fff9db',coul='#212529',bord='#868e96',z=1,lueur=0}={}){ if(z<=0) return;
  const k=Math.min(1.15,z), t=taille*k, n=lignes.length; c.save(); c.font=`800 ${Math.round(t)}px "Segoe UI"`;
  const w=Math.max(...lignes.map(l=>c.measureText(l).width))+t*.8, pas=t*1.18, h=pas*n+t*.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,t*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle=bord; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,t*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; lignes.forEach((l,i)=>c.fillText(l,x,y+(i-(n-1)/2)*pas+t*.04)); c.restore(); }
function cielCo85PE(c){ const g=c.createLinearGradient(0,0,0,720); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#d0ebff'); c.fillStyle=g; c.fillRect(-100,0,1260,720); }
/* La façade : G = {x, y, s, cols, rows} ; une fenêtre par case ; fele = [i, j] la fenêtre fêlée (j depuis le bas) */
function facadeCo85P(c,G,{fele=null,lueur=0}={}){ const {x,y,s,cols,rows}=G; c.fillStyle='rgba(0,0,0,.2)'; c.fillRect(x+8,y+10,cols*s,rows*s);
  c.fillStyle='#ced4da'; c.fillRect(x-8,y-8,cols*s+16,rows*s+16); c.fillStyle='#adb5bd'; c.fillRect(x-14,y-22,cols*s+28,16);
  for(let i=0;i<cols;i++) for(let j=0;j<rows;j++){ const X=x+i*s+s*.14, Y=y+(rows-1-j)*s+s*.14, w=s*.72;
    const f=fele&&fele[0]===i&&fele[1]===j; if(f) haloRSA(c,X+w/2,Y+w/2,s*.62,lueur);
    c.fillStyle=f?'#e7f5ff':'#a5d8ff'; c.fillRect(X,Y,w,w); c.strokeStyle='#495057'; c.lineWidth=Math.max(2,s*.05); c.strokeRect(X,Y,w,w);
    c.beginPath(); c.moveTo(X+w/2,Y); c.lineTo(X+w/2,Y+w); c.stroke();
    if(f){ c.strokeStyle='#c92a2a'; c.lineWidth=Math.max(3,s*.05); c.beginPath(); c.moveTo(X+w*.2,Y+w*.15); c.lineTo(X+w*.45,Y+w*.45); c.lineTo(X+w*.3,Y+w*.7); c.moveTo(X+w*.45,Y+w*.45); c.lineTo(X+w*.8,Y+w*.55); c.stroke(); } } }
const fenCo85=(G,i,j)=>[G.x+(i+.5)*G.s,G.y+(G.rows-1-j+.5)*G.s];
/* SARAH, la cordiste, suspendue : (x, y) = centre du corps ; k = taille ; corde depuis yHaut */
function sarahCo85P(c,x,y,k,yHaut){ c.strokeStyle='#e8590c'; c.lineWidth=Math.max(3,5*k); c.beginPath(); c.moveTo(x,yHaut); c.lineTo(x,y-46*k); c.stroke();
  c.save(); c.translate(x,y); c.scale(k,k); const PEAU='#c68642';
  c.strokeStyle='#343a40'; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(-10,20); c.lineTo(-18,58); c.moveTo(10,20); c.lineTo(22,56); c.stroke();
  c.fillStyle='#f76707'; c.beginPath(); c.roundRect(-22,-30,44,56,12); c.fill();
  c.strokeStyle='#1c7ed6'; c.lineWidth=5; c.beginPath(); c.moveTo(-20,-22); c.lineTo(20,18); c.moveTo(20,-22); c.lineTo(-20,18); c.moveTo(-22,18); c.lineTo(22,18); c.stroke();
  c.strokeStyle='#f76707'; c.lineWidth=10; c.beginPath(); c.moveTo(-20,-24); c.lineTo(-6,-52); c.moveTo(20,-24); c.lineTo(6,-52); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-44,16,0,7); c.fill(); c.fillStyle='#fa5252'; c.beginPath(); c.arc(0,-48,18,Math.PI,0); c.fill(); c.fillRect(-20,-50,40,5);
  c.fillStyle='#212529'; c.beginPath(); c.arc(-5,-42,2.5,0,7); c.arc(5,-42,2.5,0,7); c.fill();
  c.restore(); }

FILMS['corriger']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':12.075,'01-erreur':8.505,'02-tester':9.155,'03-corriger':10.835,'04-question':25.49,'04b-reponse':14.905,
    '05-question':26.955,'05b-reponse':10.84,'06-appris':13.57,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-erreur':1.2,'02-tester':1.2,'03-corriger':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,er,te,co,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#titre{font-size:52px;} #carte .choix{font-size:42px!important;min-height:86px;line-height:1.08;} #carte .q{font-size:42px!important;line-height:1.12;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tSarah0=m0('Sarah'), tCord0=m0('cordiste'), tFacades0=m0('façades'), tChemin0=m0('chemin'), tReparer0=m0('réparer');
  const m1=(w,k=1)=>mot('01-erreur',w,k), tErreur1=m1('erreur'), tReecrit1=m1('réécrit'), tFausse1=m1('fausse');
  const m2=(w,k=1)=>mot('02-tester',w,k), tDesc2=m2('descendre'), tTrois2=m2('trois'), tAller2=m2('aller'), tDeux2=m2('deux'), tLoin2=m2('loin');
  const m3=(w,k=1)=>mot('03-corriger',w,k), tBonne3=m3('bonne'), tDeuxieme3=m3('deuxième'), tUne3=m3("d'une"), tFen3=m3('fenêtre'), tTrop3=m3('Trop'), tMoins3=m3('moins');
  const mq1=(w,k=1)=>mot('04-question',w,k), tDescQ1=mq1('descendre'), tAllerQ1=mq1('aller'), tBasQ1=mq1('bas'), tCorrQ1=mq1('correction');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tA1=mr1('A'), tCinq1=mr1('cinq'), tMoins1=mr1('moins',2), tUn1=mr1('un'), tQuatre1=mr1('quatre'), tCote1=mr1('côté'), tEncore1=mr1('encore');
  const mq2=(w,k=1)=>mot('05-question',w,k), tCarreeQ2=mq2('carrée'), tRepQ2=mq2('répéter'), tFermeQ2=mq2('fermé'), tCorrQ2=mq2('corriger');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tB2=mr2('B'), tCotes2=mr2('côtés'), tQuatre2=mr2('quatre',2), tFois2=mr2('fois'), tToujours2=mr2('toujours');
  const mA=(w,k=1)=>mot('06-appris',w,k), tTesteA=mA('teste'), tTrouveA=mA('trouve'), tDemandeA=mA('demande'), tCarreA=mA('carré');
  const finTitre=tSarah0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e', ROUGE='#c92a2a';
  const OR='#ffa94d', BL='#74c0fc', J=CRAIE.jaune;
  /* Sarah sur la façade G, en suivant : descendre de d, puis aller de h (h > 0 à droite, < 0 à gauche), depuis la fenêtre (i0, j0) ; u de 0 à 2 */
  const suivre=(G,i0,j0,d,h,u)=>{ const a=douxE(Math.min(1,Math.max(0,u))), b=douxE(Math.min(1,Math.max(0,u-1))); return [i0+h*b,j0-d*a]; };
  const tracer=(c,G,i0,j0,d,h,u,coul=ORANGE)=>{ const [i,j]=suivre(G,i0,j0,d,h,u), [a,b]=fenCo85(G,i0,j0), [m,n]=fenCo85(G,i0,j), [p,qq]=fenCo85(G,i,j);
    c.save(); c.strokeStyle=coul; c.lineWidth=Math.max(5,G.s*.09); c.setLineDash([G.s*.2,G.s*.13]); c.lineCap='round'; c.beginPath(); c.moveTo(a,b); c.lineTo(m,n); c.lineTo(p,qq); c.stroke(); c.restore(); return [i,j]; };
  const sarahSur=(c,G,i,j,k)=>{ const [x,y]=fenCo85(G,i,j); sarahCo85P(c,x,y+G.s*.12,k,G.y-22); };
  const blocsTe=(c,x,y,w,h,t,{d=3,hh=2,dir='d',ec=[0,0],b2=0,txt2=null,ok1=0,taille=30}={})=>{
    blocRSA(c,x,y,w,h,`descendre de ${d} fenêtres`,{dir:'b',taille,enCours:ec[0]});
    blocRSA(c,x,y+h+14,w,h,txt2||`aller à ${dir==='d'?'droite':'gauche'} de ${hh} fenêtres`,{dir,taille,enCours:ec[1],barre:b2});
    if(ok1>0) texteRSA(c,'✓',x+w+26,y+h/2,46,VERT); };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tTesteA) ecrire(c,'je teste',528,170,60,OR);
      if(T>=tTrouveA) ecrire(c,"je trouve l'instruction fausse",528,290,56,BL);
      if(T>=tDemandeA) ecrire(c,`trop loin${NBSP}: je demande moins`,528,410,56,J);
      if(T>=tCarreA) ecrire(c,`un carré${NBSP}: répéter 4 fois`,528,530,56,OR);
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=te){ /* 02 et 03 : tester le programme, puis corriger la 2e instruction */
      cielCo85PE(c); const G={x:40,y:130,s:70,cols:6,rows:6}, F=[2,2]; facadeCo85P(c,G,{fele:F,lueur:T>=co&&T>=tFen3?1:0});
      let i,j;
      if(T<co){ const u=T<tAller2?entreE(T,tDesc2+.3,tTrois2+.6):1+entreE(T,tAller2+.3,tDeux2+.6); [i,j]=tracer(c,G,1,5,3,2,u);
        blocsTe(c,500,200,540,80,T,{ec:[T>=tDesc2&&T<tAller2?1:0,T>=tAller2&&T<tLoin2?1:0]});
        if(T>=tLoin2) etiquetteME(c,'une fenêtre trop loin',770,480,48,{z:zoom(T,tLoin2,.45),coul:ROUGE}); }
      else { const corr=T>=tUne3, u=corr?1+entreE(T,tFen3,tFen3+.8):2; [i,j]=tracer(c,G,1,5,3,corr?1:2,u,corr?VERT:ORANGE);
        blocsTe(c,500,200,540,80,T,{ec:[0,T>=tDeuxieme3&&T<tUne3?1:0],txt2:corr?"aller à droite d'1 fenêtre":null,ok1:T>=tBonne3?1:0});
        if(T>=tTrop3) etiquetteME(c,T>=tMoins3?`trop loin${NBSP}: on demande moins`:'trop loin',770,480,42,{z:zoom(T,tTrop3,.45),coul:VERT,lueur:T>=tMoins3?1:0}); }
      sarahSur(c,G,i,j,.9);
      tab.maj(); return; }
    if(T>=er){ /* 01 : une erreur ; on cherche l'instruction fausse */
      cielCo85PE(c); const cl=T>=tErreur1?(Math.sin((T-tErreur1)*8)>0?1:0):0;
      blocsTe(c,218,170,620,96,T,{ec:[0,0],taille:38});
      if(T>=tErreur1){ c.strokeStyle=cl?'#e03131':'rgba(224,49,49,.35)'; c.lineWidth=8; c.beginPath(); c.roundRect(206,268,644,120,20); c.stroke(); }
      if(T>=tReecrit1) etiquetteME(c,'je ne réécris pas tout',528,470,52,{z:zoom(T,tReecrit1,.45),coul:BLEU});
      if(T>=tFausse1) etiquetteME(c,'une instruction fausse',528,590,54,{z:zoom(T,tFausse1,.45),coul:ROUGE,lueur:1});
      tab.maj(); return; }
    /* l'accroche : la façade, Sarah suspendue, la fenêtre fêlée */
    cielCo85PE(c); const G={x:40,y:130,s:80,cols:6,rows:6}; facadeCo85P(c,G,{fele:[2,1],lueur:T>=tReparer0?1:0});
    sarahCo85P(c,860,330+Math.sin(T*1.2)*6,2.4,0);
    if(T>=tSarah0) etiquetteME(c,'Sarah',700,90,58,{z:zoom(T,tSarah0,.45),coul:BLEU});
    if(T>=tCord0) etiquetteME(c,'cordiste',860,600,60,{z:zoom(T,tCord0,.45),coul:ORANGE});
    if(T>=tReparer0) etiquetteME(c,'la fenêtre à réparer',280,662,44,{z:zoom(T,tReparer0,.45),coul:ROUGE,lueur:1});
    tab.maj();
  }
  /* Q1 (x < 512) : descendre de 5, aller à gauche de 3 ; une fenêtre trop bas ; en réponse descendre de 4 */
  function question1(c,T){ const enR=T>=r1, G={x:24,y:272,s:50,cols:5,rows:6}, F=[1,1];
    cielCo85PE(c); facadeCo85P(c,G,{fele:F,lueur:enR&&T>=tQuatre1+1.4?1:0});
    const corr=enR&&T>=tQuatre1, u=corr?entreE(T,tQuatre1,tQuatre1+1.3)*2:2, [i,j]=tracer(c,G,4,5,corr?4:5,-3,u,corr?VERT:ORANGE);
    sarahSur(c,G,i,j,.72);
    blocRSA(c,16,104,480,62,`descendre de ${corr?4:5} fenêtres`,{dir:'b',taille:28,enCours:!enR&&T>=tDescQ1&&T<tAllerQ1?1:(corr&&T<tCote1?1:0)});
    blocRSA(c,16,176,480,62,'aller à gauche de 3 fenêtres',{dir:'g',taille:28,enCours:!enR&&T>=tAllerQ1&&T<tBasQ1?1:0});
    if(!enR){
      if(T>=tBasQ1) etiquetteME(c,'une fenêtre trop bas',256,662,40,{z:zoom(T,tBasQ1,.45),coul:ROUGE});
      if(T>=tCorrQ1) etiquetteME(c,`quelle correction${NBSP}?`,256,46,40,{z:zoom(T,tCorrQ1,.45),coul:ROSE,lueur:1});
      return; }
    if(T>=tCinq1){ const s=T>=tQuatre1?'5 − 1 = 4':(T>=tUn1?'5 − 1':(T>=tMoins1?'5 −':'5')); etiquetteME(c,s,256,662,48,{fond:'#fff',coul:VERT}); }
    else etiquetteME(c,'une fenêtre trop bas',256,662,40,{coul:ROUGE});
    if(T>=tCote1) etiquetteLignesCo85P(c,[`✗ B${NBSP}:`,'le côté','était bon'],414,352,30,{z:zoom(T,tCote1,.45),coul:ROUGE});
    if(T>=tEncore1) etiquetteLignesCo85P(c,[`✗ C${NBSP}:`,'encore','plus bas'],414,505,30,{z:zoom(T,tEncore1,.45),coul:ROUGE});
  }
  /* Q2 (x < 512) : la zone carrée au ruban ; répéter 3 fois : 3 côtés seulement ; répéter 4 fois ferme le carré */
  function question2(c,T){ const enR=T>=r2, x0=116, y0=290, L=280, n=enR&&T>=tQuatre2?4:3;
    c.fillStyle='#ced4da'; c.fillRect(-100,0,1260,720); c.fillStyle='#adb5bd'; for(let x=-40;x<1100;x+=90) c.fillRect(x,0,4,720);
    blocRepeterRSA(c,20,20,470,n,[{txt:'avancer de 4 pas',dir:'h',taille:28},{txt:'tourner à droite',taille:28}],{hTete:56,hb:50,taille:30,enCours:enR&&T>=tQuatre2&&T<tToujours2?1:0});
    const P=[[x0,y0+L],[x0,y0],[x0+L,y0],[x0+L,y0+L],[x0,y0+L]];
    const k4=enR?entreE(T,tFois2,tFois2+1):0;
    for(let k=0;k<4;k++){ const u=k<3?1:k4; if(u<=0) continue; const [a,b]=P[k], [m,nn]=P[k+1];
      c.strokeStyle='#e03131'; c.lineWidth=12; c.beginPath(); c.moveTo(a,b); c.lineTo(a+(m-a)*u,b+(nn-b)*u); c.stroke();
      c.strokeStyle='#fff'; c.lineWidth=12; c.setLineDash([16,16]); c.beginPath(); c.moveTo(a,b); c.lineTo(a+(m-a)*u,b+(nn-b)*u); c.stroke(); c.setLineDash([]); }
    for(const [a,b] of P.slice(0,4)){ c.fillStyle='#f76707'; c.beginPath(); c.moveTo(a-14,b+14); c.lineTo(a,b-22); c.lineTo(a+14,b+14); c.closePath(); c.fill(); }
    sarahCo85P(c,52,506,1.5,506-70); /* Sarah, au sol, au coin de départ du ruban */
    if(!enR){ if(T>=tFermeQ2) etiquetteME(c,`pas fermé${NBSP}!`,256,642,48,{z:zoom(T,tFermeQ2,.45),coul:ROUGE,lueur:T>=tCorrQ2?1:0}); return; }
    if(T<tToujours2){ if(T>=tCotes2) etiquetteLignesCo85P(c,[`carré${NBSP}: 4 côtés`,'→ répéter 4 fois'],256,656,34,{z:zoom(T,tCotes2,.45),coul:VERT,lueur:k4>=1?1:0}); }
    else etiquetteLignesCo85P(c,[`✗ A et ✗ C${NBSP}:`,'toujours 3 côtés'],256,656,34,{z:zoom(T,tToujours2,.45),coul:ROUGE});
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); qa.jusque('Quelle'); const phrase1=[qa('Quelle correction'),qa(`faire${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); qb.jusque('Que'); const phrase2=[qb('Que faut-il'),qb(`corriger${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['descendre de 4,<br>au lieu de 5',tqa('A',2),tqa('cinq',2)],['aller à gauche<br>de 2, au lieu de 3',tqa('B'),tqa('trois',2)],['descendre de 6,<br>au lieu de 5',tqa('C'),tqa('cinq',3)]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:[phraseE('5 − 1 = 4',[tCinq1,tMoins1,tUn1,tQuatre1,tQuatre1])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['avancer de 3 pas',tqb('A',2),tqb('pas',3)],['répéter 4 fois,<br>au lieu de 3',tqb('B'),tqb('trois',3)],['tourner à gauche',tqb('C'),tqb('gauche')]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],reponse:[phraseE('répéter 4 fois',[mr2('répéter'),tQuatre2,tFois2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,te+7.6,'Corriger<br>une erreur');
  return { clips,FIN,titre:'La façade de la cordiste',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,er,te,co,q1,r1,q2,r2,ap,f],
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
