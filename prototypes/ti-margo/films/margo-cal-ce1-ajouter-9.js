/* ============================================================
   Série Ti Margo, calcul CE1 — SHORT 13 : « Les pages du livre » (micro ce1_calcul_ajouter_9_19_29_39), 29/11/2026.
   Voix (validée) : manim/voix/margo-cal-ce1-ajouter-9-short.json.
   J'ai lu 62 pages, ce soir j'en lis encore 19. Bonne réponse B (81) ; 62 + 20 = 82, 82 − 1 = 81 (barres de dix et cubes).
   Commentaire : 47 + 29 = ? Ceinture blanche.
   ============================================================ */
FILMS['ajouter-9']=function(outils){
  const DUR={'00-accroche':7.015,'01-question':12.96,'01b-reponse':7.735,'02-commentaire':6.93,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();

  const m0=w=>mot('00-accroche',w), tJai=m0("J'ai"), t62=m0('soixante-deux'), tPages0=m0('pages'), tSoir=m0('soir'), t19=m0('dix-neuf');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tB=mr('B'), t62r=mr('Soixante-deux'), tPlus=mr('plus'), tVingt=mr('vingt'), t82=mr('quatre-vingt-deux'), tMoins=mr('Moins'), tUn=mr('un'), t81=mr('quatre-vingt-un');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), t47=mc('quarante-sept'), tPlusC=mc('plus'), t29=mc('vingt-neuf'), tDis=mc('Dis-le');
  const finTitre=tJai-.08;

  /* un grand livre ouvert : (x, yBas) = le milieu du bas ; w = la largeur ; ruban = le marque-page rouge (0 → 1) */
  function livreE(c,x,yBas,w,{ruban=0}={}){ const h=w*.5;
    c.fillStyle='#8a5a2b'; c.strokeStyle='#5c3d1e'; c.lineWidth=5; c.beginPath(); c.roundRect(x-w/2-16,yBas-h-6,w+32,h+26,16); c.fill(); c.stroke();
    for(const sx of [-1,1]){ c.fillStyle='#fff9db'; c.strokeStyle='#c9b98a'; c.lineWidth=3; c.beginPath();
      c.moveTo(x,yBas); c.quadraticCurveTo(x+sx*w*.25,yBas-22,x+sx*w/2,yBas-4); c.lineTo(x+sx*w/2,yBas-h); c.quadraticCurveTo(x+sx*w*.25,yBas-h-22,x,yBas-h+6); c.closePath(); c.fill(); c.stroke();
      c.strokeStyle='#ced4da'; c.lineWidth=4; for(let k=1;k<7;k++){ const yy=yBas-h+k*h/7.5; c.beginPath(); c.moveTo(x+sx*30,yy+4); c.lineTo(x+sx*(w/2-26),yy-2); c.stroke(); } }
    c.strokeStyle='#a68b5b'; c.lineWidth=3; c.beginPath(); c.moveTo(x,yBas-h+6); c.lineTo(x,yBas); c.stroke();
    if(ruban>0){ const L=150*Math.min(1,ruban); c.fillStyle='#e03131'; c.beginPath(); c.moveTo(x+14,yBas-h+4); c.lineTo(x+40,yBas-h+4); c.lineTo(x+40,yBas-h+4+h+L-40); c.lineTo(x+27,yBas-h+4+h+L-58); c.lineTo(x+14,yBas-h+4+h+L-40); c.closePath(); c.fill(); } }
  /* une étiquette blanche « page 62 » : (x, y) = le centre */
  function etiquettePage(c,x,y,txt,z){ if(z<=0) return; const k=Math.min(1.15,z); c.save(); c.translate(x,y); c.scale(k,k);
    c.fillStyle='#f8f9fa'; c.strokeStyle='#e03131'; c.lineWidth=6; c.beginPath(); c.roundRect(-170,-56,340,112,22); c.fill(); c.stroke();
    ecrire(c,txt,0,4,80,'#212529'); c.restore(); }

  /* formuleE un peu plus aérée (le « = 82 » se collait) */
  function formE(c,T,x0,y,toks,ts,taille=90,cols=null){ const w=toks.map(s=>(s.length>1?taille*(.42+.5*s.length):taille*.98)*1.14), L=w.reduce((a,b)=>a+b,0);
    let x=x0-L/2; toks.forEach((s,k)=>{ const cx=x+w[k]/2; x+=w[k]; if(T<ts[k]) return; const der=k===toks.length-1;
      ecrire(c,s,cx,y,taille*(der?1.08*zoom(T,ts[k],.4):1),cols?cols[k]:(der?CRAIE.ok:CRAIE.blanc)); }); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* 47 + 29 = ? : 4 barres et 7 cubes, puis 2 barres et 9 cubes */
      ecrire(c,'47 + 29 = ?',528,90,108*zoom(T,t47,.4),CRAIE.blanc);
      if(T>=t47) costumeE(c,50,640,38,4,7,{zb:i=>zoom(T,t47+i*.06,.4),zu:i=>zoom(T,t47+.25+i*.05,.4),ligne:4});
      if(T>=tPlusC) ecrire(c,'+',555,430,110,CRAIE.jaune);
      if(T>=t29) costumeE(c,615,640,38,2,9,{zb:i=>zoom(T,t29+i*.06,.4),zu:i=>zoom(T,t29+.2+i*.05,.4),ligne:5});
      tab.maj(); return; }
    if(T<q){
      c.fillStyle='#3b2a1a'; c.fillRect(0,640,1056,80);
      lampeE(c,150,0,1.1,{T,cone:1});
      livreE(c,380,630,640,{ruban:T>=t62?entreE(T,t62,t62+.6):0});
      if(T>=t62) etiquettePage(c,380,200,'page 62',zoom(T,t62,.4));
      if(T>=tSoir) luneE(c,900,140,58);
      if(T>=t19) ecrire(c,'+ 19',915,440,125*zoom(T,t19,.4),CRAIE.jaune);
    } else if(T<r){
      /* la question : 62 en 6 barres et 2 cubes, + 19 en 1 barre et 9 cubes */
      ecrire(c,'62 + 19 = ?',528,90,110*zoom(T,q,.4),CRAIE.blanc);
      costumeE(c,40,640,40,6,2,{zb:i=>zoom(T,q+.2+i*.06,.4),zu:i=>zoom(T,q+.6+i*.06,.4),ligne:2});
      ecrire(c,'+',520,430,110,CRAIE.jaune);
      costumeE(c,580,640,40,1,9,{zb:()=>zoom(T,q+.9,.4),zu:i=>zoom(T,q+1.1+i*.05,.4),ligne:5});
    } else {
      /* 62 = 6 barres et 2 cubes ; + 20 : deux barres arrivent ; − 1 : un cube s'en va */
      const arr=entreE(T,tVingt,tVingt+.6), part=entreE(T,tUn,tUn+.7);
      const L=costumeE(c,110,665,40,8,2,{zb:i=>i<6?1:(T>=tVingt+.6?1:0),lb:i=>i>=6&&T>=tVingt&&T<tMoins?.8:0,zu:i=>i===1?(T>=tUn?0:1):1,lu:i=>i===1&&T>=tMoins&&T<tUn?.8:0});
      if(T>=tVingt&&arr<1) for(const i of [6,7]) barreDixE(c,L.xb[i]+(1-douxE(arr))*(700+(i-6)*120),665,40,1,.8);
      if(T>=tUn&&part<1){ const p=sautE([L.xu[1],665],[1000,330],part,-120); cubeUniteE(c,p[0],p[1],40,1-part); }
      if(T>=t62r){ bandeauE(c,528,72,660,110,entreE(T,t62r-.2,t62r+.1));
        formE(c,T,528,72,['62','+','20','=','82'],[t62r,tPlus,tVingt,t82,t82],88,[CRAIE.blanc,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.jaune]); }
      if(T>=tMoins) formE(c,T,528,190,['82','−','1','=','81'],[tMoins,tMoins,tUn,t81,t81],88,[CRAIE.jaune,CRAIE.blanc,CRAIE.faux,CRAIE.blanc,CRAIE.ok]);
    }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Combien de pages en tout ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('62 + 19 = 81',[t62r,tPlus,tUn,t81,t81]);

  poserMiniature(outils,q-.3,'62 + 19<br>= ?',ardoiseMini([['62 pages','#ffd43b'],['+ 19']]));
  return { clips,FIN,titre:'Les pages du livre',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['82',tq('A'),tq('quatre-vingt-deux')],['81',tq('B'),tq('quatre-vingt-un')],['83',tq('C'),tq('quatre-vingt-trois')]],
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
      else if(T<com){ T>=t81?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
