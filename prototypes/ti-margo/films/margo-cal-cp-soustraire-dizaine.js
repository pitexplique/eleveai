/* ============================================================
   Série Ti Margo, calcul CP — SHORT 19 : « Les packs de bouteilles » (micro cp_calcul_soustraire_dizaine), 28/11/2026.
   Voix (validée) : manim/voix/margo-cal-cp-soustraire-dizaine-short.json.
   Après le match : deux packs de dix bouteilles (20) ; l'équipe en boit 5. Bonne réponse B (15) ;
   j'ouvre un pack : 10 − 5 = 5 ; un pack et 5 bouteilles : 20 − 5 = 15. Commentaire : 40 − 1 = ? Ceinture blanche.
   ============================================================ */
FILMS['soustraire-dizaine']=function(outils){
  const DUR={'00-accroche':6.91,'01-question':12.13,'01b-reponse':8.075,'02-commentaire':6.23,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();

  const m0=(w,n=1)=>mot('00-accroche',w,n), tDeux0=m0('Deux'), tPacks=m0('packs'), t20=m0('vingt'), tBoit=m0('boit'), tCinq0=m0('cinq');
  const mq=w=>mot('01-question',w), tQCombien=mq('Combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tB=mr('B'), tDix=mr('Dix'), tMoins=mr('moins'), tCinq=mr('cinq'), tCinq2=mr('cinq',2), tUn=mr('Un'), tCinq3=mr('cinq',3), t15=mr('Quinze');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), t40=mc('quarante'), tMoinsC=mc('moins'), tUnC=mc('un'), tDis=mc('Dis-le');
  const finTitre=tDeux0-.08;

  /* une bouteille d'eau : (x, yBas) ; h la hauteur ; a l'opacité */
  function bouteilleE(c,x,yBas,h,{z=1,a=1,lueur=0}={}){ if(z<=0||a<=0) return; h*=Math.min(1.15,z); const w=h*.36;
    c.globalAlpha=a; if(lueur>0) lueurCP(c,x,yBas-h/2,h*.55,lueur);
    c.fillStyle='#a5d8ff'; c.strokeStyle='#1971c2'; c.lineWidth=3; c.beginPath(); c.moveTo(x-w/2,yBas); c.lineTo(x-w/2,yBas-h*.62); c.quadraticCurveTo(x-w/2,yBas-h*.8,x-w*.2,yBas-h*.86);
    c.lineTo(x+w*.2,yBas-h*.86); c.quadraticCurveTo(x+w/2,yBas-h*.8,x+w/2,yBas-h*.62); c.lineTo(x+w/2,yBas); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#4dabf7'; c.fillRect(x-w/2+2,yBas-h*.5,w-4,h*.22); c.fillStyle='#1971c2'; c.beginPath(); c.roundRect(x-w*.24,yBas-h,w*.48,h*.15,3); c.fill();
    c.fillStyle='rgba(255,255,255,.55)'; c.fillRect(x-w*.32,yBas-h*.7,w*.12,h*.55); c.globalAlpha=1; }
  /* un pack de 10 (2 rangées de 5) : (x, yBas) = le milieu du bas ; ouvert = le film plastique s'en va */
  const H=150, PAS=80;
  function packBout(c,x,yBas,{z=1,ouvert=0,lueur=0,part=()=>0}={}){ if(z<=0) return; const pos=[];
    for(let k=0;k<10;k++){ const col=k%5, row=Math.floor(k/5); pos.push([x+(col-2)*PAS,yBas-(1-row)*(H+16)]); }
    if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*lueur})`; c.beginPath(); c.roundRect(x-PAS*2.5-16,yBas-2*H-40,PAS*5+32,2*H+56,22); c.fill(); }
    pos.forEach(([bx,by],k)=>{ const u=part(k); if(u>=1) return; const p=u>0?sautE([bx,by],[bx+260,by-260],u,-80):[bx,by]; bouteilleE(c,p[0],p[1],H,{z,a:1-u}); });
    if(ouvert<1){ c.globalAlpha=1-ouvert; c.fillStyle='rgba(208,235,255,.16)'; c.strokeStyle='rgba(208,235,255,.9)'; c.lineWidth=5;
      c.beginPath(); c.roundRect(x-PAS*2.5-10,yBas-2*H-30,PAS*5+20,2*H+42,18); c.fill(); c.stroke(); c.globalAlpha=1; }
  }
  function terrain(c){ for(let i=0;i<6;i++){ c.fillStyle=i%2?'#40a050':'#37944a'; c.fillRect(0,290+i*72,1056,73); }
    c.strokeStyle='rgba(255,255,255,.7)'; c.lineWidth=5; c.beginPath(); c.moveTo(0,305); c.lineTo(1056,305); c.stroke(); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* 40 − 1 = ? : 4 barres de dix */
      ecrire(c,'40 − 1 = ?',528,95,112*zoom(T,t40,.4),CRAIE.blanc);
      costumeE(c,250,640,46,4,0,{zb:i=>Math.min(1,zoom(T,t40+i*.1,.4))}); /* sans rebond : les barres ne montent pas sur le titre */
      if(T>=tMoinsC) ecrire(c,'− 1',700,420,130*zoom(T,tMoinsC,.4),CRAIE.faux);
      tab.maj(); return; }
    const enRep=T>=r; terrain(c);
    const YB=700;
    packBout(c,255,YB,{z:enRep?1:zoom(T,tPacks,.4),lueur:enRep&&T>=tUn&&T<t15?.7:0});
    packBout(c,800,YB,{z:enRep?1:zoom(T,tPacks+.25,.4),ouvert:enRep?entreE(T,tDix-.3,tDix+.3):0,lueur:enRep&&T>=tDix-.3&&T<tCinq?.6:0,
      part:k=>enRep&&k<5?entreE(T,tMoins+k*.12,tMoins+k*.12+.8):0});
    if(!enRep){
      if(T>=t20) rondNombreE(c,'20',528,190,58,{z:zoom(T,t20,.5)});
      if(T>=tCinq0) ecrire(c,'− 5',800,180,120*zoom(T,tCinq0,.4),CRAIE.faux);
      if(T>=tQCombien) ecrire(c,'?',255,180,130*(.92+.08*Math.sin(T*4))*zoom(T,tQCombien,.5),CRAIE.jaune);
    } else {
      if(T>=tDix){ bandeauE(c,528,72,560,108,entreE(T,tDix-.2,tDix+.1));
        formuleE(c,T,528,72,['10','−','5','=','5'],[tDix,tMoins,tCinq,tCinq2,tCinq2],84,[CRAIE.jaune,CRAIE.blanc,CRAIE.faux,CRAIE.blanc,CRAIE.ok]); }
      if(T>=t15){ bandeauE(c,528,190,580,108,entreE(T,t15-.2,t15+.1));
        formuleE(c,T,528,190,['20','−','5','=','15'],[t15,t15,t15,t15,t15],84,[CRAIE.blanc,CRAIE.blanc,CRAIE.faux,CRAIE.blanc,CRAIE.ok]); }
    }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Combien de bouteilles restent ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('20 − 5 = 15',[tDix,tMoins,tCinq,t15,t15]);

  poserMiniature(outils,q-.3,'20 − 5<br>= ?',ardoiseMini([['20 bouteilles','#ffd43b'],['− 5']]));
  return { clips,FIN,titre:'Les packs de bouteilles',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['25',tq('A'),tq('vingt-cinq')],['15',tq('B'),tq('quinze')],['5',tq('C'),tq('cinq')]],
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
      else if(T<com){ T>=t15?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
