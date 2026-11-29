/* ============================================================
   Série Ti Margo, calcul CE1 — SHORT 16 : « Les graines à planter » (micro ce1_calcul_moitie_nombre_pair), 29/11/2026.
   Voix (validée) : manim/voix/margo-cal-ce1-moitie-pair-short.json.
   84 graines, chacun la moitié. Bonne réponse A (42) ; moitié de 80 = 40, moitié de 4 = 2 (8 barres et 4 cubes partagés en deux).
   Commentaire : moitié de 70 = ? Ceinture blanche.
   ============================================================ */
FILMS['moitie-pair']=function(outils){
  const DUR={'00-accroche':7.505,'01-question':13.035,'01b-reponse':9.45,'02-commentaire':6.9,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();

  const m0=w=>mot('00-accroche',w), tMon=m0('Mon'), tAmi=m0('ami'), t84=m0('quatre-vingt-quatre'), tGraines=m0('graines'), tChacun=m0('Chacun'), tMoitie0=m0('moitié');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tA=mr('A'), tMoitie1=mr('moitié'), tDe1=mr('de'), t80=mr('quatre-vingts'), t40=mr('quarante'), tMoitie2=mr('moitié',2), tDe2=mr('de',2), tQuatre=mr('quatre'), tDeux=mr('deux'), t42=mr('Quarante-deux');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tMoitieC=mc('moitié'), tDeC=mc('de'), t70=mc('soixante-dix'), tDis=mc('Dis-le');
  const finTitre=tMon-.08;

  function formE(c,T,x0,y,toks,ts,taille=90,cols=null,k=1.14){ const w=toks.map(s=>(s.length>1?taille*(.42+.5*s.length):taille*.98)*k), L=w.reduce((a,b)=>a+b,0);
    let x=x0-L/2; toks.forEach((s,j)=>{ const cx=x+w[j]/2; x+=w[j]; if(T<ts[j]) return; const der=j===toks.length-1;
      ecrire(c,s,cx,y,taille*(der?1.08*zoom(T,ts[j],.4):1),cols?cols[j]:(der?CRAIE.ok:CRAIE.blanc)); }); }
  /* un pot de fleurs en terre : (x, yBas) ; w la largeur du haut */
  function potE(c,x,yBas,w){ const h=w*.85;
    c.fillStyle='#d9480f'; c.strokeStyle='#a33a0a'; c.lineWidth=4; c.beginPath(); c.moveTo(x-w/2+12,yBas-h+22); c.lineTo(x+w/2-12,yBas-h+22); c.lineTo(x+w*.36,yBas); c.lineTo(x-w*.36,yBas); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.roundRect(x-w/2,yBas-h,w,30,8); c.fill(); c.stroke();
    c.fillStyle='#5c3d1e'; c.beginPath(); c.ellipse(x,yBas-h+4,w/2-10,9,0,0,7); c.fill(); }
  /* le sachet de graines : (x, y) le centre */
  function sachetE(c,x,y,z){ if(z<=0) return; const k=Math.min(1.15,z); c.save(); c.translate(x,y); c.scale(k,k);
    c.fillStyle='#fff3bf'; c.strokeStyle='#e67700'; c.lineWidth=6; c.beginPath(); c.roundRect(-150,-170,300,340,18); c.fill(); c.stroke();
    c.fillStyle='#fab005'; for(let a=0;a<8;a++){ c.beginPath(); c.ellipse(Math.cos(a*Math.PI/4)*44,-70+Math.sin(a*Math.PI/4)*44,26,14,a*Math.PI/4,0,7); c.fill(); }
    c.fillStyle='#e67700'; c.beginPath(); c.arc(0,-70,26,0,7); c.fill();
    ecrire(c,'84',0,60,96,'#212529'); ecrire(c,'graines',0,130,50,'#212529'); c.restore(); }

  /* les barres et cubes : 84 au milieu, puis 4 barres + 2 cubes de chaque côté */
  const S=38, Y=620;
  function partage(c,T){
    const ub=douxE(entreE(T,t80,t40)), uc=douxE(entreE(T,tQuatre,tDeux));
    const xb0=i=>150+i*S*1.35, xc0=j=>150+8*S*1.35+S*.5+j*S*1.25;
    const xb1=i=>(i<4?70:600)+(i%4)*S*1.35, xc1=j=>(j<2?70:600)+4*S*1.35+S*.5+(j%2)*S*1.25;
    for(let i=0;i<8;i++) barreDixE(c,xb0(i)+(xb1(i)-xb0(i))*ub,Y,S,1,T>=tMoitie1&&T<t40+.6?.5:0);
    for(let j=0;j<4;j++) cubeUniteE(c,xc0(j)+(xc1(j)-xc0(j))*uc,Y,S,1,T>=tMoitie2&&T<tDeux+.6?.6:0);
    if(ub>.5){ c.strokeStyle=CRAIE.blanc; c.setLineDash([16,12]); c.lineWidth=5; c.beginPath(); c.moveTo(528,250); c.lineTo(528,660); c.stroke(); c.setLineDash([]); }
    if(T>=t42) for(const x of [235,765]) ecrire(c,'42',x,680,80*zoom(T,t42,.4),CRAIE.ok);
  }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* moitié de 70 = ? : 7 barres */
      formE(c,T,528,100,['moitié','de','70','=','?'],[tMoitieC,tDeC,t70,t70,t70],96,[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune]);
      if(T>=t70) costumeE(c,330,650,46,7,0,{zb:i=>zoom(T,t70+i*.07,.4)});
      tab.maj(); return; }
    if(T<q){
      c.fillStyle='#69db7c'; c.fillRect(0,560,1056,160); c.fillStyle='#8a5a2b'; c.fillRect(0,640,1056,80);
      if(T>=t84) sachetE(c,528,300,zoom(T,t84,.4));
      if(T>=tAmi){ potE(c,170,640,200); potE(c,886,640,200); enfantE(c,120,560,.85,{k:4,T}); }
      if(T>=tMoitie0){ const u=entreE(T,tMoitie0,tMoitie0+.6); c.strokeStyle=CRAIE.jaune; c.fillStyle=CRAIE.jaune; c.lineWidth=9; c.lineCap='round';
        for(const sx of [-1,1]){ const x1=528+sx*(150+170*u); c.beginPath(); c.moveTo(528+sx*150,420); c.lineTo(x1,470); c.stroke(); }
        if(u>=1) for(const x of [235,821]) ecrire(c,'?',x,410,90,CRAIE.jaune); }
    } else if(T<r){
      formE(c,T,528,95,['moitié','de','84','=','?'],[q,q,q,q,q],92,[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune]);
      costumeE(c,150,Y,S,8,4,{zb:i=>zoom(T,q+.2+i*.06,.4),zu:j=>zoom(T,q+.8+j*.06,.4)});
    } else {
      partage(c,T);
      if(T>=tMoitie1){ bandeauE(c,528,72,760,104,entreE(T,tMoitie1-.2,tMoitie1+.1));
        formE(c,T,528,72,['moitié','de','80','=','40'],[tMoitie1,tDe1,t80,t40,t40],74,[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune]); }
      if(T>=tMoitie2) formE(c,T,528,180,['moitié','de','4','=','2'],[tMoitie2,tDe2,tQuatre,tDeux,tDeux],74,[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune]);
    }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Combien de graines chacun ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('moitié de 84 = 42',[tMoitie1,tDe1,t80,t42,t42]);

  poserMiniature(outils,q-.3,'moitié<br>de 84 ?',ardoiseMini([['84 graines','#ffd43b'],['moitié ?']]));
  return { clips,FIN,titre:'Les graines à planter',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['42',tq('A'),tq('quarante-deux')],['44',tq('B'),tq('quarante-quatre')],['82',tq('C'),tq('quatre-vingt-deux')]],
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
      else if(T<com){ T>=t42?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
