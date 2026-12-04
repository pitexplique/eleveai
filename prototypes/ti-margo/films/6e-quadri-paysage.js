/* ============================================================
   Série Quadrilatères 6e (série « 6e fin », lot 4, 04/12/2026) : les 9 PAYSAGES en dessin animé (1920 × 1080).
   Décision de Frédéric du 04/12 : « les élèves préfèrent TOUT en dessin animé » (les paysages Manim du lot 4 sont abandonnés).
   Voix INCHANGÉES : manim/voix/6e-quadri-<ep>.json, WAV public/sons/6e-quadri-<ep>/ (14 clés).
   Relit films/ce2-suite-paysage.js (le cadre des paysages : Ti Margo à gauche, le grand tableau, la carte à droite ;
   lettreS, phraseE, finCourteS…) et films/6e-quadri.js (les outils de craie qd* : qdRect, qdCarre, qdLosange, qdFigure…).
   ⚠ Relus par un <script> en ligne, pas par eval. Aucun de ces fichiers n'est modifié.
   Les 9 films : films/6e-quadri-paysage-<épisode>.js, fabriqués par filmQuadriP :
   garde (titre) → situation → 3 écrans de méthode → Q1 + réponse → PIÈGE → Q2 + réponse → DÉFI (pause visible) → CORRECTION
   → « Ce que tu as appris » → fin commune (« eleveai.fr ou YouTube @eleveai974 »).
   ⭐ 8 s de compte à rebours ; pendant une question, on dessine à GAUCHE de l'ardoise (x < 480), la carte est à droite.
   L'ardoise : x de −170 à 1226, y de −40 à 760 (le cœur lisible : 0 → 1056 × 0 → 720). Ceinture : 3 verte, 4 bleue.
   ⛔ Fille PROPRIÉTÉS : ne modifie pas ce fichier ; un outil qui manque va dans ton film.
   ============================================================ */
(function(){ for(const f of ['films/ce2-suite-paysage.js','films/6e-quadri.js']){ const x=new XMLHttpRequest(); x.open('GET',f,false); x.send();
  const s=document.createElement('script'); s.textContent=x.responseText; document.head.append(s); } })();

const QD_NBSP=' ';
/* L'instant de la n-ième lettre L (A, B ou C) dite dans un clip, et l'instant du mot qui suit
   (« A : A B. B : A C. » : la lettre du choix B est la 2e « B » dite → n = 2) */
function lettreQd(A,clip,L,n=1){ const l=((window.CUES||{})[VIDEO]||{})[clip]||[]; let k=-1;
  for(let i=0,v=0;i<l.length;i++) if(l[i][1].trim()===L&&++v===n){ k=i; break; }
  if(k<0) throw new Error(`${clip} : lettre introuvable « ${L} » n° ${n}`); return {t:A[clip]+l[k][0],apres:A[clip]+(l[k+1]||l[k])[0]}; }

/* Un fragment dit, où un nom de points écrit collé (« [AC] », « ABCD », « (AB) ») prend les lettres dites une à une
   (« A C ») : d = dit(clip) ; qdPh(d, '[AC] relie deux sommets') → [t0, t1, texte, instants] comme d(…) */
function qdPh(d,txt){ const ws=txt.split(' '), re=/^([\[(]?)([A-Z]{2,4})([\])]?[,.:;?!]*)$/, n=[];
  const sp=ws.map(w=>{ const m=w.match(re); if(m){ n.push(m[2].length); return [...m[2]].join(' ')+(m[3].replace(/[\])]/g,'')||''); } n.push(1); return w; }).join(' ');
  const r=d(sp), tm=[]; let i=0; for(const k of n){ tm.push(r[3][i]); i+=k; } return [r[0],r[1],txt,tm]; }

/* Le bandeau « Attention au piège ! » en haut de l'ardoise (orange, sur fond sombre) */
function qdBandeauPiege(c,T,t0,txt='Attention au piège !'){ if(T<t0) return; const z=Math.min(1.15,zoom(T,t0,.4));
  c.font=`800 ${60*z}px "Segoe UI"`; const w=c.measureText(txt).width+60;
  c.fillStyle='#5c1a1a'; c.beginPath(); c.roundRect(528-w/2,10,w,90*z,24); c.fill();
  c.strokeStyle='#ffa94d'; c.lineWidth=5; c.stroke(); ecrire(c,'⚠ '+txt,528,10+45*z,56*z,'#ffa94d'); }
/* Un texte (ou un dessin) BARRÉ en rouge à partir de tB : la croix se trace en 0,4 s */
function qdBarre(c,T,tB,x,y,w,h){ if(T<tB) return; const u=borne01((T-tB)/.4);
  c.strokeStyle=QD_FAUX; c.lineWidth=11; c.lineCap='round'; c.beginPath(); c.moveTo(x-w/2,y-h/2); c.lineTo(x-w/2+w*u,y-h/2+h*u);
  if(u>.5){ const v=(u-.5)*2; c.moveTo(x+w/2,y-h/2); c.lineTo(x+w/2-w*v,y-h/2+h*v); } c.stroke(); }
function qdTexteBarre(c,T,tB,s,x,y,taille=60,coul=CRAIE.blanc){ ecrire(c,s,x,y,taille,coul); c.font=`800 ${taille}px "Segoe UI"`;
  qdBarre(c,T,tB,x,y,c.measureText(s).width+30,taille*.9); }
/* Le bandeau « À toi de jouer ! » (jaune) */
function qdBandeauDefi(c,T,t0,txt='À toi de jouer !'){ if(T<t0) return; const z=Math.min(1.15,zoom(T,t0,.4));
  c.font=`800 ${60*z}px "Segoe UI"`; const w=c.measureText(txt).width+60;
  c.fillStyle='#3d3200'; c.beginPath(); c.roundRect(528-w/2,10,w,90*z,24); c.fill();
  c.strokeStyle='#ffd43b'; c.lineWidth=5; c.stroke(); ecrire(c,txt,528,10+45*z,56*z,'#ffd43b'); }
/* La pause du défi : « Mets pause, et cherche ! » et une barre qui se vide pendant le silence [t0, t1] */
function qdPauseDefi(c,T,t0,t1,y=690){ if(T<t0-.6||T>=t1) return; const u=borne01((T-t0)/Math.max(.1,t1-t0));
  etiqCraie(c,'⏸ Mets pause, et cherche !',528,y-70,52,'#ffd43b','#3d3200');
  c.fillStyle='#2b2b2b'; c.beginPath(); c.roundRect(228,y-14,600,28,14); c.fill();
  c.fillStyle='#ffd43b'; c.beginPath(); c.roundRect(228,y-14,600*(1-u),28,14); c.fill(); }

/* Un personnage (le métier de l'épisode) : (x, yBas) = les pieds, s = l'échelle (1 → 360 px de haut).
   o = { peau, cheveux, coiffure ('court' | 'chignon' | 'long' | 'queue' | 'boucles'), haut, bas, tablier (couleur ou null),
         chaussures, bras ('bas' | 'leve' | 'montre'), T (respiration), outil(c, xMain, yMain) : l'outil tenu dans la main droite,
         tete(c) : un chapeau, des lunettes… (repère de la tête : centre (0, −286), rayon 35) } */
function qdPerso(c,x,yBas,s=1,o={}){ const {peau='#c68e5a',cheveux='#212529',coiffure='court',haut='#4dabf7',bas='#343a40',tablier=null,
    chaussures='#212529',bras='bas',T=0,outil=null,tete=null}=o;
  c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle=bas; c.fillRect(-28,-135,24,125); c.fillRect(4,-135,24,125);
  c.fillStyle=chaussures; c.beginPath(); c.roundRect(-36,-18,34,18,6); c.roundRect(2,-18,34,18,6); c.fill();
  if(coiffure==='long'){ c.fillStyle=cheveux; c.beginPath(); c.roundRect(-40,-306,80,96,22); c.fill(); }
  const b=Math.sin(T*2)*6, hd=bras==='leve'?[70,-330+b]:bras==='montre'?[110,-215+b]:[48,-140+b*.3];
  c.strokeStyle=haut; c.lineWidth=17; c.lineCap='round'; c.lineJoin='round';
  c.beginPath(); c.moveTo(-38,-232); c.lineTo(-62,-180); c.lineTo(-44,-140); c.stroke();
  c.beginPath(); c.moveTo(38,-232); if(bras==='bas') c.lineTo(52,-185); c.lineTo(hd[0],hd[1]); c.stroke(); c.lineCap='butt';
  c.fillStyle=haut; c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=3; c.beginPath(); c.roundRect(-44,-252,88,150,16); c.fill(); c.stroke();
  if(tablier){ c.fillStyle=tablier; c.strokeStyle='rgba(0,0,0,.3)'; c.beginPath(); c.roundRect(-36,-212,72,172,10); c.fill(); c.stroke();
    c.fillStyle='rgba(0,0,0,.2)'; c.beginPath(); c.roundRect(-22,-150,44,30,5); c.fill();
    c.strokeStyle=tablier; c.lineWidth=6; c.beginPath(); c.moveTo(-30,-212); c.lineTo(-20,-250); c.moveTo(30,-212); c.lineTo(20,-250); c.stroke(); }
  c.fillStyle=peau; c.fillRect(-9,-262,18,14); c.beginPath(); c.arc(0,-286,35,0,7); c.fill();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-296,37,Math.PI*1.02,Math.PI*1.98); c.closePath(); c.fill();
  if(coiffure==='chignon'){ c.beginPath(); c.arc(0,-330,20,0,7); c.fill(); }
  if(coiffure==='queue'){ c.beginPath(); c.ellipse(36,-292,12,30,-.4,0,7); c.fill(); }
  if(coiffure==='boucles'){ for(let k=0;k<7;k++){ const a=Math.PI*(1.05+k*.15); c.beginPath(); c.arc(Math.cos(a)*36,-292+Math.sin(a)*36,14,0,7); c.fill(); } }
  if(coiffure==='long'){ c.fillRect(-40,-300,12,70); c.fillRect(28,-300,12,70); }
  c.fillStyle='#212529'; c.beginPath(); c.ellipse(-12,-283,4,5,0,0,7); c.ellipse(12,-283,4,5,0,0,7); c.fill();
  c.strokeStyle='#5c2d0e'; c.lineWidth=3; c.beginPath(); c.arc(0,-268,10,.15*Math.PI,.85*Math.PI); c.stroke();
  if(tete) tete(c);
  c.fillStyle=peau; c.beginPath(); c.arc(-44,-140,12,0,7); c.arc(hd[0],hd[1],12,0,7); c.fill();
  if(outil) outil(c,hd[0],hd[1]);
  c.restore(); }

/* cfg = { DUR (les 14 clés, dans l'ordre), titre, ceinture (3 verte, 4 bleue), mini (html), tMini(S),
     dessiner(c,T,S) : TOUT le dessin de l'ardoise (le socle ajoute seulement, par-dessus, la pause du défi),
     questions:[{choix:[3 textes],bonne:0|1|2,lettres:[nA,nB,nC] (rang de la lettre dite, défaut [1,1,1]),phrase(S),reponse(S)}×2],
     geste(g,T,S) → true si le film a choisi le geste, groupes(S,dit) → légendes en plus (facultatif) }
   S = { A, fin, m (mot), d (dit), k(clip, i) (l'instant du i-ième mot dit, 0 = le premier), garde, sit, e1, e2, e3, q1, r1, pi, q2, r2, de, pz (début du silence du défi), co, ap, f, finTitre } */
function filmQuadriP(outils,cfg){
  const {DUR}=cfg, cles=Object.keys(DUR);
  if(cles.length!==14) throw new Error('filmQuadriP : 14 clés attendues, '+cles.length);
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
  outils.panneau.style.display='none'; cssCartes(); qdInsecables();
  const css=document.createElement('style'); css.textContent='#titre{text-wrap:balance;} #carte .q{font-size:48px!important;} #carte .choix{font-size:58px!important;min-height:92px;} '+
    '#carte .choix .long{display:inline-block;font-size:.72em;line-height:1.05;} #carte .choix .moyen{font-size:.86em;white-space:nowrap;} #carte .choix.bon{transform:scale(var(--zbon,1))!important;}';
  document.head.append(css);

  const L=['A','B','C'];
  const questions=cfg.questions.map((Q,i)=>{ const qc=i?kQ2:kQ1, rc=i?kR2:kR1, q0=A[qc], r0=A[rc], nl=Q.lettres||[1,1,1];
    const d=dit(qc); d.jusque('Mets'); const pause=[d('Mets pause,'),d('et choisis !')];
    const choix=Q.choix.map((s,k)=>{ const l=lettreQd(A,qc,L[k],nl[k]); return [s,l.t-q0,l.apres-q0]; });
    const lb=lettreQd(A,rc,L[Q.bonne]).t;
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:Q.bonne,tBon:lb-r0,phrase:Q.phrase(S),pause,choix,
      tete:[[r0+.1,'Réponse '],[lb,L[Q.bonne]+' !']],reponse:Q.reponse(S),suite:[] }; });
  const groupes=[groupe(S.ap+.05,S.f,30,60,phraseE('Ce que tu as appris',[S.ap+.05,S.ap+.05,S.ap+.05,S.ap+.05,S.ap+.05])),
    ...(cfg.groupes?cfg.groupes(S,dit):[])];

  miniPaysageE(outils,cfg.tMini(S),cfg.mini);
  return { clips,FIN,titre:cfg.titre,ceinture:cfg.ceinture,finTitre,groupes,finClip:kF,
    cuts:[finTitre,S.sit,S.e1,S.e2,S.e3,S.q1,S.r1,S.pi,S.q2,S.r2,S.de,S.co,S.ap,S.f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); tab.effacer(); cfg.dessiner(tab.c,T,S); qdPauseDefi(tab.c,T,S.pz,S.co-.2); tab.maj();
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
