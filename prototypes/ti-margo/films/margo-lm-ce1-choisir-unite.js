/* ============================================================
   Série Ti Margo, longueurs + masses CE1 — SHORT 03 : « Le panneau de la randonnée » (micro ce1_longueur_choisir_unite), 02/12/2026.
   Voix (validée le 02/12) : manim/voix/margo-lm-ce1-choisir-unite-short.json.
   Je pars en randonnée avec papa ; le panneau dit « 4 »… mais quatre quoi ? Le sentier jusqu'au sommet : A 4 cm, B 4 km (bonne réponse), C 4 m.
   Réponse : le panneau complet « 4 km », le sentier serpente jusqu'en haut.
   Commentaire : le petit caillou sorti de ma chaussure, « 1 ? » : cm, m ou km ? Ceinture blanche.
   ============================================================ */

const NBlm3=' ';
/* La montagne : ciel, sommets, herbe ; le sentier serpente du bas à gauche jusqu'au sommet (u 0 → 1 : il s'éclaire) */
const SENTIER_LM3=[[560,720],[700,640],[520,560],[700,470],[560,390],[690,300],[600,230],[720,150]];
function montagneLm3E(c,{lueur=0}={}){ c.fillStyle='#d0ebff'; c.fillRect(0,0,1056,720);
  c.fillStyle='#adb5bd'; c.beginPath(); c.moveTo(250,720); c.lineTo(720,110); c.lineTo(1056,520); c.lineTo(1056,720); c.closePath(); c.fill();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.moveTo(720,110); c.lineTo(660,190); c.lineTo(700,180); c.lineTo(730,200); c.lineTo(780,185); c.closePath(); c.fill();
  c.fillStyle='#ced4da'; c.beginPath(); c.moveTo(-20,720); c.lineTo(160,330); c.lineTo(420,720); c.closePath(); c.fill();
  c.fillStyle='#8ce99a'; c.beginPath(); c.moveTo(0,720); c.lineTo(0,600); c.quadraticCurveTo(400,500,1056,640); c.lineTo(1056,720); c.closePath(); c.fill();
  c.fillStyle='#2f9e44'; for(const [x,y,h] of [[880,610,90],[960,630,70],[60,640,80]]){ c.beginPath(); c.moveTo(x,y-h); c.lineTo(x-h*.4,y); c.lineTo(x+h*.4,y); c.closePath(); c.fill(); }
  if(lueur>0){ c.strokeStyle=`rgba(255,212,59,${.8*lueur})`; c.lineWidth=34; c.lineJoin='round'; c.lineCap='round'; c.beginPath(); SENTIER_LM3.forEach(([x,y],k)=>k?c.lineTo(x,y):c.moveTo(x,y)); c.stroke(); }
  c.strokeStyle='#e9c46a'; c.lineWidth=18; c.lineJoin='round'; c.lineCap='round'; c.beginPath(); SENTIER_LM3.forEach(([x,y],k)=>k?c.lineTo(x,y):c.moveTo(x,y)); c.stroke();
  c.strokeStyle='#a67c2e'; c.lineWidth=3; c.setLineDash([8,12]); c.stroke(); c.setLineDash([]); c.lineCap='butt'; c.lineJoin='miter';
  c.fillStyle='#e03131'; c.fillRect(718,92,5,60); c.beginPath(); c.moveTo(723,92); c.lineTo(760,104); c.lineTo(723,116); c.fill(); }
/* Le panneau de bois en flèche : (x, yBas) = le pied du poteau ; txt écrit dessus */
function panneauLm3E(c,x,yBas,txt,{z=1,lueur=0,w=360,h=130}={}){ if(z<=0) return; const k=Math.min(1.12,z), yP=yBas-330; c.save(); c.translate(x,yBas); c.scale(k,k); c.translate(-x,-yBas);
  c.fillStyle='#8a5a2b'; c.strokeStyle='#5c3a1e'; c.lineWidth=4; c.fillRect(x-14,yP,28,330); c.strokeRect(x-14,yP,28,330);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.roundRect(x-w/2-20,yP-h/2-20,w+80,h+40,30); c.fill(); }
  c.fillStyle='#e9c46a'; c.beginPath(); c.moveTo(x-w/2,yP-h/2); c.lineTo(x+w/2,yP-h/2); c.lineTo(x+w/2+52,yP); c.lineTo(x+w/2,yP+h/2); c.lineTo(x-w/2,yP+h/2); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='rgba(122,62,14,.35)'; c.lineWidth=3; for(const v of [-.2,.2]){ c.beginPath(); c.moveTo(x-w/2+12,yP+h*v); c.lineTo(x+w/2,yP+h*v); c.stroke(); }
  c.fillStyle='#5c3a1e'; c.font=`900 ${Math.round(h*.68)}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(txt,x+10,yP+4); c.restore(); }
/* Une chaussure de marche (de profil) : (x, yBas), w */
function chaussureMarcheLm3E(c,x,yBas,w){ const h=w*.6; c.fillStyle='#343a40'; c.beginPath(); c.roundRect(x-w/2,yBas-h*.18,w,h*.18,8); c.fill();
  c.fillStyle='#a0522d'; c.strokeStyle='#5c3a1e'; c.lineWidth=4; c.beginPath(); c.moveTo(x-w/2,yBas-h*.18); c.lineTo(x-w/2,yBas-h); c.lineTo(x-w*.08,yBas-h);
  c.quadraticCurveTo(x,yBas-h*.5,x+w/2,yBas-h*.42); c.lineTo(x+w/2,yBas-h*.18); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#ffd43b'; c.lineWidth=4; for(let k=0;k<4;k++){ c.beginPath(); c.moveTo(x-w*.3,yBas-h*(.85-k*.13)); c.lineTo(x-w*.05,yBas-h*(.8-k*.13)); c.stroke(); } }
/* Un petit caillou gris : (x, y), r */
function caillouLm3E(c,x,y,r,{z=1,lueur=0}={}){ if(z<=0) return; const R=r*Math.min(1.12,z);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.ellipse(x,y,R*1.6,R*1.3,0,0,7); c.fill(); }
  c.fillStyle='#868e96'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(x-R,y+R*.2); c.quadraticCurveTo(x-R*.9,y-R*.8,x-R*.1,y-R*.75);
  c.quadraticCurveTo(x+R*.9,y-R*.9,x+R,y); c.quadraticCurveTo(x+R*.8,y+R*.75,x,y+R*.7); c.quadraticCurveTo(x-R*.9,y+R*.8,x-R,y+R*.2); c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(x-R*.35,y-R*.35,R*.25,R*.12,-.4,0,7); c.fill(); }

FILMS['choisir-unite']=function(outils){
  const DUR={'00-accroche':7.32,'01-question':14.13,'01b-reponse':6.995,'02-commentaire':9.94,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tJe0=m0('Je'), tPanneau0=m0('panneau'), tQuatre0=m0('quatre'), tQuoi0=m0('quoi');
  const mq=(w,n=1)=>mot('01-question',w,n), tSentier=mq('sentier'), tSommet=mq('sommet');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tB=mr('B'), tLong=mr('long'), tKm=mr('kilomètres'), tCourage=mr('Courage');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tCaillouC=mc('caillou'), tUnC=mc('un'), tCmC=mc('centimètre'), tMC=mc('mètre'), tKmC=mc('kilomètre'), tDis=mc('Dis-le');
  const finTitre=tJe0-.08;
  const zz=(T,t)=>T>=t?zoom(T,t,.4):0;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le caillou de ma chaussure : 1 quoi ? */
      c.fillStyle='#ebfbee'; c.fillRect(0,0,1056,720); c.fillStyle='#e9c46a'; c.fillRect(0,500,1056,220); c.fillStyle='#a67c2e'; c.fillRect(0,500,1056,10);
      chaussureMarcheLm3E(c,730,500,420);
      /* le caillou : TOUT PETIT à côté de la chaussure (1 cm contre une chaussure d'environ 30 cm), entouré de jaune pour le voir */
      caillouLm3E(c,360,476,26,{z:zz(T,tCaillouC),lueur:T>=tCaillouC?1:0});
      if(T>=tCaillouC){ c.save(); c.strokeStyle='#e8590c'; c.lineWidth=6; c.setLineDash([12,9]); c.beginPath(); c.moveTo(360,404); c.lineTo(360,436); c.stroke(); c.restore(); }
      if(T>=tUnC){ bandeauE(c,360,320,260,130,1); ecrire(c,`1${NBlm3}?`,360,324,96*zz(T,tUnC),'#ffa94d'); }
      [[tCmC,'cm',250],[tMC,'m',528],[tKmC,'km',806]].forEach(([t,s,x])=>{ if(T>=t) etiquetteME(c,s,x,610,72,{z:zz(T,t)}); });
      tab.maj(); return; }

    montagneLm3E(c,{lueur:T>=r&&T>=tLong?Math.min(1,(T-tLong)/.5):0});
    const txt=T>=r&&T>=tKm?`4${NBlm3}km`:(T>=tQuatre0?'4':'');
    if(T>=finTitre) panneauLm3E(c,260,690,txt,{z:zz(T,finTitre),lueur:T>=r&&T>=tKm?1:0});
    if(T>=tQuoi0&&T<r) rondNombreE(c,'?',470,200,56,{z:zz(T,tQuoi0),coul:'#e8590c'});
    if(T>=q&&T<r&&T>=tSommet){ const z=zz(T,tSommet);   /* à gauche du sommet, une flèche vers le drapeau (qu'elle ne cache pas) */
      if(z>=1){ c.save(); c.strokeStyle='#e8590c'; c.lineWidth=5; c.setLineDash([10,7]); c.beginPath(); c.moveTo(610,88); c.lineTo(700,112); c.stroke(); c.restore(); }
      etiquetteME(c,'le sommet',470,80,54,{z,fond:'#fff4e6'}); }
    if(T>=r&&T>=tCourage) etiquetteME(c,'Courage !',865,400,58,{z:zz(T,tCourage),coul:'#2b8a3e'});
    if(T>=tSentier&&T<r){ const u=entreE(T,tSentier,tSentier+1.2), k=Math.floor(u*(SENTIER_LM3.length-1)); const [x,y]=SENTIER_LM3[Math.min(k,SENTIER_LM3.length-1)];
      if(u<1){ c.fillStyle='rgba(255,212,59,.85)'; c.beginPath(); c.arc(x,y,20,0,7); c.fill(); } }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd("Le sentier jusqu'au sommet mesure…")];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBlm3}!`)];
  const rd=dit('01b-reponse'); rd(`Réponse B${NBlm3}!`); const rep1=[rd("Jusqu'au sommet,"),rd(`c'est long${NBlm3}:`),rd('quatre kilomètres.'),rd(`Courage${NBlm3}!`)];

  poserMiniature(outils,tQuoi0+.6,'Quatre<br>quoi ?',ardoiseMini([[`4${NBlm3}m ?`,'#ffd43b'],[`4${NBlm3}km ?`,'#ffd43b']]));
  return { clips,FIN,titre:'Le panneau de la randonnée',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[[`4${NBlm3}cm`,tq('A'),tq('centimètres')],[`4${NBlm3}km`,tq('B'),tq('kilomètres')],[`4${NBlm3}m`,tq('C'),tq('mètres')]],
      tete:[[r+.1,'Réponse '],[tB,'B !']],reponse:rep1,suite:[] },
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
      else if(T<q) T>=tQuoi0?g.reflechit():g.montre();
      else if(T<r) g.reflechit();
      else if(T<com){ T>=tCourage?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
