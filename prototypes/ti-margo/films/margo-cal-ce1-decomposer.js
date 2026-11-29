/* ============================================================
   Série Ti Margo, calcul CE1 — SHORT 17 : « Les équipes de foot » (micro ce1_calcul_distributivite), 29/11/2026.
   Voix (validée) : manim/voix/margo-cal-ce1-decomposer-short.json.
   3 équipes de 11 joueurs. Bonne réponse C (33) ; 11 = 10 + 1 ; 3 × 10 = 30, 3 × 1 = 3 ; 30 + 3 = 33 (3 rangées de 11 maillots, coupées).
   Commentaire : 4 × 13 = ? Ceinture blanche. « × » écrit, la voix dit « fois ».
   ============================================================ */
FILMS['decomposer']=function(outils){
  const DUR={'00-accroche':6.265,'01-question':12.355,'01b-reponse':9.985,'02-commentaire':6.26,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();

  const m0=w=>mot('00-accroche',w), tAu=m0('Au'), tTrois0=m0('trois'), tEquipes=m0('équipes'), tOnze=m0('onze'), tEntrent=m0('entrent');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tC=mr('C'), tT1=mr('Trois'), tF1=mr('fois'), tDix=mr('dix'), t30=mr('trente'), tT2=mr('Trois',2), tF2=mr('fois',2), tUn=mr('un'), t3=mr('trois',3),
    t30b=mr('trente',2), tPlus=mr('plus'), t3b=mr('trois',4), t33=mr('trente-trois');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tQuatreC=mc('quatre'), tFoisC=mc('fois'), t13=mc('treize'), tDis=mc('Dis-le');
  const finTitre=tAu-.08;

  function formE(c,T,x0,y,toks,ts,taille=90,cols=null,k=1.14){ const w=toks.map(s=>(s.length>1?taille*(.42+.5*s.length):taille*.98)*k), L=w.reduce((a,b)=>a+b,0);
    let x=x0-L/2; toks.forEach((s,j)=>{ const cx=x+w[j]/2; x+=w[j]; if(T<ts[j]) return; const der=j===toks.length-1;
      ecrire(c,s,cx,y,taille*(der?1.08*zoom(T,ts[j],.4):1),cols?cols[j]:(der?CRAIE.ok:CRAIE.blanc)); }); }
  const MAILLOT=['#e03131','#1c7ed6','#f59f00','#2f9e44'];
  /* un maillot de foot (vu de face) : (x, y) le centre ; s le côté */
  function maillotE(c,x,y,s,coul,z=1,lueur=0){ if(z<=0) return; s*=Math.min(1.15,z);
    if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.arc(x,y,s*.75,0,7); c.fill(); }
    c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=2.5; c.beginPath();
    c.moveTo(x-s*.2,y-s*.45); c.lineTo(x-s*.5,y-s*.3); c.lineTo(x-s*.42,y-s*.05); c.lineTo(x-s*.3,y-s*.1); c.lineTo(x-s*.3,y+s*.45); c.lineTo(x+s*.3,y+s*.45);
    c.lineTo(x+s*.3,y-s*.1); c.lineTo(x+s*.42,y-s*.05); c.lineTo(x+s*.5,y-s*.3); c.lineTo(x+s*.2,y-s*.45); c.quadraticCurveTo(x,y-s*.3,x-s*.2,y-s*.45); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.85)'; c.fillRect(x-s*.3,y+s*.05,s*.6,s*.07); }
  /* n rangées de m maillots, coupées après la colonne coupe (écart gap) : renvoie X(j) */
  function grille(c,T,n,m,x0,y0,pas,{coupe=0,gap=0,z=()=>1,l=()=>0}={}){ const X=j=>x0+j*pas+(coupe&&j>=coupe?gap:0);
    for(let i=0;i<n;i++) for(let j=0;j<m;j++) maillotE(c,X(j),y0+i*pas,pas*.82,MAILLOT[i%4],z(i,j),l(i,j)); return X; }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* 4 × 13 = ? : 4 rangées de 13 maillots */
      formE(c,T,528,90,['4','×','13','=','?'],[tQuatreC,tFoisC,t13,t13,t13],110,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune]);
      if(T>=tQuatreC) grille(c,T,4,13,90,300,73,{z:(i,j)=>zoom(T,tQuatreC+.1+i*.15+j*.03,.4)});
      tab.maj(); return; }
    if(T<q){
      terrainE(c,200);
      for(let i=0;i<3;i++){ const u=douxE(entreE(T,tEquipes+i*.35,tEquipes+i*.35+1.6));
        for(let j=0;j<11;j++){ const x=70+j*78-(1-u)*1100; if(x<-60) continue; eleveE(c,x,330+i*145,.42,MAILLOT[i],{k:j+i,saute:u<1?Math.abs(Math.sin(T*9+j))*.3:0}); } }
      if(T>=tTrois0) rondNombreE(c,'3',985,110,50,{z:zoom(T,tTrois0,.5)});
      if(T>=tOnze) for(let i=0;i<3;i++) ecrire(c,'11',990,300+i*145,64*zoom(T,tOnze+i*.1,.4),CRAIE.jaune);
    } else if(T<r){
      formE(c,T,528,90,['3','×','11','=','?'],[q,q,q,q,q],110,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune]);
      grille(c,T,3,11,95,330,86,{z:(i,j)=>zoom(T,q+.2+i*.15+j*.03,.4)});
    } else {
      /* 11 = 10 + 1 : la grille se coupe ; 3 × 10, 3 × 1, 30 + 3 */
      const gap=60*douxE(entreE(T,r+.2,r+.9));
      const X=grille(c,T,3,11,70,330,86,{coupe:10,gap,l:(i,j)=>(j<10&&T>=tT1&&T<tT2)||(j===10&&T>=tT2&&T<t30b)?.7:0});
      if(gap>30){ ecrire(c,'10',(X(0)+X(9))/2,262,64,CRAIE.r1); ecrire(c,'1',X(10),262,64,CRAIE.r0); }
      if(T>=tT1){ bandeauE(c,528,72,640,104,entreE(T,tT1-.2,tT1+.1)); formE(c,T,528,72,['3','×','10','=','30'],[tT1,tF1,tDix,t30,t30],80,[CRAIE.blanc,CRAIE.jaune,CRAIE.r1,CRAIE.blanc,CRAIE.ok]); }
      if(T>=tT2) formE(c,T,528,180,['3','×','1','=','3'],[tT2,tF2,tUn,t3,t3],80,[CRAIE.blanc,CRAIE.jaune,CRAIE.r0,CRAIE.blanc,CRAIE.ok]);
      if(T<t30b) formE(c,T,528,640,['11','=','10','+','1'],[r+.2,r+.2,r+.2,r+.2,r+.2],84,[CRAIE.blanc,CRAIE.blanc,CRAIE.r1,CRAIE.blanc,CRAIE.r0]);
      else { bandeauE(c,528,640,640,110,entreE(T,t30b-.2,t30b+.1)); formE(c,T,528,640,['30','+','3','=','33'],[t30b,tPlus,t3b,t33,t33],92); }
    }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Combien de joueurs ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('3 × 11 = 33',[tT1,tF1,tUn,t33,t33]);

  poserMiniature(outils,q-.3,'3 × 11<br>= ?',ardoiseMini([['3 équipes','#ffd43b'],['de 11']]));
  return { clips,FIN,titre:'Les équipes de foot',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['31',tq('A'),tq('un')],['14',tq('B'),tq('quatorze')],['33',tq('C'),tq('trente-trois')]],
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
      else if(T<com){ T>=t33?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
