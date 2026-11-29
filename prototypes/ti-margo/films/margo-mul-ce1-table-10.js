/* ============================================================
   Série Ti Margo, multiplication CE1 — SHORT 07 : « Le départ du cross » (micro ce1_table_10), 29/11/2026.
   Voix (validée) : manim/voix/margo-mul-ce1-table-10-short.json.
   Au départ du cross, cinq équipes de dix coureurs (5 couloirs, 5 couleurs de maillots). Combien de coureurs ? Bonne réponse B (50) :
   cinq dizaines, 5 × 10 = 50. Commentaire : 8 × 10 (8 barres de dix). « × » écrit, la voix dit « fois ». Ceinture blanche.
   ============================================================ */
/* Une formule écrite mot à mot : chaque morceau prend au moins sa vraie largeur */
function formuleM07(c,T,x0,y,toks,ts,taille=90,cols=null){ c.font=`800 ${taille}px "Segoe UI"`;
  const w=toks.map(s=>Math.max(s.length>1?taille*(.42+.5*s.length):taille*.98,c.measureText(s).width+taille*.32)), L=w.reduce((a,b)=>a+b,0);
  let x=x0-L/2; toks.forEach((s,k)=>{ const cx=x+w[k]/2; x+=w[k]; if(T<ts[k]) return; const fin=k===toks.length-1;
    ecrire(c,s,cx,y,taille*(fin?1.08*zoom(T,ts[k],.4):1),cols?cols[k]:(fin?CRAIE.ok:CRAIE.blanc)); }); }

FILMS['table-10']=function(outils){
  const DUR={'00-accroche':5.32,'01-question':12.03,'01b-reponse':6.805,'02-commentaire':6.01,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();

  const m0=(w,n=1)=>mot('00-accroche',w,n), tAu=m0('Au'), tCinq0=m0('cinq'), tEquipes0=m0('équipes'), tDix0=m0('dix'), tCoureurs0=m0('coureurs');
  const mq=(w,n=1)=>mot('01-question',w,n), tQCombien=mq('Combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tB=mr('B'), tCinqD=mr('Cinq'), tDiz=mr('dizaines'), tCinq=mr('Cinq',2), tFois=mr('fois'), tDix=mr('dix'), t50=mr('cinquante');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tHuitC=mc('huit'), tFoisC=mc('fois'), tDixC=mc('dix'), tDis=mc('Dis-le');
  const finTitre=tAu-.08;

  /* le stade : ciel, tribune lointaine, 5 couloirs rouge brique séparés par des lignes blanches, la ligne de départ à gauche */
  const LY=[262,370,478,586,694], LX=k=>128+k*78, COUL=['#e03131','#1c7ed6','#f08c00','#2f9e44','#ae3ec9'];
  function stade(c){ c.fillStyle='#74c0fc'; c.fillRect(0,0,1056,720);
    c.fillStyle='#868e96'; c.fillRect(0,120,1056,60); c.fillStyle='#adb5bd'; for(let x=0;x<1056;x+=40) c.fillRect(x+4,128,30,14);
    c.fillStyle='#37944a'; c.fillRect(0,180,1056,30);
    c.fillStyle='#c0583a'; c.fillRect(0,208,1056,512);
    c.strokeStyle='rgba(255,255,255,.85)'; c.lineWidth=4; for(let k=0;k<=5;k++){ const y=208+k*108; c.beginPath(); c.moveTo(0,y); c.lineTo(1056,y); c.stroke(); }
    c.fillStyle='#fff'; c.fillRect(70,208,10,512); }
  /* un coureur : maillot de son équipe, un dossard blanc */
  function coureur(c,x,yBas,k,i,{z=1,lueur=0}={}){ eleveE(c,x,yBas,.86,COUL[k],{z,k:i+k,lueur});
    if(z>=1){ c.fillStyle='#fff'; c.fillRect(x-11,yBas-64,22,16); } }

  /* commentaire : 8 barres de dix, grandes et bien séparées */
  function commentaire(c,T){ c.fillStyle='#2f4858'; c.fillRect(0,0,1056,720);
    for(let k=0;k<8;k++){ const t=tHuitC+k*.12; if(T<t) continue; barreDixE(c,178+k*100,676,46,zoom(T,t,.4)); }
    bandeauE(c,528,80,600,120,entreE(T,tHuitC-.2,tHuitC+.1));
    formuleM07(c,T,528,80,['8','×','10','=','?'],[tHuitC,tFoisC,tDixC,tDixC+.3,tDixC+.3],96,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune]); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ commentaire(c,T); tab.maj(); return; }
    stade(c); const enRep=T>=r;
    for(let k=0;k<5;k++){ const t=tCinq0+k*.16; if(T<t) continue;
      const luEq=enRep?(T>=tCinqD+k*.16&&T<t50+.8?.8:0):(T>=tDix0&&T<tCoureurs0+.9&&k===0?.8:0);
      for(let i=0;i<10;i++) coureur(c,LX(i),LY[k]-4,k,i,{z:T>=tDix0?1:zoom(T,t+i*.03,.4),lueur:luEq});
      if(T>=tDix0) rondNombreE(c,'10',980,LY[k]-52,40,{z:zoom(T,tDix0+k*.12,.5),coul:enRep&&T>=tCinqD+k*.16?CRAIE.ok:CRAIE.jaune}); }
    if(!enRep){
      if(T>=tCinq0){ bandeauE(c,250,62,420,104,entreE(T,tCinq0-.2,tCinq0+.1)); ecrire(c,'5 équipes',250,62,74*zoom(T,tCinq0,.4),CRAIE.blanc); }
      if(T>=tDix0){ bandeauE(c,700,62,440,104,entreE(T,tDix0-.2,tDix0+.1)); ecrire(c,'10 coureurs',700,62,74*zoom(T,tDix0,.4),CRAIE.jaune); }
      if(T>=tQCombien) ecrire(c,'?',985,62,110*zoom(T,tQCombien,.5),CRAIE.jaune);
    } else {
      if(T<tCinq){ bandeauE(c,528,62,480,104,entreE(T,tCinqD-.2,tCinqD+.1)); if(T>=tCinqD) formuleM07(c,T,528,62,['5','dizaines'],[tCinqD,tDiz],80,[CRAIE.blanc,CRAIE.jaune]); }
      else { bandeauE(c,528,62,560,104,1);
        formuleM07(c,T,528,62,['5','×','10','=','50'],[tCinq,tFois,tDix,t50,t50],86,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]); } }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Combien de coureurs ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('5 × 10 = 50',[tCinq,tFois,tDix,t50,t50]);

  poserMiniature(outils,q+1.2,'5 équipes<br>de 10 :<br>combien ?',ardoiseMini([['5 × 10','#ffd43b'],['= ?']]));
  return { clips,FIN,titre:'Le départ du cross',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['15',tq('A'),tq('quinze')],['50',tq('B'),tq('cinquante')],['40',tq('C'),tq('quarante')]],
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
      else if(T<com){ T>=t50?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
