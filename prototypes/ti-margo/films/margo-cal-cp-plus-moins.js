/* ============================================================
   Série Ti Margo, calcul CP — SHORT 14 : « Les marches du phare » (micro cp_calcul_plus_moins_1_2_10), 28/11/2026.
   Voix (validée) : manim/voix/margo-cal-cp-plus-moins-short.json.
   J'ai monté 63 marches ; encore 10. Bonne réponse A (73) : 63 + 10 = 73, une dizaine de plus (6 → 7 dizaines).
   Commentaire : 85 − 10 = ? Ceinture blanche.
   ============================================================ */

/* Un phare rayé rouge et blanc : (x, yBas) = le milieu du bas, h = la hauteur */
function phareE_pm(c,x,yBas,h,T=0){ const wB=h*.3, wH=h*.2, yH=yBas-h;
  const bord=y=>{ const u=(yBas-y)/h; return (wB+(wH-wB)*u)/2; };
  const N=6; for(let k=0;k<N;k++){ const y1=yBas-k*h/N, y2=yBas-(k+1)*h/N;
    c.fillStyle=k%2?'#fff':'#e03131'; c.beginPath(); c.moveTo(x-bord(y1),y1); c.lineTo(x+bord(y1),y1); c.lineTo(x+bord(y2),y2); c.lineTo(x-bord(y2),y2); c.closePath(); c.fill(); }
  c.strokeStyle='#862e1c'; c.lineWidth=4; c.beginPath(); c.moveTo(x-wB/2,yBas); c.lineTo(x-wH/2,yH); c.lineTo(x+wH/2,yH); c.lineTo(x+wB/2,yBas); c.stroke();
  /* la lanterne et sa lumière */
  const g=c.createRadialGradient(x,yH-40,0,x,yH-40,140); g.addColorStop(0,`rgba(255,236,153,${.55+.15*Math.sin(T*3)})`); g.addColorStop(1,'rgba(255,236,153,0)');
  c.fillStyle=g; c.beginPath(); c.arc(x,yH-40,140,0,7); c.fill();
  c.fillStyle='#343a40'; c.fillRect(x-wH*.7,yH-8,wH*1.4,12);
  c.fillStyle='#fff3bf'; c.fillRect(x-wH*.42,yH-62,wH*.84,54); c.strokeStyle='#343a40'; c.lineWidth=4; c.strokeRect(x-wH*.42,yH-62,wH*.84,54);
  c.fillStyle='#e03131'; c.beginPath(); c.moveTo(x-wH*.55,yH-62); c.lineTo(x,yH-100); c.lineTo(x+wH*.55,yH-62); c.closePath(); c.fill();
  c.fillStyle='#1c7ed6'; c.beginPath(); c.roundRect(x-14,yBas-70,28,70,[14,14,0,0]); c.fill(); }
/* Le pion de Ti Margo : une petite tête de margouillat verte, (x, y) = le centre */
function margoPionE_pm(c,x,y,r,{lueur=0}={}){
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.arc(x,y,r*1.7,0,7); c.fill(); }
  c.fillStyle='#51cf66'; c.strokeStyle='#2b8a3e'; c.lineWidth=4; c.beginPath(); c.ellipse(x,y+r*.15,r,r*.82,0,0,7); c.fill(); c.stroke();
  for(const sx of [-1,1]){ c.fillStyle='#51cf66'; c.beginPath(); c.arc(x+sx*r*.48,y-r*.55,r*.42,0,7); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.arc(x+sx*r*.48,y-r*.55,r*.3,0,7); c.fill();
    c.fillStyle='#212529'; c.beginPath(); c.arc(x+sx*r*.45,y-r*.52,r*.15,0,7); c.fill(); }
  c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.arc(x,y+r*.15,r*.45,.2*Math.PI,.8*Math.PI); c.stroke(); }

FILMS['plus-moins']=function(outils){
  const DUR={'00-accroche':6.335,'01-question':13.08,'01b-reponse':6.82,'02-commentaire':6.665,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px}'; document.head.append(css);

  const m0=w=>mot('00-accroche',w);
  const tJai=m0("J'ai"), tS63=m0('soixante-trois'), tMarches=m0('marches'), tPhare=m0('phare'), tEncore=m0('Encore'), tDix0=m0('dix');
  const mq=w=>mot('01-question',w), tQCombien=mq('combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tA=mr('A'), tPlus=mr('Plus'), tDix=mr('dix'), tDizaine=mr('dizaine'), tS73=mr('Soixante-treize');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tQvc=mc('quatre-vingt-cinq'), tMoins=mc('moins'), tDixC=mc('dix'), tDis=mc('Dis-le');
  const finTitre=tJai-.08;

  /* l'escalier : 13 marches, de 62 à 74 */
  const N0=62, NB=13, LM=66, MX=k=>14+k*LM, MY=k=>670-k*40;
  const posPion=T=>{ let pos=1; if(T>=r){ const u=(T-tPlus)/.27; pos=1+Math.max(0,Math.min(10,u)); }
    const k=Math.floor(pos), fr=pos-k, k2=Math.min(NB-1,k+1);
    const x=MX(k)+LM/2+(MX(k2)-MX(k))*fr, y=MY(k)-(MY(k)-MY(k2))*fr-Math.sin(Math.PI*fr)*26;
    return [x,y-40,Math.round(pos)]; };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* 85 − 10 = ? */
      c.fillStyle='#2f4858'; c.fillRect(0,0,1056,720);
      costumeE(c,140,640,44,8,5,{zb:i=>zoom(T,com+.3+i*.08,.4),zu:i=>zoom(T,com+1+i*.06,.4)});
      if(T>=tQvc){ bandeauE(c,528,90,620,120,entreE(T,tQvc-.2,tQvc+.1)); formuleE(c,T,528,92,['85','−','10','=','?'],[tQvc,tMoins,tDixC,tDixC+.3,tDixC+.3],92,[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune]); }
      tab.maj(); return; }
    /* le ciel, la mer, le phare, l'escalier */
    c.fillStyle='#a5d8ff'; c.fillRect(0,0,1056,720); c.fillStyle='#4dabf7'; c.fillRect(0,600,1056,120);
    phareE_pm(c,972,700,560,T);
    const enRep=T>=r, [px,py,pos]=posPion(T);
    for(let k=0;k<NB;k++){ const x=MX(k), y=MY(k), n=N0+k;
      c.fillStyle=k%2?'#e9ecef':'#dee2e6'; c.fillRect(x,y,LM,720-y);
      c.fillStyle='#adb5bd'; c.fillRect(x,y,LM,8);
      c.strokeStyle='#868e96'; c.lineWidth=2; c.strokeRect(x,y,LM,720-y);
      const fort=n===63||(enRep&&n===73&&T>=tS73-.4)||(!enRep&&n===73&&T>=tQCombien);
      if(enRep&&n>63&&n<=N0+pos&&T<tS73+1.5){ c.fillStyle='rgba(255,212,59,.55)'; c.fillRect(x,y,LM,40); }
      ecrire(c,String(n),x+LM/2,y+24,fort?36:30,fort?'#c92a2a':'#343a40'); }
    if(T>=tS63-.3) margoPionE_pm(c,px,py,36,{lueur:enRep&&T>=tS73-.2&&T<tS73+1?.7:0});
    if(!enRep){
      if(T>=tS63) rondNombreE(c,'63',MX(1)+LM/2,MY(1)-130,46,{z:zoom(T,tS63,.5)});
      if(T>=tEncore){ bandeauE(c,250,260,430,100,entreE(T,tEncore-.2,tEncore+.1)); ecrire(c,'encore 10',250,262,72*zoom(T,tDix0,.4),CRAIE.jaune); }
      if(T>=tQCombien) rondNombreE(c,'?',MX(11)+LM/2,MY(11)-100,48,{z:zoom(T,tQCombien,.5)});
    } else {
      if(T>=tPlus){ bandeauE(c,528,70,620,110,entreE(T,tPlus-.2,tPlus+.1)); formuleE(c,T,528,70,['63','+','10','=','73'],[tPlus,tPlus,tDix,tS73,tS73],90); }
      if(T>=tDizaine){ bandeauE(c,290,270,560,100,entreE(T,tDizaine-.2,tDizaine+.1)); ecrire(c,'6 → 7 dizaines',290,272,58*zoom(T,tDizaine,.4),CRAIE.jaune); }
    }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd("J'en suis à combien ?")];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('63 + 10 = 73',[tPlus,tPlus,tDix,tS73,tS73]);

  poserMiniature(outils,q-.3,'63 marches,<br>encore 10 ?',ardoiseMini([['63 + 10','#ffd43b'],['= ?']]));
  return { clips,FIN,titre:'Les marches du phare',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['73',tq('A',2),tq('soixante-treize')],['64',tq('B'),tq('soixante-quatre')],['53',tq('C'),tq('cinquante-trois')]],
      tete:[[r+.1,'Réponse '],[tA,'A !']],reponse:[rep1],suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansF});
      if(T>=finTitre&&T<f) tiMargoCoteE();

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q) g.montre();
      else if(T<r) g.reflechit();
      else if(T<com){ T>=tS73?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
