/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 03 : « Les caisses du pêcheur » (notion « Voir et compter jusqu'à 10 »,
   micro gs_quantite_associer), 16/12/2026. Voix (« Go, lance » du 16/12) : manim/voix/margo-gs-associer-paysage.json.
   Marc, pêcheur au bonnet rouge. Une caisse de 3 poissons : je compte (chaque poisson compté est RANGÉ dans le haut de la caisse),
   Marc lève 3 doigts, puis écrit le chiffre 3 à la craie sur l'ardoise de la caisse. Poissons, doigts, chiffre : le même nombre.
   Le quai : 10 caisses, autant de poissons que leur chiffre, chaque chiffre paraît quand il est dit ; 10 s'écrit avec deux chiffres.
   Q1 : une caisse de 8 poissons en vrac, gros et petits ; trois ardoises A 8, B 3, C 6 → A.
   Q2 : Marc écrit 4 ; trois caisses A rouge (3), B bleue (5), C verte (4) → C. Compte à rebours 10 s. Rien à lire sauf les chiffres.
   Pendant une question, la carte est à droite : on dessine à GAUCHE (x < 470). Dessins nouveaux : fonctions locales suffixées AS.
   ============================================================ */

/* ---- Les dessins de l'épisode (suffixe AS) ---- */
/* Un poisson qu'on peut tourner (a, en radians) : relit poissonE (idriss-dessins.js) */
function poissonAS(c,x,y,L,coul,{dir=1,a=0,z=1,lueur=0,T=0,k=0,alpha=1}={}){ if(z<=0||alpha<=0) return; c.save(); c.globalAlpha=alpha; c.translate(x,y); c.rotate(a);
  poissonE(c,0,0,L,coul,{dir,z,lueur,T,k}); c.restore(); }
/* Une caisse de pêcheur vue de DESSUS : (x, y) = le centre ; w × h ; le fond de glace ; coul = le bois peint (sinon bois) */
function caisseAS(c,x,y,w,h,{coul=null,lueur=0,z=1}={}){ if(z<=0) return; c.save(); c.translate(x,y); const k=Math.min(1.15,z); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(-w/2-18,-h/2-18,w+36,h+36,22); c.fill(); }
  c.fillStyle='rgba(0,0,0,.25)'; c.beginPath(); c.roundRect(-w/2+7,-h/2+9,w,h,12); c.fill();
  c.fillStyle=coul||'#c08550'; c.strokeStyle='#5c3d0a'; c.lineWidth=5; c.beginPath(); c.roundRect(-w/2,-h/2,w,h,12); c.fill(); c.stroke();
  const b=Math.max(12,Math.min(w,h)*.09);
  c.strokeStyle='rgba(0,0,0,.28)'; c.lineWidth=3; c.beginPath(); c.moveTo(-w/2+4,-h/2+b/2); c.lineTo(w/2-4,-h/2+b/2); c.moveTo(-w/2+4,h/2-b/2); c.lineTo(w/2-4,h/2-b/2); c.stroke();
  c.fillStyle='#e7f5ff'; c.strokeStyle='rgba(0,0,0,.3)'; c.beginPath(); c.roundRect(-w/2+b,-h/2+b,w-2*b,h-2*b,7); c.fill(); c.stroke();
  c.fillStyle='rgba(165,216,255,.75)'; for(const [u,v,s] of [[-.32,-.22,.07],[.3,.28,.06],[.05,.33,.05],[-.12,.05,.045],[.36,-.3,.05]]){ const r=Math.min(w,h)*s; c.beginPath(); c.roundRect(u*w-r,v*h-r,2*r,2*r,r*.35); c.fill(); }
  c.fillStyle='#495057'; for(const [u,v] of [[-1,-1],[1,-1],[-1,1],[1,1]]){ c.beginPath(); c.arc(u*(w/2-b/2),v*(h/2-b/2),3.5,0,7); c.fill(); }
  c.restore(); }
/* Une ardoise à la craie, cadre de bois : (x, y) = le centre ; txt est ÉCRIT de gauche à droite quand u va de 0 à 1 (la craie suit) */
function ardoiseAS(c,x,y,w,h,{txt='',u=1,lueur=0,z=1,ficelle=false,coul='#f8f9fa',taille=null,coul2=null}={}){ if(z<=0) return; c.save(); c.translate(x,y); const k=Math.min(1.15,z); c.scale(k,k);
  if(ficelle){ c.strokeStyle='#5c3d0a'; c.lineWidth=3; c.beginPath(); c.moveTo(-w*.3,-h/2+6); c.lineTo(0,-h/2-h*.28); c.lineTo(w*.3,-h/2+6); c.stroke(); c.fillStyle='#495057'; c.beginPath(); c.arc(0,-h/2-h*.28,5,0,7); c.fill(); }
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(-w/2-16,-h/2-16,w+32,h+32,20); c.fill(); }
  c.fillStyle='rgba(0,0,0,.25)'; c.beginPath(); c.roundRect(-w/2+5,-h/2+7,w,h,10); c.fill();
  c.fillStyle='#8a5a2b'; c.beginPath(); c.roundRect(-w/2,-h/2,w,h,10); c.fill();
  const b=Math.max(8,Math.min(w,h)*.09); c.fillStyle='#24382c'; c.beginPath(); c.roundRect(-w/2+b,-h/2+b,w-2*b,h-2*b,6); c.fill();
  if(txt&&u>0){ const t=taille||(h-2*b)*.84; c.font=`700 ${Math.round(t)}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle';
    const tw=c.measureText(txt).width, v=Math.min(1,u);
    c.save(); c.beginPath(); c.rect(-tw/2-6,-h/2,(tw+12)*v,h); c.clip();
    if(coul2&&txt.length===2){ const w1=c.measureText(txt[0]).width; c.textAlign='left'; c.fillStyle=coul; c.fillText(txt[0],-tw/2,t*.05); c.fillStyle=coul2; c.fillText(txt[1],-tw/2+w1,t*.05); }
    else { c.fillStyle=coul; c.fillText(txt,0,t*.05); }
    c.restore();
    if(v<1){ c.save(); c.translate(-tw/2-6+(tw+12)*v,t*.1); c.rotate(-.6); c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=2; c.beginPath(); c.roundRect(-7,-46,14,46,4); c.fill(); c.stroke(); c.restore(); } }
  c.restore(); }
/* Marc, le pêcheur : la personne simple (personneGS), un ciré bleu, des bottes jaunes, un bonnet rouge à pompon */
function marcAS(c,x,yBas,s=1,{bras=0}={}){ personneGS(c,x,yBas,s,{haut:'#1864ab',tablier:false,cheveux:'#343a40',peau:'#d9a066',bras});
  c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='#fab005'; c.strokeStyle='rgba(0,0,0,.3)'; c.lineWidth=3; c.beginPath(); c.roundRect(-30,-46,26,46,5); c.roundRect(4,-46,26,46,5); c.fill(); c.stroke();
  c.fillStyle='#e03131'; c.beginPath(); c.arc(0,-360,47,Math.PI,0); c.fill();
  c.fillStyle='#c92a2a'; c.beginPath(); c.roundRect(-50,-372,100,20,8); c.fill();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.arc(0,-410,18,0,7); c.fill();
  c.restore(); }
/* Le petit bateau de pêche (sans numéro : rien à lire) : (x, yEau) = le milieu de la coque sur l'eau */
function bateauAS(c,x,yEau,s,T){ c.save(); c.translate(x,yEau+3*Math.sin(T*1.6)); c.rotate(.03*Math.sin(T*1.3)); c.scale(s,s);
  c.fillStyle='#8a5a2b'; c.fillRect(-64,-180,9,160);
  c.strokeStyle='rgba(73,80,87,.7)'; c.lineWidth=2; c.beginPath(); for(let k=0;k<5;k++){ c.moveTo(-58,-170+k*12); c.lineTo(-120+k*6,-30); } c.stroke();
  c.fillStyle='#f8f9fa'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.roundRect(0,-92,84,72,6); c.fill(); c.stroke();
  c.fillStyle='#74c0fc'; c.fillRect(14,-78,24,22); c.fillRect(48,-78,24,22);
  c.fillStyle='#e03131'; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=4; c.beginPath(); c.moveTo(-145,-22); c.lineTo(145,-22); c.lineTo(112,30); c.lineTo(-122,30); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#f8f9fa'; c.fillRect(-136,-14,270,7); c.restore(); }
/* Le port au matin : ciel, soleil qui se lève, la mer, le quai de bois à partir de yQuai */
function portAS(c,T,{yQuai=470,bateau=true,bx=860}={}){ const yMer=yQuai-170;
  const g=c.createLinearGradient(0,-200,0,yMer); g.addColorStop(0,'#a5d8ff'); g.addColorStop(1,'#ffe8cc'); c.fillStyle=g; c.fillRect(-200,-200,1456,yMer+200);
  if(yMer>60){ c.fillStyle='rgba(255,212,59,.35)'; c.beginPath(); c.arc(170,yMer,80,Math.PI,0); c.fill(); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(170,yMer,52,Math.PI,0); c.fill(); }
  c.fillStyle='#4dabf7'; c.fillRect(-200,yMer,1456,yQuai-yMer);
  c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=3;
  for(let j=0;j<4;j++){ const y=yMer+22+j*38; if(y>yQuai-8) break; for(let i=-1;i<12;i++){ const x=i*110+((T*18+j*47)%110); c.beginPath(); c.arc(x,y,16,Math.PI*1.15,Math.PI*1.85); c.stroke(); } }
  if(bateau) bateauAS(c,bx,yMer+80,.95,T);
  c.fillStyle='#b07a45'; c.fillRect(-200,yQuai,1456,1000);
  c.strokeStyle='rgba(107,58,16,.45)'; c.lineWidth=3; for(let y=yQuai+44;y<730;y+=44){ c.beginPath(); c.moveTo(-200,y); c.lineTo(1256,y); c.stroke(); }
  c.fillStyle='#6b3a10'; c.fillRect(-200,yQuai,1456,12); }
/* Une bulle de parole (« le dire ») : trois ondes sonores */
function direAS(c,x,y,s=1,{z=1,lueur=0}={}){ if(z<=0) return; c.save(); c.translate(x,y); c.scale(s*Math.min(1.15,z),s*Math.min(1.15,z));
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.ellipse(0,0,96,66,0,0,7); c.fill(); }
  c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.ellipse(0,0,78,50,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(-30,42); c.lineTo(-58,74); c.lineTo(-4,48); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#fff'; c.fillRect(-32,36,30,12);
  c.strokeStyle='#e8590c'; c.lineWidth=6; c.lineCap='round'; for(const r of [14,28,42]){ c.beginPath(); c.arc(-34,0,r,-.7,.7); c.stroke(); } c.lineCap='butt';
  c.restore(); }
function anneauAS(c,x,y,r){ c.strokeStyle='#e03131'; c.lineWidth=7; c.setLineDash([14,10]); c.beginPath(); c.arc(x,y,r,0,7); c.stroke(); c.setLineDash([]); }
/* Des poissons qu'on compte : P = [x, y, L, dir, a] en vrac ; R = [x, y] la place une fois compté (rangé, tête à droite, taille Lr) */
function poissonsComptesAS(c,T,P,R,touch,dits,{Lr=null,lueur=0,coul0=0,glow=null}={}){ let main=null;
  P.forEach(([x,y,L,dir,a],i)=>{ const tr=touch?trajetGS(T,i,touch,dits):{u:0,main:false}, u=tr.u;
    const [px,py]=sautE([x,y],R?R[i]:[x,y],u,45), LL=L+((Lr||L)-L)*u;
    poissonAS(c,px,py,LL,COUL_POISSON[(i+coul0)%10],{dir:u>.5?1:dir,a:a*(1-u),T,k:i,lueur:glow?glow(i,u):lueur});
    if(tr.main&&u<.25) main=[x+L*.08,y-6]; });
  if(main) mainToucheGS(c,main[0],main[1],1);
  return touch?nbDitGS(T,dits):0; }
/* n poissons rangés dans une caisse w × h centrée en (x, y) : [x, y, L, dir, a] */
function rangerAS(n,x,y,w,h){ const rows=n<=3?1:(n<=6?2:3), cols=Math.ceil(n/rows), iw=w*.8, ih=h*.76;
  const L=Math.min(iw/cols*.86,ih/rows*1.7,110), P=[];
  for(let i=0;i<n;i++){ const r=Math.floor(i/cols), k=i%cols, nr=Math.min(cols,n-r*cols);
    P.push([x+(k-(nr-1)/2)*iw/cols,y+(r-(rows-1)/2)*ih/rows,L,(i%2?-1:1),0]); }
  return P; }
/* Les dessins des choix en SVG : une ardoise avec un chiffre ; une caisse peinte avec ses poissons */
const ardoiseSvgAS=(d,h=96)=>`<svg width="${Math.round(h*1.25)}" height="${h}" viewBox="0 0 110 88" style="vertical-align:middle"><rect x="3" y="3" width="104" height="82" rx="10" fill="#8a5a2b"/><rect x="12" y="12" width="86" height="64" rx="6" fill="#24382c"/><text x="55" y="67" font-family="Segoe UI" font-weight="700" font-size="60" fill="#f8f9fa" text-anchor="middle">${d}</text></svg>`;
function caisseSvgAS(coul,n,h=110){ const W=96,H=120; let s=`<svg width="${Math.round(W*h/H)}" height="${h}" viewBox="0 0 ${W} ${H}" style="vertical-align:middle"><rect x="3" y="3" width="${W-6}" height="${H-6}" rx="12" fill="${coul}" stroke="#212529" stroke-width="3"/><rect x="21" y="21" width="${W-42}" height="${H-42}" rx="6" fill="#e7f5ff"/>`;
  for(let i=0;i<n;i++){ const y=26+(i+.5)*(H-52)/n, x=W/2+(i%2?-5:5);
    s+=`<g transform="translate(${x} ${y})"><path d="M-14 0 L-24 -8 L-24 8 Z" fill="${COUL_POISSON[i%10]}" stroke="#495057" stroke-width="1.5"/><ellipse cx="2" cy="0" rx="17" ry="7.5" fill="${COUL_POISSON[i%10]}" stroke="#495057" stroke-width="1.5"/><circle cx="11" cy="-2" r="2" fill="#212529"/></g>`; }
  return s+'</svg>'; }

FILMS['associer']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':13.125,'01-compter':16.71,'02-trois-facons':9.48,'03-quai':15.15,'04-question':15.825,'04b-reponse':27.89,
    '05-question':17.155,'05b-reponse':24.41,'06-appris':12.33,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-compter':1.2,'02-trois-facons':1.2,'03-quai':1.4,
    '04-question':10.4,'04b-reponse':1.4,'05-question':10.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {mot}=voixDe(A);
  const [acc,cpt,tf,qu,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#titre{font-size:52px;} #carte .choix{font-size:60px!important;min-height:100px;line-height:1.08;} #carte .q{font-size:72px!important;line-height:1.12;} #carte #pause{font-size:64px;}'; document.head.append(css);

  const NB=['un','deux','trois','quatre','cinq','six','sept','huit','neuf','dix'];
  const m0=(w,k=1)=>mot('00-accroche',w,k), tPort0=m0('port'), tMarc0=m0('Marc'), tPoissons0=m0('poissons'), tVoir0=m0('voir'), tEcrire0=m0('écrire');
  const m1=(w,k=1)=>mot('01-compter',w,k);
  const dits1=NB.slice(0,3).map(w=>m1(w)), touch1=dits1.map((t,k)=>k===0?t-.55:m1('encore',k));
  const tTroisP1=m1('trois',2), tLeve1=m1('lève'), tDoigts1=m1('doigts'), tArdoise1=m1("l'ardoise"), tChiffre1=m1('chiffre'), tTroisF1=m1('trois',4);
  const m2=(w,k=1)=>mot('02-trois-facons',w,k), tPoissons2=m2('poissons'), tDoigts2=m2('doigts'), tChiffre2=m2('chiffre'), tTrois2=m2('trois',3),
    tMeme2=m2('même'), tVoir2=m2('voir'), tMontrer2=m2('montrer'), tDire2=m2('dire'), tEcrire2=m2("l'écrire");
  const m3=(w,k=1)=>mot('03-quai',w,k), tCaisses3=m3('caisses'), dits3=NB.map(w=>m3(w)), tDixB3=m3('dix',2), tDeux3=m3('deux',2);
  const mq1=(w,k=1)=>mot('04-question',w,k), tPoseQ1=mq1('pose'), tCombienQ1=mq1('Combien'), tPoissonsQ1=mq1('poissons'), tMontreQ1=mq1('Montre-le');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tA1=mr1('A');
  const dits4=NB.slice(0,8).map(w=>mr1(w)), touch4=dits4.map((t,k)=>k===0?t-.55:mr1('encore',k));
  const tHuitP1=mr1('huit',2), tChiffreR1=mr1('chiffre'), tHuitW1=mr1('huit',3), tTroisR1=mr1('trois',2), tSixR1=mr1('six',2), tMal1=mr1('mal');
  const mq2=(w,k=1)=>mot('05-question',w,k), tEcritQ2=mq2('écrit'), tQuatreQ2=mq2('quatre'), tCaisseQ2=mq2('caisse'), tQuatre3Q2=mq2('quatre',3),
    tPoissonsQ2=mq2('poissons'), tMontreQ2=mq2('Montre'), tRougeQ2=mq2('rouge'), tBleueQ2=mq2('bleue'), tVerteQ2=mq2('verte');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tC2=mr2('C'), tVerte2=mr2('verte');
  const dits5=NB.slice(0,4).map(w=>mr2(w)), touch5=dits5.map((t,k)=>k===0?t-.55:mr2('encore',k));
  const tQuatreP2=mr2('quatre',2), tDoigtsR2=mr2('doigts'), tChiffreR2=mr2('chiffre'), tMemeR2=mr2('même'), tRouge2=mr2('rouge'), tManque2=mr2('manque'), tBleue2=mr2('bleue'), tTrop2=mr2('trop');
  const mA=(w,k=1)=>mot('06-appris',w,k), tObjetsA=mA('objets'), tDoigtsA=mA('doigts'), tDireA=mA('dire'), tChiffreA=mA('chiffre'), tMemeA=mA('même');
  const finTitre=tPort0-.1;
  const lu=(T,t,d=1.3)=>T>=t&&T<t+d?1:0;

  /* 01 : la caisse de trois poissons (en vrac en bas ; comptés, rangés en haut) */
  const P1=[[113,450,178,1,.2],[302,462,140,-1,-.25],[528,425,156,1,.15]], R1=[[70,290],[290,290],[510,290]];
  /* Q1 : huit poissons en vrac, gros et petits, dans la caisse (x < 470) ; comptés, rangés en deux rangs en haut */
  const P4=[[64,350,135,1,.1],[280,345,100,-1,-.12],[530,350,130,1,.08],[160,424,95,-1,-.12],[405,424,140,1,-.06],[586,430,90,-1,.12],[62,490,115,1,.06],[280,490,100,-1,-.1]];
  const R4=[[57,225],[227,225],[397,225],[567,225],[57,320],[227,320],[397,320],[567,320]];
  /* Q2 : trois caisses peintes, rouge 3, bleue 5, verte 4 (x < 470) */
  const CQ2=[[30,'#e03131',3],[296,'#1c7ed6',5],[562,'#2f9e44',4]], YQ2=492, WQ2=232, HQ2=396;
  const P5=[[562,391,100,1,0],[562,459,104,-1,0],[562,527,98,1,0],[562,595,104,-1,0]], R5=P5.map(([x,y])=>[x,y]);
  /* n poissons en colonne dans une caisse haute (Q2) : écart de 66 px, centrés */
  const colonne=(n,x)=>Array.from({length:n},(_,i)=>[x+(i%2?-14:14),YQ2+(i-(n-1)/2)*66,118,i%2?-1:1,0]);

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris : des poissons, des doigts, le dire, le chiffre, reliés */
      portAS(c,T,{yQuai:120,bateau:false});
      /* les trois dessins sont là dès le début, pâles ; chacun s'allume quand la voix le dit */
      const pale=(t,f)=>{ c.save(); c.globalAlpha=T>=t?1:.3; f(T>=t?zoom(T,t,.45):1); c.restore(); };
      pale(tObjetsA,z=>{ caisseAS(c,180,390,312,320,{z,lueur:lu(T,tObjetsA)||(T>=tMemeA?1:0)});
        [[300,200],[390,180],[480,200]].forEach(([y,L],i)=>poissonAS(c,180,y,L,COUL_POISSON[i],{dir:i%2?-1:1,T,k:i})); });
      pale(tDoigtsA,()=>mainLeveeE(c,528,508,2.4,3,'#4dabf7',{lueur:lu(T,tDoigtsA)||(T>=tMemeA?.7:0)}));
      if(T>=tDireA) direAS(c,528,86,.95,{z:zoom(T,tDireA,.45),lueur:lu(T,tDireA)});
      pale(tChiffreA,z=>ardoiseAS(c,876,390,312,264,{txt:T>=tChiffreA?'3':'',z,lueur:lu(T,tChiffreA)||(T>=tMemeA?1:0)}));
      if(T>=tMemeA){ lienE(c,[346,390],[420,390],entreE(T,tMemeA,tMemeA+.5),'#ffd43b'); lienE(c,[636,390],[712,390],entreE(T,tMemeA+.2,tMemeA+.7),'#ffd43b'); }
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=qu){ /* 03 : le quai, dix caisses rangées ; chaque chiffre paraît quand il est dit */
      portAS(c,T,{yQuai:-40,bateau:false});
      /* cinq caisses en grand, puis les cinq suivantes */
      const v=douxE(entreE(T,dits3[5]-.75,dits3[5]-.15));
      for(let k=0;k<10;k++){ const page=k<5?0:1, j=k%5, dx=1100*(page-v); if(Math.abs(dx)>=1099) continue;
        const u=page?1:douxE(entreE(T,qu,qu+.7)); if(u<=0) continue;
        const x=(j<3?183+j*345:355+(j-3)*346)+dx-(1-u)*300, y=j<3?122:482, gl=lu(T,dits3[k],1.1);
        caisseAS(c,x,y,318,206,{lueur:gl});
        rangerAS(k+1,x,y,318,206).forEach(([px,py,L,d],i)=>poissonAS(c,px,py,L*.84,COUL_POISSON[(i+k)%10],{dir:1,T,k:i+k}));
        ardoiseAS(c,x,y+170,k===9?150:126,102,{txt:T>=dits3[k]?String(k+1):'',z:1,ficelle:true,lueur:gl}); }
      if(T>=tDixB3){ c.fillStyle='rgba(0,0,0,.45)'; c.fillRect(-200,-200,1456,1120);
        const deux=T>=tDeux3;
        ardoiseAS(c,528,360,420,300,{txt:'10',z:zoom(T,tDixB3,.45),coul:deux?'#ffd43b':'#f8f9fa',coul2:deux?'#74c0fc':null,taille:210});
        if(deux){ anneauAS(c,470,362,92*Math.min(1,zoom(T,tDeux3,.5))); anneauAS(c,590,362,92*Math.min(1,zoom(T,tDeux3+.25,.5))); } }
      tab.maj(); return; }
    if(T>=tf){ /* 02 : poissons, doigts, chiffre : le même nombre */
      portAS(c,T,{yQuai:600,bateau:false});
      const carte=(x,t,lum)=>{ const z=zoom(T,t,.4); if(z<=0) return false; c.save(); c.translate(x,385); c.scale(Math.min(1.12,z),Math.min(1.12,z));
        if(lum>0){ c.fillStyle=`rgba(255,212,59,${.55*lum})`; c.beginPath(); c.roundRect(-166,-236,332,472,36); c.fill(); }
        c.fillStyle='#fff'; c.strokeStyle='#17452a'; c.lineWidth=6; c.beginPath(); c.roundRect(-150,-220,300,440,28); c.fill(); c.stroke(); c.restore(); return true; };
      const tous=T>=tMeme2&&T<tVoir2?1:0;
      if(carte(180,tPoissons2,tous||lu(T,tVoir2))) [[260,200],[385,170],[510,195]].forEach(([y,L],i)=>poissonAS(c,180,y,L,COUL_POISSON[i],{dir:i%2?-1:1,T,k:i}));
      if(carte(528,tDoigts2,tous||lu(T,tMontrer2))) mainLeveeE(c,528,505,2.35,3,'#4dabf7');
      if(carte(876,tChiffre2,tous||lu(T,tEcrire2))) ardoiseAS(c,876,385,264,226,{txt:T>=tTrois2?'3':'',z:1});
      if(T>=tMeme2){ lienE(c,[334,385],[374,385],entreE(T,tMeme2,tMeme2+.4),'#ffd43b'); lienE(c,[682,385],[722,385],entreE(T,tMeme2+.2,tMeme2+.6),'#ffd43b'); }
      if(T>=tDire2) direAS(c,528,66,.85,{z:zoom(T,tDire2,.45),lueur:lu(T,tDire2)});
      tab.maj(); return; }
    if(T>=cpt){ /* 01 : je compte les poissons de la caisse, Marc lève trois doigts et écrit 3 */
      portAS(c,T,{yQuai:190,bateau:false});
      caisseAS(c,290,360,740,380);
      const n=poissonsComptesAS(c,T,P1,R1,touch1,dits1,{Lr:164,lueur:T>=tTroisP1&&T<tTroisP1+1.3?1:0});
      ardoiseAS(c,290,638,200,138,{txt:'3',u:entreE(T,tChiffre1,tTroisF1+.3),ficelle:true,lueur:T>=tTroisF1?1:0});
      marcAS(c,885,705,1.15,{bras:T>=tLeve1?.6:0});
      if(T>=tLeve1) mainLeveeE(c,979,463,1.45,3,'#1864ab',{lueur:T>=tDoigts1&&T<tArdoise1?.7:0});
      if(n) bulleNbGS(c,290,88,n,{r:72,z:Math.min(1.08,zoom(T,dits1[n-1],.45)),lueur:T>=tTroisP1?1:0});
      tab.maj(); return; }
    /* l'accroche : le port au matin, le bateau ; Marc descend sur le quai ; ses caisses, chacune avec une ardoise */
    portAS(c,T,{yQuai:440,bateau:true,bx:500});
    if(T>=tPoissons0) [[180,540],[512,540]].forEach(([x,y],j)=>{ const z=zoom(T,tPoissons0+j*.2,.45); if(z<=0) return;
      caisseAS(c,x,y,306,200,{z,lueur:lu(T,tVoir0,1.2)}); rangerAS(j?4:3,x,y,306,200).forEach(([px,py,L,d],i)=>poissonAS(c,px,py,L*.84,COUL_POISSON[i+j*3],{dir:1,T,k:i}));
      ardoiseAS(c,x,y+134,112,80,{ficelle:true,lueur:lu(T,tEcrire0,1.2)}); });
    if(T>=tMarc0){ const u=douxE(entreE(T,tMarc0,tMarc0+1.6)); marcAS(c,1010-150*u,700-Math.abs(Math.sin(u*Math.PI*3))*16,1.3,{bras:T>=tMarc0+1.8&&T<tMarc0+3.2?.5:0}); }
    tab.maj();
  }

  /* Q1 (x < 470) : Marc pose la caisse de huit poissons ; la réponse : je compte et je range ; Marc écrit 8 */
  function question1(c,T){ const enR=T>=r1; portAS(c,T,{yQuai:150,bateau:false});
    const u=douxE(entreE(T,tPoseQ1-.35,tPoseQ1+.35)); if(u<=0) return;
    c.save(); c.translate(0,-(1-u)*740);
    caisseAS(c,310,350,772,416,{lueur:enR&&T>=tHuitP1&&T<tHuitP1+1.3?1:0});
    const n=poissonsComptesAS(c,T,P4,R4,enR?touch4:null,dits4,{Lr:134});
    ardoiseAS(c,310,642,190,126,{txt:'8',u:enR?entreE(T,tChiffreR1,tHuitW1+.3):0,ficelle:true,lueur:enR&&T>=tHuitW1?1:0});
    c.restore();
    if(!enR) return;
    if(n) bulleNbGS(c,310,70,n,{r:58,z:Math.min(1.06,zoom(T,dits4[n-1],.45)),lueur:T>=tHuitP1?1:0});
    if(T>=tTroisR1){ ardoiseAS(c,70,70,142,110,{txt:'3',z:zoom(T,tTroisR1,.45)}); }
    if(T>=tSixR1){ ardoiseAS(c,550,70,142,110,{txt:'6',z:zoom(T,tSixR1,.45)}); }
    if(T>=tMal1){ croixE(c,70,70,96,entreE(T,tMal1,tMal1+.5)); croixE(c,550,70,96,entreE(T,tMal1+.2,tMal1+.7)); }
  }
  /* Q2 (x < 470) : Marc écrit 4 ; trois caisses peintes ; la réponse : je compte la verte ; quatre doigts et le chiffre 4 */
  function question2(c,T){ const enR=T>=r2; portAS(c,T,{yQuai:-40,bateau:false});
    if(T>=tEcritQ2) ardoiseAS(c,enR?325:296,140,enR?250:300,enR?200:226,{txt:'4',u:entreE(T,tQuatreQ2-.3,tQuatreQ2+.3),z:zoom(T,tEcritQ2,.45),
      lueur:(!enR&&(lu(T,tQuatreQ2)||lu(T,tQuatre3Q2)))||(enR&&T>=tChiffreR2)?1:0});
    if(T<tCaisseQ2-.6&&!enR) return;
    CQ2.forEach(([x,coul,nb],j)=>{ const z=enR?1:zoom(T,tCaisseQ2-.6+j*.15,.45); if(z<=0) return;
      const gl=enR?((j===2&&(T>=tC2&&T<tC2+1.4||T>=tQuatreP2))||(j===0&&T>=tRouge2&&T<tBleue2)||(j===1&&T>=tBleue2)?1:0)
                  :lu(T,[tRougeQ2,tBleueQ2,tVerteQ2][j],1.2);
      caisseAS(c,x,YQ2,WQ2,HQ2,{coul,z,lueur:gl});
      if(z<1) return;
      if(j===2) poissonsComptesAS(c,T,P5,R5,enR?touch5:null,dits5,{Lr:104,coul0:4});
      else colonne(nb,x).forEach(([px,py,L,d],i)=>poissonAS(c,px,py,L*.84,COUL_POISSON[(i+j*3)%10],{dir:d,T,k:i}));
    });
    if(!enR) return;
    const n=nbDitGS(T,dits5);
    if(n) bulleNbGS(c,588,140,n,{r:84,z:Math.min(1.08,zoom(T,dits5[n-1],.45)),lueur:T>=tQuatreP2?1:0});
    if(T>=tDoigtsR2) mainLeveeE(c,55,206,1.4,4,'#2f9e44',{lueur:T>=tDoigtsR2&&T<tMemeR2+1?.7:0});
    if(T>=tManque2){ c.save(); c.globalAlpha=.9; c.strokeStyle='#ffd43b'; c.lineWidth=6; c.setLineDash([10,8]);
      c.beginPath(); c.ellipse(30,YQ2+130,52,22,0,0,7); c.stroke(); c.setLineDash([]); c.restore(); anneauAS(c,30,YQ2+130,64); }
    if(T>=tTrop2){ const [px,py]=colonne(5,296)[4]; anneauAS(c,px,py,66); }
  }

  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:10,bonne:0,tBon:tA1-r1,
      phrase:[phraseE('🐟 ?',[tCombienQ1,tPoissonsQ1])],pause:[phraseE('✋',[tMontreQ1])],
      choix:[[ardoiseSvgAS(8),tqa('A'),tqa('huit')],[ardoiseSvgAS(3),tqa('B'),tqa('trois')],[ardoiseSvgAS(6),tqa('C'),tqa('six')]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:[phraseE('8 🐟',[tHuitP1,tHuitP1])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:10,bonne:2,tBon:tC2-r2,
      phrase:[phraseE('4 🐟 ?',[tQuatre3Q2,tPoissonsQ2,tPoissonsQ2])],pause:[phraseE('✋',[tMontreQ2])],
      choix:[[caisseSvgAS('#e03131',3),tqb('A',2),tqb('rouge')],[caisseSvgAS('#1c7ed6',5),tqb('B'),tqb('bleue')],[caisseSvgAS('#2f9e44',4),tqb('C'),tqb('verte')]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE('4 🐟',[tQuatreP2,tQuatreP2])],suite:[] }
  ];

  miniPaysageE(outils,tf+4,`Combien de<br>poissons${NBSP}?<div style="font-size:150px;margin-top:10px">🐟🐟🐟</div>`);
  return { clips,FIN,titre:'Les caisses du pêcheur',ceinture:0,finTitre,groupes:[],finClip:'07-abonne',
    cuts:[finTitre,cpt,tf,qu,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      if(dansF) scene.x+=.32;
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) T>=tMemeA?g.pouce():g.montre();
      else g.ouvre();

      /* pendant une question et sa réponse, la caméra s'approche : Ti Margo est hors champ */
      if(T>=q1&&T<ap&&!window.MINI){ scene.x=-30; scene.cacherOmbre=true; cam.x=1.85; cam.y=2.75; cam.d=3.58; cam.e=0; }
      else scene.cacherOmbre=false;

      if(window.MINI){ scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
