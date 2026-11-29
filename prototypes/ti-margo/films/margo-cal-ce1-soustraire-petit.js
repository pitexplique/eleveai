/* ============================================================
   Série Ti Margo, calcul CE1 — SHORT 15 : « Les crêpes » (micro ce1_calcul_soustraire_inferieur_9), 29/11/2026.
   Voix (validée) : manim/voix/margo-cal-ce1-soustraire-petit-short.json.
   23 crêpes, ma famille en mange 5. Bonne réponse B (18) ; bonds sur la droite : 23 → 20 (− 3), 20 → 18 (− 2).
   Commentaire : 81 − 6 = ? Ceinture blanche.
   ============================================================ */
FILMS['soustraire-petit']=function(outils){
  const DUR={'00-accroche':6.17,'01-question':12.25,'01b-reponse':7.61,'02-commentaire':6.585,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();

  const m0=w=>mot('00-accroche',w), tJai=m0("J'ai"), t23=m0('vingt-trois'), tFamille=m0('famille'), tCinq0=m0('cinq');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tB=mr('B'), t23r=mr('Vingt-trois'), tMoins=mr('moins'), tTrois=mr('trois'), t20=mr('vingt'), tReste=mr('reste'), tDeux=mr('deux'), t18=mr('dix-huit');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), t81=mc('quatre-vingt-un'), tMoinsC=mc('moins'), tSixC=mc('six'), tDis=mc('Dis-le');
  const finTitre=tJai-.08;

  function formE(c,T,x0,y,toks,ts,taille=90,cols=null){ const w=toks.map(s=>(s.length>1?taille*(.42+.5*s.length):taille*.98)*1.14), L=w.reduce((a,b)=>a+b,0);
    let x=x0-L/2; toks.forEach((s,k)=>{ const cx=x+w[k]/2; x+=w[k]; if(T<ts[k]) return; const der=k===toks.length-1;
      ecrire(c,s,cx,y,taille*(der?1.08*zoom(T,ts[k],.4):1),cols?cols[k]:(der?CRAIE.ok:CRAIE.blanc)); }); }
  /* une crêpe vue de côté (fine) ou de dessus : (x, y) le centre, w la largeur */
  function crepeE(c,x,y,w,ep=11){ c.fillStyle='#f4c06a'; c.strokeStyle='#c9862b'; c.lineWidth=2; c.beginPath(); c.ellipse(x,y,w/2,ep/2+2,0,0,7); c.fill(); c.stroke();
    c.fillStyle='rgba(201,134,43,.45)'; c.beginPath(); c.ellipse(x-w*.18,y,w*.06,2,0,0,7); c.ellipse(x+w*.2,y+1,w*.05,2,0,0,7); c.fill(); }

  /* le bond arrière sur la droite : de a vers b, entre t0 et t1 ; étiquette lab au-dessus */
  function bond(c,T,X,y,a,b,t0,t1,lab,h=90){ const u=entreE(T,t0,t1); if(u<=0) return null;
    arcSautE(c,[X(a),y-16],[X(b),y-16],u,h,CRAIE.faux);
    if(u>=1) ecrire(c,lab,(X(a)+X(b))/2,y-h-48,56,CRAIE.faux);
    return sautE([X(a),y-16],[X(b),y-16],u,h); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* 81 − 6 = ? : 8 barres et 1 cube */
      ecrire(c,'81 − 6 = ?',528,90,112*zoom(T,t81,.4),CRAIE.blanc);
      if(T>=t81) costumeE(c,110,640,44,8,1,{zb:i=>zoom(T,t81+i*.06,.4),zu:()=>zoom(T,t81+.6,.4)});
      if(T>=tMoinsC) ecrire(c,'− 6',890,420,130*zoom(T,tSixC,.4),CRAIE.faux);
      tab.maj(); return; }
    if(T<q){
      c.fillStyle='#ced4da'; c.fillRect(0,600,1056,120); c.fillStyle='#adb5bd'; c.fillRect(0,600,1056,14);
      assietteCraie(c,300,598,330);
      if(T>=tCinq0-.3) for(let j=0;j<5;j++) assietteCraie(c,650+j*85,596,80,zoom(T,tCinq0-.3+j*.1,.4));
      if(T>=tFamille) for(let j=0;j<3;j++) enfantE(c,690+j*125,520,1.05,{k:j+1,T});
      const nPile=23, mange=k=>k>=18?tCinq0+(22-k)*.18:1e9;
      for(let k=0;k<nPile;k++){ if(T<t23-.5+k*.03) continue; const tm=mange(k);
        let x=300, y=585-k*11;
        if(T>=tm){ const u=douxE(entreE(T,tm,tm+.7)), j=22-k, cx=650+j*85, cy=585; x+=(cx-x)*u; y+=(cy-y)*u-Math.sin(u*Math.PI)*120; }
        crepeE(c,x,y,T>=tm?Math.max(70,240-170*entreE(T,tm,tm+.7)):240); }
      if(T>=t23) rondNombreE(c,'23',300,170,56,{z:zoom(T,t23,.5)});
      if(T>=tCinq0) rondNombreE(c,'5',820,110,50,{z:zoom(T,tCinq0,.5),coul:CRAIE.faux});
    } else {
      /* la droite de 15 à 25 ; 23 allumé ; la réponse : 23 → 20 (− 3), 20 → 18 (− 2) */
      const rep=T>=r, Y=470, X=n=>88+(n-15)*88;
      const hi={23:CRAIE.jaune}; if(rep&&T>=t20) hi[20]=CRAIE.jaune; if(rep&&T>=t18) hi[18]=CRAIE.ok;
      droiteE(c,88,88,Y,15,25,{hi,pas:5,taille:64,z:rep?1:zoom(T,q+.2,.4)});
      if(!rep){ ecrire(c,'23 − 5 = ?',528,90,112*zoom(T,q,.4),CRAIE.blanc);
        lueurCP(c,X(23),Y,40,.6+.3*Math.sin(T*4)); }
      else {
        const p1=bond(c,T,X,Y,23,20,tMoins,t20,'− 3'), p2=bond(c,T,X,Y,20,18,tDeux,t18,'− 2');
        const p=p2||p1||[X(23),Y-16]; c.fillStyle=CRAIE.jaune; c.beginPath(); c.arc(p[0],p[1],16,0,7); c.fill();
        bandeauE(c,528,72,660,110,entreE(T,t23r-.2,t23r+.1));
        if(T>=t23r) formE(c,T,528,72,['23','−','3','=','20'],[t23r,tMoins,tTrois,t20,t20],86,[CRAIE.blanc,CRAIE.blanc,CRAIE.faux,CRAIE.blanc,CRAIE.jaune]);
        if(T>=tReste) formE(c,T,528,190,['20','−','2','=','18'],[tReste,tDeux,tDeux,t18,t18],86,[CRAIE.jaune,CRAIE.blanc,CRAIE.faux,CRAIE.blanc,CRAIE.ok]);
      }
    }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Combien de crêpes restent ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('23 − 5 = 18',[t23r,tMoins,tDeux,t18,t18]);

  poserMiniature(outils,q-.3,'23 − 5<br>= ?',ardoiseMini([['23 crêpes','#ffd43b'],['− 5']]));
  return { clips,FIN,titre:'Les crêpes',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['22',tq('A'),tq('vingt-deux')],['18',tq('B'),tq('dix-huit')],['28',tq('C'),tq('vingt-huit')]],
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
      else if(T<com){ T>=t18?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
