/* ============================================================
   Série Ti Margo, problèmes CE2 — SHORT 09 : « Le chat de deux cents kilos » (micro ce2_probleme_verifier), 29/11/2026.
   Voix (validée) : manim/voix/margo-prob-ce2-verifier-short.json.
   Mon copain dit : mon chat pèse 200 kg ! Bonne réponse C (4 kg) : 200 kg = une vache, 40 kg = un grand chien, un chat ≈ 4 kg.
   Commentaire : 60 − 29 ; un copain trouve 89 : c'est possible ? Ceinture blanche.
   ============================================================ */

/* Une pastille arrondie à la taille du texte (fond sombre, bord coloré) */
function pastilleDe9(c,txt,x,y,h=100,{z=1,coul=CRAIE.jaune}={}){ if(z<=0) return; const k=Math.min(1.15,z); c.save(); c.translate(x,y); c.scale(k,k);
  c.font=`800 ${h*.68}px "Segoe UI"`; const w=c.measureText(txt).width+h*.55; c.fillStyle='rgba(33,37,41,.8)'; c.strokeStyle=coul; c.lineWidth=5;
  c.beginPath(); c.roundRect(-w/2,-h/2,w,h,h/2); c.fill(); c.stroke(); ecrire(c,txt,0,h*.04,h*.68,coul); c.restore(); }
/* Une vache (x, yBas ; s) */
function vacheDe9(c,x,yBas,s=1,{z=1}={}){ if(z<=0) return; const k=Math.min(1.12,z)*s; c.save(); c.translate(x,yBas); c.scale(k,k);
  c.fillStyle='#f8f9fa'; c.strokeStyle='#343a40'; c.lineWidth=4; for(const u of [-70,-40,40,70]){ c.beginPath(); c.rect(u-9,-80,18,80); c.fill(); c.stroke(); }
  c.beginPath(); c.roundRect(-100,-170,200,100,40); c.fill(); c.stroke();
  c.fillStyle='#343a40'; c.beginPath(); c.ellipse(-40,-130,30,22,.3,0,7); c.ellipse(40,-150,22,16,0,0,7); c.fill();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.ellipse(120,-160,40,48,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#ffc9c9'; c.beginPath(); c.ellipse(128,-128,30,20,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(112,-172,6,0,7); c.arc(138,-172,6,0,7); c.fill();
  c.fillStyle='#e9c46a'; c.beginPath(); c.moveTo(92,-200); c.lineTo(80,-226); c.lineTo(102,-206); c.moveTo(148,-200); c.lineTo(160,-226); c.lineTo(138,-206); c.fill();
  c.fillStyle='#ffc9c9'; c.beginPath(); c.ellipse(0,-66,26,12,0,0,7); c.fill(); c.restore(); }
/* Un grand chien (x, yBas ; s) */
function chienDe9(c,x,yBas,s=1,{z=1}={}){ if(z<=0) return; const k=Math.min(1.12,z)*s; c.save(); c.translate(x,yBas); c.scale(k,k);
  c.fillStyle='#a0522d'; for(const u of [-56,-34,34,56]) c.fillRect(u-8,-80,16,80);
  c.beginPath(); c.roundRect(-80,-140,160,70,30); c.fill();
  c.strokeStyle='#a0522d'; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(-76,-120); c.quadraticCurveTo(-120,-150,-110,-180); c.stroke(); c.lineCap='butt';
  c.beginPath(); c.ellipse(90,-170,38,34,0,0,7); c.fill(); c.beginPath(); c.ellipse(126,-158,26,16,0,0,7); c.fill();
  c.fillStyle='#5c2d0a'; c.beginPath(); c.ellipse(66,-170,14,30,.3,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(98,-180,5,0,7); c.arc(150,-160,7,0,7); c.fill();
  c.fillStyle='#e03131'; c.fillRect(56,-148,30,10); c.restore(); }

FILMS['verifier']=function(outils){
  const DUR={'00-accroche':4.945,'01-question':12.96,'01b-reponse':10.67,'02-commentaire':11.32,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:56px;}'; document.head.append(css);

  const m0=w=>mot('00-accroche',w);
  const tMon=m0('Mon'), tCopain=m0('copain'), tChat0=m0('chat'), tDeux0=m0('deux'), tKilos0=m0('kilos');
  const mq=w=>mot('01-question',w), tQCombien=mq('Combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tC=mr('C'), t200=mr('Deux'), tVache=mr('vache'), t40=mr('Quarante'), tChien=mr('chien'), tChat=mr('chat'), t4=mr('quatre'), tKilosF=mr('kilos',3);
  const mc=w=>mot('02-commentaire',w), t60=mc('soixante'), tMoins=mc('moins'), t29=mc('vingt-neuf'), tTrouve=mc('trouve'), t89=mc('quatre-vingt-neuf'), tPossible=mc('possible'), tDis=mc('Dis-le');
  const finTitre=tMon-.08;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* 60 − 29 ; un copain trouve 89 */
      if(T>=t60) formuleE(c,T,528,150,['60','−','29'],[t60,tMoins,t29],130,[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc]);
      if(T>=tTrouve) enfantE(c,260,700,1.5,{k:3,T});
      if(T>=t89) bulleE(c,640,380,320,160,330,450,'89',110,zoom(T,t89,.4));
      if(T>=tPossible) ecrire(c,'C’est possible ?',690,600,72*zoom(T,tPossible,.4),CRAIE.jaune);
      tab.maj(); return; }
    if(T<r){ /* mon copain et son chat sur la balance */
      c.fillStyle='#fff4e6'; c.fillRect(0,0,1056,720); c.fillStyle='#d9a066'; c.fillRect(0,600,1056,120);
      balanceE(c,330,640,1.3,{ecran:'?'});
      if(T>=tChat0) chatE(c,330,640-190,1.25,{T,z:zoom(T,tChat0,.4)});
      enfantE(c,800,660,1.7,{k:2,T,bras:T>=tCopain&&T<tCopain+1.2?1:0});
      if(T>=tDeux0) bulleE(c,640,150,420,150,760,300,'200 kg !',88,zoom(T,tDeux0,.4));
      if(T>=q&&T>=tQCombien) ecrire(c,'?',150,180,150*zoom(T,tQCombien,.5),'#e67700');
    } else {
      const COL=[[180,t200,tVache,'200 kg'],[528,t40,tChien,'40 kg'],[876,tChat,t4,'4 kg']];
      COL.forEach(([x,t,tx,txt],i)=>{ if(T<t) return; const z=zoom(T,t,.4);
        if(i===0) vacheDe9(c,x-20,420,1.05,{z}); else if(i===1) chienDe9(c,x-20,420,1.15,{z}); else chatE(c,x,420,1.2,{T,z,lueur:T>=t4?.8:0});
        pastilleDe9(c,txt,x,510,90,{z:i===2?zoom(T,t4,.5):z,coul:i===2?CRAIE.ok:CRAIE.blanc});
        if(i<2&&T>=tx+.3) croixE(c,x,300,230,entreE(T,tx+.3,tx+.8)); });
      if(T>=t4) ecrire(c,'✓',876,640,110*zoom(T,t4,.4),CRAIE.ok);
    }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Combien peut peser un chat ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('environ 4 kg',[mr('environ'),t4,tKilosF]);

  poserMiniature(outils,q-.3,'C’est<br>possible ?',ardoiseMini([['un chat :','#ffd43b'],['200 kg ?'],['?']]));
  return { clips,FIN,titre:'Le chat de deux cents kilos',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['200 kg',tq('A'),tq('kilos')],['40 kg',tq('B'),tq('kilos',2)],['4 kg',tq('C'),tq('kilos',3)]],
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
      else if(T<com){ T>=t4?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
