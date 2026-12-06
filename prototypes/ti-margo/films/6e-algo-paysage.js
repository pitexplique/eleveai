/* ============================================================
   Série Algorithmique 6e (série « 6e fin », lot 5, 06/12/2026) : les 6 PAYSAGES en dessin animé (1920 × 1080).
   Voix validées : manim/voix/6e-algo-<ep>.json, WAV public/sons/6e-algo-<ep>/ (14 clés).
   COPIE ADAPTÉE de films/6e-quadri-paysage.js (filmQuadriP → filmAlgoP), avec les corrections de la relecture du lot 4
   faites ici dans le socle : carte de question plus petite (elle débordait en bas), texte barré d'un trait fin (agTexteBarre,
   films/6e-algo.js ; la grosse croix rouge le rendait illisible).
   Relit films/ce2-suite-paysage.js (le cadre des paysages : Ti Margo à gauche, le grand tableau, la carte à droite ;
   lettreS, phraseE, finCourteS…) et films/6e-algo.js (blocs, grille, robot, lutin, rose des vents, personnage agPerso).
   ⚠ Relus par un <script> en ligne, pas par eval. Aucun de ces fichiers n'est modifié.
   Les 6 films : films/6e-algo-paysage-<épisode>.js, fabriqués par filmAlgoP :
   garde (titre) → situation → 3 écrans de méthode → Q1 + réponse → PIÈGE → Q2 + réponse → DÉFI (pause visible) → CORRECTION
   → « Ce que tu as appris » → fin commune (« eleveai.fr ou YouTube @eleveai974 »).
   ⭐ 8 s de compte à rebours ; pendant une question, on dessine à GAUCHE de l'ardoise (x < 480), la carte est à droite.
   L'ardoise : le cœur lisible 0 → 1056 × 0 → 720. Ceinture : 3 verte, 4 bleue (defi).
   Bandeaux piège / défi : y 10 → 100 (la figure commence sous y ≈ 150) ; pause du défi : y 588 → 704 au centre.
   Titre de garde : 27 caractères au plus (sinon il passe sur la ceinture).
   ============================================================ */
(function(){ for(const f of ['films/ce2-suite-paysage.js','films/6e-algo.js']){ const x=new XMLHttpRequest(); x.open('GET',f,false); x.send();
  const s=document.createElement('script'); s.textContent=x.responseText; document.head.append(s); } })();

/* L'instant de la n-ième lettre L (A, B ou C) dite dans un clip, et l'instant du mot qui suit
   (« A : A B. B : A C. » : la lettre du choix B est la 2e « B » dite → n = 2) */
function lettreAg(A,clip,L,n=1){ const l=((window.CUES||{})[VIDEO]||{})[clip]||[]; let k=-1;
  for(let i=0,v=0;i<l.length;i++) if(l[i][1].trim()===L&&++v===n){ k=i; break; }
  if(k<0) throw new Error(`${clip} : lettre introuvable « ${L} » n° ${n}`); return {t:A[clip]+l[k][0],apres:A[clip]+(l[k+1]||l[k])[0]}; }

/* Le bandeau « Attention au piège ! » en haut de l'ardoise (orange, sur fond sombre) */
function agBandeauPiege(c,T,t0,txt='Attention au piège !'){ if(T<t0) return; const z=Math.min(1.15,zoom(T,t0,.4));
  c.font=`800 ${60*z}px "Segoe UI"`; const w=c.measureText(txt).width+60;
  c.fillStyle='#5c1a1a'; c.beginPath(); c.roundRect(528-w/2,10,w,90*z,24); c.fill();
  c.strokeStyle='#ffa94d'; c.lineWidth=5; c.stroke(); ecrire(c,'⚠ '+txt,528,10+45*z,56*z,'#ffa94d'); }
/* Un texte (ou un dessin) BARRÉ en rouge à partir de tB : la croix se trace en 0,4 s */
function agBarre(c,T,tB,x,y,w,h){ if(T<tB) return; const u=borne01((T-tB)/.4);
  c.strokeStyle=AG_FAUX; c.lineWidth=11; c.lineCap='round'; c.beginPath(); c.moveTo(x-w/2,y-h/2); c.lineTo(x-w/2+w*u,y-h/2+h*u);
  if(u>.5){ const v=(u-.5)*2; c.moveTo(x+w/2,y-h/2); c.lineTo(x+w/2-w*v,y-h/2+h*v); } c.stroke(); }
/* Le bandeau « À toi de jouer ! » (jaune) */
function agBandeauDefi(c,T,t0,txt='À toi de jouer !'){ if(T<t0) return; const z=Math.min(1.15,zoom(T,t0,.4));
  c.font=`800 ${60*z}px "Segoe UI"`; const w=c.measureText(txt).width+60;
  c.fillStyle='#3d3200'; c.beginPath(); c.roundRect(528-w/2,10,w,90*z,24); c.fill();
  c.strokeStyle='#ffd43b'; c.lineWidth=5; c.stroke(); ecrire(c,txt,528,10+45*z,56*z,'#ffd43b'); }
/* La pause du défi : « Mets pause, et cherche ! » et une barre qui se vide pendant le silence [t0, t1] */
function agPauseDefi(c,T,t0,t1,y=690){ if(T<t0-.6||T>=t1) return; const u=borne01((T-t0)/Math.max(.1,t1-t0));
  etiqCraie(c,'⏸ Mets pause, et cherche !',528,y-70,52,'#ffd43b','#3d3200');
  c.fillStyle='#2b2b2b'; c.beginPath(); c.roundRect(228,y-14,600,28,14); c.fill();
  c.fillStyle='#ffd43b'; c.beginPath(); c.roundRect(228,y-14,600*(1-u),28,14); c.fill(); }

/* cfg = { DUR (les 14 clés, dans l'ordre), titre, ceinture (3 verte, 4 bleue), mini (html), tMini(S),
     dessiner(c,T,S) : TOUT le dessin de l'ardoise (le socle ajoute seulement, par-dessus, la pause du défi),
     questions:[{choix:[3 textes],bonne:0|1|2,lettres:[nA,nB,nC] (rang de la lettre dite, défaut [1,1,1]),phrase(S),reponse(S)}×2],
     geste(g,T,S) → true si le film a choisi le geste, groupes(S,dit) → légendes en plus (facultatif) }
   S = { A, fin, m (mot), d (dit), k(clip, i) (l'instant du i-ième mot dit, 0 = le premier), garde, sit, e1, e2, e3, q1, r1, pi, q2, r2, de, pz (début du silence du défi), co, ap, f, finTitre } */
function filmAlgoP(outils,cfg){
  const {DUR}=cfg, cles=Object.keys(DUR);
  if(cles.length!==14) throw new Error('filmAlgoP : 14 clés attendues, '+cles.length);
  const [kG,kS,k1,k2,k3,kQ1,kR1,kP,kQ2,kR2,kD,kC,kA,kF]=cles;
  const PAUSE_DEFI=5;
  const apres={[kG]:.6,[kS]:1,[k1]:1,[k2]:1,[k3]:1.2,[kQ1]:8.4,[kR1]:1.4,[kP]:1.2,[kQ2]:8.4,[kR2]:1.4,[kD]:PAUSE_DEFI+.4,[kC]:1.4,[kA]:1.4};
  const clips=enchainer(.4,cles,DUR,apres);
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const fin=x=>A[x]+DUR[x];
  const S={A,fin,m:mot,d:dit,cles,garde:A[kG],sit:A[kS],e1:A[k1],e2:A[k2],e3:A[k3],q1:A[kQ1],r1:A[kR1],pi:A[kP],q2:A[kQ2],r2:A[kR2],
    de:A[kD],pz:fin(kD)+.2,co:A[kC],ap:A[kA],f:A[kF],
    k:(clip,i)=>{ const l=((window.CUES||{})[VIDEO]||{})[clip]; if(!l||!l[i]) throw new Error(`${clip} : pas de mot n° ${i}`); return A[clip]+l[i][0]; }};
  const FIN=+(S.f+DUR[kF]+1.5).toFixed(2), finTitre=fin(kG)+.3; S.finTitre=finTitre;

  poserClasse(); const tab=cadrePaysageE(); finCourteS(true);
  outils.panneau.style.display='none'; cssCartes(); agInsecables();
  const css=document.createElement('style'); css.textContent='#titre{text-wrap:balance;} #carte .q{font-size:42px!important;} #carte .choix{font-size:52px!important;min-height:80px!important;} '+
    '#carte .choix .long{display:inline-block;font-size:.72em;line-height:1.05;} #carte .choix .moyen{font-size:.86em;white-space:nowrap;} #carte .choix.bon{transform:scale(var(--zbon,1))!important;}';
  document.head.append(css);

  const L=['A','B','C'];
  const questions=cfg.questions.map((Q,i)=>{ const qc=i?kQ2:kQ1, rc=i?kR2:kR1, q0=A[qc], r0=A[rc], nl=Q.lettres||[1,1,1];
    const d=dit(qc); d.jusque('Mets'); const pause=[d('Mets pause,'),d('et choisis !')];
    const choix=Q.choix.map((s,k)=>{ const l=lettreAg(A,qc,L[k],nl[k]); return [s,l.t-q0,l.apres-q0]; });
    const lb=lettreAg(A,rc,L[Q.bonne]).t;
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:Q.bonne,tBon:lb-r0,phrase:Q.phrase(S),pause,choix,
      tete:[[r0+.1,'Réponse '],[lb,L[Q.bonne]+' !']],reponse:Q.reponse(S),suite:[] }; });
  const groupes=[groupe(S.ap+.05,S.f,30,60,phraseE('Ce que tu as appris',[S.ap+.05,S.ap+.05,S.ap+.05,S.ap+.05,S.ap+.05])),
    ...(cfg.groupes?cfg.groupes(S,dit):[])];

  miniPaysageE(outils,cfg.tMini(S),cfg.mini);
  return { clips,FIN,titre:cfg.titre,ceinture:cfg.ceinture,finTitre,groupes,finClip:kF,
    cuts:[finTitre,S.sit,S.e1,S.e2,S.e3,S.q1,S.r1,S.pi,S.q2,S.r2,S.de,S.co,S.ap,S.f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); tab.effacer(); cfg.dessiner(tab.c,T,S); agPauseDefi(tab.c,T,S.pz,S.co-.2); tab.maj();
      /* 30 px d'air avant la case A ; la bonne réponse grossit un peu (1,05 au plus) : elle reste dans la carte */
      { const Qr=questions.find(x=>T>=A[x.qc]&&T<x.finR), e=document.getElementById('cq'); if(e&&e.style){ if(Qr) e.style.setProperty('margin-bottom','30px','important'); else e.style.removeProperty('margin-bottom'); } }
      { const Qb=questions.find(x=>T>=A[x.rc]&&T<x.finR); let zb=1; if(Qb){ const tr=T-A[Qb.rc]; if(tr>=Qb.tBon) zb=1+.05*Math.sin(Math.min(1,(tr-Qb.tBon)/.8)*Math.PI); }
        document.documentElement.style.setProperty('--zbon',zb); }
      const dansF=T>=S.f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=S.q1&&T<S.r1)||(T>=S.q2&&T<S.r2);
      if(T<S.garde+1.4) g.salut(T-S.garde,1.4);
      else if(gros) g.ouvre();
      else if(cfg.geste&&cfg.geste(g,T,S)) {}
      else if(T<S.e1) g.ouvre();
      else if(T<S.q1) g.montre();
      else if(dansQ) g.reflechit();
      else if(T<S.pi) g.pouce();
      else if(T<S.q2) g.oups();
      else if(T<S.de) g.pouce();
      else if(T<S.pz) g.montre();
      else if(T<S.co) g.reflechit();
      else if(T<S.ap) g.fier();
      else if(T<S.f) g.montre();
      else { T-S.f<2.35?g.ouvre():g.fier(); }
      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
}
/* Le titre « Ce que tu as appris » occupe le haut : les dessins de la fin commencent sous y ≈ 120 */
