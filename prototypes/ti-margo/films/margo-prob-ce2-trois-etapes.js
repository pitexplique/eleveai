/* ============================================================
   Série Ti Margo, problèmes CE2 — SHORT 05 : « Les cookies de la vente » (micro ce2_probleme_trois_etapes), 29/11/2026.
   Voix (validée) : manim/voix/margo-prob-ce2-trois-etapes-short.json.
   3 plaques de 10 cookies ; j'en vends 12 ; ma sœur en apporte 5. Bonne réponse C (23) : 3 × 10 = 30, 30 − 12 = 18, 18 + 5 = 23.
   Commentaire : 2 boîtes de 6 œufs, j'en casse 3, j'en achète 10 : combien ? Ceinture blanche.
   ============================================================ */

/* Une pastille arrondie à la taille du texte (fond sombre, bord coloré) */
function pastilleDe5(c,txt,x,y,h=100,{z=1,coul=CRAIE.jaune}={}){ if(z<=0) return; const k=Math.min(1.15,z); c.save(); c.translate(x,y); c.scale(k,k);
  c.font=`800 ${h*.68}px "Segoe UI"`; const w=c.measureText(txt).width+h*.55; c.fillStyle='rgba(33,37,41,.8)'; c.strokeStyle=coul; c.lineWidth=5;
  c.beginPath(); c.roundRect(-w/2,-h/2,w,h,h/2); c.fill(); c.stroke(); ecrire(c,txt,0,h*.04,h*.68,coul); c.restore(); }
/* Un œuf (centre x, y ; demi-largeur r) ; casse = fêlé et terne */
function oeufDe5(c,x,y,r,{z=1,casse=0}={}){ if(z<=0) return; const k=Math.min(1.15,z); c.save(); c.translate(x,y); c.scale(k,k);
  c.globalAlpha=casse?.35:1; c.fillStyle='#fff4e6'; c.strokeStyle='#c9a27a'; c.lineWidth=3; c.beginPath(); c.ellipse(0,0,r,r*1.28,0,0,7); c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.8)'; c.beginPath(); c.ellipse(-r*.35,-r*.45,r*.22,r*.32,-.4,0,7); c.fill();
  if(casse){ c.globalAlpha=1; c.strokeStyle='#862e1c'; c.lineWidth=4; c.beginPath(); c.moveTo(-r,-r*.1); c.lineTo(-r*.4,r*.2); c.lineTo(0,-r*.2); c.lineTo(r*.4,r*.2); c.lineTo(r,-r*.1); c.stroke(); }
  c.globalAlpha=1; c.restore(); }
/* Une boîte à œufs ouverte vue de dessus (cols × rangs alvéoles, pas) : le carton */
function boiteOeufsDe5(c,x,y,cols,rangs,pas,{z=1}={}){ if(z<=0) return; const k=Math.min(1.15,z), W=cols*pas+20, H=rangs*pas+20; c.save(); c.translate(x,y); c.scale(k,k);
  c.fillStyle='#ced4da'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(-W/2,-H/2,W,H,14); c.fill(); c.stroke();
  c.fillStyle='#adb5bd'; for(let j=0;j<rangs;j++) for(let i=0;i<cols;i++){ c.beginPath(); c.arc(-W/2+10+pas*(i+.5),-H/2+10+pas*(j+.5),pas*.4,0,7); c.fill(); }
  c.restore(); }

FILMS['trois-etapes']=function(outils){
  const DUR={'00-accroche':9.58,'01-question':11.95,'01b-reponse':13.035,'02-commentaire':11.83,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;}'; document.head.append(css);

  const m0=w=>mot('00-accroche',w);
  const tPour=m0('Pour'), tTrois0=m0('trois'), tDix0=m0('dix'), tVends=m0('vends'), tDouze0=m0('douze'), tSoeur=m0('sœur'), tCinq0=m0('cinq');
  const mq=w=>mot('01-question',w), tQCombien=mq('Combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tC=mr('C'), tTrois=mr('Trois'), tFois=mr('fois'), tDix=mr('dix'), tTrente=mr('trente'), tMoins=mr('Moins'), tDouze=mr('douze'), t18=mr('dix-huit'),
    tPlus=mr('Plus'), tCinq=mr('cinq'), t23=mr('vingt-trois'), tA=mr('A');
  const mc=w=>mot('02-commentaire',w), tDeuxC=mc('deux'), tSixC=mc('six'), tTroisC=mc('trois'), tDixC=mc('dix'), tCombienC=mc('Combien'), tDis=mc('Dis-le');
  const finTitre=tPour-.08;

  /* 3 plaques de 10 cookies (5 × 2) ; 12 vendus : toute la 1re plaque et 2 de la 2e ; ma sœur en apporte 5 */
  const PX=[180,528,876], PY=430;
  const COOK=[]; PX.forEach((x,p)=>{ for(let j=0;j<2;j++) for(let i=0;i<5;i++) COOK.push([x-128+i*64,PY-38+j*76,p]); });
  const VENDUS=k=>k<12;
  function vente(c,T){
    c.fillStyle='#fff3bf'; c.fillRect(0,0,1056,720); nappeE(c,528,560,1056,320);
    if(T<r){ c.fillStyle='#e64980'; c.beginPath(); c.roundRect(386,190,284,70,14); c.fill(); ecrire(c,'VENTE',528,227,48,'#fff'); }
    PX.forEach((x,p)=>{ if(T>=tTrois0+p*.2) plaqueE(c,x,PY,344,190); });
    COOK.forEach(([x,y,p],k)=>{ const t=tDix0+k*.03; if(T<t) return; let al=1, dy=0;
      if(VENDUS(k)&&T>=tVends){ const u=entreE(T,tVends+k*.05,tVends+k*.05+.6); al=1-u*.8; dy=-30*u; }
      c.globalAlpha=al; cookieE(c,x,y+dy,30,{z:T>=q?1:zoom(T,t,.4),lueur:T>=r&&T>=t18&&T<tPlus&&!VENDUS(k)?.7:0}); c.globalAlpha=1;
      if(VENDUS(k)&&T>=tVends) croixE(c,x,y,48,entreE(T,tVends+k*.05,tVends+k*.05+.4)); });
    /* ma sœur arrive avec une assiette de 5 cookies */
    if(T>=tSoeur-.3){ const u=entreE(T,tSoeur-.3,tSoeur+.8); enfantE(c,1180-200*u,715,.75,{k:1,T});
      c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.ellipse(700,640,250,40,0,0,7); c.fill(); c.stroke();
      for(let i=0;i<5;i++){ const t=tCinq0+i*.08; if(T>=t) cookieE(c,540+i*80,630,28,{z:T>=q?1:zoom(T,t,.4),lueur:T>=r&&T>=tCinq&&T<tA?.7:0}); } }
  }
  /* commentaire : 2 boîtes de 6, 3 cassés ; une boîte de 10 achetée */
  function oeufs(c,T){
    const B=[[200,300],[560,300]], P=110;
    B.forEach(([x,y],b)=>{ const t=tDeuxC+b*.2; if(T<t) return; boiteOeufsDe5(c,x,y,3,2,P,{z:zoom(T,t,.4)});
      for(let j=0;j<2;j++) for(let i=0;i<3;i++){ const k=b*6+j*3+i, te=tSixC+k*.05; if(T<te) continue;
        oeufDe5(c,x-P+i*P,y-P/2+j*P,36,{z:zoom(T,te,.4),casse:b===1&&j===1&&T>=tTroisC+i*.15?1:0}); } });
    if(T>=tDixC){ const u=entreE(T,tDixC,tDixC+.7), x=528+700*(1-u); boiteOeufsDe5(c,x,560,5,2,P);
      for(let j=0;j<2;j++) for(let i=0;i<5;i++) oeufDe5(c,x-2*P+i*P,560-P/2+j*P,36); }
    if(T>=tDeuxC) pastilleDe5(c,'2 × 6',210,110,100,{z:zoom(T,tDeuxC,.5)});
    if(T>=tTroisC) pastilleDe5(c,'−3',560,110,100,{z:zoom(T,tTroisC,.5),coul:'#ff8787'});
    if(T>=tDixC) pastilleDe5(c,'+10',860,110,100,{z:zoom(T,tDixC,.5),coul:CRAIE.ok});
    if(T>=tCombienC) ecrire(c,'?',900,320,150*zoom(T,tCombienC,.5),CRAIE.jaune);
  }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ oeufs(c,T); tab.maj(); return; }
    vente(c,T);
    if(T<r){
      if(T>=tTrois0) pastilleDe5(c,'3 plaques',160,80,80,{z:zoom(T,tTrois0,.5)});
      if(T>=tDix0) pastilleDe5(c,'10 cookies',500,80,80,{z:zoom(T,tDix0,.5)});
      if(T>=tDouze0) pastilleDe5(c,'−12',765,80,80,{z:zoom(T,tDouze0,.5),coul:'#ff8787'});
      if(T>=tCinq0) pastilleDe5(c,'+5',935,80,80,{z:zoom(T,tCinq0,.5),coul:CRAIE.ok});
      if(T>=q&&T>=tQCombien) ecrire(c,'?',100,620,150*zoom(T,tQCombien,.5),'#e67700');
    } else {
      const L=[[75,['3','×','10','=','30'],[tTrois,tFois,tDix,tTrente,tTrente],[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune]],
               [182,['30','−','12','=','18'],[tMoins,tMoins,tDouze,t18,t18],[CRAIE.jaune,CRAIE.blanc,'#ff8787',CRAIE.blanc,CRAIE.jaune]],
               [289,['18','+','5','=','23'],[tPlus,tPlus,tCinq,t23,t23],[CRAIE.jaune,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.ok]]];
      L.forEach(([y,tk,ts,co])=>{ if(T<ts[0]) return; bandeauE(c,528,y,640,100,entreE(T,ts[0]-.2,ts[0]+.1)); formuleE(c,T,528,y,tk,ts,74,co); });
      if(T>=tA){ c.strokeStyle=CRAIE.jaune; c.lineWidth=7; c.beginPath(); c.roundRect(204,128,648,108,54); c.stroke(); }
    }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Combien de cookies ai-je maintenant ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const reps=[phraseE('3 × 10 = 30',[tTrois,tFois,tDix,tTrente,tTrente]),phraseE('30 − 12 = 18',[tMoins,tMoins,tDouze,t18,t18]),phraseE('18 + 5 = 23',[tPlus,tPlus,tCinq,t23,t23])];

  poserMiniature(outils,q-.3,'Trois<br>étapes',ardoiseMini([['3 × 10 cookies','#ffd43b'],['− 12'],['+ 5']]));
  return { clips,FIN,titre:'Les cookies de la vente',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['18',tq('A'),tq('dix-huit')],['47',tq('B'),tq('quarante-sept')],['23',tq('C'),tq('vingt-trois')]],
      tete:[[r+.1,'Réponse '],[tC,'C !']],reponse:reps,suite:[] },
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
      else if(T<com){ T>=t23?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
