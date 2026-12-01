/* ============================================================
   Série ENGEL (30/11/2026) : le SHORT DE TEST d'Engel, le chat blanc super doux aux yeux bleus, neutre.
   Frédéric : « on fait un test avant » (avant de lui donner une notion), « test sur YouTube ».
   Épisode « pelotes » (CP, dénombrer jusqu'à 6) : Engel montre ses 6 pelotes de laine à l'ardoise ;
   question « combien de pelotes ? » (C : six, compte à rebours de 8 s) ; défi en commentaire : combien de pattes ? (4).
   Ti Margo n'apparaît pas : Engel prend sa place (cadrer, carte à droite et Engel à gauche pendant la question).
   Outils : cp-commun.js et cp-entier.js (relus), engel.js (par engel-commun.js).
   Voix : manim/voix/engel-test-pelotes-short.json (Julie, débit −6, hauteur −2 : un peu plus grave que Ti Margo).
   ⛔ Engel est neutre : aucun accord au masculin ni au féminin dans ses phrases.
   ============================================================ */
(function(){ for(const f of ['films/cp-commun.js','films/cp-entier.js']){ const x=new XMLHttpRequest(); x.open('GET',f,false); x.send();
  const s=document.createElement('script'); s.textContent=x.responseText; document.head.append(s); } })();

/* La fin : « Entraîne-toi sur eleveai.fr » / « ou sur YouTube » / « @eleveai974 », chaque ligne au mot dit */
function finShortEngel(){ const css=document.createElement('style');
  css.textContent='#f3,#f4,#f5,#f6{display:none!important;} #fin #f5e{font-size:64px;}'; document.head.append(css);
  const f=document.getElementById('fin'), a=document.createElement('div'), b=document.createElement('div');
  a.className='geste'; a.id='f4e'; a.innerHTML='<span>ou sur YouTube</span>'; b.className='chaine'; b.id='f5e'; b.textContent='@eleveai974';
  f.append(a,b); }
function majFinEngel(T,t4,t5){ const a=document.getElementById('f4e'), b=document.getElementById('f5e'); if(!a) return;
  a.style.visibility=T>=t4?'':'hidden'; b.style.visibility=T>=t5?'':'hidden'; }

/* Une pelote de laine bleue, à la craie : (x, y) le centre, r le rayon ; z l'apparition ; lueur quand on la compte */
function peloteCraie(c,x,y,r,z=1,lueur=0){ if(z<=0) return; r*=Math.min(1.2,z);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.arc(x,y,r*1.35,0,7); c.fill(); }
  /* le fil qui dépasse */
  c.strokeStyle='#4dabf7'; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(x+r*.7,y+r*.7); c.quadraticCurveTo(x+r*1.25,y+r*1.05,x+r*.95,y+r*1.3); c.stroke();
  c.fillStyle='#74c0fc'; c.strokeStyle='#1864ab'; c.lineWidth=5; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
  /* les tours de fil */
  c.save(); c.beginPath(); c.arc(x,y,r-3,0,7); c.clip(); c.strokeStyle='#1c7ed6'; c.lineWidth=4;
  for(const [dx,dy,rr,a0,a1] of [[-.55,-.2,.95,-.9,1.1],[-.3,.1,1.05,-1.2,.9],[.5,.35,.8,2.2,4.4],[.15,-.6,.7,.3,2.6]]){
    c.beginPath(); c.arc(x+dx*r,y+dy*r,rr*r,a0,a1); c.stroke(); }
  c.restore();
  c.fillStyle='rgba(255,255,255,.45)'; c.beginPath(); c.ellipse(x-r*.35,y-r*.42,r*.22,r*.13,-.6,0,7); c.fill(); }

/* Une empreinte de patte, à la craie */
function empreinteCraie(c,x,y,s,z=1){ if(z<=0) return; s*=Math.min(1.2,z); c.fillStyle=CRAIE.blanc;
  c.beginPath(); c.ellipse(x,y+s*.25,s*.42,s*.34,0,0,7); c.fill();
  for(const [dx,dy] of [[-.5,-.22],[-.18,-.52],[.18,-.52],[.5,-.22]]){ c.beginPath(); c.ellipse(x+dx*s,y+dy*s,s*.15,s*.19,dx*.6,0,7); c.fill(); } }

FILMS['pelotes']=function(outils){
  const DUR={'00-accroche':7.13,'01-question':11.81,'01b-reponse':8.07,'02-commentaire':6.33,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.6,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortEngel();
  const engel=creerEngel();

  const tReg=mot('00-accroche','Regarde'), tPel=mot('00-accroche','pelotes'), tDouces=mot('00-accroche','douces');
  const tN=k=>mot('01b-reponse',NOMBRES_E[k]), tSix2=mot('01b-reponse','six',2);
  const tPat=mot('02-commentaire','pattes'), tRep=mot('02-commentaire','réponds');
  const m5=w=>mot('03-abonne',w), t4=m5('ou'), t5=mot('03-abonne','éleveai',2);
  const finTitre=tReg-.08;

  /* Les 6 pelotes, calmes, sur une seule ligne */
  const PL=[0,1,2,3,4,5].map(k=>[118+k*164,420]);

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi : combien de pattes ? */
      empreinteCraie(c,400,380,190,zoom(T,tPat,.4));
      if(T>=tPat) ecrire(c,'?',700,380,190*zoom(T,tPat+.3,.4),CRAIE.jaune);
      tab.maj(); return; }
    if(T>=tPel) PL.forEach(([x,y],k)=>{ const allume=T>=r&&T>=tN(k+1); peloteCraie(c,x,y,66,zoom(T,tPel+k*.09,.4),allume?.6+.4*Math.sin(T*5):0); });
    if(T>=q&&T<r) ecrire(c,'?',528,150,120*zoom(T,mot('01-question','pelotes'),.4),CRAIE.jaune);
    if(T>=r){ PL.forEach(([x,y],k)=>etiquette(c,String(k+1),x,y-128,T,tN(k+1),CRAIE.ok,60));
      if(T>=tSix2) ecrire(c,'6',528,620,130*zoom(T,tSix2,.5),CRAIE.ok); }
    tab.maj();
  }

  const qd=dit('01-question'), rd=dit('01b-reponse');
  qd('Question !'); const phraseQ=[qd("Combien j'ai de pelotes ?")];
  const tq=(m,n=1)=>mot('01-question',m,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et compte !')];
  const tC=mot('01b-reponse','C');
  rd.jusque("J'ai"); const r1=rd("J'ai six pelotes de laine !");

  poserMiniature(outils,acc+1.6,'Combien<br>de pelotes ?',ardoiseMini([['?',CRAIE.jaune],['pelotes',CRAIE.blanc]]));
  return { clips,FIN,titre:'Combien de pelotes ?',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['4',tq('A'),tq('quatre')],['5',tq('B'),tq('cinq')],['6',tq('C'),tq('six')]],
      tete:[[r+.1,'Réponse '],[tC,'C !']],reponse:[r1],suite:[] },
    jouer(P,T,cam){
      racine.visible=false; scene.cacherOmbre=true;
      dessiner(T); majFinEngel(T,t4,t5);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansF});
      if(T>=q&&T<com) tiMargoCoteE();

      /* Engel prend la place de Ti Margo ; sa bouche suit la voix (P.jaw : .2 au repos, jusqu'à .66 quand la voix parle) */
      const p=engel.pose; p.x=scene.x+.12; p.z=scene.z; p.taille=scene.taille*1.08; p.ry=.14;
      p.jaw=Math.max(0,(P.jaw-.2)*1.9);
      const e=(t0,t1)=>lisse((T-t0)/.35)*lisse((t1-T)/.35);
      if(T<acc+1.6) p.salut=e(acc,acc+1.6);
      else if(gros) p.content=.8;
      else if(T<q){ p.montreD=e(tReg,tDouces); if(T>=tDouces) p.content=1; p.regY=.25; }
      else if(T<r){ p.regX=-.1; p.regY=.35; p.queue=1; }
      else if(T<com){ p.montreD=e(r+.3,tSix2+.4); p.regY=.3; if(T>=tSix2+.4) p.content=1; }
      else if(T<f){ p.montreD=e(tPat-.2,tRep); if(T>=tRep) p.content=.8; }
      else { p.salut=e(f+.2,f+2.4); if(T>=f+2.4) p.content=.8; }

      if(window.MINI){ scene.x=.1; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; p.x=.2; p.ry=0; p.taille=1; p.salut=0; p.content=0; p.jaw=.7; }
      engel.maj(T);
    } };
};
