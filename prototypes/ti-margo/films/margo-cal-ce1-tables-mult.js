/* ============================================================
   Série Ti Margo, calcul CE1 — SHORT 07 : « Les pattes des chats » (micro ce1_calcul_tables_multiplication), 29/11/2026.
   Voix (validée) : manim/voix/margo-cal-ce1-tables-mult-short.json.
   Cinq chats dans le jardin, quatre pattes chacun. Combien de pattes ? Bonne réponse C (20) : 5 × 4 = 4, 8, 12, 16, 20.
   Commentaire : 3 × 10 (trois enfants, dix doigts chacun). CE1 : « × » écrit, la voix dit « fois ». Ceinture blanche.
   ============================================================ */
/* Une formule écrite mot à mot (comme formuleE), mais chaque morceau prend au moins sa vraie largeur : les mots (« double », « moitié ») ne se touchent plus */
function formuleM(c,T,x0,y,toks,ts,taille=90,cols=null){ c.font=`800 ${taille}px "Segoe UI"`;
  const w=toks.map(s=>Math.max(s.length>1?taille*(.42+.5*s.length):taille*.98,c.measureText(s).width+taille*.32)), L=w.reduce((a,b)=>a+b,0);
  let x=x0-L/2; toks.forEach((s,k)=>{ const cx=x+w[k]/2; x+=w[k]; if(T<ts[k]) return; const fin=k===toks.length-1;
    ecrire(c,s,cx,y,taille*(fin?1.08*zoom(T,ts[k],.4):1),cols?cols[k]:(fin?CRAIE.ok:CRAIE.blanc)); }); }
FILMS['tables-mult']=function(outils){
  const DUR={'00-accroche':6.34,'01-question':11.565,'01b-reponse':8.39,'02-commentaire':6.09,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();

  const m0=(w,n=1)=>mot('00-accroche',w,n), tDans=m0('Dans'), tCinq0=m0('cinq'), tChats0=m0('chats'), tChaque0=m0('Chaque'), tQuatre0=m0('quatre'), tPattes0=m0('pattes');
  const mq=(w,n=1)=>mot('01-question',w,n), tQCombien=mq('Combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tC=mr('C'), tCinq=mr('Cinq'), tFois=mr('fois'), tQuatre=mr('quatre'), tN=[mr('quatre',2),mr('huit'),mr('douze'),mr('seize'),mr('vingt')], tVingt2=mr('Vingt',2);
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tTroisC=mc('trois'), tFoisC=mc('fois'), tDixC=mc('dix'), tDis=mc('Dis-le');
  const finTitre=tDans-.08;

  /* le jardin : ciel du soir, haie, pelouse ; 5 chats en deux rangées (3 + 2), GRANDS */
  const CH=[[200,330],[528,330],[856,330],[420,600],[750,600]], S=1.3;
  function jardin(c){ c.fillStyle='#3b6ea5'; c.fillRect(0,0,1056,720);
    c.fillStyle='#2b8a3e'; c.beginPath(); c.moveTo(0,230); for(let x=0;x<=1056;x+=66) c.quadraticCurveTo(x+33,190,x+66,230); c.lineTo(1056,720); c.lineTo(0,720); c.closePath(); c.fill();
    c.fillStyle='#37944a'; c.fillRect(0,250,1056,470);
    c.strokeStyle='rgba(43,138,62,.8)'; c.lineWidth=3; for(let k=0;k<40;k++){ const x=(k*137)%1056, y=270+(k*71)%440; c.beginPath(); c.moveTo(x,y); c.lineTo(x-5,y-14); c.moveTo(x+6,y); c.lineTo(x+9,y-13); c.stroke(); } }

  /* commentaire : trois enfants, les deux mains levées (10 doigts chacun) */
  function commentaire(c,T){ c.fillStyle='#2f4858'; c.fillRect(0,0,1056,720);
    [176,528,880].forEach((x,k)=>{ const t=tTroisC+k*.25; if(T<t) return; const z=zoom(T,t,.4);
      mainLeveeE(c,x-78,525,2.05*Math.min(1.1,z),5,['#ff6b6b','#4dabf7','#51cf66'][k],{droite:false});
      mainLeveeE(c,x+78,525,2.05*Math.min(1.1,z),5,['#ff6b6b','#4dabf7','#51cf66'][k],{droite:true});
      if(T>=tDixC) rondNombreE(c,'10',x,664,48,{z:zoom(T,tDixC+k*.15,.5)}); });
    bandeauE(c,528,80,620,120,entreE(T,tTroisC-.2,tTroisC+.1));
    formuleM(c,T,528,80,['3','×','10','=','?'],[tTroisC,tFoisC,tDixC,tDixC+.3,tDixC+.3],96,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune]); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ commentaire(c,T); tab.maj(); return; }
    jardin(c); const enRep=T>=r;
    CH.forEach(([x,y],k)=>{ const t=tCinq0+k*.18; if(T<t) return;
      const lu=enRep?(T>=tN[k]&&T<tVingt2+.6?.8:0):(T>=tChaque0&&T<tPattes0+.8&&k===0?.9:0);
      chatE(c,x-10,y,S,{z:T>=tChaque0?1:zoom(T,t,.4),lueur:lu});
      if(!enRep){ if(T>=tQuatre0) rondNombreE(c,'4',x,y+42,38,{z:zoom(T,tQuatre0+(k?.6+k*.15:0),.5)}); }
      else if(T>=tN[k]) rondNombreE(c,['4','8','12','16','20'][k],x,y+42,42,{z:zoom(T,tN[k],.5),coul:CRAIE.ok}); });
    if(T<q){
      const x5=300;
      if(T>=tCinq0){ bandeauE(c,x5,70,380,110,entreE(T,tCinq0-.2,tCinq0+.1)); ecrire(c,'5 chats',x5,70,80*zoom(T,tCinq0,.4),CRAIE.blanc); }
      if(T>=tQuatre0){ bandeauE(c,760,70,400,110,entreE(T,tQuatre0-.2,tQuatre0+.1)); ecrire(c,'4 pattes',760,70,80*zoom(T,tQuatre0,.4),CRAIE.jaune); }
    } else if(!enRep){
      bandeauE(c,528,70,520,110,1);
      formuleM(c,T,528,70,['5','×','4','=','?'],[q+.1,q+.1,q+.1,tQCombien,tQCombien],92,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune]);
    } else {
      bandeauE(c,528,70,560,110,entreE(T,tCinq-.2,tCinq+.1));
      formuleM(c,T,528,70,['5','×','4','=','20'],[tCinq,tFois,tQuatre,tN[4],tN[4]],92,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Combien de pattes en tout ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('5 × 4 = 20',[tCinq,tFois,tQuatre,tN[4],tN[4]]);

  poserMiniature(outils,q+1.2,'5 chats :<br>combien<br>de pattes ?',ardoiseMini([['5 × 4','#ffd43b'],['= ?']]));
  return { clips,FIN,titre:'Les pattes des chats',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['9',tq('A'),tq('neuf')],['25',tq('B'),tq('vingt-cinq')],['20',tq('C'),tq('vingt')]],
      tete:[[r+.1,'Réponse '],[tC,'C !']],reponse:[rep1],suite:[] },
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
      else if(T<com){ T>=tN[4]?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
