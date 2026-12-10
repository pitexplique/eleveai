/* ============================================================
   Série Ti Margo, multiplication, division et calcul multiplicatif CE2 (lot 2 de la fin du CE2) — SHORT 14 : « Les étoiles de mer » (micro ce2_tables_2_3_4_5_10), 10/12/2026.
   Voix (« go » du 10/12) : manim/voix/margo-md-ce2-tables-2-10-short.json.
   Une flaque à marée basse, des étoiles de mer de 5 bras. Sept étoiles : combien de bras ? A 35, B 12, C 30 → A.
   Réponse : 5, 10, 15, 20, 25, 30, 35 au mot sur chaque étoile ; 7 × 5 = 35 ; 12, c'était 7 + 5 (barré d'un trait). Commentaire : 9 × 5 = ?
   Dessins propres à l'épisode (suffixe Md14). Ceinture blanche.
   ============================================================ */

/* Une étoile de mer : (x, y) le centre, r le rayon d'un bras ; rot en radians ; lueur (0 → 1) */
function etoileMerMd14E(c,x,y,r,{z=1,rot=0,lueur=0,coul='#ff922b'}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,y); c.scale(k,k); c.rotate(rot);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.arc(0,0,r*1.25,0,7); c.fill(); }
  const pts=[]; for(let i=0;i<10;i++){ const a=-Math.PI/2+i*Math.PI/5, rr=i%2?r*.42:r; pts.push([Math.cos(a)*rr,Math.sin(a)*rr]); }
  c.fillStyle=coul; c.strokeStyle='#d9480f'; c.lineWidth=Math.max(3,r*.06); c.lineJoin='round';
  c.beginPath(); pts.forEach(([a,b],i)=>{ const [pa,pb]=pts[(i+9)%10]; if(i===0) c.moveTo(a,b); else c.quadraticCurveTo((pa+a)/2*1.05,(pb+b)/2*1.05,a,b); });
  c.quadraticCurveTo((pts[9][0]+pts[0][0])/2*1.05,(pts[9][1]+pts[0][1])/2*1.05,pts[0][0],pts[0][1]); c.fill(); c.stroke();
  c.fillStyle='#ffd8a8'; for(let i=0;i<5;i++){ const a=-Math.PI/2+i*2*Math.PI/5; for(const d of [.35,.6]){ c.beginPath(); c.arc(Math.cos(a)*r*d,Math.sin(a)*r*d,r*.06,0,7); c.fill(); } }
  c.restore(); }
/* La plage à marée basse : sable, mer au fond, la flaque entre les rochers, le seau ; flaque (0 → 1) fait paraître la flaque */
function plageMd14E(c,T=0,{flaque=1}={}){ c.fillStyle='#74c0fc'; c.fillRect(-60,-60,1180,200);
  c.fillStyle='#1c7ed6'; c.fillRect(-60,110,1180,70); c.strokeStyle='rgba(255,255,255,.7)'; c.lineWidth=4;
  for(let k=0;k<9;k++){ const x=k*130+((T*30)%130)-60; c.beginPath(); c.moveTo(x,140); c.quadraticCurveTo(x+30,128,x+60,140); c.stroke(); }
  c.fillStyle='#f3d9a4'; c.fillRect(-60,175,1180,620);
  c.fillStyle='rgba(194,150,90,.35)'; for(let k=0;k<50;k++){ c.beginPath(); c.arc((k*173)%1056,200+(k*89)%500,4,0,7); c.fill(); }
  if(flaque<=0) return; c.save(); c.globalAlpha=Math.min(1,flaque);
  c.fillStyle='#868e96'; for(const [a,b,rx,ry] of [[40,240,70,44],[1010,260,70,46],[30,640,80,50],[1020,650,80,48]]){ c.beginPath(); c.ellipse(a,b,rx,ry,0,0,7); c.fill(); }
  c.fillStyle='#4dabf7'; c.beginPath(); c.ellipse(528,450,500,250,0,0,7); c.fill();
  c.strokeStyle='rgba(255,255,255,.45)'; c.lineWidth=5; c.beginPath(); c.ellipse(528,450,500,250,0,0,7); c.stroke();
  c.strokeStyle='rgba(255,255,255,.35)'; c.lineWidth=3; for(const [a,b] of [[260,330],[800,560],[500,610]]){ c.beginPath(); c.moveTo(a-40,b); c.quadraticCurveTo(a,b-10,a+40,b); c.stroke(); }
  c.restore(); }
/* Le seau de Ti Margo : (x, yBas), h */
function seauMd14E(c,x,yBas,h){ const w=h*.9; c.fillStyle='#fab005'; c.beginPath(); c.moveTo(x-w/2,yBas-h); c.lineTo(x+w/2,yBas-h); c.lineTo(x+w*.38,yBas); c.lineTo(x-w*.38,yBas); c.closePath(); c.fill();
  c.fillStyle='#e67700'; c.fillRect(x-w/2,yBas-h,w,h*.14); c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.arc(x,yBas-h,w*.5,Math.PI,2*Math.PI); c.stroke(); }
/* Un trait rouge horizontal qui barre un nombre sans le cacher : (x, y) le centre, w la largeur, u (0 → 1) */
function barreMd14E(c,x,y,w,u=1){ if(u<=0) return; c.strokeStyle=CRAIE.faux; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(x-w/2,y); c.lineTo(x-w/2+w*Math.min(1,u),y); c.stroke(); }

FILMS['tables-2-10']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':7.315,'01-question':13.48,'01b-reponse':13.845,'02-commentaire':5.545,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tDans0=m0('Dans'), tFlaque0=m0('flaque'), tEtoiles0=m0('étoiles'), tChacune0=m0('Chacune'), tCinq0=m0('cinq'), tBras0=m0('bras');
  const mq=(w,k=1)=>mot('01-question',w,k), tSeptQ=mq('Sept'), tEtoilesQ=mq('étoiles'), tDeQ=mq('de'), tMerQ=mq('mer'), tCombienQ=mq('combien');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tA=mr('A'), tN=[mr('Cinq'),mr('dix'),mr('quinze'),mr('vingt'),mr('vingt-cinq'),mr('trente'),mr('trente-cinq')],
    tSeptR=mr('Sept'), tFoisR=mr('fois'), tCinqR=mr('cinq',2), t35R=mr('trente-cinq',2), tBrasR=mr('bras'), tDouze=mr('Douze'), tSeptR2=mr('sept',2), tPlusR=mr('plus'), tCinqR2=mr('cinq',3);
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tNeufC=mc('neuf'), tFoisC=mc('fois'), tCinqC=mc('cinq'), tReponds=mc('Réponds');
  const finTitre=tDans0-.08;

  /* les 7 étoiles : 4 en haut, 3 en bas, GRANDES, chacune un peu tournée */
  const ET=[[175,290],[405,268],[651,290],[881,268],[290,478],[528,496],[766,478]], RE=88;
  const NB=['5','10','15','20','25','30','35'];

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : 9 × 5 = ? */
      c.fillStyle='#1f3b2c'; c.fillRect(-200,-200,1456,1120);
      etoileMerMd14E(c,140,600,80,{rot:.2}); etoileMerMd14E(c,916,600,80,{rot:-.3});
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,528,110,62,{z:zoom(T,tToiC,.45),coul:'#e67700'});
      formuleE(c,T,528,360,['9','×','5','=','?'],[tNeufC,tFoisC,tCinqC,tCinqC+.3,tCinqC+.3],130,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune]);
      tab.maj(); return; }

    plageMd14E(c,T,{flaque:T<q?entreE(T,tFlaque0-.3,tFlaque0+.3):1});
    if(T<q){ /* l'accroche : la flaque, des étoiles de mer, « 5 bras » */
      seauMd14E(c,960,700,110);
      [[300,420,-.2],[700,470,.25],[500,560,.05]].forEach(([x,y,rot],k)=>{ const t=tEtoiles0+k*.2; if(T>=t) etoileMerMd14E(c,x,y,110,{z:zoom(T,t,.4),rot,lueur:T>=tChacune0&&k===0?1:0}); });
      if(T>=tCinq0) etiquetteME(c,'5 bras',300,250,64,{z:zoom(T,tCinq0,.45),coul:'#e8590c'});
      tab.maj(); return; }

    const enR=T>=r;
    ET.forEach(([x,y],k)=>{ const t=enR?0:tSeptQ+k*.12; if(T<t) return;
      const lu=enR&&T>=tN[k]&&T<tSeptR?.8:0;
      etoileMerMd14E(c,x,y,RE,{z:enR?1:zoom(T,t,.4),rot:(k%3-1)*.18,lueur:lu});
      if(enR&&T>=tN[k]) rondNombreE(c,NB[k],x,y,44,{z:zoom(T,tN[k],.5),coul:k===6?CRAIE.ok:CRAIE.jaune}); });
    /* le bandeau du haut */
    if(!enR){
      if(T>=tSeptQ){ bandeauE(c,528,85,760,120,entreE(T,tSeptQ-.2,tSeptQ+.1)); ecrire(c,'7 étoiles de mer',528,85,76*Math.min(1.04,zoom(T,tSeptQ,.4)),CRAIE.blanc); }
      if(T>=tCombienQ) etiquetteME(c,`combien de bras${NBSP}?`,528,640,56,{z:zoom(T,tCombienQ,.45),coul:'#c2255c',lueur:1});
    } else {
      bandeauE(c,528,85,640,120,1);
      if(T<tSeptR) ecrire(c,'7 étoiles de mer',528,85,76,CRAIE.blanc);
      else formuleE(c,T,528,85,['7','×','5','=','35'],[tSeptR,tFoisR,tCinqR,t35R,t35R],96,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
      if(T>=tBrasR&&T<tDouze) etiquetteME(c,'35 bras',528,640,58,{z:zoom(T,tBrasR,.45),coul:'#2b8a3e',lueur:1});
      if(T>=tDouze){ c.fillStyle='rgba(33,37,41,.85)'; c.beginPath(); c.roundRect(268,595,520,96,24); c.fill();
        formuleE(c,T,528,643,['12','=','7','+','5'],[tDouze,tSeptR2,tSeptR2,tPlusR,tCinqR2],72,[CRAIE.faux,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune,CRAIE.blanc]);
        barreMd14E(c,383,643,92,entreE(T,tCinqR2+.2,tCinqR2+.7)); }
    }
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[phraseE(`7 étoiles de mer${NBSP}:`,[tSeptQ,tEtoilesQ,tDeQ,tMerQ]),(qd.saute(4),qd('combien de bras')),qd(`en tout${NBSP}?`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rep=[phraseE(`7 × 5 = 35${NBSP}bras`,[tSeptR,tFoisR,tCinqR,t35R,tBrasR])];

  poserMiniature(outils,q-.3,'Combien<br>de bras&nbsp;?',ardoiseMini([['7 étoiles','#ffd43b'],['× 5 bras'],['= ?']]));
  return { clips,FIN,titre:'Les étoiles de mer',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['35',tq('A'),tq('trente-cinq')],['12',tq('B'),tq('douze')],['30',tq('C'),tq('trente')]],
      tete:[[r+.1,'Réponse '],[tA,'A !']],reponse:rep,suite:[] },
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
      else if(T<com){ T>=t35R&&T<tDouze?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
