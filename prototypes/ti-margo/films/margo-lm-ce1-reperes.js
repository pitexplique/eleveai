/* ============================================================
   Série Ti Margo, longueurs + masses CE1 — SHORT 06 : « La porte de ma chambre » (micro ce1_longueur_references), 02/12/2026.
   Voix (validée le 02/12) : manim/voix/margo-lm-ce1-reperes-short.json.
   Je suis devant la porte de ma chambre. À peu près combien mesure-t-elle de haut ? A 2 m (bonne réponse), B 20 m, C 2 cm.
   Réponse : papa passe dessous de justesse, « à peu près 2 m ».
   Commentaire : une main d'enfant en grand, « ? ». Ceinture blanche.
   ⚠ « À peu près » : ce « À » compte pour un « A » ; le choix A est le 2e « A » de la question.
   ============================================================ */

const NBlm6=' ';
/* La chambre : mur bleu clair, parquet, un lit, une étagère */
function chambreLm6E(c){ c.fillStyle='#e7f5ff'; c.fillRect(0,0,1056,720); c.fillStyle='#d0ebff'; for(let x=0;x<1056;x+=70) c.fillRect(x,0,35,650);
  c.fillStyle='#c08550'; c.fillRect(0,650,1056,70); c.fillStyle='#8a5a2b'; c.fillRect(0,650,1056,10);
  c.fillStyle='#8a5a2b'; c.fillRect(760,470,270,30); c.fillRect(760,470,22,180); c.fillRect(1008,420,22,230);
  c.fillStyle='#ff8787'; c.beginPath(); c.roundRect(782,500,226,90,14); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.roundRect(900,440,100,60,20); c.fill();
  c.fillStyle='#8a5a2b'; c.fillRect(40,200,200,14); c.fillStyle='#4dabf7'; c.fillRect(60,150,30,50); c.fillStyle='#ffd43b'; c.fillRect(96,160,26,40); c.fillStyle='#69db7c'; c.fillRect(128,140,34,60); }
/* La porte de la chambre : (x0, y0) le haut gauche, w × h, son cadre */
function porteLm6E(c,x0,y0,w,h,{lueur=0}={}){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x0-36,y0-36,w+72,h+50,24); c.fill(); }
  c.fillStyle='#f8f9fa'; c.fillRect(x0-22,y0-22,w+44,h+22);
  c.fillStyle='#ffe8cc'; c.strokeStyle='#d9a066'; c.lineWidth=5; c.fillRect(x0,y0,w,h); c.strokeRect(x0,y0,w,h);
  c.strokeStyle='rgba(217,160,102,.8)'; c.lineWidth=4; c.strokeRect(x0+w*.13,y0+h*.06,w*.74,h*.38); c.strokeRect(x0+w*.13,y0+h*.52,w*.74,h*.42);
  c.fillStyle='#868e96'; c.beginPath(); c.roundRect(x0+w*.78,y0+h*.48,34,14,6); c.fill(); }
/* Papa : (x, yBas), H = sa hauteur en px (de la semelle au haut de la tête) */
function papaLm6E(c,x,yBas,H,T=0){ const s=H/560; c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#8d5524';
  c.fillStyle='#343a40'; c.fillRect(-34,-250,30,236); c.fillRect(4,-250,30,236);
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-44,-20,42,20,7); c.roundRect(2,-20,42,20,7); c.fill();
  c.strokeStyle='#2b8a3e'; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(-46,-420); c.lineTo(-62,-280); c.moveTo(46,-420); c.lineTo(62,-280); c.stroke(); c.lineCap='butt';
  c.fillStyle=PEAU; c.beginPath(); c.arc(-62,-272,15,0,7); c.arc(62,-272,15,0,7); c.fill();
  c.fillStyle='#2f9e44'; c.beginPath(); c.roundRect(-52,-445,104,205,22); c.fill();
  c.fillStyle=PEAU; c.fillRect(-14,-468,28,30); c.beginPath(); c.arc(0,-505,50,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(0,-515,52,Math.PI*1.05,Math.PI*1.95); c.fill();
  for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*16,-505,5,7,0,0,7); c.fill(); }
  c.strokeStyle='#212529'; c.lineWidth=5; c.beginPath(); c.arc(0,-488,16,.2,Math.PI-.2); c.stroke(); c.restore(); }
/* Une main d'enfant ouverte, en grand : (x, y) = le centre de la paume, s */
function mainLm6E(c,x,y,s=1,{z=1}={}){ if(z<=0) return; c.save(); c.translate(x,y); c.scale(s*Math.min(1.12,z),s*Math.min(1.12,z)); c.fillStyle='#f1c27d'; c.strokeStyle='#a0522d'; c.lineWidth=4;
  c.beginPath(); c.roundRect(-60,70,120,160,30); c.fill(); c.stroke();
  for(const [dx,h,a] of [[-72,140,-.1],[-24,170,-.03],[24,170,.03],[72,140,.1]]){ c.save(); c.translate(dx,-70); c.rotate(a); c.beginPath(); c.roundRect(-22,-h,44,h+34,22); c.fill(); c.stroke(); c.restore(); }
  c.save(); c.translate(-110,30); c.rotate(-.9); c.beginPath(); c.roundRect(-22,-110,44,130,22); c.fill(); c.stroke(); c.restore();
  c.beginPath(); c.ellipse(0,0,112,105,0,0,7); c.fill(); c.stroke(); c.restore(); }
/* Une flèche double, de (x1, y1) à (x2, y2) */
function flecheDoubleLm6E(c,x1,y1,x2,y2,u=1,coul='#e8590c'){ if(u<=0) return; const k=Math.min(1,u), mx=(x1+x2)/2, my=(y1+y2)/2;
  const ax=mx+(x1-mx)*k, ay=my+(y1-my)*k, bx=mx+(x2-mx)*k, by=my+(y2-my)*k, a=Math.atan2(by-ay,bx-ax);
  c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=7; c.beginPath(); c.moveTo(ax,ay); c.lineTo(bx,by); c.stroke();
  for(const [px,py,s] of [[ax,ay,-1],[bx,by,1]]){ c.save(); c.translate(px,py); c.rotate(a+(s<0?Math.PI:0)); c.beginPath(); c.moveTo(4,0); c.lineTo(-26,-16); c.lineTo(-26,16); c.closePath(); c.fill(); c.restore(); } }

FILMS['reperes']=function(outils){
  const DUR={'00-accroche':6.85,'01-question':13.44,'01b-reponse':7.68,'02-commentaire':7.905,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tJe0=m0('Je'), tPorte0=m0('porte'), tHaute0=m0('haute');
  const mq=(w,n=1)=>mot('01-question',w,n), tHaut=mq('haut');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tA=mr('A'), tPorteR=mr('porte'), tM=mr('mètres'), tPapa=mr('Papa'), tJustesse=mr('justesse');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tLargeur=mc('largeur'), tMain=mc('main'), tCombien=mc('combien'), tDis=mc('Dis-le');
  const finTitre=tJe0-.08;
  const zz=(T,t)=>T>=t?zoom(T,t,.4):0;
  const PX=330, PY=60, PW=300, PH=590;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* ma main : à peu près combien ? */
      c.fillStyle='#fff4e6'; c.fillRect(0,0,1056,720);
      mainLm6E(c,470,400,1.25,{z:zz(T,com)});
      if(T>=tLargeur) flecheDoubleLm6E(c,325,400,615,400,entreE(T,tLargeur,tLargeur+.5));
      if(T>=tCombien){ bandeauE(c,860,200,200,170,1); ecrire(c,'?',860,206,130*zz(T,tCombien),'#ffa94d'); }
      tab.maj(); return; }

    chambreLm6E(c);
    if(T>=finTitre){ porteLm6E(c,PX,PY,PW,PH,{lueur:T>=r&&T>=tPorteR?1:0});
      if(T>=tHaute0&&T<q){ flecheDoubleLm6E(c,PX-50,PY,PX-50,PY+PH,entreE(T,tHaute0,tHaute0+.5)); { c.font='800 50px "Segoe UI"'; const hw=(c.measureText('haute !').width+40)/2; etiquetteME(c,'haute !',PX-72-hw,PY+PH/2,50,{z:zz(T,tHaute0),coul:'#e8590c'}); } }   /* 2e relecture : à gauche de la flèche, plus sur la porte */
      if(T>=q&&T<r&&T>=tHaut){ flecheDoubleLm6E(c,PX-50,PY,PX-50,PY+PH,entreE(T,tHaut,tHaut+.5)); rondNombreE(c,'?',PX-150,PY+PH/2,56,{z:zz(T,tHaut),coul:'#e8590c'}); }
      if(T>=r){ flecheDoubleLm6E(c,PX-50,PY,PX-50,PY+PH,1);
        if(T>=tPapa){ const u=douxE(entreE(T,tPapa,tJustesse+.6)); papaLm6E(c,PX+PW/2+(1-u)*260,PY+PH,PH-14,T); }
        /* 4e relecture : pastilles décalées à droite, hors du chambranle et de son halo (x 666), sans toucher le bord droit */
        if(T>=tM){ c.fillStyle='rgba(33,37,41,.86)'; c.beginPath(); c.roundRect(688,40,336,170,30); c.fill();
          ecrire(c,'à peu près',856,90,50,CRAIE.blanc); ecrire(c,`2${NBlm6}m`,856,160,82*zz(T,tM),CRAIE.ok); }
        if(T>=tJustesse) etiquetteME(c,'de justesse !',856,290,47,{z:zz(T,tJustesse),fond:'#fff4e6',coul:'#2b8a3e'}); }
    }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('À peu près combien'),qd(`mesure-t-elle de haut${NBlm6}?`)];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBlm6}!`)];
  /* « de justesse ! » paraît d'un bloc : jamais « de » seul au bout d'une ligne */
  const ensembleLm6=L=>{ const t=L[3][L[3].length-1]; L[3]=L[3].map(()=>t); L[0]=t; return L; };
  const rd=dit('01b-reponse'); rd(`Réponse A${NBlm6}!`);
  const rep1=[rd("Une porte, c'est"),rd('à peu près'),rd('deux mètres.'),rd('Papa passe dessous'),ensembleLm6(rd(`de justesse${NBlm6}!`))];

  poserMiniature(outils,tHaute0+.6,'Combien mesure<br>la porte ?',ardoiseMini([[`2${NBlm6}m ?`,'#ffd43b'],[`20${NBlm6}m ?`,'#ffd43b']]));
  return { clips,FIN,titre:'La porte de ma chambre',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      /* ⚠ « À peu près » : A = le 2e « A » */
      choix:[[`2${NBlm6}m`,tq('A',2),tq('mètres')],[`20${NBlm6}m`,tq('B'),tq('mètres',2)],[`2${NBlm6}cm`,tq('C'),tq('centimètres')]],
      tete:[[r+.1,'Réponse '],[tA,'A !']],reponse:rep1,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      /* 3e relecture : 30 px d'air avant la case A, sur la carte de question ET de réponse */
      { const Qr=(this.questions||[this.question]).find(x=>T>=A[x.qc]&&T<x.finR), e=document.getElementById('cq'); if(e&&e.style){ if(Qr) e.style.setProperty('margin-bottom','30px','important'); else e.style.removeProperty('margin-bottom'); } }
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansF});
      if(T>=finTitre&&T<f) tiMargoCoteE();

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q) g.montre();
      else if(T<r) g.reflechit();
      else if(T<com){ T>=tJustesse?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
