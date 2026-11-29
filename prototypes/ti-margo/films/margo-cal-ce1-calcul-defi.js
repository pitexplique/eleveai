/* ============================================================
   Série Ti Margo, calcul CE1 — SHORT 18 : « La chasse au trésor » (micro ce1_calcul_defi), 29/11/2026.
   Voix (validée) : manim/voix/margo-cal-ce1-calcul-defi-short.json.
   Le double de 25 pièces d'or, puis encore 19. Bonne réponse C (69) ; double de 25 = 50 ; 50 + 20 = 70, 70 − 1 = 69 (bonds sur la droite).
   Commentaire : double de 40 − 9 = ? Ceinture blanche.
   ============================================================ */
FILMS['calcul-defi']=function(outils){
  const DUR={'00-accroche':9.975,'01-question':13.255,'01b-reponse':10.935,'02-commentaire':7.33,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();

  const m0=w=>mot('00-accroche',w), tChasse=m0('Chasse'), tCoffre=m0('coffre'), tDouble0=m0('double'), t25=m0('vingt-cinq'), tTrouve=m0('trouve'), t19=m0('dix-neuf');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tC=mr('C'), tDouble=mr('double'), tDe=mr('de'), t25r=mr('vingt-cinq'), t50=mr('cinquante'), tPlus=mr('Plus'), tVingt=mr('vingt'), t70=mr('soixante-dix'), tMoins=mr('Moins'), tUn=mr('un'), t69=mr('soixante-neuf');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tDoubleC=mc('double'), tDeC=mc('de'), t40C=mc('quarante'), tMoinsC=mc('moins'), tNeufC=mc('neuf'), tDis=mc('Dis-le');
  const finTitre=tChasse-.08;

  function formE(c,T,x0,y,toks,ts,taille=90,cols=null,k=1.14){ const w=toks.map(s=>(s.length>1?taille*(.42+.5*s.length):taille*.98)*k), L=w.reduce((a,b)=>a+b,0);
    let x=x0-L/2; toks.forEach((s,j)=>{ const cx=x+w[j]/2; x+=w[j]; if(T<ts[j]) return; const der=j===toks.length-1;
      ecrire(c,s,cx,y,taille*(der?1.08*zoom(T,ts[j],.4):1),cols?cols[j]:(der?CRAIE.ok:CRAIE.blanc)); }); }
  /* une pièce d'or vue de côté (dans une pile) ou de face */
  function pieceOrE(c,x,y,r,face=false){ c.fillStyle='#fcc419'; c.strokeStyle='#b07d00'; c.lineWidth=2.5;
    c.beginPath(); face?c.arc(x,y,r,0,7):c.ellipse(x,y,r,r*.3,0,0,7); c.fill(); c.stroke();
    if(face){ c.strokeStyle='#e8a700'; c.beginPath(); c.arc(x,y,r*.68,0,7); c.stroke(); } }
  /* une pile de n pièces : (x, yBas) ; z fait paraître les pièces une à une */
  function pileE(c,x,yBas,n,r,{z=()=>1,lueur=0}={}){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*lueur})`; c.beginPath(); c.roundRect(x-r*1.4,yBas-n*r*.36-r,r*2.8,n*r*.36+r*1.6,16); c.fill(); }
    for(let k=0;k<n;k++) if(z(k)>0) pieceOrE(c,x,yBas-k*r*.36,r); }
  /* bond sur la droite (avant ou arrière) : de a vers b entre t0 et t1 */
  function bond(c,T,X,y,a,b,t0,t1,lab,{h=90,taille=52,coul=CRAIE.ok}={}){ const u=entreE(T,t0,t1); if(u<=0) return null;
    arcSautE(c,[X(a),y-16],[X(b),y-16],u,h,coul);
    if(u>=1) ecrire(c,lab,(X(a)+X(b))/2,y-h-26-taille*.4,taille,coul);
    return sautE([X(a),y-16],[X(b),y-16],u,h); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* double de 40 − 9 = ? : deux fois 4 barres */
      formE(c,T,528,90,['double','de','40','−','9','=','?'],[tDoubleC,tDeC,t40C,tMoinsC,tNeufC,tNeufC,tNeufC],80,[CRAIE.jaune,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.faux,CRAIE.blanc,CRAIE.jaune]);
      if(T>=t40C) for(const [x0,k] of [[120,0],[560,1]]) costumeE(c,x0,640,46,4,0,{zb:i=>zoom(T,t40C+k*.3+i*.06,.4)});
      tab.maj(); return; }
    if(T<q){
      c.fillStyle='#f3e1b6'; c.fillRect(0,0,1056,720);
      c.strokeStyle='#a0522d'; c.lineWidth=6; c.setLineDash([18,14]); c.beginPath(); c.moveTo(60,660); c.bezierCurveTo(260,520,120,300,420,260); c.stroke(); c.setLineDash([]);
      c.strokeStyle='#c92a2a'; c.lineWidth=10; c.beginPath(); c.moveTo(60,100); c.lineTo(120,160); c.moveTo(120,100); c.lineTo(60,160); c.stroke();
      coffreE(c,330,600,300,{ouvre:T>=tCoffre?entreE(T,tCoffre,tCoffre+.6):0,brille:T>=tCoffre?1:0});
      if(T>=t25){ for(const [x,k] of [[640,0],[740,1]]) pileE(c,x,600,25,40,{z:i=>zoom(T,t25+k*.4+i*.02,.4)}); }
      if(T>=tDouble0) ecrire(c,'double de 25',690,140,74*zoom(T,tDouble0,.4),'#a84300');
      if(T>=t25) for(const x of [640,740]) ecrire(c,'25',x,640,52,'#5c3d1e');
      if(T>=t19){ pileE(c,905,600,19,40,{z:i=>zoom(T,t19+i*.03,.4)}); ecrire(c,'+ 19',905,280,74*zoom(T,t19,.4),'#2b8a3e'); ecrire(c,'19',905,640,52,'#5c3d1e'); }
    } else if(T<r){
      formE(c,T,528,90,['double','de','25','+','19','=','?'],[q,q,q,q,q,q,q],76,[CRAIE.jaune,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune]);
      pileE(c,250,560,25,46,{z:i=>zoom(T,q+.2+i*.02,.4)}); pileE(c,380,560,25,46,{z:i=>zoom(T,q+.4+i*.02,.4)});
      ecrire(c,'25',250,615,52,CRAIE.blanc); ecrire(c,'25',380,615,52,CRAIE.blanc);
      ecrire(c,'+',560,450,100,CRAIE.jaune);
      pileE(c,760,560,19,46,{z:i=>zoom(T,q+.8+i*.03,.4)}); ecrire(c,'19',760,615,52,CRAIE.blanc);
    } else {
      /* la droite 45 → 72 : 50, puis + 20 jusqu'à 70, puis − 1 : 69 */
      /* 29/11 : droite 47 → 72, plus large ; seuls les nombres dits sont écrits (50, 70, 69), en grand ; 69 plus bas que 70 */
      const Y=540, X=n=>70+(n-47)*37;
      const hi={}; if(T>=t50) hi[50]=CRAIE.jaune; if(T>=t70) hi[70]=CRAIE.jaune; if(T>=t69) hi[69]=CRAIE.ok;
      c.strokeStyle=CRAIE.blanc; c.lineWidth=6; c.beginPath(); c.moveTo(X(47)-26,Y); c.lineTo(X(72)+26,Y); c.stroke();
      for(let n=47;n<=72;n++){ const gr=!!hi[n]||n%10===0; c.lineWidth=gr?6:4; c.beginPath(); c.moveTo(X(n),Y-(gr?20:12)); c.lineTo(X(n),Y+(gr?20:12)); c.stroke();
        if(hi[n]) ecrire(c,String(n),X(n),Y+(n===69?120:58),64*(n===69?zoom(T,t69,.4):1),hi[n]); }
      const p1=bond(c,T,X,Y,50,70,tPlus,t70,'+ 20',{h:120,taille:62}), p2=bond(c,T,X,Y,70,69,tMoins,t69,'− 1',{h:80,coul:CRAIE.faux,taille:58});
      if(T>=t50){ const p=p2||p1||[X(50),Y-16]; c.fillStyle=CRAIE.jaune; c.beginPath(); c.arc(p[0],p[1],15,0,7); c.fill(); }
      if(T>=tDouble){ bandeauE(c,528,72,760,104,entreE(T,tDouble-.2,tDouble+.1));
        formE(c,T,528,72,['double','de','25','=','50'],[tDouble,tDe,t25r,t50,t50],76,[CRAIE.jaune,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune]); }
      if(T>=tPlus) formE(c,T,528,180,['50','+','20','=','70'],[tPlus,tPlus,tVingt,t70,t70],80,[CRAIE.jaune,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.jaune]);
      if(T>=tMoins) formE(c,T,528,285,['70','−','1','=','69'],[tMoins,tMoins,tUn,t69,t69],80,[CRAIE.jaune,CRAIE.blanc,CRAIE.faux,CRAIE.blanc,CRAIE.ok]);
    }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd("Combien de pièces d'or ?")];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('double de 25 + 19 = 69',[tDouble,tDe,t25r,tPlus,tVingt,t69,t69]);

  poserMiniature(outils,q-.3,'double de 25<br>+ 19 = ?',ardoiseMini([['double de 25','#ffd43b'],['+ 19']]));
  return { clips,FIN,titre:'La chasse au trésor',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['70',tq('A'),tq('soixante-dix')],['44',tq('B'),tq('quarante-quatre')],['69',tq('C'),tq('soixante-neuf')]],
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
      else if(T<com){ T>=t69?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
