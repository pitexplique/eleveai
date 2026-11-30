/* ============================================================
   Série Ti Margo, problèmes CE1 — SHORT 03 : « Les autocollants de mon frère » (micro ce1_probleme_comparaison), 29/11/2026.
   Voix (validée) : manim/voix/margo-prob-ce1-comparaison-short.json.
   J'ai 32 autocollants (étoiles, rangées de 10) ; mon petit frère en a 10 de moins. Bonne réponse B (22) : 32 − 10 = 22.
   Les 22 étoiles du frère s'alignent sous les miennes ; ma 3e rangée, les 10 « de moins », s'éclaire.
   Commentaire : une girafe mange 20 feuilles, un éléphant 30 ; combien de plus pour l'éléphant ? Ceinture blanche.
   ============================================================ */

function margoTeteOp3E(c,x,y,r){ c.fillStyle='#82c91e'; c.strokeStyle='#2b8a3e'; c.lineWidth=3; c.beginPath(); c.ellipse(x,y,r*1.15,r,0,0,7); c.fill(); c.stroke();
  for(const sx of [-1,1]){ c.fillStyle='#fff'; c.beginPath(); c.arc(x+sx*r*.5,y-r*.55,r*.42,0,7); c.fill(); c.stroke(); c.fillStyle='#1864ab'; c.beginPath(); c.arc(x+sx*r*.5,y-r*.5,r*.2,0,7); c.fill(); }
  c.strokeStyle='#5c3d0a'; c.lineWidth=3; c.beginPath(); c.arc(x,y+r*.15,r*.5,.2*Math.PI,.8*Math.PI); c.stroke(); }
/* Le petit frère : une tête de margouillat plus petite, avec une casquette */
function frereTeteOp3E(c,x,y,r){ margoTeteOp3E(c,x,y,r); c.fillStyle='#e03131'; c.beginPath(); c.arc(x,y-r*.75,r*.85,Math.PI,0); c.fill(); c.fillRect(x,y-r*.8,r*1.3,r*.22); }
/* Une étoile autocollante (centre, rayon) */
function etoileOp3E(c,x,y,r,coul,{z=1,lueur=0}={}){ if(z<=0) return; r*=Math.min(1.15,z);
  if(lueur>0){ c.fillStyle=`rgba(255,146,43,${.5*lueur})`; c.beginPath(); c.arc(x,y,r*1.35,0,7); c.fill(); }
  c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=2.5; c.beginPath();
  for(let k=0;k<10;k++){ const a=-Math.PI/2+k*Math.PI/5, rr=k%2?r*.45:r; c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr); } c.closePath(); c.fill(); c.stroke(); }
/* Un cahier ouvert (x0, y0, w, h) */
function cahierOp3E(c,x0,y0,w,h,coul){ c.fillStyle=coul; c.beginPath(); c.roundRect(x0-10,y0-10,w+20,h+20,16); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.roundRect(x0,y0,w,h,10); c.fill();
  c.strokeStyle='rgba(116,192,252,.45)'; c.lineWidth=2; for(let y=y0+24;y<y0+h;y+=24){ c.beginPath(); c.moveTo(x0+8,y); c.lineTo(x0+w-8,y); c.stroke(); }
  c.strokeStyle='rgba(255,135,135,.6)'; c.beginPath(); c.moveTo(x0+40,y0); c.lineTo(x0+40,y0+h); c.stroke(); }
/* Une tête de girafe et une tête d'éléphant (centre, taille) */
function girafeOp3E(c,x,y,s){ c.save(); c.translate(x,y); c.scale(s,s);
  c.fillStyle='#fcc419'; c.strokeStyle='#e67700'; c.lineWidth=3; c.fillRect(-14,0,28,60); c.beginPath(); c.ellipse(0,-10,30,40,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#a0522d'; for(const [u,v] of [[-12,-20],[10,-2],[-6,12],[12,24],[-8,40]]){ c.beginPath(); c.arc(u,v,5,0,7); c.fill(); }
  c.strokeStyle='#a0522d'; c.lineWidth=5; c.beginPath(); c.moveTo(-10,-46); c.lineTo(-14,-64); c.moveTo(10,-46); c.lineTo(14,-64); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-11,-18,4,0,7); c.arc(11,-18,4,0,7); c.fill(); c.restore(); }
function elephantOp3E(c,x,y,s){ c.save(); c.translate(x,y); c.scale(s,s);
  c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=3;
  for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*36,-6,26,34,0,0,7); c.fill(); c.stroke(); }
  c.beginPath(); c.arc(0,-8,32,0,7); c.fill(); c.stroke();
  c.lineWidth=16; c.strokeStyle='#adb5bd'; c.beginPath(); c.moveTo(0,10); c.quadraticCurveTo(4,44,18,50); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-12,-14,4,0,7); c.arc(12,-14,4,0,7); c.fill(); c.restore(); }
/* Une feuille verte (centre, demi-longueur) */
function feuilleOp3E(c,x,y,L,{z=1,lueur=0}={}){ if(z<=0) return; L*=Math.min(1.15,z);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.arc(x,y,L*1.2,0,7); c.fill(); }
  c.fillStyle='#51cf66'; c.strokeStyle='#2b8a3e'; c.lineWidth=2.5; c.beginPath(); c.moveTo(x-L,y+L*.3); c.quadraticCurveTo(x-L*.1,y-L*.9,x+L,y-L*.3); c.quadraticCurveTo(x+L*.1,y+L*.9,x-L,y+L*.3); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(x-L*.9,y+L*.25); c.lineTo(x+L*.9,y-L*.25); c.stroke(); }

FILMS['comparaison']=function(outils){
  const DUR={'00-accroche':7.08,'01-question':12.565,'01b-reponse':7.37,'02-commentaire':12.53,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;}'; document.head.append(css);

  const m0=w=>mot('00-accroche',w);
  const tJai=m0("J'ai"), tTrenteD0=m0('trente-deux'), tFrere0=m0('frère'), tDix0=m0('dix'), tMoins0=m0('moins');
  const mq=w=>mot('01-question',w), tQCombien=mq('Combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tB=mr('B'), tMoinsR=mr('moins'), tMoinsR2=mr('moins',2), tTrenteD=mr('Trente-deux'), tMoins=mr('moins',3), tDix=mr('dix'), tVingtD=mr('vingt-deux');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tGirafe=mc('girafe'), tVingtC=mc('vingt'), tElephant=mc('éléphant'), tTrenteC=mc('trente'), tCombienC=mc('Combien'), tDis=mc('Dis-le');
  const finTitre=tJai-.08;

  const X0=190, PAS=88, RE=30, YM=[72,142,212,282], YF=[452,522,592];
  const COUL=['#fcc419','#ff8787','#74c0fc','#b197fc','#69db7c'];
  const pos=(k,Y)=>[X0+(k%10)*PAS,Y[Math.floor(k/10)]];
  const posC=(k,Y)=>[212+(k%10)*86,Y[Math.floor(k/10)]];

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* la girafe : 20 feuilles ; l'éléphant : 30 feuilles ; « ? » sur les feuilles en plus */
      c.fillStyle='#1e3a2c'; c.fillRect(0,0,1056,720);
      if(T>=tGirafe){ girafeOp3E(c,80,105,1.5); }
      for(let k=0;k<20;k++){ const t=tVingtC+k*.04; if(T>=t){ const [x,y]=posC(k,[80,170]); feuilleOp3E(c,x,y,39,{z:zoom(T,t,.35)}); } }
      if(T>=tVingtC) rondNombreE(c,'20',80,250,38,{z:zoom(T,tVingtC,.5)});
      if(T>=tElephant){ elephantOp3E(c,92,425,1.2); }
      for(let k=0;k<30;k++){ const t=tTrenteC+k*.04; if(T>=t){ const [x,y]=posC(k,[380,470,560]); feuilleOp3E(c,x,y,39,{z:zoom(T,t,.35),lueur:k>=20&&T>=tCombienC?.8:0}); } }
      if(T>=tTrenteC) rondNombreE(c,'30',80,565,38,{z:zoom(T,tTrenteC,.5)});
      if(T>=tCombienC){ ecrire(c,'de plus ?',212+4.5*86,650,64*zoom(T,tCombienC,.4),CRAIE.jaune); }
      tab.maj(); return; }

    c.fillStyle='#e7f5ff'; c.fillRect(0,0,1056,720);
    cahierOp3E(c,145,28,895,300,'#2b8a3e');
    if(T>=tFrere0-.3) cahierOp3E(c,145,408,895,228,'#1971c2');
    margoTeteOp3E(c,70,90,34);
    if(T>=tTrenteD0) rondNombreE(c,'32',70,215,46,{z:zoom(T,tTrenteD0,.5)});
    for(let k=0;k<32;k++){ const t=tTrenteD0+k*.035; if(T<t) continue; const [x,y]=pos(k,YM);
      etoileOp3E(c,x,y,RE,COUL[k%5],{z:T>=q?1:zoom(T,t,.35),lueur:T>=r&&k>=22&&T>=tDix?.85:0}); }
    if(T>=tFrere0-.3){ frereTeteOp3E(c,70,460,28); }
    if(T>=tMoins0&&!(T>=r&&T>=tVingtD)) rondNombreE(c,'?',70,575,44,{z:zoom(T,tMoins0,.5),coul:'#e67700'});
    if(T>=tMoins0) ecrire(c,'10 de moins',600,370,56*zoom(T,tMoins0,.4),'#e8590c');
    if(T>=r&&T>=tDix){ c.strokeStyle='#e8590c'; c.lineWidth=6; c.beginPath(); c.roundRect(X0-44,YM[2]-40,9*PAS+88,80,26); c.stroke(); }
    if(T<r){ if(T>=q&&T>=tQCombien) ecrire(c,'?',600,525,150*zoom(T,tQCombien,.5),'#e67700'); }
    else {
      for(let k=0;k<22;k++){ const t=tMoinsR+.3+k*.05; if(T<t) continue; const [x,y]=pos(k,YF); etoileOp3E(c,x,y,RE,COUL[(k+2)%5],{z:zoom(T,t,.35)}); }
      if(T>=tVingtD) rondNombreE(c,'22',70,575,44,{z:zoom(T,tVingtD,.5),coul:CRAIE.ok});
      if(T>=tTrenteD){ bandeauE(c,650,592,560,84,entreE(T,tTrenteD-.2,tTrenteD+.1));
        formuleE(c,T,650,592,['32','−','10','=','22'],[tTrenteD,tMoins,tDix,tVingtD,tVingtD],70,[CRAIE.blanc,CRAIE.blanc,'#ffa94d',CRAIE.blanc,CRAIE.ok]); }
      if(T>=tMoinsR&&T<tTrenteD) ecrire(c,"de moins → j'enlève",600,690,46*zoom(T,tMoinsR,.4),'#e8590c'); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd("Combien d'autocollants a mon frère ?")];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('32 − 10 = 22',[tTrenteD,tMoins,tDix,tVingtD,tVingtD]);

  poserMiniature(outils,q-.3,'Qui en a<br>le plus ?',ardoiseMini([['32 autocollants','#ffd43b'],['10 de moins'],['mon frère ?']]));
  return { clips,FIN,titre:'Les autocollants de mon frère',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['42',tq('A',2),tq('quarante-deux')],['22',tq('B'),tq('vingt-deux')],['10',tq('C'),tq('dix')]],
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
      else if(T<com){ T>=tVingtD?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
