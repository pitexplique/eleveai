/* ============================================================
   Série Ti Margo, figures planes + angles CE1 (lot 6) — SHORT 08 : « La copie du drapeau » (micro ce1_figure_construire), 06/12/2026.
   Voix (« on continue » du 06/12) : manim/voix/margo-fa-ce1-construire-short.json.
   En classe, au tableau, un drapeau rectangle sur un quadrillage ; deux copains le copient sur leur cahier.
   Q : le modèle (5 carreaux de long, 3 de haut) et trois copies : A (6 de long), B (2 de haut), C (pareille) → C.
   Réponse : les carreaux de la C se comptent (5, puis 3) ; sur la A, la colonne en trop clignote ; sur la B, la rangée qui manque.
   Commentaire : un carré de 3 carreaux de côté, combien de petits carreaux dedans ? Dessins communs : quadrillageRD (lot 5), figureFA, coteFA, marqueFA.
   Ceinture blanche.
   ============================================================ */

/* Les couleurs du drapeau, rangée par rangée (du haut vers le bas) */
const COUL_FA8=['#ff8787','#ffe066','#74c0fc'];
/* UN DRAPEAU SUR UN QUADRILLAGE : G = {x, y, s, cols, rows} (quadrillageRD sans lettres ni nombres) ; le drapeau part du nœud (i0, j0) (j de BAS en haut),
   w carreaux de long, h de haut ; u (0 → 1) = la copie en cours (carreaux coloriés colonne par colonne ; le bord paraît quand c'est fini) ;
   lit:[[i,j,v]] éclaire des carreaux (jaune) ; rouge:[[i,j,v]] les rougit ; manque:{i,j,w,v} = la rangée qui manque, en pointillés rouges. */
function grilleDrapeauFa8E(c,G,{i0=1,j0=1,w=5,h=3,fond='#fff',trait='#74c0fc',lw=3,u=1,bord='#343a40',lwB=7,lit=[],rouge=[],manque=null,z=1}={}){
  if(z<=0) return; const k=Math.min(1.08,z), s=G.s, W=G.cols*s, H=G.rows*s, cx=G.x+W/2, cy=G.y+H/2;
  c.save(); c.translate(cx,cy); c.scale(k,k); c.translate(-cx,-cy);
  const cases={}, n=Math.round(Math.min(1,Math.max(0,u))*w*h); let m=0;
  for(let i=i0;i<i0+w;i++) for(let r=0;r<h;r++){ if(m++<n) cases[LETTRES_RD[i]+(j0+h-r)]={coul:COUL_FA8[r%3]}; }
  quadrillageRD(c,G,{fond,trait,lw,lettres:false,nombres:false,cases});
  const cel=(i,j)=>[G.x+i*s,G.y+(G.rows-j)*s];
  for(const [i,j,v] of lit){ if(!(v>0)) continue; const [x,y]=cel(i,j); c.fillStyle=`rgba(255,212,59,${.85*Math.min(1,v)})`; c.fillRect(x+3,y+3,s-6,s-6);
    c.strokeStyle='#f08c00'; c.lineWidth=5; c.strokeRect(x+4,y+4,s-8,s-8); }
  for(const [i,j,v] of rouge){ if(!(v>0)) continue; const [x,y]=cel(i,j); c.fillStyle=`rgba(224,49,49,${.85*Math.min(1,v)})`; c.fillRect(x+3,y+3,s-6,s-6); c.strokeStyle='#c92a2a'; c.lineWidth=4; c.strokeRect(x+3,y+3,s-6,s-6); }
  if(manque&&manque.v>0){ const [x,y]=cel(manque.i,manque.j), v=Math.min(1,manque.v); c.fillStyle=`rgba(255,201,201,${.6*v})`; c.fillRect(x+3,y+3,manque.w*s-6,s-6);
    c.save(); c.setLineDash([14,10]); c.strokeStyle=`rgba(224,49,49,${v})`; c.lineWidth=7; c.strokeRect(x+4,y+4,manque.w*s-8,s-8); c.restore(); }
  if(u>=1){ const p=(i,j)=>[G.x+i*s,G.y+(G.rows-j)*s]; figureFA(c,[p(i0,j0+h),p(i0+w,j0+h),p(i0+w,j0),p(i0,j0)],{coul:null,trait:bord,lw:lwB,ombre:false}); }
  c.restore(); }
/* La classe : le mur, le grand tableau vert ; le bureau des élèves en bas (plateau à partir de yB) */
function classeFa8E(c){ c.fillStyle='#fff3bf'; c.fillRect(0,0,1056,720);
  c.fillStyle='#8a5a2b'; c.beginPath(); c.roundRect(170,8,716,322,16); c.fill();
  c.fillStyle='#2f5d50'; c.fillRect(186,22,684,294); c.fillStyle='rgba(255,255,255,.06)'; c.fillRect(186,22,684,60); }
function bureauFa8E(c,yB=540){ c.fillStyle='#c08552'; c.fillRect(0,yB,1056,720-yB); c.fillStyle='#a5703f'; c.fillRect(0,yB,1056,14);
  c.strokeStyle='rgba(90,50,20,.22)'; c.lineWidth=3; for(let y=yB+40;y<720;y+=44){ c.beginPath(); c.moveTo(0,y); c.quadraticCurveTo(528,y+8,1056,y); c.stroke(); } }
/* UN COPAIN en buste derrière le bureau (yBas = le plateau), la tête penchée sur son cahier ; couettes:true = une copine */
function copainFa8E(c,x,yBas,s=1,{pull='#e8590c',cheveux='#3b2314',peau='#c68642',couettes=false,T=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle=pull; c.beginPath(); c.roundRect(-80,-230,160,250,42); c.fill();
  c.strokeStyle=pull; c.lineWidth=32; c.lineCap='round';
  c.beginPath(); c.moveTo(-58,-196); c.lineTo(-96,-90); c.lineTo(-70,10); c.moveTo(58,-196); c.lineTo(96,-90); c.lineTo(70,10); c.stroke();
  c.fillStyle=peau; c.fillRect(-16,-262,32,40); c.beginPath(); c.arc(0,-300,54,0,7); c.fill();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-312,57,Math.PI*1.02,Math.PI*1.98); c.fill(); c.beginPath(); c.ellipse(0,-352,46,16,0,0,7); c.fill();
  if(couettes) for(const sg of [-1,1]){ c.fillStyle=cheveux; c.beginPath(); c.ellipse(sg*68,-292,20,40,sg*.35,0,7); c.fill();
    c.fillStyle='#e64980'; c.beginPath(); c.arc(sg*56,-322,9,0,7); c.fill(); }
  /* les yeux OUVERTS, le regard baissé vers le cahier ; un clignement de temps en temps ; petit sourire appliqué */
  const cligne=((T%3.4)+3.4)%3.4<.16;
  c.strokeStyle='#212529'; c.lineWidth=5; c.lineCap='round';
  if(cligne){ c.beginPath(); c.arc(-20,-298,8,.15*Math.PI,.85*Math.PI); c.moveTo(28,-296); c.arc(20,-298,8,.15*Math.PI,.85*Math.PI); c.stroke(); }
  else for(const ex of [-20,20]){ c.fillStyle='#fff'; c.beginPath(); c.ellipse(ex,-300,10,11,0,0,7); c.fill(); c.lineWidth=2.5; c.stroke();
    c.fillStyle='#212529'; c.beginPath(); c.arc(ex,-295,6,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(ex+2,-298,2,0,7); c.fill(); }
  c.strokeStyle='#a0522d'; c.lineWidth=4; c.beginPath(); c.arc(0,-276,10,.2*Math.PI,.8*Math.PI); c.stroke();
  c.fillStyle='rgba(255,135,135,.4)'; c.beginPath(); c.arc(-34,-280,9,0,7); c.arc(34,-280,9,0,7); c.fill();
  c.restore(); }
/* La main qui écrit (le crayon), posée sur le cahier en (x, y) */
function mainFa8E(c,x,y,{peau='#c68642',pull='#e8590c',T=0}={}){ const dx=Math.sin(T*8)*7, dy=Math.cos(T*6)*4;
  c.strokeStyle=pull; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(x+40,y-60); c.lineTo(x+14+dx,y-14+dy); c.stroke();
  c.strokeStyle='#fab005'; c.lineWidth=9; c.beginPath(); c.moveTo(x+dx,y+dy); c.lineTo(x+30+dx,y-44+dy); c.stroke();
  c.fillStyle=peau; c.beginPath(); c.arc(x+12+dx,y-18+dy,16,0,7); c.fill(); }
/* La main VERTE de Ti Margo qui copie aussi (le bras monte du bas de l'image), crayon sur le cahier en (x, y) */
function mainMargoFa8E(c,x,y,T=0){ const dx=Math.sin(T*8)*7, dy=Math.cos(T*6)*4, V='#7cc242', VF='#4f8a1f';
  c.lineCap='round'; c.strokeStyle=VF; c.lineWidth=30; c.beginPath(); c.moveTo(x+90,720); c.quadraticCurveTo(x+70,y+40,x+14+dx,y-14+dy); c.stroke();
  c.strokeStyle=V; c.lineWidth=24; c.beginPath(); c.moveTo(x+90,722); c.quadraticCurveTo(x+70,y+40,x+14+dx,y-14+dy); c.stroke();
  c.fillStyle='#4f8a1f'; for(const [a,b] of [[66,60],[50,30],[78,96]]){ c.beginPath(); c.arc(x+a,y+b,3.5,0,7); c.fill(); }
  c.strokeStyle='#fab005'; c.lineWidth=9; c.beginPath(); c.moveTo(x+dx,y+dy); c.lineTo(x+30+dx,y-44+dy); c.stroke();
  c.fillStyle=V; c.beginPath(); c.arc(x+12+dx,y-18+dy,17,0,7); c.fill(); c.strokeStyle=VF; c.lineWidth=3; c.stroke();
  for(const [a,b] of [[-6,-30],[4,-36],[24,-30]]){ c.fillStyle=V; c.beginPath(); c.arc(x+12+dx+a*.6,y-18+dy+b*.6,7,0,7); c.fill(); } }
/* Une page de cahier (blanche, marge rouge) derrière un quadrillage G */
function pageFa8E(c,G,m=22){ const W=G.cols*G.s, H=G.rows*G.s; c.fillStyle='rgba(0,0,0,.16)'; c.beginPath(); c.roundRect(G.x-m+8,G.y-m+9,W+2*m,H+2*m,14); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.roundRect(G.x-m,G.y-m,W+2*m,H+2*m,14); c.fill(); }

FILMS['construire']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':5.385,'01-question':11.15,'01b-reponse':10.515,'02-commentaire':10.725,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;} #carte .q{font-size:46px;} body.repFa8 #carte .q{margin-bottom:36px;font-size:42px!important;} body.repFa8 #carte #pause{display:none;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tEn0=m0('En'), tCopie0=m0('copie'), tDrapeau0=m0('drapeau'), tQuadr0=m0('quadrillage');
  const mq=(w,n=1)=>mot('01-question',w,n), tModeleQ=mq('modèle'), tCopiesQ=mq('copies'), tLaquelleQ=mq('Laquelle'), tAQ=mq('A'), tBQ=mq('B'), tCQ=mq('C');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tC=mr('C'), tCompteR=mr('compte'), tCinqR=mr('cinq'), tCarreaux1R=mr('carreaux'), tTroisR=mr('trois'),
    tModeleR=mr('modèle'), tAR=mr('A'), tLongueR=mr('longue'), tBR=mr('B'), tBasseR=mr('basse');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToiC=mc('toi'), tCarreC=mc('carré'), tTroisC=mc('trois'), tCoteC=mc('côté'), tCombienC=mc('Combien'), tDis=mc('Dis-le');
  const finTitre=tEn0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e';
  /* le modèle (en haut) et les trois copies (en bas) */
  const G0={x:352,y:20,s:56,cols:7,rows:5};
  const MC=8, GC=[{x:26,y:334,s:40,cols:8,rows:5},{x:388,y:334,s:40,cols:7,rows:5},{x:710,y:334,s:40,cols:8,rows:5}];   /* feuilles 18..354, 380..676, 702..1038 */
  const DIM=[[6,3],[5,2],[5,3]], I0=[1,1,2];   /* A trop longue, B trop basse, C juste (C : 2 colonnes à gauche, pour son « 3 ») */
  const XL=GC.map(G=>G.x+G.cols*G.s/2), YL=588;
  /* les cahiers de l'accroche (sur le bureau) et le quadrillage du tableau */
  const GT={x:364,y:28,s:47,cols:7,rows:6};
  const GK=[{x:81,y:572,s:34,cols:7,rows:4},{x:737,y:572,s:34,cols:7,rows:4},{x:409,y:572,s:34,cols:7,rows:4}];   /* la copine, le copain, Ti Margo (au milieu) */

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : un carré de 3 carreaux de côté, sur le cahier */
      c.fillStyle='#e7f5ff'; c.fillRect(0,0,1056,720);
      const G={x:258,y:170,s:90,cols:6,rows:5}; pageFa8E(c,G,30);
      quadrillageRD(c,G,{fond:'#fff',trait:'#74c0fc',lw:3,lettres:false,nombres:false});
      const N=(i,j)=>[G.x+i*G.s,G.y+(G.rows-j)*G.s];
      if(T>=tCarreC) figureFA(c,[N(1,1),N(4,1),N(4,4),N(1,4)],{coul:null,trait:'#c2255c',lw:9,u:entreE(T,tCarreC,tCoteC+.3),ombre:false});
      if(T>=tTroisC) coteFA(c,...N(1,1),...N(4,1),'3',{dec:-50,taille:66,vis:zoom(T,tTroisC,.45),coul:ROSE});
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,528,90,58,{z:zoom(T,tToiC,.45),coul:'#c92a2a'});
      if(T>=tCombienC){ const [,b]=N(2.5,2.5); rondNombreE(c,'?',932,b,60,{z:zoom(T,tCombienC,.5),coul:ORANGE}); }
      tab.maj(); return; }

    if(T>=q){ /* le modèle en haut, les trois copies en bas ; à la réponse, on compte les carreaux */
      const enR=T>=r; c.fillStyle='#e7f5ff'; c.fillRect(0,0,1056,720);
      const zm=enR?1:zoom(T,q+.15,.45);
      if(zm>0){ pageFa8E(c,G0,18);
        grilleDrapeauFa8E(c,G0,{i0:1,j0:1,w:5,h:3,z:zm});
        if(enR&&T>=tModeleR){ coteFA(c,G0.x+G0.s,G0.y+G0.s,G0.x+6*G0.s,G0.y+G0.s,'5',{dec:34,taille:54,vis:zoom(T,tModeleR,.45),coul:ROSE});
          coteFA(c,G0.x+G0.s,G0.y+4*G0.s,G0.x+G0.s,G0.y+G0.s,'3',{dec:30,taille:50,vis:zoom(T,tModeleR,.45),coul:BLEU}); }
        if(T>=tModeleQ) etiquetteME(c,'le modèle',170,150,52,{z:zoom(T,tModeleQ,.45),coul:'#495057',lueur:enR&&T>=tModeleR&&T<tAR?1:0}); }
      GC.forEach((G,k)=>{ const t=enR?0:tCopiesQ-.2+k*.25; if(T<t) return; const z=enR?1:zoom(T,t,.4), [w,h]=DIM[k];
        const dim=enR&&T>=tC&&k!==2&&!(k===0&&T>=tLongueR-.3)&&!(k===1&&T>=tBasseR-.3)?.55:1;
        c.save(); c.globalAlpha=dim; pageFa8E(c,G,MC);
        const i0=I0[k], opt={i0,j0:1,w,h,z};
        if(enR&&k===2){ const d1=(tCinqR-tCompteR)/5, l=[];
          for(let i=0;i<5;i++){ const ti=tCompteR+i*d1; if(T>=ti) l.push([i0+i,4,Math.min(1,entreE(T,ti,ti+.15))]); }
          for(let jj=0;jj<3;jj++){ const tj=tCarreaux1R+.3+jj*(tTroisR-tCarreaux1R-.3)/3; if(T>=tj&&jj>0) l.push([i0,4-jj,Math.min(1,entreE(T,tj,tj+.15))]); }
          opt.lit=T<tModeleR+.8?l:[]; }
        if(enR&&k===0&&T>=tLongueR-.3){ const v=.75+.25*Math.sin((T-tLongueR)*8); opt.rouge=[[6,2,v],[6,3,v],[6,4,v]]; }
        if(enR&&k===1&&T>=tBasseR-.3) opt.manque={i:1,j:4,w:5,v:.8+.2*Math.sin((T-tBasseR)*8)};
        grilleDrapeauFa8E(c,G,opt); c.restore();
        if(enR&&k===2){ const x0=G.x+i0*G.s; if(T>=tCinqR) coteFA(c,x0,G.y+G.s,x0+5*G.s,G.y+G.s,'5',{dec:22,taille:48,vis:zoom(T,tCinqR,.45),coul:ROSE});
          if(T>=tTroisR) coteFA(c,x0,G.y+4*G.s,x0,G.y+G.s,'3',{dec:36,taille:48,vis:zoom(T,tTroisR,.45),coul:BLEU}); }
      });
      /* les lettres sous les copies ; les marques à la réponse */
      [['A',0,tAQ],['B',1,tBQ],['C',2,tCQ]].forEach(([l,k,t])=>{ if(T>=t||enR) rondNombreE(c,l,XL[k],YL,46,{z:enR?1:zoom(T,t,.5),coul:enR&&l==='C'?VERT:'#e8590c',fond:'rgba(255,255,255,.95)'}); });
      if(enR&&T>=tModeleR) marqueFA(c,XL[2]+105,YL,true,{s:56,u:entreE(T,tModeleR,tModeleR+.5)});
      if(enR&&T>=tLongueR){ marqueFA(c,XL[0]+105,YL,false,{s:56,u:entreE(T,tLongueR,tLongueR+.5)}); etiquetteME(c,'trop longue',XL[0]-10,YL+92,46,{z:zoom(T,tLongueR,.45),coul:'#c92a2a'}); }
      if(enR&&T>=tBasseR){ marqueFA(c,XL[1]+105,YL,false,{s:56,u:entreE(T,tBasseR,tBasseR+.5)}); etiquetteME(c,'trop basse',XL[1]-10,YL+92,46,{z:zoom(T,tBasseR,.45),coul:'#c92a2a'}); }
      if(!enR&&T>=tLaquelleQ) rondNombreE(c,'?',930,140,62,{z:zoom(T,tLaquelleQ,.5),coul:ORANGE});
      tab.maj(); return; }

    /* l'accroche : la classe ; au tableau, le drapeau sur le quadrillage ; deux copains le copient sur leur cahier */
    if(T<finTitre){ tab.maj(); return; }
    classeFa8E(c);
    grilleDrapeauFa8E(c,GT,{i0:1,j0:2,w:5,h:3,fond:'#2f5d50',trait:'rgba(255,255,255,.55)',lw:2.5,bord:'#ffffff',lwB:6});
    const CP=[{x:200,pull:'#e8590c',cheveux:'#3b2314',peau:'#c68642',couettes:true},{x:856,pull:'#1c7ed6',cheveux:'#212529',peau:'#8d5524',couettes:false}];
    CP.forEach((p,k)=>copainFa8E(c,p.x,560,.92,{...p,T:T+k*1.3}));
    bureauFa8E(c,545);
    const u=entreE(T,tCopie0,tQuadr0+1.2);
    const VIT=[1,.85,.92];
    GK.forEach((G,k)=>{ pageFa8E(c,G,14); grilleDrapeauFa8E(c,G,{i0:1,j0:0,w:5,h:3,u:Math.min(1,u*VIT[k]),lwB:5});
      const n=Math.min(15,Math.round(u*VIT[k]*15)), col=1+Math.min(4,Math.floor(n/3)), mx=G.x+(col+.5)*G.s, my=G.y+G.rows*G.s*.55;
      if(k<2) mainFa8E(c,mx,my,{...CP[k],T:T+k}); else mainMargoFa8E(c,mx,my,T+2); });
    if(T>=tDrapeau0) etiquetteME(c,'un drapeau',528,385,54,{z:zoom(T,tDrapeau0,.45),coul:ROSE});
    if(T>=tQuadr0) etiquetteME(c,'le quadrillage',528,475,54,{z:zoom(T,tQuadr0,.45),coul:BLEU});
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Voici le modèle,'),qd('et trois copies.'),qd(`Laquelle est juste${NBSP}?`)];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rd=dit('01b-reponse'); rd(`Réponse C${NBSP}!`);
  const rep=[rd(`Je compte${NBSP}:`),rd('cinq carreaux,'),rd('et trois carreaux,'),rd('comme le modèle.'),rd('La A est trop longue.'),rd('La B est trop basse.')];

  const miniC=`<svg width="330" height="280" viewBox="0 0 330 280"><rect width="330" height="280" rx="24" fill="#fff"/>`+
    `<g stroke="#74c0fc" stroke-width="2">`+[0,1,2,3,4,5,6,7].map(i=>`<line x1="${20+i*30}" y1="40" x2="${20+i*30}" y2="220"/>`).join('')+
    [0,1,2,3,4,5,6].map(j=>`<line x1="20" y1="${40+j*30}" x2="230" y2="${40+j*30}"/>`).join('')+`</g>`+
    `<rect x="50" y="70" width="150" height="30" fill="#ff8787"/><rect x="50" y="100" width="150" height="30" fill="#ffe066"/><rect x="50" y="130" width="150" height="30" fill="#74c0fc"/>`+
    `<rect x="50" y="70" width="150" height="90" fill="none" stroke="#343a40" stroke-width="6"/>`+
    `<text x="285" y="175" font-family="Segoe UI" font-weight="900" font-size="100" fill="#e67700" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,q-.3,'Quelle copie<br>est juste&nbsp;?',miniC);
  return { clips,FIN,titre:'La copie du drapeau',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['',tq('A'),tq('A')],['',tq('B'),tq('B')],['',tq('C'),tq('C')]],
      tete:[[r+.1,'Réponse '],[tC,'C !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T); document.body?.classList?.toggle('repFa8',T>=r&&T<com); /* carte de réponse : air au choix A */
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansF});
      if(T>=finTitre&&T<f) tiMargoCoteE();

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q) g.montre();
      else if(T<r) g.reflechit();
      else if(T<com){ T>=tModeleR?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
