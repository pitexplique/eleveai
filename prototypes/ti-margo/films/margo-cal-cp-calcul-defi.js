/* ============================================================
   Série Ti Margo, calcul CP — SHORT 20 : « Le défi éclair » (micro cp_calcul_defi), 28/11/2026.
   Voix (validée) : manim/voix/margo-cal-cp-calcul-defi-short.json.
   Un chronomètre ; 19 perles (un fil de dix et 9) ; j'en ajoute 9. Bonne réponse B (28) ;
   19 + 10 = 29 (un fil de dix arrive), 29 − 1 = 28 (une perle s'en va). Commentaire : le double de 40 ? Ceinture blanche.
   ============================================================ */
FILMS['calcul-defi']=function(outils){
  const DUR={'00-accroche':10.51,'01-question':12.11,'01b-reponse':7.04,'02-commentaire':6.715,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();

  const m0=(w,n=1)=>mot('00-accroche',w,n), tDefi=m0('Défi'), t19=m0('dix-neuf'), tAjoute=m0('ajoute'), tNeuf0=m0('neuf'), tAstuce=m0('astuce');
  const mq=w=>mot('01-question',w), tQCombien=mq('Combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tB=mr('B'), t19r=mr('Dix-neuf'), tPlus=mr('plus'), tDix=mr('dix'), t29=mr('vingt-neuf'), tMoins=mr('Moins'), tUn=mr('un'), t28=mr('vingt-huit');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tDouble=mc('double'), t40=mc('quarante'), tDis=mc('Dis-le');
  const finTitre=tDefi-.08;

  /* le chronomètre : l'aiguille tourne */
  function chronoE(c,x,y,R,T,z=1){ if(z<=0) return; R*=Math.min(1.15,z);
    c.fillStyle='#adb5bd'; c.beginPath(); c.roundRect(x-16,y-R-34,32,26,6); c.fill();
    c.fillStyle='#f8f9fa'; c.strokeStyle='#e03131'; c.lineWidth=12; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.stroke();
    c.strokeStyle='#495057'; c.lineWidth=4; for(let k=0;k<12;k++){ const a=k*Math.PI/6; c.beginPath(); c.moveTo(x+Math.cos(a)*R*.78,y+Math.sin(a)*R*.78); c.lineTo(x+Math.cos(a)*R*.9,y+Math.sin(a)*R*.9); c.stroke(); }
    const a=T*2.4-Math.PI/2; c.strokeStyle='#e03131'; c.lineWidth=6; c.beginPath(); c.moveTo(x,y); c.lineTo(x+Math.cos(a)*R*.72,y+Math.sin(a)*R*.72); c.stroke();
    c.fillStyle='#212529'; c.beginPath(); c.arc(x,y,9,0,7); c.fill(); }
  /* 9 perles en carré (3 × 3) : (x0, yBas) ; part(k) fait partir une perle */
  const RP=27, GP=64;
  function neufPerles(c,x0,yBas,{z=()=>1,lueur=0,part=()=>0}={}){ for(let k=0;k<9;k++){ const x=x0+(k%3)*GP, y=yBas-RP-Math.floor(k/3)*GP, u=part(k); if(u>=1) continue;
      if(lueur>0) lueurCP(c,x,y,RP*1.5,lueur); const p=u>0?sautE([x,y],[x+300,y-300],u,-80):[x,y]; c.globalAlpha=1-u; perleE(c,p[0],p[1],RP,COUL_PERLE[(k+3)%10],z(k)); c.globalAlpha=1; } }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le double de 40 : 4 barres et 4 barres */
      ecrire(c,'le double de 40 ?',528,95,96*zoom(T,com-.3,.4),CRAIE.blanc);
      costumeE(c,175,670,42,4,0,{zb:i=>zoom(T,t40+i*.08,.4)});
      if(T>=t40) costumeE(c,615,670,42,4,0,{zb:i=>zoom(T,t40+.4+i*.08,.4)});
      if(T>=t40+.3) ecrire(c,'+',528,430,110,CRAIE.jaune);
      tab.maj(); return; }
    const enRep=T>=r, YB=690;
    /* 19 = un fil de dix (x 110) et 9 perles */
    filDixE(c,110,YB-10,RP,10,enRep?1:zoom(T,t19,.4),enRep&&T>=tDix&&T<t29?.7:0);
    neufPerles(c,200,YB,{z:k=>enRep?1:zoom(T,t19+.3+k*.05,.4),part:k=>enRep&&k===8?entreE(T,tUn,tUn+.8):0,lueur:enRep&&T>=tMoins&&T<tUn?.5:0});
    if(!enRep){
      if(T>=t19) rondNombreE(c,'19',260,180,54,{z:zoom(T,t19,.5)});
      if(T>=tNeuf0){ ecrire(c,'+',490,520,110*zoom(T,tNeuf0,.4),CRAIE.jaune);
        neufPerles(c,600,YB,{z:k=>zoom(T,tNeuf0+k*.06,.4)}); rondNombreE(c,'9',665,330,46,{z:zoom(T,tNeuf0,.5),coul:CRAIE.ok}); }
      chronoE(c,880,190,105,T,zoom(T,tDefi,.4));
      if(T>=tQCombien) ecrire(c,'?',560,170,130*(.92+.08*Math.sin(T*4))*zoom(T,tQCombien,.5),CRAIE.jaune);
    } else {
      /* + 10 : un fil de dix arrive ; − 1 : une perle s'en va */
      if(T>=tPlus){ const u=entreE(T,tPlus,tDix+.2); filDixE(c,420+(1-douxE(u))*640,YB-10,RP,10,1,T>=tDix&&T<t29?.7:0); }
      if(T>=t19r){ bandeauE(c,745,72,540,108,entreE(T,t19r-.2,t19r+.1));
        formuleE(c,T,745,72,['19','+','10','=','29'],[t19r,tPlus,tDix,t29,t29],84,[CRAIE.blanc,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.jaune]); }
      if(T>=tMoins){ bandeauE(c,745,190,540,108,entreE(T,tMoins-.2,tMoins+.1));
        formuleE(c,T,745,190,['29','−','1','=','28'],[tMoins,tMoins,tUn,t28,t28],84,[CRAIE.jaune,CRAIE.blanc,CRAIE.faux,CRAIE.blanc,CRAIE.ok]); }
    }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Combien de perles ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('19 + 9 = 28',[t19r,tPlus,tUn,t28,t28]);

  poserMiniature(outils,q-.3,'19 + 9<br>= ?',ardoiseMini([['Défi éclair','#ffd43b'],['19 + 9']]));
  return { clips,FIN,titre:'Le défi éclair',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:[phraseE('19 + 9 = ?',[t19,tAjoute,tNeuf0,tNeuf0,tNeuf0]),...phraseQ],pause:pauseQ,
      choix:[['29',tq('A'),tq('vingt-neuf')],['28',tq('B'),tq('vingt-huit')],['18',tq('C'),tq('dix-huit')]],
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
      else if(T<com){ T>=t28?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
