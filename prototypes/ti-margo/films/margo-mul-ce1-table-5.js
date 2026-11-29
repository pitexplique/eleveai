/* ============================================================
   Série Ti Margo, multiplication CE1 — SHORT 06 : « Les mains levées » (micro ce1_table_5), 29/11/2026.
   Voix (validée) : manim/voix/margo-mul-ce1-table-5-short.json.
   Six copains lèvent une main, doigts écartés. Combien de doigts levés ? Bonne réponse C (30) :
   5 doigts par main, 5, 10, 15, 20, 25, 30 ; 6 × 5 = 30. Commentaire : 9 × 5 (neuf mains). « × » écrit, la voix dit « fois ». Ceinture blanche.
   ============================================================ */
/* Une formule écrite mot à mot (comme formuleE), mais chaque morceau prend au moins sa vraie largeur */
function formuleM(c,T,x0,y,toks,ts,taille=90,cols=null){ c.font=`800 ${taille}px "Segoe UI"`;
  const w=toks.map(s=>Math.max(s.length>1?taille*(.42+.5*s.length):taille*.98,c.measureText(s).width+taille*.32)), L=w.reduce((a,b)=>a+b,0);
  let x=x0-L/2; toks.forEach((s,k)=>{ const cx=x+w[k]/2; x+=w[k]; if(T<ts[k]) return; const fin=k===toks.length-1;
    ecrire(c,s,cx,y,taille*(fin?1.08*zoom(T,ts[k],.4):1),cols?cols[k]:(fin?CRAIE.ok:CRAIE.blanc)); }); }

/* eleveE plafonne son échelle à 1,15 (zk) : ici, un élève à n'importe quelle échelle s */
function eleveGrandE_t5s(c,x,yBas,s,coul,o={}){ c.save(); c.translate(x,yBas); c.scale(s,s); eleveE(c,0,0,1,coul,o); c.restore(); }

FILMS['table-5']=function(outils){
  const DUR={'00-accroche':4.7,'01-question':11.65,'01b-reponse':11.37,'02-commentaire':6.135,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();

  const m0=(w,n=1)=>mot('00-accroche',w,n), tSix0=m0('Six'), tLevent=m0('lèvent'), tMain0=m0('main');
  const mq=(w,n=1)=>mot('01-question',w,n), tCombien=mq('Combien'), tDe=mq('de'), tDoigtsQ=mq('doigts'), tLeves=mq('levés');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tC=mr('C'), tCinq=mr('Cinq'), tDoigts=mr('doigts'), tPar=mr('par'), tMain=mr('main'),
    tN=[mr('Cinq',2),mr('dix'),mr('quinze'),mr('vingt'),mr('vingt-cinq'),mr('trente')], tSix=mr('Six'), tFois=mr('fois'), tCinq3=mr('cinq',3), t30=mr('trente',2), tDoigts2=mr('doigts',2);
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tNeufC=mc('neuf'), tFoisC=mc('fois'), tCinqC=mc('cinq'), tDis=mc('Dis-le');
  const finTitre=tSix0-.08;

  /* la cour : mur, sol ; 6 copains de face, chacun lève une main (bras droit), doigts écartés */
  const KX=k=>118+k*164, KY=705, SK=1.85, SM=1.2;
  const COUL=['#e03131','#1c7ed6','#f08c00','#2f9e44','#ae3ec9','#0c8599'];
  function cour(c){ c.fillStyle='#ffe8cc'; c.fillRect(0,0,1056,720);
    c.fillStyle='rgba(232,89,12,.12)'; for(let y=20;y<520;y+=56) for(let x=(y/56%2)*60;x<1056;x+=120) c.fillRect(x,y,112,48);
    c.fillStyle='#ced4da'; c.fillRect(0,560,1056,160); }
  function copains(c,T){ const enRep=T>=r&&T<com;
    for(let k=0;k<6;k++){ const x=KX(k), t=tSix0+k*.1; if(T<t) continue; const z=zoom(T,t,.4);
      eleveGrandE_t5s(c,x,KY,SK,COUL[k],{k,z});
      const th=tLevent+k*.08; if(T<th) continue; const u=douxE(entreE(T,th,th+.45));
      const lu=enRep&&((T>=tCinq&&T<tMain+.6&&k===0)||(T>=tN[k]&&T<t30+.8))?.9:0;
      /* le bras qui monte, puis la main */
      const sx=x+SK*20, sy=KY-SK*80, hx=x+SK*36, hy=KY-SK*(80+70*u);
      c.strokeStyle=COUL[k]; c.lineWidth=SK*11; c.lineCap='round'; c.beginPath(); c.moveTo(sx,sy); c.lineTo(hx,hy); c.stroke(); c.lineCap='butt';
      mainLeveeE(c,hx,hy+8,SM*u,5,COUL[k],{droite:true,lueur:lu,a:.12});
      if(enRep&&T>=tN[k]) rondNombreE(c,String(5*(k+1)),x-16,KY-SK*190,34,{z:zoom(T,tN[k],.5),coul:k===5?CRAIE.ok:CRAIE.jaune});
      else if(enRep&&k===0&&T>=tCinq) rondNombreE(c,'5',x-16,KY-SK*190,34,{z:zoom(T,tCinq,.5)}); } }

  /* le commentaire : neuf mains levées (3 rangées de 3) */
  function commentaire(c,T){ c.fillStyle='#2f4858'; c.fillRect(0,0,1056,720);
    for(let k=0;k<9;k++){ const t=tNeufC+k*.06; if(T<t) continue; const x=k<5?148+k*190:243+(k-5)*190, y=k<5?400:665;
      mainLeveeE(c,x,y,1.25*Math.min(1.1,zoom(T,t,.4)),5,COUL[k%6],{droite:k%2===0}); }
    bandeauE(c,528,80,560,120,entreE(T,tNeufC-.2,tNeufC+.1));
    formuleM(c,T,528,80,['9','×','5','=','?'],[tNeufC,tFoisC,tCinqC,tCinqC+.3,tCinqC+.3],96,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune]); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ commentaire(c,T); tab.maj(); return; }
    cour(c); copains(c,T);
    if(T<q){
      if(T>=tSix0){ bandeauE(c,528,70,460,110,entreE(T,tSix0-.2,tSix0+.1)); ecrire(c,'6 copains',528,70,80*zoom(T,tSix0,.4),CRAIE.blanc); }
    } else if(T<r){
      bandeauE(c,528,70,820,110,1);
      if(T<tCombien) ecrire(c,'6 copains',528,70,80,CRAIE.blanc);
      else formuleM(c,T,528,70,['combien','de','doigts','?'],[tCombien,tDe,tDoigtsQ,tLeves],70,[CRAIE.jaune,CRAIE.jaune,CRAIE.jaune,CRAIE.jaune]);
    } else if(T<tSix){
      if(T>=tCinq){ bandeauE(c,528,70,680,110,entreE(T,tCinq-.2,tCinq+.1));
        formuleM(c,T,528,70,['5','doigts','par','main'],[tCinq,tDoigts,tPar,tMain],72,[CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc]); }
    } else {
      bandeauE(c,528,70,560,110,entreE(T,tSix-.2,tSix+.1));
      formuleM(c,T,528,70,['6','×','5','=','30'],[tSix,tFois,tCinq3,t30,t30],92,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Combien de doigts levés ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('6 × 5 = 30',[tSix,tFois,tCinq3,t30,t30]);

  poserMiniature(outils,q+1.2,'6 mains :<br>combien<br>de doigts ?',ardoiseMini([['6 mains','#ffd43b'],['doigts = ?']]));
  return { clips,FIN,titre:'Les mains levées',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['25',tq('A'),tq('vingt-cinq')],['11',tq('B'),tq('onze')],['30',tq('C'),tq('trente')]],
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
      else if(T<com){ T>=t30?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
