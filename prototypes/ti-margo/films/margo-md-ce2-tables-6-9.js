/* ============================================================
   Série Ti Margo, multiplication, division et calcul multiplicatif CE2 (lot 2 de la fin du CE2) — SHORT 15 : « Les pieuvres » (micro ce2_tables_6_7_8_9), 10/12/2026.
   Voix (« go » du 10/12) : manim/voix/margo-md-ce2-tables-6-9-short.json.
   Sous la mer, des pieuvres de 8 bras. Six pieuvres : combien de bras ? A 42, B 14, C 48 → C.
   Réponse : 5 × 8 = 40 (cinq pieuvres s'éclairent) ; une pieuvre de plus : 40 + 8 = 48 ; 6 × 8 = 48 ; 14, c'était 6 + 8 (barré d'un trait). Commentaire : 7 × 9 = ?
   Dessins propres à l'épisode (suffixe Md15). Ceinture blanche.
   ============================================================ */

/* Une pieuvre : (x, y) le centre de la tête, r le rayon de la tête ; 8 bras bien séparés ; T fait onduler ; lueur */
function pieuvreMd15E(c,x,y,r,{z=1,T=0,lueur=0,coul='#e64980'}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,y); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.ellipse(0,r*.7,r*2.3,r*2,0,0,7); c.fill(); }
  c.strokeStyle=coul; c.lineCap='round';
  for(let i=0;i<8;i++){ const a=Math.PI*(.06+.88*i/7), ox=Math.cos(a)*r*.8, oy=r*.55, L=r*1.9, ph=T*3+i;
    const ex=Math.cos(a)*L*1.05, ey=oy+Math.sin(a)*L*.75;
    c.lineWidth=r*.22; c.beginPath(); c.moveTo(ox*.6,oy); c.quadraticCurveTo((ox+ex)/2+Math.sin(ph)*r*.25,(oy+ey)/2+r*.2,ex,ey); c.stroke();
    c.fillStyle=coul; c.beginPath(); c.arc(ex,ey,r*.13,0,7); c.fill(); }
  c.fillStyle=coul; c.beginPath(); c.ellipse(0,0,r,r*1.05,0,0,7); c.fill();
  c.fillStyle='rgba(255,255,255,.25)'; c.beginPath(); c.ellipse(-r*.35,-r*.4,r*.25,r*.18,-.5,0,7); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.arc(-r*.35,r*.15,r*.24,0,7); c.arc(r*.35,r*.15,r*.24,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-r*.32,r*.18,r*.12,0,7); c.arc(r*.38,r*.18,r*.12,0,7); c.fill();
  c.restore(); }
/* Le fond de la mer : eau, rayons, rochers, algues, bulles */
function merMd15E(c,T=0){ const g=c.createLinearGradient(0,0,0,720); g.addColorStop(0,'#3bc9db'); g.addColorStop(1,'#1864ab'); c.fillStyle=g; c.fillRect(-60,-60,1180,840);
  c.fillStyle='rgba(255,255,255,.08)'; for(let k=0;k<4;k++){ c.beginPath(); c.moveTo(150+k*260,-60); c.lineTo(230+k*260,-60); c.lineTo(120+k*260,720); c.lineTo(60+k*260,720); c.closePath(); c.fill(); }
  c.fillStyle='#e9c46a'; c.beginPath(); c.moveTo(-60,690); c.quadraticCurveTo(528,650,1120,690); c.lineTo(1120,780); c.lineTo(-60,780); c.closePath(); c.fill();
  c.fillStyle='#495057'; for(const [a,b,rx,ry] of [[40,680,90,60],[1010,680,90,58]]){ c.beginPath(); c.ellipse(a,b,rx,ry,0,Math.PI,2*Math.PI); c.fill(); }
  c.strokeStyle='#2b8a3e'; c.lineWidth=12; c.lineCap='round'; for(const x0 of [60,1000]){ for(let j=0;j<3;j++){ c.beginPath(); c.moveTo(x0+j*22-22,650); c.quadraticCurveTo(x0+j*22-22+Math.sin(T*1.5+j)*24,560,x0+j*22-22,470+j*20); c.stroke(); } }
  c.strokeStyle='rgba(255,255,255,.7)'; c.lineWidth=3; for(let k=0;k<6;k++){ const yy=700-((T*60+k*130)%720); c.beginPath(); c.arc(80+k*180,yy,8+k%3*3,0,7); c.stroke(); } }
/* Un trait rouge horizontal qui barre un nombre sans le cacher : (x, y) le centre, w la largeur, u (0 → 1) */
function barreMd15E(c,x,y,w,u=1){ if(u<=0) return; c.strokeStyle=CRAIE.faux; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(x-w/2,y); c.lineTo(x-w/2+w*Math.min(1,u),y); c.stroke(); }

FILMS['tables-6-9']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':7.115,'01-question':13.735,'01b-reponse':9.995,'02-commentaire':5.57,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tJe0=m0('Je'), tMasque0=m0('masque'), tPieuvres0=m0('pieuvres'), tChacune0=m0('Chacune'), tHuit0=m0('huit');
  const mq=(w,k=1)=>mot('01-question',w,k), tSixQ=mq('Six'), tPieuvresQ=mq('pieuvres'), tCombienQ=mq('combien');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tC=mr('C'), tCinqR=mr('Cinq'), tFoisR=mr('fois'), tHuitR=mr('huit'), t40R=mr('quarante'), tPlusR=mr('plus'), tHuitR2=mr('huit',2), t48R=mr('quarante-huit'), tBrasR=mr('bras'),
    t14=mr('Quatorze'), tSixR=mr('six'), tPlusR2=mr('plus',2), tHuitR3=mr('huit',3);
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tSeptC=mc('sept'), tFoisC=mc('fois'), tNeufC=mc('neuf'), tReponds=mc('Réponds');
  const finTitre=tJe0-.08;

  /* les 6 pieuvres : 3 en haut, 3 en bas */
  const PV=[[180,225],[528,225],[876,225],[180,425],[528,425],[876,425]], RP=62;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : 7 × 9 = ? */
      c.fillStyle='#1f3b2c'; c.fillRect(-200,-200,1456,1120);
      pieuvreMd15E(c,150,520,52,{T}); pieuvreMd15E(c,906,520,52,{T,coul:'#7950f2'});
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,528,110,62,{z:zoom(T,tToiC,.45),coul:'#e67700'});
      formuleE(c,T,528,330,['7','×','9','=','?'],[tSeptC,tFoisC,tNeufC,tNeufC+.3,tNeufC+.3],130,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune]);
      tab.maj(); return; }

    merMd15E(c,T);
    if(T<q){ /* l'accroche : sous la mer, des pieuvres de 8 bras */
      [[300,330,'#e64980'],[760,400,'#7950f2']].forEach(([x,y,coul],k)=>{ const t=tPieuvres0+k*.25; if(T>=t) pieuvreMd15E(c,x,y,85,{z:zoom(T,t,.4),T,coul,lueur:T>=tChacune0&&k===0?1:0}); });
      if(T>=tMasque0&&T<tPieuvres0) etiquetteME(c,'masque et tuba',528,110,58,{z:zoom(T,tMasque0,.45),coul:'#1864ab'});
      if(T>=tHuit0) etiquetteME(c,'8 bras',300,110,64,{z:zoom(T,tHuit0,.45),coul:'#c2255c'});
      tab.maj(); return; }

    const enR=T>=r;
    PV.forEach(([x,y],k)=>{ const t=enR?0:tSixQ+k*.12; if(T<t) return;
      const lu=enR?(k<5&&T>=tCinqR&&T<tPlusR?.8:(k===5&&T>=tPlusR&&T<t14?.9:0)):0;
      pieuvreMd15E(c,x,y,RP,{z:enR?1:zoom(T,t,.4),T,lueur:lu,coul:k%2?'#7950f2':'#e64980'}); });
    if(!enR){
      if(T>=tSixQ){ bandeauE(c,528,85,640,120,entreE(T,tSixQ-.2,tSixQ+.1)); ecrire(c,'6 pieuvres',528,85,80*Math.min(1.04,zoom(T,tSixQ,.4)),CRAIE.blanc); }
      if(T>=tCombienQ) etiquetteME(c,`combien de bras${NBSP}?`,528,630,56,{z:zoom(T,tCombienQ,.45),coul:'#c2255c',lueur:1});
    } else {
      bandeauE(c,528,85,640,120,1);
      if(T<tCinqR) ecrire(c,'6 pieuvres',528,85,80,CRAIE.blanc);
      else if(T<tBrasR) formuleE(c,T,528,85,['5','×','8','=','40'],[tCinqR,tFoisR,tHuitR,t40R,t40R],96,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,'#74c0fc']);
      else formuleE(c,T,528,85,['6','×','8','=','48'],[tBrasR,tBrasR,tBrasR,tBrasR,tBrasR],96,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
      if(T>=tPlusR){ c.fillStyle='rgba(33,37,41,.85)'; c.beginPath(); c.roundRect(238,577,580,96,24); c.fill();
        if(T<t14) formuleE(c,T,528,625,['40','+','8','=','48'],[tPlusR,tPlusR,tHuitR2,t48R,t48R],80,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
        else { formuleE(c,T,528,625,['14','=','6','+','8'],[t14,tSixR,tSixR,tPlusR2,tHuitR3],76,[CRAIE.faux,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune,CRAIE.blanc]);
          barreMd15E(c,375,625,96,entreE(T,tHuitR3+.2,tHuitR3+.7)); } }
    }
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[phraseE(`6 pieuvres${NBSP}:`,[tSixQ,tPieuvresQ]),(qd.saute(2),qd('combien de bras')),qd(`en tout${NBSP}?`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rep=[phraseE(`40 + 8 = 48${NBSP}bras`,[tPlusR,tPlusR,tHuitR2,t48R,tBrasR])];

  poserMiniature(outils,q-.3,'Combien<br>de bras&nbsp;?',ardoiseMini([['6 pieuvres','#ffd43b'],['× 8 bras'],['= ?']]));
  return { clips,FIN,titre:'Les pieuvres',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['42',tq('A'),tq('quarante-deux')],['14',tq('B'),tq('quatorze')],['48',tq('C'),tq('quarante-huit')]],
      tete:[[r+.1,'Réponse '],[tC,'C !']],reponse:rep,suite:[] },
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
      else if(T<com){ T>=t48R&&T<t14?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
