/* ============================================================
   Série Ti Margo, multiplication CE1 — SHORT 05 : « Les hiboux » (micro ce1_table_2), 29/11/2026.
   Voix (validée) : manim/voix/margo-mul-ce1-table-2-short.json.
   La nuit, neuf hiboux dans l'arbre. Combien d'yeux ? Bonne réponse A (18) : 2 yeux par hibou, 9 × 2 = 9 + 9 = 18.
   Commentaire : 10 × 2 (dix hiboux). « × » écrit, la voix dit « fois ». Ceinture blanche.
   ============================================================ */
/* Une formule écrite mot à mot (comme formuleE), mais chaque morceau prend au moins sa vraie largeur */
function formuleM(c,T,x0,y,toks,ts,taille=90,cols=null){ c.font=`800 ${taille}px "Segoe UI"`;
  const w=toks.map(s=>Math.max(s.length>1?taille*(.42+.5*s.length):taille*.98,c.measureText(s).width+taille*.32)), L=w.reduce((a,b)=>a+b,0);
  let x=x0-L/2; toks.forEach((s,k)=>{ const cx=x+w[k]/2; x+=w[k]; if(T<ts[k]) return; const fin=k===toks.length-1;
    ecrire(c,s,cx,y,taille*(fin?1.08*zoom(T,ts[k],.4):1),cols?cols[k]:(fin?CRAIE.ok:CRAIE.blanc)); }); }

FILMS['table-2']=function(outils){
  const DUR={'00-accroche':4.46,'01-question':11.085,'01b-reponse':7.53,'02-commentaire':5.84,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();

  const m0=(w,n=1)=>mot('00-accroche',w,n), tDans=m0('Dans'), tNeuf0=m0('neuf'), tHiboux0=m0('hiboux'), tRegard=m0('regardent');
  const mq=(w,n=1)=>mot('01-question',w,n), tCombien=mq('Combien'), tYeuxQ=mq("d'yeux");
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tA=mr('A'), tDeux=mr('Deux'), tYeux=mr('yeux'), tNeuf=mr('Neuf'), tFois=mr('fois'), tDeux2=mr('deux',2), tDouble=mr('double'), tDe=mr('de'), tNeuf2=mr('neuf',2), t18=mr('dix-huit');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tDixC=mc('dix'), tFoisC=mc('fois'), tDeuxC=mc('deux'), tDis=mc('Dis-le');
  const finTitre=tDans-.08;

  /* la nuit : ciel, lune, étoiles ; un grand arbre aux trois branches ; 9 hiboux (3 par branche) */
  const HX=[250,528,806], HY=[300,490,680], SH=.68;
  function nuit(c,T){ c.fillStyle='#1b2a4a'; c.fillRect(0,0,1056,720); etoilesE(c,T,16,1056,200);
    if(T<r){ c.fillStyle='#fff3bf'; c.beginPath(); c.arc(985,70,40,0,7); c.fill(); }
    c.fillStyle='#5c3d1e'; c.fillRect(60,120,70,600);
    HY.forEach(y=>{ c.fillStyle='#6f4a26'; c.beginPath(); c.roundRect(60,y-6,960,26,13); c.fill();
      c.fillStyle='#2f9e44'; for(const x of [180,660,1000]){ c.beginPath(); c.ellipse(x,y-2,34,14,.3,0,7); c.fill(); } }); }
  function hiboux(c,T){ const enRep=T>=r&&T<com;
    for(let k=0;k<9;k++){ const x=HX[k%3], y=HY[Math.floor(k/3)]+4, t=tNeuf0+k*.08; if(T<t) continue; const z=zoom(T,t,.4);
      const tk=tDeux+k*.12, lu=enRep&&T>=tk&&T<t18+.8;
      if(lu){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.ellipse(x,y-SH*174,SH*84,SH*48,0,0,7); c.fill(); }
      hibouE(c,x,y,SH*Math.min(1.1,z),{T:T+k*.9,cligne:!enRep});
      if(enRep&&T>=tk) rondNombreE(c,'2',x+SH*118,y-SH*120,30,{z:zoom(T,tk,.5),coul:CRAIE.jaune}); } }

  /* le commentaire : dix hiboux (2 rangées de 5) */
  function commentaire(c,T){ c.fillStyle='#1b2a4a'; c.fillRect(0,0,1056,720); etoilesE(c,T,12,1056,160);
    [380,640].forEach(y=>{ c.fillStyle='#6f4a26'; c.beginPath(); c.roundRect(40,y-4,976,22,11); c.fill(); });
    for(let k=0;k<10;k++){ const t=tDixC+k*.06; if(T<t) continue; const x=150+(k%5)*190, y=k<5?384:644;
      hibouE(c,x,y,.62*Math.min(1.1,zoom(T,t,.4)),{T:T+k*.7}); }
    bandeauE(c,528,80,560,120,entreE(T,tDixC-.2,tDixC+.1));
    formuleM(c,T,528,80,['10','×','2','=','?'],[tDixC,tFoisC,tDeuxC,tDeuxC+.3,tDeuxC+.3],96,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune]); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ commentaire(c,T); tab.maj(); return; }
    nuit(c,T); hiboux(c,T);
    if(T<q){
      if(T>=tNeuf0){ bandeauE(c,500,70,440,110,entreE(T,tNeuf0-.2,tNeuf0+.1)); ecrire(c,'9 hiboux',500,70,80*zoom(T,tNeuf0,.4),CRAIE.blanc); }
    } else if(T<r){
      bandeauE(c,500,70,600,110,1);
      if(T<tCombien) ecrire(c,'9 hiboux',500,70,80,CRAIE.blanc);
      else formuleM(c,T,500,70,['combien',"d'yeux",'?'],[tCombien,tYeuxQ,tYeuxQ],74,[CRAIE.jaune,CRAIE.jaune,CRAIE.jaune]);
    } else {
      if(T>=tNeuf-.2) bandeauE(c,528,70,1000,110,entreE(T,tNeuf-.2,tNeuf+.1));
      if(T<tNeuf){ if(T<tDeux){ bandeauE(c,500,70,440,110,1); ecrire(c,'9 hiboux',500,70,80,CRAIE.blanc); } if(T>=tDeux){ bandeauE(c,528,70,620,110,entreE(T,tDeux-.2,tDeux+.1)); ecrire(c,'2 yeux par hibou',528,70,70*zoom(T,tDeux,.4),CRAIE.jaune); } }
      else formuleM(c,T,528,70,['9','×','2','=','9','+','9','=','18'],[tNeuf,tFois,tDeux2,tDouble,tDouble,tDe,tNeuf2,t18,t18],74,
        [CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd("Combien d'yeux ?")];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('9 × 2 = 9 + 9 = 18',[tNeuf,tFois,tDeux2,tDouble,tDouble,tDe,tNeuf2,t18,t18]);

  poserMiniature(outils,q+1.2,'9 hiboux :<br>combien<br>d\'yeux ?',ardoiseMini([['9 hiboux','#ffd43b'],['yeux = ?']]));
  return { clips,FIN,titre:'Les hiboux',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['18',tq('A'),tq('dix-huit')],['9',tq('B'),tq('neuf')],['11',tq('C'),tq('onze')]],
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
      else if(T<com){ T>=t18?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
