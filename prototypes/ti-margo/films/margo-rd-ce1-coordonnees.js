/* ============================================================
   Série Ti Margo, repérage + droites CE1 (lot 5) — SHORT 06 : « La bataille navale » (micro ce1_reperage_coordonnees), 04/12/2026.
   Voix (validée le 04/12) : manim/voix/margo-rd-ce1-coordonnees-short.json.
   Ma grille de bataille navale : colonnes A à E sous la grille, lignes 1 à 5 à gauche (1 en bas). Mon petit bateau en D2 → bonne réponse B.
   On descend du bateau jusqu'au « D », puis on va à gauche jusqu'au « 2 » ; « Touché ! ». Commentaire : une étoile en B4. Ceinture blanche.
   ============================================================ */

/* Un petit bateau (coque rouge, voile blanche) centré en (x, y), taille s */
function bateauRd6E(c,x,y,s,{lueur=0}={}){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.6*Math.min(1,lueur)})`; c.beginPath(); c.arc(x,y,s*.75,0,7); c.fill(); }
  c.fillStyle='#e03131'; c.strokeStyle='#862e2e'; c.lineWidth=3; c.beginPath(); c.moveTo(x-s*.45,y+s*.1); c.lineTo(x+s*.45,y+s*.1); c.lineTo(x+s*.3,y+s*.32); c.lineTo(x-s*.3,y+s*.32); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(x,y+s*.1); c.lineTo(x,y-s*.38); c.stroke();
  c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=2; c.beginPath(); c.moveTo(x+3,y-s*.36); c.lineTo(x+s*.32,y+s*.02); c.lineTo(x+3,y+s*.02); c.closePath(); c.fill(); c.stroke(); }
/* Une gerbe d'eau (touché !) */
function gerbeRd6E(c,x,y,s,u){ if(u<=0) return; c.fillStyle='rgba(116,192,252,.85)'; for(let k=0;k<9;k++){ const a=-Math.PI/2+(k-4)*.32, d=s*u*(.6+.4*(k%2));
  c.beginPath(); c.arc(x+Math.cos(a)*d,y+Math.sin(a)*d,s*.1*(1.2-u*.4),0,7); c.fill(); } }
/* 05/12 (HD 6e passe) : étiquette « colonne »/« ligne » plus serrée (rembourrage ×0,5) et zoom plafonné à ×1,06 :
   ≥ 20 px de l'ombre de la grille et du cadre PENDANT le pop (texte toujours à 40 px) */
function etiquetteRd6E(c,texte,x,y,taille,{coul='#212529',z=1}={}){ if(z<=0) return; const t=taille*Math.min(1.06,z); c.save(); c.font=`800 ${Math.round(t)}px "Segoe UI"`;
  const w=c.measureText(texte).width+t*.5, h=t*1.45; c.fillStyle='#fff9db'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,t*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; c.fillText(texte,x,y+t*.04); c.restore(); }
function etoileRd6E(c,x,y,r,coul='#fab005'){ c.fillStyle=coul; c.strokeStyle='#e67700'; c.lineWidth=3; c.beginPath(); for(let k=0;k<10;k++){ const a=-Math.PI/2+k*Math.PI/5, rr=k%2?r*.45:r; c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr); } c.closePath(); c.fill(); c.stroke(); }

FILMS['coordonnees']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':8.17,'01-question':11.7,'01b-reponse':8.285,'02-commentaire':8.275,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tJoue0=m0('joue'), tCousine0=m0('cousine'), tBateau0=m0('bateau'), tGrille0=m0('grille');
  const mq=(w,n=1)=>mot('01-question',w,n), tOuQ=mq('Où');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tB=mr('B'), tColR=mr('Colonne'), tDR=mr('D'), tLigneR=mr('ligne'), tDeuxR=mr('deux'), tDD=mr('D',2), tCousineR=mr('cousine'), tDDD=mr('D',3), tToucheR=mr('Touché');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToiC=mc('toi'), tEtoileC=mc("l'étoile"), tColC=mc('colonne'), tLigneC=mc('ligne'), tDis=mc('Dis');
  const finTitre=tJoue0-.3;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6';
  const G={x:268,y:36,s:120,cols:5,rows:5};
  const L=(T,t)=>T>=t?Math.min(1,(T-t)/.3):0;
  const mer=c=>{ c.fillStyle='#e7f5ff'; c.fillRect(0,0,1056,720); };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : l'étoile en B4 */
      /* 05/12 (HD 5e passe) : grille 56 px à gauche dans le seul commentaire (après la coupe) ; à droite, une colonne :
         « À toi ! » 54 px en haut (loin du « 5 »), « colonne », « ligne » 40 px centrés à 938 : ≈ 21 px de l'ombre de la grille et du cadre */
      mer(c); const R=quadrillageRD(c,{...G,x:G.x-56},{fond:'#d0ebff',trait:'#1864ab'});
      const [x,y]=R.caseXY(1,4); if(T>=tEtoileC-.2) etoileRd6E(c,x,y,48*Math.min(1.15,zoom(T,tEtoileC-.2,.4)));
      if(T>=tToiC) ecrire(c,`À toi${NBSP}!`,938,72,54*zoom(T,tToiC,.4),ROSE);
      if(T>=tColC){ rondNombreE(c,'1',938,165,30,{z:zoom(T,tColC,.5),coul:'#e8590c',fond:'rgba(255,255,255,.95)'}); etiquetteRd6E(c,'colonne',938,245,40,{z:zoom(T,tColC,.45),coul:'#e8590c'}); }
      if(T>=tLigneC){ rondNombreE(c,'2',938,335,30,{z:zoom(T,tLigneC,.5),coul:BLEU,fond:'rgba(255,255,255,.95)'}); etiquetteRd6E(c,'ligne',938,415,40,{z:zoom(T,tLigneC,.45),coul:BLEU}); }
      if(T>=tEtoileC) rondNombreE(c,'?',938,540,58,{z:zoom(T,tEtoileC,.5),coul:ORANGE});
      tab.maj(); return; }

    mer(c); const enR=T>=r;
    const R=quadrillageRD(c,G,{fond:'#d0ebff',trait:'#1864ab',lettres:T>=tGrille0||T>=q,nombres:T>=tGrille0||T>=q,
      colonne:enR&&T>=tColR&&T<tDD?{i:3,u:L(T,tColR)}:null,ligne:enR&&T>=tLigneR&&T<tDD?{j:2,u:L(T,tLigneR)}:null,
      lueurLettre:enR&&T>=tDR?{3:1}:{},lueurNombre:enR&&T>=tDeuxR?{2:1}:{}});
    const [bx,by]=R.caseXY(3,2);
    if(T>=tBateau0-.2) bateauRd6E(c,bx,by,G.s*1.1,{lueur:enR&&T>=tDD&&T<tToucheR?1:0});
    if(T<q&&T>=tCousine0){ /* la cousine, derrière sa propre grille (un écran levé) */
      /* 05/12 (HD 2e passe) : pancarte 20 % plus étroite, centrée entre le cadre et les numéros ; « ? » ×3 */
      /* 05/12 (HD 3e passe) : 11 px plus à gauche, la pancarte à égale distance du cadre et des numéros « 4 », « 3 » */
      c.save(); c.translate(-15,40); c.scale(.8,.8);
      c.fillStyle='#ffa8a8'; c.beginPath(); c.roundRect(60,200,160,240,16); c.fill(); c.fillStyle='#c68642'; c.beginPath(); c.arc(140,160,48,0,7); c.fill();
      c.fillStyle='#212529'; c.beginPath(); c.arc(140,150,50,Math.PI*1.05,Math.PI*1.95); c.closePath(); c.fill(); c.beginPath(); c.arc(92,170,16,0,7); c.arc(188,170,16,0,7); c.fill();
      c.beginPath(); c.arc(124,160,5,0,7); c.arc(156,160,5,0,7); c.fill(); c.fillStyle='#1c7ed6'; c.fillRect(52,260,176,190); c.fillStyle='#fff'; c.font='800 110px "Segoe UI"'; c.textAlign='center'; c.textBaseline='middle'; c.fillText('?',140,358); c.restore(); }
    if(T>=q&&!enR&&T>=tOuQ) rondNombreE(c,'?',980,90,52,{z:zoom(T,tOuQ,.5),coul:ORANGE});
    if(enR){ if(T>=tColR) flecheRD(c,bx,by+50,bx,G.y+5*G.s+26,{u:entreE(T,tColR,tDR),coul:'#e8590c',lw:10});
      if(T>=tLigneR) flecheRD(c,bx-50,by,G.x-36,by,{u:entreE(T,tLigneR,tDeuxR),coul:BLEU,lw:10});
      if(T>=tDD) etiquetteME(c,'D2',965,200,58,{z:zoom(T,tDD,.45),coul:ROSE,lueur:1}); /* 05/12 (HD 4e passe) : 58 px (au lieu de 70) : halo ≈ 15 px du bord ET de la grille */
      gerbeRd6E(c,bx,by,G.s*.9,T>=tToucheR?entreE(T,tToucheR-.1,tToucheR+.5):0);
      if(T>=tToucheR) etiquetteME(c,`Touché${NBSP}!`,448,216,52,{z:zoom(T,tToucheR,.45),coul:ROSE}); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Où est mon'),qd('petit bateau ?')];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rd=dit('01b-reponse'); rd('Réponse B !');
  const rep=[rd('Colonne D, ligne deux :'),phraseE('D2.',[tDD]),rd.saute(2)&&null,rd('Ma cousine dit'),phraseE('D2…',[tDDD]),rd.saute(2)&&null,rd('Touché !')].filter(Boolean);

  const miniC=`<svg width="330" height="330" viewBox="0 0 330 330"><rect width="330" height="330" rx="20" fill="#d0ebff"/>`+
    [0,1,2,3,4].map(k=>`<line x1="${15+k*75}" y1="15" x2="${15+k*75}" y2="315" stroke="#1864ab" stroke-width="4"/><line x1="15" y1="${15+k*75}" x2="315" y2="${15+k*75}" stroke="#1864ab" stroke-width="4"/>`).join('')+
    `<path d="M200 180 L280 180 L265 205 L215 205 Z" fill="#e03131"/><line x1="240" y1="180" x2="240" y2="120" stroke="#495057" stroke-width="5"/><path d="M243 122 L272 176 L243 176 Z" fill="#fff"/>`+
    `<text x="90" y="140" font-family="Segoe UI" font-weight="900" font-size="90" fill="#e8590c" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,q-.3,'Où est<br>mon bateau&nbsp;?',miniC);
  return { clips,FIN,titre:'La bataille navale',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['B4',mq('A')-q,mq('quatre')-q],['D2',mq('B',2)-q,mq('deux')-q],['D3',mq('C')-q,mq('trois')-q]],
      tete:[[r+.1,'Réponse '],[tB,'B !']],reponse:rep,suite:[] },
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
      else if(T<com){ T>=tToucheR?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
