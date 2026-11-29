/* ============================================================
   Série Ti Margo, calcul CE1 — SHORT 14 : « Les poissons de l'aquarium » (micro ce1_calcul_soustraire_9), 29/11/2026.
   Voix (validée) : manim/voix/margo-cal-ce1-soustraire-9-short.json.
   30 poissons, la soigneuse en met 9 dans un autre bassin. Bonne réponse A (21) ; 30 − 10 = 20, 20 + 1 = 21 (barres de dix et cubes).
   Commentaire : 74 − 9 = ? Ceinture blanche.
   ============================================================ */
FILMS['soustraire-9']=function(outils){
  const DUR={'00-accroche':7.775,'01-question':12.03,'01b-reponse':6.72,'02-commentaire':6.835,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px}'; document.head.append(css);

  const m0=w=>mot('00-accroche',w), tDans=m0('Dans'), t30=m0('trente'), tSoigneuse=m0('soigneuse'), tNeuf0=m0('neuf'), tBassin=m0('bassin');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tA=mr('A'), t30r=mr('Trente'), tMoins=mr('moins'), tDix=mr('dix'), t20=mr('vingt'), tPlus=mr('Plus'), tUn=mr('un'), t21=mr('vingt',2);
  const mc=(w,n=1)=>mot('02-commentaire',w,n), t74=mc('soixante-quatorze'), tMoinsC=mc('moins'), tNeufC=mc('neuf'), tDis=mc('Dis-le');
  const finTitre=tDans-.08;

  function formE(c,T,x0,y,toks,ts,taille=90,cols=null){ const w=toks.map(s=>(s.length>1?taille*(.42+.5*s.length):taille*.98)*1.14), L=w.reduce((a,b)=>a+b,0);
    let x=x0-L/2; toks.forEach((s,k)=>{ const cx=x+w[k]/2; x+=w[k]; if(T<ts[k]) return; const der=k===toks.length-1;
      ecrire(c,s,cx,y,taille*(der?1.08*zoom(T,ts[k],.4):1),cols?cols[k]:(der?CRAIE.ok:CRAIE.blanc)); }); }
  /* un bac d'eau : (x0, y0) le coin haut gauche, w × h */
  function bacE(c,x0,y0,w,h,T){ c.fillStyle='rgba(116,192,252,.55)'; c.fillRect(x0,y0+18,w,h-18);
    c.fillStyle='#e9c46a'; c.fillRect(x0,y0+h-26,w,26);
    c.strokeStyle='rgba(255,255,255,.5)'; c.lineWidth=3; c.beginPath(); for(let x=x0;x<=x0+w;x+=12) c.lineTo(x,y0+18+Math.sin(x*.05+T*2)*5); c.stroke();
    c.strokeStyle='#ced4da'; c.lineWidth=10; c.strokeRect(x0,y0,w,h); }
  const COULS=['#ff922b','#fcc419','#ff6b6b','#74c0fc','#b197fc'];
  const POS=[...Array(30)].map((_,k)=>[95+(k%6)*95,215+Math.floor(k/6)*80]);
  const BASSIN=k=>[790+(k%3)*85,505+Math.floor(k/3)*50];

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* 74 − 9 = ? : 7 barres et 4 cubes ; « − 9 » */
      ecrire(c,'74 − 9 = ?',528,90,112*zoom(T,t74,.4),CRAIE.blanc);
      if(T>=t74) costumeE(c,110,640,44,7,4,{zb:i=>zoom(T,t74+i*.06,.4),zu:i=>zoom(T,t74+.45+i*.06,.4),ligne:2});
      if(T>=tMoinsC) ecrire(c,'− 9',870,420,130*zoom(T,tNeufC,.4),CRAIE.faux);
      tab.maj(); return; }
    if(T<q){
      bacE(c,40,150,600,470,T); bacE(c,740,440,300,200,T);
      POS.forEach((p,k)=>{ if(T<t30-.3+k*.03) return; let [x,y]=p, d=k%2?1:-1;
        if(k>=21&&T>=tNeuf0){ const u=douxE(entreE(T,tNeuf0+(k-21)*.12,tNeuf0+(k-21)*.12+1.1)), b=BASSIN(k-21); x+=(b[0]-x)*u; y+=(b[1]-y)*u-Math.sin(u*Math.PI)*160; d=1; }
        else { x+=Math.sin(T*.8+k)*10; }
        poissonE(c,x,y,80,COULS[k%5],{dir:d,z:zoom(T,t30-.3+k*.03,.4),T,k}); });
      if(T>=t30) rondNombreE(c,'30',340,95,52,{z:zoom(T,t30,.5)});
      if(T>=tSoigneuse-.3) dameE(c,900,400,.95,{tend:T>=tNeuf0?1:0,T,robe:'#1c7ed6'});
      if(T>=tNeuf0) rondNombreE(c,'9',690,330,48,{z:zoom(T,tNeuf0,.5),coul:CRAIE.faux});
    } else if(T<r){
      /* la question : 30 en 3 barres ; « − 9 » */
      ecrire(c,'30 − 9 = ?',528,90,112*zoom(T,q,.4),CRAIE.blanc);
      costumeE(c,240,640,46,3,0,{zb:i=>zoom(T,q+.2+i*.08,.4)});
      ecrire(c,'− 9',720,420,140*zoom(T,q+.6,.4),CRAIE.faux);
    } else {
      /* − 10 : une barre s'en va ; + 1 : un cube revient */
      const part=entreE(T,tDix,tDix+.8), arr=entreE(T,tUn,tUn+.6);
      const L=costumeE(c,240,650,40,3,1,{zb:i=>i===2&&T>=tDix?0:1,lb:i=>i===2&&T>=tMoins&&T<tDix?.8:0,zu:()=>T>=tUn+.6?1:0,lu:()=>T>=tUn&&T<t21+.6?.8:0});
      if(T>=tDix&&part<1) barreDixE(c,L.xb[2]+douxE(part)*700,650-douxE(part)*120,40,1,.8);
      if(T>=tUn&&arr<1){ const p=sautE([1000,300],[L.xu[0],650],arr,120); cubeUniteE(c,p[0],p[1],40,1,.8); }
      if(T>=t30r){ bandeauE(c,528,72,680,110,entreE(T,t30r-.2,t30r+.1));
        formE(c,T,528,72,['30','−','10','=','20'],[t30r,tMoins,tDix,t20,t20],86,[CRAIE.blanc,CRAIE.blanc,CRAIE.faux,CRAIE.blanc,CRAIE.jaune]); }
      if(T>=tPlus) formE(c,T,528,190,['20','+','1','=','21'],[tPlus,tPlus,tUn,t21,t21],86,[CRAIE.jaune,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.ok]);
    }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Combien de poissons restent ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('30 − 9 = 21',[t30r,tMoins,tUn,t21,t21]);

  poserMiniature(outils,q-.3,'30 − 9<br>= ?',ardoiseMini([['30 poissons','#ffd43b'],['− 9']]));
  return { clips,FIN,titre:"Les poissons de l'aquarium",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['21',tq('A'),tq('un')],['19',tq('B'),tq('dix-neuf')],['20',tq('C'),tq('vingt',2)]],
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
      else if(T<com){ T>=t21?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
