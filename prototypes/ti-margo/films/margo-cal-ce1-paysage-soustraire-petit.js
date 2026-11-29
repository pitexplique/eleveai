/* ============================================================
   Série Ti Margo, calcul CE1 — PAYSAGE 15 : « Les oranges du marchand » (micro ce1_calcul_soustraire_inferieur_9), 29/11/2026.
   Voix (validée) : manim/voix/margo-cal-ce1-soustraire-petit-paysage.json.
   52 oranges, il en vend 6 : je descends à la dizaine (52 → 50 : − 2), puis je retire ce qui reste (6 = 2 + 4 ; 50 → 46 : − 4).
   Grand nombre : 523 − 7 : 523 → 520, 520 → 516.
   Questions : 34 − 7 → A (27) ; 461 − 5 → C (456). Ceinture blanche.
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */
FILMS['soustraire-petit']=function(outils){
  const DUR={'00-accroche':10.215,'01-dizaine':5.87,'02-reste':9.725,'03-resultat':13.975,'04-question':11.55,'04b-reponse':9.15,
    '05-question':15.765,'05b-reponse':10.435,'06-appris':5.57,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-dizaine':1,'02-reste':1,'03-resultat':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,di,re,rs,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();

  const m0=(w,n=1)=>mot('00-accroche',w,n), tJaide=m0("J'aide"), tMarchand=m0('marchand'), t52=m0('cinquante-deux'), tVend=m0('vend'), tSix0=m0('six'), tCombien0=m0('Combien');
  const md=(w,n=1)=>mot('01-dizaine',w,n), tDizaine=md('dizaine'), t52d=md('Cinquante-deux'), tMoinsD=md('moins'), tDeuxD=md('deux'), t50d=md('cinquante');
  const me=(w,n=1)=>mot('02-reste',w,n), tSixE=me('Six'), tCest=me("c'est"), tDeuxE=me('deux',2), tPlusE=me('plus'), tQuatreE=me('quatre'), t50e=me('Cinquante'), tMoinsE=me('moins'), tQuatreE3=me('quatre',3), t46e=me('quarante-six');
  const ms=(w,n=1)=>mot('03-resultat',w,n), t52s=ms('Cinquante-deux'), tMoinsS=ms('moins'), tSixS=ms('six'), tEgale=ms('égale'), t46s=ms('quarante-six'), tMeme=ms('Même'),
    t523=ms('cinq'), tMoinsS2=ms('moins',2), tSeptS=ms('sept'), tDescends=ms('descends'), t520=ms('cinq',2), tVingtS=ms('vingt'), tPuis=ms('puis'), tRetire=ms('retire'), tQuatreS=ms('quatre'), t516=ms('cinq',3), tSeize=ms('seize');
  const mq1=(w,n=1)=>mot('04-question',w,n), tQ34=mq1('Trente-quatre'), tQMoins1=mq1('moins'), tQSept=mq1('sept');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tA1=mr1('A'), t34r=mr1('Trente-quatre'), tMoins1=mr1('moins'), tQuatre1=mr1('quatre'), t30=mr1('trente'), tReste1=mr1('reste'), tTrois1=mr1('trois'),
    t30b=mr1('trente',2), tMoins1b=mr1('moins',2), tTrois1b=mr1('trois',2), t27=mr1('vingt-sept');
  const mq2=(w,n=1)=>mot('05-question',w,n), tQ461=mq2('Quatre'), tQMoins2=mq2('moins'), tQCinq=mq2('cinq');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), t461r=mr2('Quatre'), tMoins2=mr2('moins'), tUn2=mr2('un',2), t460=mr2('quatre',2), tIl2=mr2('Il'), tReste2=mr2('reste'), tQuatre2=mr2('quatre',3), t456=mr2('cinquante-six');
  const mA=(w,n=1)=>mot('06-appris',w,n), tDescAp=mA('descends'), tRetireAp=mA('retire'), tResteAp=mA('reste');
  const finTitre=tJaide-.08;

  function formE(c,T,x0,y,toks,ts,taille=90,cols=null){ const w=toks.map(s=>(s.length>1?taille*(.42+.5*s.length):taille*.98)*1.14), L=w.reduce((a,b)=>a+b,0);
    let x=x0-L/2; toks.forEach((s,k)=>{ const cx=x+w[k]/2; x+=w[k]; if(T<ts[k]) return; const der=k===toks.length-1;
      ecrire(c,s,cx,y,taille*(der?1.08*zoom(T,ts[k],.4):1),cols?cols[k]:(der?CRAIE.ok:CRAIE.blanc)); }); }
  function orangeE(c,x,y,r,z=1){ if(z<=0) return; r*=Math.min(1.15,z); c.fillStyle='#fd7e14'; c.strokeStyle='#c2410c'; c.lineWidth=2; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.35)'; c.beginPath(); c.arc(x-r*.35,y-r*.35,r*.28,0,7); c.fill(); c.fillStyle='#2b8a3e'; c.beginPath(); c.ellipse(x+r*.2,y-r*.95,r*.3,r*.14,-.5,0,7); c.fill(); }
  /* un bond arrière sur une droite : de a vers b entre t0 et t1, étiquette lab au-dessus ; renvoie la position du point */
  function bond(c,T,X,y,a,b,t0,t1,lab,{h=90,taille=56}={}){ const u=entreE(T,t0,t1); if(u<=0) return null;
    arcSautE(c,[X(a),y-16],[X(b),y-16],u,h,CRAIE.faux);
    if(u>=1) ecrire(c,lab,(X(a)+X(b))/2,y-h-26-taille*.4,taille,CRAIE.faux);
    return sautE([X(a),y-16],[X(b),y-16],u,h); }
  const point=(c,p)=>{ if(!p) return; c.fillStyle=CRAIE.jaune; c.beginPath(); c.arc(p[0],p[1],15,0,7); c.fill(); };

  /* ---- l'étal : le marchand, la caisse de 52 oranges ; 6 partent dans un sac ---- */
  const ORA=[...Array(52)].map((_,k)=>[420+(k%13)*30+(Math.floor(k/13)%2)*15,440-Math.floor(k/13)*26]);
  function etal(c,T){
    etalE(c,300,1040,470);
    enfantE(c,140,700,1.45,{k:3,T});
    c.fillStyle='#1971c2'; c.beginPath(); c.ellipse(140,700-1.45*214,58,18,0,0,7); c.fill(); c.beginPath(); c.ellipse(140,700-1.45*222,40,26,0,Math.PI,0); c.fill();
    caisseE(c,615,640,440,170);
    const vend=k=>k>=46?tSix0+(k-46)*.15:1e9;
    ORA.forEach(([x,y],k)=>{ if(T<t52-.5+k*.02) return; const tv=vend(k); let px=x, py=y;
      if(T>=tv){ const u=douxE(entreE(T,tv,tv+.7)), bx=930+((k-46)%3-1)*34, by=430-Math.floor((k-46)/3)*28; px+=(bx-px)*u; py+=(by-py)*u-Math.sin(u*Math.PI)*120; }
      orangeE(c,px,py,15,zoom(T,t52-.5+k*.02,.4)); });
    if(T>=tVend) sacE(c,930,470,150,'#e9c46a',zoom(T,tVend,.4));
    if(T>=t52) rondNombreE(c,'52',615,250,54,{z:zoom(T,t52,.5)});
    if(T>=tSix0) rondNombreE(c,'6',930,250,48,{z:zoom(T,tSix0,.5),coul:CRAIE.faux});
    if(T>=tCombien0) ecrire(c,'?',400,180,130*(.92+.08*Math.sin(T*4))*zoom(T,tCombien0,.5),CRAIE.jaune);
  }

  /* ---- 52 − 6 sur la droite (44 → 54) ---- */
  const X1=n=>103+(n-44)*85, Y1=440;
  function droite52(c,T){
    const hi={52:CRAIE.jaune}; if(T>=t50d) hi[50]=CRAIE.jaune; if(T>=t46e) hi[46]=CRAIE.ok;
    droiteE(c,103,85,Y1,44,54,{hi,pas:1,taille:44});
    if(T>=tDizaine&&T<t50d) lueurCP(c,X1(50),Y1,34,.7);
    const p1=bond(c,T,X1,Y1,52,50,tMoinsD,t50d,'− 2'), p2=bond(c,T,X1,Y1,50,46,tMoinsE,t46e,'− 4',{h:110});
    point(c,p2||p1||[X1(52),Y1-16]);
    if(T<rs){
      if(T>=t52d) formE(c,T,300,80,['52','−','2','=','50'],[t52d,tMoinsD,tDeuxD,t50d,t50d],72,[CRAIE.blanc,CRAIE.blanc,CRAIE.faux,CRAIE.blanc,CRAIE.jaune]);
      if(T>=tSixE) formE(c,T,790,80,['6','=','2','+','4'],[tSixE,tCest,tDeuxE,tPlusE,tQuatreE],72,[CRAIE.faux,CRAIE.blanc,CRAIE.faux,CRAIE.blanc,CRAIE.faux]);
      if(T>=t50e) formE(c,T,300,180,['50','−','4','=','46'],[t50e,tMoinsE,tQuatreE3,t46e,t46e],72,[CRAIE.jaune,CRAIE.blanc,CRAIE.faux,CRAIE.blanc,CRAIE.ok]);
    } else {
      bandeauE(c,528,110,700,130,entreE(T,t52s-.2,t52s+.1));
      formE(c,T,528,110,['52','−','6','=','46'],[t52s,tMoinsS,tSixS,t46s,t46s],100,[CRAIE.blanc,CRAIE.blanc,CRAIE.faux,CRAIE.blanc,CRAIE.ok]);
    }
  }
  /* ---- le grand nombre : 523 − 7 (droite 514 → 524) ---- */
  const X2=n=>103+(n-514)*85, Y2=400;
  function droite523(c,T){
    formE(c,T,528,80,['523','−','7'],[t523,tMoinsS2,tSeptS],96,[CRAIE.blanc,CRAIE.blanc,CRAIE.faux]);
    const hi={523:CRAIE.jaune}; if(T>=tVingtS) hi[520]=CRAIE.jaune; if(T>=tSeize) hi[516]=CRAIE.ok;
    droiteE(c,103,85,Y2,514,524,{hi,pas:1,taille:38,z:zoom(T,tMeme+.2,.4)});
    const p1=bond(c,T,X2,Y2,523,520,tDescends,tVingtS,'− 3',{h:80}), p2=bond(c,T,X2,Y2,520,516,tRetire,tSeize,'− 4',{h:100});
    if(T>=t523) point(c,p2||p1||[X2(523),Y2-16]);
    if(T>=tDescends) formE(c,T,528,560,['523','−','3','=','520'],[tDescends,tDescends,tDescends,tVingtS,tVingtS],74,[CRAIE.blanc,CRAIE.blanc,CRAIE.faux,CRAIE.blanc,CRAIE.jaune]);
    if(T>=tPuis) formE(c,T,528,660,['520','−','4','=','516'],[tPuis,tRetire,tQuatreS,tSeize,tSeize],74,[CRAIE.jaune,CRAIE.blanc,CRAIE.faux,CRAIE.blanc,CRAIE.ok]);
  }

  /* ---- les questions, à gauche : une droite, les bonds dans la réponse ---- */
  /* droite locale des questions : toutes les graduations, mais seuls les nombres utiles écrits (grands) ; bas = nombres écrits plus bas (voisins) */
  function droiteQ(c,x0,dx,y,n0,n1,{hi={},utiles=[],bas=[],taille=54,z=1}={}){ const X=n=>x0+(n-n0)*dx; if(z<=0) return X;
    c.globalAlpha=Math.min(1,z); c.strokeStyle=CRAIE.blanc; c.lineWidth=6; c.beginPath(); c.moveTo(X(n0)-26,y); c.lineTo(X(n1)+26,y); c.stroke();
    for(let n=n0;n<=n1;n++){ const gr=utiles.includes(n)||hi[n]; c.lineWidth=gr?6:4; c.beginPath(); c.moveTo(X(n),y-(gr?20:13)); c.lineTo(X(n),y+(gr?20:13)); c.stroke();
      if(gr) ecrire(c,String(n),X(n),y+(bas.includes(n)?112:56),taille,hi[n]||CRAIE.blanc); }
    c.globalAlpha=1; return X; }
  function qDroite(c,T,{rep,t0,titre,n0,n1,x0,dx,depart,utiles,bas=[],taille,bonds,f1,f2}){
    const Y=400, X=n=>x0+(n-n0)*dx;
    if(!rep) ecrire(c,titre,240,70,70*zoom(T,t0,.4),CRAIE.blanc);
    const hi={[depart]:CRAIE.jaune}; if(rep) bonds.forEach(([a,b,ta,tb],k)=>{ if(T>=tb) hi[b]=k===bonds.length-1?CRAIE.ok:CRAIE.jaune; });
    droiteQ(c,x0,dx,Y,n0,n1,{hi,utiles,bas,taille,z:rep?1:zoom(T,t0+.2,.4)});
    if(!rep){ lueurCP(c,X(depart),Y,34,.6+.3*Math.sin(T*4)); return; }
    let p=null; bonds.forEach(([a,b,ta,tb,lab],k)=>{ const q=bond(c,T,X,Y,a,b,ta,tb,lab,{h:80+k*30,taille:54}); if(q) p=q; });
    point(c,p||[X(depart),Y-16]);
    bandeauE(c,245,590,470,84,entreE(T,f1[1][0]-.2,f1[1][0]+.1)); formE(c,T,245,590,f1[0],f1[1],52,[CRAIE.blanc,CRAIE.blanc,CRAIE.faux,CRAIE.blanc,CRAIE.jaune]);
    if(T>=f2[1][0]){ bandeauE(c,245,680,470,84,1); formE(c,T,245,680,f2[0],f2[1],52,[CRAIE.jaune,CRAIE.blanc,CRAIE.faux,CRAIE.blanc,CRAIE.ok]); }
  }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){
      if(T>=tDescAp) ecrire(c,'1. je descends à la dizaine',80,220,60*zoom(T,tDescAp,.4),CRAIE.blanc,'left');
      if(T>=tRetireAp) ecrire(c,'2. je retire ce qui reste',80,380,60*zoom(T,tRetireAp,.4),CRAIE.blanc,'left');
      if(T>=tResteAp) ecrire(c,'3. 52 − 6 = 52 − 2 − 4',80,540,60*zoom(T,tResteAp,.4),CRAIE.jaune,'left');
      tab.maj(); return; }
    if(T>=q2){ qDroite(c,T,{rep:T>=r2,t0:tQ461,titre:'461 − 5 = ?',n0:455,n1:461,x0:50,dx:64,depart:461,utiles:[461],bas:[460],taille:50,
      bonds:[[461,460,tMoins2,t460,'− 1'],[460,456,tReste2,t456,'− 4']],
      f1:[['461','−','1','=','460'],[t461r,tMoins2,tUn2,t460,t460]],f2:[['460','−','4','=','456'],[tIl2,tReste2,tQuatre2,t456,t456]]}); tab.maj(); return; }
    if(T>=q1){ qDroite(c,T,{rep:T>=r1,t0:tQ34,titre:'34 − 7 = ?',n0:26,n1:35,x0:50,dx:42,depart:34,utiles:[30,34],taille:56,
      bonds:[[34,30,tMoins1,t30,'− 4'],[30,27,tMoins1b,t27,'− 3']],
      f1:[['34','−','4','=','30'],[t34r,tMoins1,tQuatre1,t30,t30]],f2:[['30','−','3','=','27'],[t30b,tMoins1b,tTrois1b,t27,t27]]}); tab.maj(); return; }
    if(T>=tMeme) droite523(c,T);
    else if(T>=di) droite52(c,T);
    else etal(c,T);
    tab.maj();
  }

  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:[phraseE('34 − 7 = ?',[tQ34,tQMoins1,tQSept,tQSept,tQSept])],pause:[dit('04-question').jusque('Mets')('Mets pause, et choisis !')],
      choix:[['27',tqa('A'),tqa('vingt-sept')],['33',tqa('B'),tqa('trente-trois')],['26',tqa('C'),tqa('vingt-six')]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:[phraseE('34 − 4 = 30',[t34r,tMoins1,tQuatre1,t30,t30]),phraseE('30 − 3 = 27',[t30b,tMoins1b,tTrois1b,t27,t27])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:[phraseE('461 − 5 = ?',[tQ461,tQMoins2,tQCinq,tQCinq,tQCinq])],pause:[dit('05-question').jusque('Mets')('Mets pause, et choisis !')],
      choix:[['455',tqb('A'),tqb('cinquante-cinq')],['464',tqb('B'),tqb('soixante-quatre')],['456',tqb('C'),tqb('cinquante-six')]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE('461 − 1 = 460',[t461r,tMoins2,tUn2,t460,t460]),phraseE('460 − 4 = 456',[tIl2,tReste2,tQuatre2,t456,t456])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-reste')-.3,'52 − 6<br>= 52 − 2 − 4');
  return { clips,FIN,titre:'Les oranges du marchand',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,di,re,rs,tMeme,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) ((T>=t46s&&T<tMeme)||T>=tSeize)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
