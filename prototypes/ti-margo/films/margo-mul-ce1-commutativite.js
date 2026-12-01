/* ============================================================
   Série Ti Margo, multiplication CE1 — SHORT 03 : « Les gommettes » (micro ce1_multiplication_commutativite), 29/11/2026.
   Voix (validée) : manim/voix/margo-mul-ce1-commutativite-short.json.
   Ma feuille : 2 rangées de 5 gommettes étoiles ; celle de mon ami : 5 rangées de 2. Qui en a le plus ?
   Bonne réponse B (pareil) : 2 × 5 = 10, 5 × 2 = 10. Commentaire : 6 × 3 et 3 × 6, pareil ? « × » écrit, la voix dit « fois ». Ceinture blanche.
   ============================================================ */
/* Une formule écrite mot à mot : chaque morceau prend au moins sa vraie largeur */
function formuleMs3(c,T,x0,y,toks,ts,taille=90,cols=null){ c.font=`800 ${taille}px "Segoe UI"`;
  const w=toks.map(s=>Math.max(s.length>1?taille*(.42+.5*s.length):taille*.98,c.measureText(s).width+taille*.32)+(s.length>1&&/^[0-9?]+$/.test(s)?taille*.12:0)), L=w.reduce((a,b)=>a+b,0);
  let x=x0-L/2; toks.forEach((s,k)=>{ const cx=x+w[k]/2; x+=w[k]; if(T<ts[k]) return; const fin=k===toks.length-1;
    ecrire(c,s,cx,y,taille*(fin?1.08*zoom(T,ts[k],.4):1),cols?cols[k]:(fin?CRAIE.ok:CRAIE.blanc)); }); }
/* Une gommette étoile : (x, y) = le centre ; r = le rayon */
function etoileMs3(c,x,y,r,coul,{z=1,lueur=0}={}){ if(z<=0) return; r*=Math.min(1.15,z);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*lueur})`; c.beginPath(); c.arc(x,y,r*1.45,0,7); c.fill(); }
  c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath();
  for(let i=0;i<10;i++){ const a=-Math.PI/2+i*Math.PI/5, R=i%2?r*.45:r; c.lineTo(x+Math.cos(a)*R,y+Math.sin(a)*R); } c.closePath(); c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.45)'; c.beginPath(); c.arc(x-r*.2,y-r*.25,r*.16,0,7); c.fill(); }
/* Une feuille blanche avec ses gommettes : n rangées de m ; (x, y) = le centre ; pas = l'écart */
function feuilleMs3(c,T,x,y,rangs,cols,pas,coul,{t0=0,dt=.05,lueur=0,z=1}={}){ if(z<=0) return;
  const W=cols*pas+50, H=rangs*pas+50;
  c.save(); c.translate(x,y); const k=Math.min(1.08,z); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*lueur})`; c.beginPath(); c.roundRect(-W/2-18,-H/2-18,W+36,H+36,20); c.fill(); }
  c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=4; c.beginPath(); c.roundRect(-W/2,-H/2,W,H,10); c.fill(); c.stroke();
  for(let j=0;j<rangs;j++) for(let i=0;i<cols;i++){ const t=t0+(j*cols+i)*dt; if(T<t) continue;
    etoileMs3(c,-W/2+25+pas*(i+.5),-H/2+25+pas*(j+.5),pas*.42,coul,{z:zoom(T,t,.3)}); }
  c.restore(); }

FILMS['commutativite']=function(outils){
  const DUR={'00-accroche':8.2,'01-question':11.8,'01b-reponse':8.155,'02-commentaire':8.105,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();

  const m0=(w,n=1)=>mot('00-accroche',w,n), tSur=m0('Sur'), tMa=m0('ma'), tFeuille=m0('feuille'), tDeux0=m0('deux'), tRang0=m0('rangées'), tDe0=m0('de'), tCinq0=m0('cinq'), tGom0=m0('gommettes'),
    tMon=m0('Mon'), tAmi=m0('ami'), tCinq0b=m0('cinq',2), tRang0b=m0('rangées',2), tDe0b=m0('de',2), tDeux0b=m0('deux',2), tGom0b=m0('gommettes',2);
  const mq=(w,n=1)=>mot('01-question',w,n), tQui=mq('Qui');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tB=mr('B'), tDeuxR=mr('Deux'), tFoisR=mr('fois'), tCinqR=mr('cinq'), tDixR=mr('dix'), tCinqR2=mr('Cinq',2), tFoisR2=mr('fois',2), tDeuxR2=mr('deux',2), tDixR2=mr('dix',2), tPareil=mr('Pareil');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tSixC=mc('six'), tFoisC=mc('fois'), tTroisC=mc('trois'), tEt=mc('et'), tTroisC2=mc('trois',2), tFoisC2=mc('fois',2), tSixC2=mc('six',2), tPareilC=mc('pareil'), tDis=mc('Dis-le');
  const finTitre=tSur-.08;

  /* ma feuille (2 rangées de 5) à gauche ; celle de mon ami (5 rangées de 2) à droite */
  const P=80, XA=290, YA=420, XB=805, YB=402;
  function bureau(c){ c.fillStyle='#d9a066'; c.fillRect(0,0,1056,720);
    c.strokeStyle='rgba(138,90,43,.35)'; c.lineWidth=4; for(let y=40;y<720;y+=90){ c.beginPath(); c.moveTo(0,y); c.quadraticCurveTo(528,y+14,1056,y); c.stroke(); } }

  /* commentaire : 6 rangées de 3 points et 3 rangées de 6 points */
  function commentaire(c,T){ c.fillStyle='#2f4858'; c.fillRect(0,0,1056,720);
    for(let j=0;j<6;j++) for(let i=0;i<3;i++){ const t=tSixC+.1+(j*3+i)*.03; if(T<t) continue; billeE(c,140+i*66,262+j*68,26,'#ff922b',zoom(T,t,.3)); }
    for(let j=0;j<3;j++) for(let i=0;i<6;i++){ const t=tTroisC2+.1+(j*6+i)*.03; if(T<t) continue; billeE(c,570+i*72,330+j*72,26,'#4dabf7',zoom(T,t,.3)); }
    if(T>=tSixC){ bandeauE(c,202,120,300,100,entreE(T,tSixC-.2,tSixC+.1)); formuleMs3(c,T,202,120,['6','×','3'],[tSixC,tFoisC,tTroisC],86,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc]); }
    if(T>=tEt) ecrire(c,'et',420,120,64*zoom(T,tEt,.4),CRAIE.blanc);
    if(T>=tTroisC2){ bandeauE(c,745,120,300,100,entreE(T,tTroisC2-.2,tTroisC2+.1)); formuleMs3(c,T,745,120,['3','×','6'],[tTroisC2,tFoisC2,tSixC2],86,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc]); }
    if(T>=tPareilC){ bandeauE(c,745,600,360,100,entreE(T,tPareilC-.2,tPareilC+.1)); ecrire(c,'pareil ?',745,600,80*zoom(T,tPareilC,.4),CRAIE.jaune); } }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ commentaire(c,T); tab.maj(); return; }
    bureau(c); const enRep=T>=r;
    const luA=enRep&&T>=tDeuxR&&T<tCinqR2?.8:(enRep&&T>=tPareil?.6:0), luB=enRep&&T>=tCinqR2&&T<tPareil?.8:(enRep&&T>=tPareil?.6:0);
    if(T>=tMa) feuilleMs3(c,T,XA,YA,2,5,P,'#fcc419',{t0:enRep?0:tDeux0,dt:.06,lueur:luA,z:zoom(T,tMa,.4)});
    if(T>=tMon) feuilleMs3(c,T,XB,YB,5,2,P,'#e64980',{t0:enRep?0:tCinq0b,dt:.06,lueur:luB,z:zoom(T,tMon,.4)});
    if(T>=tMa&&T<r){ ecrire(c,'ma feuille',XA,YA+165,58*zoom(T,tMa,.4),'#5c3d1e'); }
    if(T>=tMon&&T<r){ ecrire(c,'mon ami',XB,664,52*zoom(T,tMon,.4),'#5c3d1e'); }
    if(!enRep){
      if(T>=tDeux0){ bandeauE(c,XA,110,440,96,entreE(T,tDeux0-.2,tDeux0+.1)); formuleMs3(c,T,XA,110,['2','rangées','de','5'],[tDeux0,tRang0,tDe0,tCinq0],54,[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune]); }
      if(T>=tCinq0b){ bandeauE(c,XB,110,430,96,entreE(T,tCinq0b-.2,tCinq0b+.1)); formuleMs3(c,T,XB,110,['5','rangées','de','2'],[tCinq0b,tRang0b,tDe0b,tDeux0b],54,[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune]); }
      if(T>=tQui) ecrire(c,'?',618,YA,120*zoom(T,tQui,.5),CRAIE.jaune);
    } else {
      if(T>=tDeuxR){ bandeauE(c,XA,110,440,96,entreE(T,tDeuxR-.2,tDeuxR+.1)); formuleMs3(c,T,XA,110,['2','×','5','=','10'],[tDeuxR,tFoisR,tCinqR,tDixR,tDixR],70,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]); }
      if(T>=tCinqR2){ bandeauE(c,XB,110,430,96,entreE(T,tCinqR2-.2,tCinqR2+.1)); formuleMs3(c,T,XB,110,['5','×','2','=','10'],[tCinqR2,tFoisR2,tDeuxR2,tDixR2,tDixR2],70,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]); }
      if(T>=tPareil){ bandeauE(c,XA,620,360,100,entreE(T,tPareil-.2,tPareil+.1)); ecrire(c,'= pareil !',XA,620,74*zoom(T,tPareil,.4),CRAIE.ok); } }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Qui a le plus de gommettes ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('2 × 5 = 5 × 2 = 10',[tDeuxR,tFoisR,tCinqR,tCinqR2,tCinqR2,tFoisR2,tDeuxR2,tDixR2,tDixR2]);

  poserMiniature(outils,q-.3,'2 rangées de 5<br>ou 5 rangées<br>de 2 ?',ardoiseMini([['2 × 5','#ffd43b'],['5 × 2']]));
  return { clips,FIN,titre:'Les gommettes',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['moi',tq('A'),tq('moi')],['pareil',tq('B'),tq('pareil')],['mon ami',tq('C'),tq('ami')]],
      tete:[[r+.1,'Réponse '],[tB,'B !']],reponse:[rep1],suite:[] },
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
      else if(T<com){ T>=tPareil?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
