/* ============================================================
   Série Ti Margo, repérage, symétrie et algorithmique CE2 (lot 6 de la fin du CE2) — SHORT 76 : « Le plan du parc animalier » (micro ce2_reperage_plan), 15/12/2026.
   Voix (« go » du 14/12) : manim/voix/margo-rsa-ce2-plan-short.json.
   Je visite un parc animalier ; sur le plan quadrillé (colonnes A B C D, lignes 1 2 3 4), les lions en B3, les zèbres en D3.
   Q : que peux-tu dire des lions et des zèbres ? A même colonne, B même case, C même ligne → C (même nombre, 3) ; une case entre eux (C3, le fossé).
   À toi : les girafes en C1 : même colonne que les lions (B3) ou que les flamants (C4) ? Dessins propres à l'épisode (suffixe Pl76). Ceinture blanche.
   ============================================================ */

function etiquetteLignesPl76(c,lignes,x,y,taille,{fond='#fff9db',coul='#212529',bord='#868e96',z=1,lueur=0}={}){ if(z<=0) return;
  const k=Math.min(1.15,z), t=taille*k, n=lignes.length; c.save(); c.font=`800 ${Math.round(t)}px "Segoe UI"`;
  const w=Math.max(...lignes.map(l=>c.measureText(l).width))+t*.8, pas=t*1.18, h=pas*n+t*.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,t*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle=bord; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,t*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; lignes.forEach((l,i)=>c.fillText(l,x,y+(i-(n-1)/2)*pas+t*.04)); c.restore(); }
/* Le parc : pelouse, allées claires, arbres ronds */
function parcPl76E(c){ c.fillStyle='#c0eb75'; c.fillRect(-200,-200,1456,1120); c.fillStyle='#f4e3c1';
  c.beginPath(); c.roundRect(560,-50,90,900,40); c.fill(); c.beginPath(); c.roundRect(-50,640,1200,70,30); c.fill();
  /* arbres hors de la colonne des étiquettes (relecture HD) : au-dessus du plan et dans le coin bas-gauche */
  for(const [x,y] of [[210,50],[450,50],[58,586]]){ c.fillStyle='#2f9e44'; c.beginPath(); c.arc(x,y,34,0,7); c.fill(); c.fillStyle='#2b8a3e'; c.beginPath(); c.arc(x-9,y-7,15,0,7); c.fill(); } }
/* Les animaux, en vignette ronde, centrés sur (x, y), rayon r */
function lionPl76(c,x,y,r){ c.fillStyle='#d9480f'; c.beginPath(); for(let k=0;k<16;k++){ const a=k/16*Math.PI*2, R=r*(k%2?.86:1); c.lineTo(x+Math.cos(a)*R,y+Math.sin(a)*R); } c.closePath(); c.fill();
  c.fillStyle='#ffc078'; c.beginPath(); c.arc(x,y+r*.05,r*.6,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(x-r*.22,y-r*.08,r*.08,0,7); c.arc(x+r*.22,y-r*.08,r*.08,0,7); c.fill();
  c.fillStyle='#862e9c'; c.beginPath(); c.moveTo(x-r*.12,y+r*.14); c.lineTo(x+r*.12,y+r*.14); c.lineTo(x,y+r*.3); c.closePath(); c.fill(); }
function zebrePl76(c,x,y,r){ c.fillStyle='#fff'; c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.ellipse(x,y+r*.1,r*.5,r*.78,0,0,7); c.fill(); c.stroke();
  for(const s of [-1,1]){ c.beginPath(); c.ellipse(x+s*r*.38,y-r*.68,r*.14,r*.3,s*.4,0,7); c.fill(); c.stroke(); }
  c.save(); c.beginPath(); c.ellipse(x,y+r*.1,r*.5,r*.78,0,0,7); c.clip(); c.lineWidth=r*.12; for(let k=-3;k<3;k++){ c.beginPath(); c.moveTo(x-r*.6,y+k*r*.26); c.lineTo(x+r*.6,y+k*r*.26+r*.12); c.stroke(); } c.restore();
  c.fillStyle='#495057'; c.beginPath(); c.ellipse(x,y+r*.62,r*.36,r*.24,0,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(x-r*.22,y-r*.15,r*.1,0,7); c.arc(x+r*.22,y-r*.15,r*.1,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(x-r*.22,y-r*.15,r*.05,0,7); c.arc(x+r*.22,y-r*.15,r*.05,0,7); c.fill(); }
function girafePl76(c,x,y,r){ c.fillStyle='#ffd43b'; c.strokeStyle='#a0612a'; c.lineWidth=3; c.beginPath(); c.ellipse(x,y+r*.1,r*.48,r*.7,0,0,7); c.fill(); c.stroke();
  c.strokeStyle='#a0612a'; c.lineWidth=5; for(const s of [-1,1]){ c.beginPath(); c.moveTo(x+s*r*.2,y-r*.55); c.lineTo(x+s*r*.28,y-r*.9); c.stroke(); c.fillStyle='#a0612a'; c.beginPath(); c.arc(x+s*r*.28,y-r*.92,r*.09,0,7); c.fill(); }
  c.fillStyle='#c4622d'; for(const [a,b] of [[-.25,-.25],[.2,-.05],[-.1,.35],[.28,.4]]){ c.beginPath(); c.arc(x+a*r,y+b*r,r*.11,0,7); c.fill(); }
  c.fillStyle='#212529'; c.beginPath(); c.arc(x-r*.2,y-r*.22,r*.07,0,7); c.arc(x+r*.2,y-r*.22,r*.07,0,7); c.fill(); }
function flamantPl76(c,x,y,r){ c.strokeStyle='#e64980'; c.lineWidth=r*.16; c.lineCap='round'; c.beginPath(); c.moveTo(x+r*.1,y+r*.1); c.bezierCurveTo(x+r*.5,y-r*.3,x-r*.3,y-r*.5,x,y-r*.75); c.stroke();
  c.fillStyle='#f783ac'; c.beginPath(); c.ellipse(x+r*.15,y+r*.3,r*.5,r*.32,-.2,0,7); c.fill();
  c.strokeStyle='#e64980'; c.lineWidth=4; c.beginPath(); c.moveTo(x+r*.1,y+r*.6); c.lineTo(x+r*.1,y+r*.95); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.moveTo(x+r*.05,y-r*.8); c.lineTo(x+r*.3,y-r*.7); c.lineTo(x+r*.05,y-r*.65); c.closePath(); c.fill(); }
const ANIMAUX_PL76={lions:lionPl76,zebres:zebrePl76,girafes:girafePl76,flamants:flamantPl76};
/* Le fossé (case C3) : de l'eau bleue avec des vaguelettes */
function fossePl76(c,x,y,s,u){ if(u<=0) return; c.globalAlpha=Math.min(1,u); c.fillStyle='#74c0fc'; c.fillRect(x-s/2+6,y-s/2+6,s-12,s-12);
  c.strokeStyle='#fff'; c.lineWidth=4; for(let k=-1;k<=1;k++){ c.beginPath(); c.arc(x-12,y+k*26,10,Math.PI*1.1,Math.PI*1.9); c.arc(x+12,y+k*26,10,Math.PI*1.1,Math.PI*1.9); c.stroke(); } c.globalAlpha=1; }

FILMS['plan']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':8.7,'01-question':13.135,'01b-reponse':9.5,'02-commentaire':11.215,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:56px;} #carte .q{font-size:46px!important;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tParc0=m0('parc'), tPlan0=m0('plan'), tLions0=m0('lions'), tB30=m0('trois'), tZebres0=m0('zèbres'), tD30=m0('trois',2);
  const mq=(w,k=1)=>mot('01-question',w,k), tLionsQ=mq('lions'), tZebresQ=mq('zèbres');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tC=mr('C'), tMeme=mr('Même'), tTrois=mr('trois'), tLigne=mr('ligne'), tCase=mr('case'), tEntre=mr('entre');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tGirC=mc('girafes'), tUnC=mc('un'), tColC=mc('colonne'), tLionsC=mc('lions'), tTroisC=mc('trois'), tFlamC=mc('flamants'), tQuatreC=mc('quatre'), tReponds=mc('Réponds');
  const finTitre=tParc0-.3;
  const ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e', ORANGE='#e67700';
  const G={x:112,y:105,s:110,cols:4,rows:4}, XC=820;
  const animal=(c,R,nom,i,j,{lueur=0,z=1}={})=>{ if(z<=0) return; const [x,y]=R.caseXY(i,j); if(lueur>0) haloRSA(c,x,y,52,lueur);
    c.save(); c.translate(x,y); const k=Math.min(1.15,z); c.scale(k,k); ANIMAUX_PL76[nom](c,0,0,40); c.restore(); };

  function dessiner(T){ const c=tab.c; tab.effacer(); parcPl76E(c);
    if(T>=com){ /* à toi : girafes C1, lions B3, flamants C4 : même colonne ? */
      const R=quadrillageRD(c,G,{cases:{'C1':{coul:'#fff3bf'},'B3':{coul:'#ffe8cc'},'C4':{coul:'#ffdeeb'}}});
      animal(c,R,'girafes',2,1,{lueur:T>=tGirC&&T<tUnC+1?1:0}); animal(c,R,'lions',1,3,{lueur:T>=tLionsC&&T<tTroisC+1?1:0}); animal(c,R,'flamants',2,4,{lueur:T>=tFlamC&&T<tQuatreC+1?1:0});
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,XC,70,54,{z:zoom(T,tToiC,.45),coul:ORANGE});
      if(T>=tUnC) etiquetteME(c,`girafes${NBSP}: C1`,XC,190,50,{z:zoom(T,tUnC,.45),coul:'#a0612a'});
      if(T>=tTroisC) etiquetteME(c,`lions${NBSP}: B3`,XC,310,50,{z:zoom(T,tTroisC,.45),coul:'#d9480f'});
      if(T>=tQuatreC) etiquetteME(c,`flamants${NBSP}: C4`,XC,430,50,{z:zoom(T,tQuatreC,.45),coul:'#e64980'});
      if(T>=tColC) etiquetteME(c,`même colonne${NBSP}?`,XC,570,48,{z:zoom(T,tColC,.45),coul:ROSE,lueur:1});
      tab.maj(); return; }

    if(T>=q){ /* les lions B3, les zèbres D3 ; en réponse : la ligne 3 s'allume ; C3, le fossé entre eux */
      const enR=T>=r;
      const R=quadrillageRD(c,G,{cases:{'B3':{coul:'#ffe8cc'},'D3':{coul:'#e9ecef'}},ligne:enR?{j:3,u:entreE(T,tMeme,tTrois+.3)}:null,lueurNombre:enR&&T>=tTrois?{3:1}:{}});
      if(enR){ const [x,y]=R.caseXY(2,3); fossePl76(c,x,y,G.s,entreE(T,tCase,tCase+.6)); }
      animal(c,R,'lions',1,3,{lueur:!enR&&T>=tLionsQ&&T<tLionsQ+1.2?1:0}); animal(c,R,'zebres',3,3,{lueur:!enR&&T>=tZebresQ&&T<tZebresQ+1.2?1:0});
      etiquetteME(c,`lions${NBSP}: B3`,XC,170,52,{coul:'#d9480f'}); etiquetteME(c,`zèbres${NBSP}: D3`,XC,290,52,{coul:'#495057'});
      if(!enR) etiquetteME(c,'?',XC,430,80,{z:zoom(T,tZebresQ,.45),coul:ROSE,lueur:1});
      else { if(T>=tMeme) etiquetteLignesPl76(c,[`même nombre${NBSP}:`,'même ligne'],XC,450,48,{z:zoom(T,tMeme,.45),coul:BLEU,lueur:T>=tLigne?1:0});
        if(T>=tCase) etiquetteLignesPl76(c,['une case','entre eux'],XC,620,44,{z:zoom(T,tCase,.45),coul:VERT}); }
      tab.maj(); return; }

    /* l'accroche : le parc ; le plan quadrillé s'ouvre ; les lions en B3, les zèbres en D3 */
    const pz=T>=tPlan0?zoom(T,tPlan0,.6):0;
    if(pz<=0){ animal(c,{caseXY:()=>[330,360]},'lions',0,0,{z:2.2}); animal(c,{caseXY:()=>[230,330]},'zebres',0,0); animal(c,{caseXY:()=>[430,300]},'girafes',0,0); }
    if(pz>0){ const R=quadrillageRD(c,G,{z:pz,cases:{'B3':{coul:'#ffe8cc',u:T>=tLions0?1:0},'D3':{coul:'#e9ecef',u:T>=tZebres0?1:0}}});
      if(pz>=1){ animal(c,R,'lions',1,3,{z:T>=tLions0?zoom(T,tLions0,.45):0,lueur:T>=tB30&&T<tZebres0?1:0}); animal(c,R,'zebres',3,3,{z:T>=tZebres0?zoom(T,tZebres0,.45):0,lueur:T>=tD30?1:0}); } }
    if(T>=tParc0&&T<tPlan0) etiquetteME(c,'un parc animalier',528,600,56,{z:zoom(T,tParc0,.45),coul:VERT});
    if(T>=tPlan0) etiquetteME(c,'le plan',XC,60,52,{z:zoom(T,tPlan0,.45),coul:BLEU});
    if(T>=tB30) etiquetteME(c,`lions${NBSP}: B3`,XC,200,52,{z:zoom(T,tB30,.45),coul:'#d9480f'});
    if(T>=tD30) etiquetteME(c,`zèbres${NBSP}: D3`,XC,330,52,{z:zoom(T,tD30,.45),coul:'#495057'});
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Que peux-tu dire'),qd('des lions'),qd(`et des zèbres${NBSP}?`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const rep=[phraseE('même ligne',[mr('même',2),tLigne])];

  const miniC=`<svg width="330" height="300" viewBox="0 0 330 300"><rect width="330" height="300" rx="24" fill="#c0eb75"/><rect x="60" y="30" width="240" height="200" fill="#fffdf5" stroke="#495057" stroke-width="4"/>`+
    `<rect x="60" y="80" width="240" height="50" fill="#a5d8ff"/><g stroke="#495057" stroke-width="3">`+[1,2,3].map(i=>`<line x1="${60+i*60}" y1="30" x2="${60+i*60}" y2="230"/>`).join('')+[1,2,3].map(j=>`<line x1="60" y1="${30+j*50}" x2="300" y2="${30+j*50}"/>`).join('')+`</g>`+
    `<circle cx="150" cy="105" r="20" fill="#d9480f"/><circle cx="150" cy="106" r="13" fill="#ffc078"/><ellipse cx="270" cy="106" rx="13" ry="20" fill="#fff" stroke="#212529" stroke-width="3"/>`+
    `<g font-family="Segoe UI" font-weight="900" font-size="30" fill="#1864ab" text-anchor="middle"><text x="90" y="268">A</text><text x="150" y="268">B</text><text x="210" y="268">C</text><text x="270" y="268">D</text></g></svg>`;
  poserMiniature(outils,q-.3,`Même ligne<br>ou colonne${NBSP}?`,miniC);
  return { clips,FIN,titre:'Le plan du parc animalier',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['même colonne',tq('A'),tq('colonne')],['même case',tq('B'),tq('case')],['même ligne',tq('C'),tq('ligne')]],
      tete:[[r+.1,'Réponse '],[tC,'C !']],reponse:rep,suite:[] },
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
      else if(T<com){ T>=tLigne?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
