/* ============================================================
   Série Ti Margo, longueurs + masses CE1 — SHORT 02 : « La gomme sur la règle » (micro ce1_longueur_mesurer_cm_m), 02/12/2026.
   Voix (validée le 02/12) : manim/voix/margo-lm-ce1-mesurer-short.json.
   Ma gomme est posée du 1 au 4 (pas sur le 0 !). Combien mesure-t-elle ? A 4 cm, B 5 cm, C 3 cm (bonne réponse).
   Réponse : les centimètres de 1 à 4 s'éclairent un à un au mot (un, deux, trois) : « 3 cm ».
   Commentaire : mon crayon posé du 0 au 12, « ? ». Ceinture blanche.
   ============================================================ */

const NBlm2=' ';
/* Le bureau : mur clair, plateau de bois */
function bureauLm2E(c){ c.fillStyle='#e7f5ff'; c.fillRect(0,0,1056,720); c.fillStyle='#d0ebff'; for(let x=0;x<1056;x+=88) c.fillRect(x,0,44,250);
  c.fillStyle='#c08550'; c.fillRect(0,250,1056,470); c.fillStyle='#8a5a2b'; c.fillRect(0,250,1056,14);
  c.strokeStyle='rgba(138,90,43,.35)'; c.lineWidth=3; for(const y of [380,520,660]){ c.beginPath(); c.moveTo(0,y); c.bezierCurveTo(300,y-14,700,y+14,1056,y-4); c.stroke(); } }
/* Une gomme posée de xa à xb, son bas en yBas (h = sa hauteur) : moitié rose, moitié bleue, l'étui de carton */
function gommeLm2E(c,xa,xb,yBas,h=86,{lueur=0}={}){ const w=xb-xa, y=yBas-h;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.roundRect(xa-14,y-14,w+28,h+28,22); c.fill(); }
  c.fillStyle='rgba(0,0,0,.18)'; c.beginPath(); c.roundRect(xa+6,y+8,w,h,14); c.fill();
  c.fillStyle='#ffa8a8'; c.beginPath(); c.roundRect(xa,y,w,h,14); c.fill();
  c.fillStyle='#74c0fc'; c.beginPath(); c.roundRect(xa+w*.5,y,w*.5,h,[0,14,14,0]); c.fill();
  c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.rect(xa+w*.22,y-6,w*.5,h+12); c.fill(); c.stroke();
  c.fillStyle='#1971c2'; c.font=`800 ${Math.round(h*.32)}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText('GOMME',xa+w*.47,y+h/2+2);
  c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.roundRect(xa,y,w,h,14); c.stroke(); }
/* Un crayon couché de xa (le bout gommé) à xb (la mine), son milieu en y */
function crayonCoucheLm2E(c,xa,xb,y,h=52,{lueur=0}={}){ const L=xb-xa, pt=h*1.4;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.roundRect(xa-14,y-h/2-14,L+28,h+28,h/2+14); c.fill(); }
  c.fillStyle='#fcc419'; c.fillRect(xa+30,y-h/2,L-30-pt,h); c.fillStyle='#ffe066'; c.fillRect(xa+30,y-h/2,L-30-pt,h*.3); c.fillStyle='#f59f00'; c.fillRect(xa+30,y+h*.2,L-30-pt,h*.3);
  c.fillStyle='#ced4da'; c.fillRect(xa+8,y-h/2,26,h); c.fillStyle='#f783ac'; c.beginPath(); c.roundRect(xa,y-h/2,14,h,[10,0,0,10]); c.fill();
  c.fillStyle='#ffe8cc'; c.beginPath(); c.moveTo(xb-pt,y-h/2); c.lineTo(xb,y); c.lineTo(xb-pt,y+h/2); c.closePath(); c.fill();
  c.fillStyle='#343a40'; c.beginPath(); c.moveTo(xb-pt*.33,y-h*.17); c.lineTo(xb,y); c.lineTo(xb-pt*.33,y+h*.17); c.closePath(); c.fill(); }

/* La règle du crayon, sur toute la largeur, à GRANDS nombres (0,72 du cm), marge courte avant le 0 (0,45 du cm) */
function regleLm2E(c,x0,yH,p,{n=12,z=1,lueurs={}}={}){ if(z<=0) return; const h=p*1.6, m=p*.45, k=Math.min(1,z), cx=x0+n*p/2, cy=yH+h/2;
  c.save(); c.translate(cx,cy); c.scale(k,k); c.translate(-cx,-cy);
  c.fillStyle='rgba(0,0,0,.28)'; c.beginPath(); c.roundRect(x0-m+7,yH+9,n*p+2*m,h,12); c.fill();
  c.fillStyle='#ffe8a3'; c.strokeStyle='#b08900'; c.lineWidth=4; c.beginPath(); c.roundRect(x0-m,yH,n*p+2*m,h,12); c.fill(); c.stroke();
  c.strokeStyle='#343a40'; for(let i=0;i<=n*2;i++){ const x=x0+i*p/2; c.lineWidth=i%2?2.5:4; c.beginPath(); c.moveTo(x,yH); c.lineTo(x,yH+(i%2?p*.26:p*.44)); c.stroke(); }
  for(let i=0;i<=n;i++){ const x=x0+i*p, y=yH+p*1.08, l=Math.min(1,lueurs[i]||0);
    if(l>0){ c.fillStyle=`rgba(255,212,59,${.95*l})`; c.beginPath(); c.arc(x,y,p*.5,0,7); c.fill(); }
    c.fillStyle=l>.5?'#c92a2a':'#212529'; c.font=`800 ${Math.round(p*.7)}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(String(i),x,y+2); }
  c.restore(); }

FILMS['mesurer']=function(outils){
  const DUR={'00-accroche':7.39,'01-question':13.825,'01b-reponse':7.805,'02-commentaire':9.32,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tJe0=m0('Je'), tGomme0=m0('gomme'), tOups0=m0('Oups'), tUn0=m0('un'), tZero0=m0('zéro');
  const mq=(w,n=1)=>mot('01-question',w,n), tCombien=mq('Combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tC=mr('C'), tUnR=mr('un'), tQuatreR=mr('quatre'), tUn2=mr('un',2), tDeux=mr('deux'), tTrois=mr('trois'), tCm=mr('centimètres');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tCrayonC=mc('crayon'), tZeroC=mc('zéro'), tDouzeC=mc('douze'), tCombienC=mc('Combien'), tDis=mc('Dis-le');
  const finTitre=tJe0-.08;
  const zz=(T,t)=>T>=t?zoom(T,t,.4):0;
  const lu=(T,t,t1=1e9)=>T>=t&&T<t1?Math.min(1,(T-t)/.3):0;
  const X0=150, P=130, YH=440;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* mon crayon, du 0 au 12 */
      bureauLm2E(c); const p=78, x0=60, yh=400;
      regleLm2E(c,x0,yh,p,{n:12,z:zz(T,com),lueurs:{0:lu(T,tZeroC),12:lu(T,tDouzeC)}});
      if(T>=tCrayonC){ crayonCoucheLm2E(c,x0,x0+12*p,yh-50,80); repereME(c,x0,yh-70,yh,entreE(T,tZeroC,tZeroC+.4)); repereME(c,x0+12*p,yh-70,yh,entreE(T,tDouzeC,tDouzeC+.4)); }
      if(T>=tCombienC){ bandeauE(c,528,140,240,140,1); ecrire(c,'?',528,144,110*zz(T,tCombienC),'#ffa94d'); }
      tab.maj(); return; }

    bureauLm2E(c);
    if(T>=finTitre){
      const cases=T>=r?[[1,2,entreE(T,tUn2,tUn2+.3)],[2,3,entreE(T,tDeux,tDeux+.3)],[3,4,entreE(T,tTrois,tTrois+.3)]]:[];
      regleME(c,X0,YH,P,{n:6,z:zz(T,finTitre),cases,
        lueurs:T<q?{1:lu(T,tUn0),0:lu(T,tZero0)}:(T>=r?{1:lu(T,tUnR),4:lu(T,tQuatreR)}:{})});
      gommeLm2E(c,X0+P,X0+4*P,YH-6,110,{lueur:T>=r&&T>=tCm?1:0});
      repereME(c,X0+P,YH-150,YH,1,'#e8590c'); repereME(c,X0+4*P,YH-150,YH,1,'#e8590c');
      if(T>=r) [[tUn2,'1'],[tDeux,'2'],[tTrois,'3']].forEach(([t,s],i)=>{ if(T>=t) rondNombreE(c,s,X0+(1.5+i)*P,YH-210,44,{z:zz(T,t),coul:CRAIE.jaune}); });
      if(T<q&&T>=tZero0){ /* le 0 : là où il fallait poser */
        c.strokeStyle='#e03131'; c.lineWidth=8; c.beginPath(); c.moveTo(X0,YH-20); c.lineTo(X0,YH-190); c.stroke();
        c.fillStyle='#e03131'; c.beginPath(); c.moveTo(X0-20,YH-24); c.lineTo(X0+20,YH-24); c.lineTo(X0,YH+2); c.fill();
        etiquetteME(c,'0',X0,YH-230,56,{z:zz(T,tZero0),coul:'#c92a2a'}); }
      if(T>=tOups0&&T<q) etiquetteME(c,'Oups !',760,130,64,{z:zz(T,tOups0),coul:'#e8590c'});
      if(T>=q&&T<r&&T>=tCombien) rondNombreE(c,'?',900,130,64,{z:zz(T,tCombien),coul:'#e8590c'});
      if(T>=r&&T>=tCm){ bandeauE(c,700,120,320,130,1); ecrire(c,`3${NBlm2}cm`,700,124,96*zz(T,tCm),CRAIE.ok); }
    } else if(T>=tGomme0) gommeLm2E(c,X0+P,X0+4*P,YH-6,110);
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Combien mesure'),qd(`ma gomme${NBlm2}?`)];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBlm2}!`)];
  const rd=dit('01b-reponse'); rd(`Réponse C${NBlm2}!`);
  const rep1=[rd('De un à quatre,'),rd(`je compte${NBlm2}:`),rd('un, deux, trois.'),rd(`Trois centimètres${NBlm2}!`)];

  poserMiniature(outils,tZero0+.8,'Combien mesure<br>ma gomme ?',ardoiseMini([[`3${NBlm2}cm ?`,'#ffd43b'],[`4${NBlm2}cm ?`,'#ffd43b']]));
  return { clips,FIN,titre:'La gomme sur la règle',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[[`4${NBlm2}cm`,tq('A'),tq('centimètres')],[`5${NBlm2}cm`,tq('B'),tq('centimètres',2)],[`3${NBlm2}cm`,tq('C'),tq('centimètres',3)]],
      tete:[[r+.1,'Réponse '],[tC,'C !']],reponse:rep1,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      /* 2e et 3e relectures : 30 px d'air avant la case A, sur la carte de question ET de réponse */
      { const Qr=(this.questions||[this.question]).find(x=>T>=A[x.qc]&&T<x.finR), e=document.getElementById('cq'); if(e&&e.style){ if(Qr) e.style.setProperty('margin-bottom','30px','important'); else e.style.removeProperty('margin-bottom'); } }
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansF});
      if(T>=finTitre&&T<f) tiMargoCoteE();

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q) g.montre();
      else if(T<r) g.reflechit();
      else if(T<com){ T>=tCm?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
