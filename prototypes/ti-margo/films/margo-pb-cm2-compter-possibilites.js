/* ============================================================
   Série Ti Margo, problèmes CM2 (lot 6 de la fin du CM2) — SHORT 53 : « Le motocross », 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-pb-cm2-compter-possibilites-short.json.
   3 autocollants 2, 5, 7, on en colle 2 : A 9, B 3, C 6 → C (25, 27, 52, 57, 72, 75 ; 3 × 2 = 6). À toi : avec le 8 en plus.
   Ceinture blanche. Dessins propres à l'épisode (suffixe PB53).
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formulePB53(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`;
  let ws=parts.map(p=>c.measureText(p[1]).width), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W);
  if(k<1){ taille*=k; c.font=`800 ${taille}px "Segoe UI"`; ws=parts.map(p=>c.measureText(p[1]).width); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.textAlign='left'; c.textBaseline='middle'; let xx=x-W/2;
  parts.forEach((p,i)=>{ if(T>=p[0]){ c.fillStyle=p[2]||coul; c.fillText(p[1],xx,y+taille*.04); } xx+=ws[i]; }); c.restore(); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqPB53(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Le petit Ti Margo dessiné : (x, yBas) = ses pieds ; ≈ 215 px à s = 1 */
function margoPB53(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  const V='#7cc242', VF='#2b8a3e', JA='#ffe066'; c.lineCap='round'; c.lineJoin='round';
  c.strokeStyle=V; c.lineWidth=18; c.beginPath(); c.moveTo(-22,-70); c.quadraticCurveTo(-95,-60,-100,-20); c.quadraticCurveTo(-102,6,-76,4); c.stroke();
  for(const [sg,coul] of [[-1,VF],[1,V]]){ c.strokeStyle=coul; c.lineWidth=17; c.beginPath(); c.moveTo(0,-62); c.lineTo(sg*14,-32); c.lineTo(sg*14+4,-4); c.stroke();
    c.fillStyle=coul; c.beginPath(); c.ellipse(sg*14+12,-4,16,7,0,0,7); c.fill(); }
  c.strokeStyle=VF; c.lineWidth=13; c.beginPath(); c.moveTo(-8,-120); if(guidon) c.lineTo(66,-104); else c.lineTo(-38,-90); c.stroke();
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(0,-98,34,50,.12,0,7); c.fill(); c.stroke();
  c.fillStyle=JA; c.beginPath(); c.ellipse(14,-94,15,36,.12,0,7); c.fill();
  if(maillot){ c.fillStyle=maillot; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=4; c.beginPath(); c.roundRect(-34,-138,68,72,16); c.fill(); c.stroke(); }
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(22,-166,44,34,0,0,7); c.fill(); c.stroke();
  for(const [ex,ey] of [[6,-196],[40,-194]]){ c.fillStyle=V; c.beginPath(); c.arc(ex,ey,17,0,7); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex,ey-1,12,0,7); c.fill(); c.fillStyle='#1c3f7a'; c.beginPath(); c.arc(ex+3,ey,7,0,7); c.fill();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex+5,ey-3,2.5,0,7); c.fill(); }
  if(coiffe==='chapeau'){ c.fillStyle='#d9b36c'; c.strokeStyle='#8a6d3b'; c.lineWidth=3; c.beginPath(); c.ellipse(22,-211,66,12,0,0,7); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-12,-213); c.quadraticCurveTo(-6,-256,22,-250); c.quadraticCurveTo(50,-256,56,-213); c.closePath(); c.fill(); c.stroke(); }
  if(coiffe==='casque'){ c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.lineWidth=4; c.beginPath(); c.moveTo(-28,-206); c.quadraticCurveTo(-22,-254,24,-254); c.quadraticCurveTo(70,-252,76,-206); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='#fff'; c.lineWidth=5; for(const k of [-4,24,52]){ c.beginPath(); c.moveTo(k,-240); c.lineTo(k,-220); c.stroke(); } }
  if(coiffe==='bonnet'){ c.save(); c.translate(0,-14); c.fillStyle=teinte; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=4; c.beginPath(); c.moveTo(-26,-210); c.quadraticCurveTo(-22,-266,24,-268); c.quadraticCurveTo(70,-266,74,-210); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-34,-222,116,22,11); c.fill(); c.stroke(); c.beginPath(); c.arc(24,-276,16,0,7); c.fill(); c.stroke(); c.restore(); }
  if(coiffe==='oreillettes'){ c.save(); c.translate(0,-8); c.fillStyle=teinte; c.strokeStyle='#1b2a41'; c.lineWidth=4; c.beginPath(); c.moveTo(-28,-204); c.quadraticCurveTo(-22,-250,24,-250); c.quadraticCurveTo(70,-248,74,-204); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-24,-206); c.quadraticCurveTo(-34,-170,-14,-138); c.stroke(); c.fillStyle='#f8f9fa'; c.beginPath(); c.ellipse(-22,-170,15,19,0,0,7); c.fill(); c.stroke(); c.fillStyle=teinte; c.beginPath(); c.ellipse(-22,-170,7,10,0,0,7); c.fill(); c.restore(); }
  if(coiffe==='casquette'){ c.save(); c.translate(0,-8); c.fillStyle=teinte; c.strokeStyle='#1b2a41'; c.lineWidth=4; c.beginPath(); c.moveTo(-28,-206); c.quadraticCurveTo(-22,-252,22,-252); c.quadraticCurveTo(60,-250,64,-206); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(30,-214); c.quadraticCurveTo(84,-226,116,-204); c.quadraticCurveTo(84,-198,30,-204); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#f8f9fa'; c.beginPath(); c.arc(22,-252,6,0,7); c.fill(); c.stroke(); c.restore(); }
  if(echarpe){ c.fillStyle=echarpe; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=4; c.beginPath(); c.roundRect(-22,-146,74,24,12); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-16,-132,24,62,8); c.fill(); c.stroke(); }
  if(coiffe==='foulard'){ c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=4; c.beginPath(); c.moveTo(-30,-204); c.quadraticCurveTo(-18,-250,24,-248); c.quadraticCurveTo(66,-248,72,-206); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-28,-208); c.quadraticCurveTo(-52,-160,-44,-112); c.lineTo(-18,-126); c.quadraticCurveTo(-24,-160,-12,-204); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='#e67700'; c.lineWidth=7; c.beginPath(); c.moveTo(-30,-207); c.lineTo(72,-207); c.stroke(); }
  c.strokeStyle='#5c1f0e'; c.lineWidth=5; c.beginPath(); c.arc(38,-160,18,.1*Math.PI,.7*Math.PI); c.stroke();
  c.strokeStyle=V; c.lineWidth=13; c.beginPath(); c.moveTo(10,-120); if(guidon) c.lineTo(74,-100); else { c.lineTo(48,-112); c.lineTo(70,-140); } c.stroke();
  c.restore(); }
const COLLPB53={2:'#e03131',5:'#1c7ed6',7:'#2f9e44',8:'#ae3ec9'};
/* Un AUTOCOLLANT rond au chiffre n, (x, y) = le centre */
function collePB53(c,x,y,r,n,{lueur=0}={}){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.6*lueur})`; c.beginPath(); c.arc(x,y,r*1.28,0,7); c.fill(); } c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke(); c.fillStyle=COLLPB53[n]; c.beginPath(); c.arc(x,y,r*.86,0,7); c.fill(); ecrire(c,String(n),x,y+r*.05,r*1.25,'#fff'); }
/* Une PLAQUE à deux places, (x, y) = le centre, w = sa largeur ; a, b = les chiffres (null = vide) */
function plaquePB53(c,x,y,w,a,b,{lueur=0}={}){ const h=w*.6; if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*lueur})`; c.beginPath(); c.roundRect(x-w/2-10,y-h/2-10,w+20,h+20,24); c.fill(); } c.fillStyle='#fff3bf'; c.strokeStyle='#212529'; c.lineWidth=Math.max(4,w*.02); c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,w*.09); c.fill(); c.stroke(); [a,b].forEach((n,i)=>{ const X=x+(i-.5)*w*.45; if(n) collePB53(c,X,y,w*.2,n); else { c.strokeStyle='#868e96'; c.lineWidth=4; c.setLineDash([10,9]); c.beginPath(); c.arc(X,y,w*.19,0,7); c.stroke(); c.setLineDash([]); } }); }
/* La PISTE de terre et ses bosses */
function pistePB53(c){ c.fillStyle='#bfe3ff'; c.fillRect(0,0,1056,720); c.fillStyle='#8ccf7e'; c.beginPath(); c.moveTo(0,430); c.quadraticCurveTo(260,340,528,420); c.quadraticCurveTo(800,480,1056,390); c.lineTo(1056,720); c.lineTo(0,720); c.fill(); c.fillStyle='#b97a45'; c.beginPath(); c.moveTo(0,600); c.lineTo(620,600); c.quadraticCurveTo(760,600,850,500); c.quadraticCurveTo(900,470,960,530); c.quadraticCurveTo(1000,570,1056,570); c.lineTo(1056,720); c.lineTo(0,720); c.fill(); c.fillStyle='#8f5a2e'; for(let k=0;k<22;k++){ c.beginPath(); c.ellipse((k*173)%1040,640+(k*47)%70,9,4,0,0,7); c.fill(); } }
/* La MOTO de cross, (x, y) = le sol sous le milieu ; sa plaque avant est vide */
function rouePB53(c,x,y,r,T){ c.fillStyle='#212529'; c.beginPath(); for(let k=0;k<32;k++){ const a=k*Math.PI/16+T*6, q=k%2?r:r*1.09; c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q); } c.closePath(); c.fill(); c.fillStyle='#dee2e6'; c.beginPath(); c.arc(x,y,r*.66,0,7); c.fill(); c.strokeStyle='#868e96'; c.lineWidth=3; for(let k=0;k<5;k++){ const a=T*6+k*Math.PI/5; c.beginPath(); c.moveTo(x-Math.cos(a)*r*.66,y-Math.sin(a)*r*.66); c.lineTo(x+Math.cos(a)*r*.66,y+Math.sin(a)*r*.66); c.stroke(); } c.fillStyle='#495057'; c.beginPath(); c.arc(x,y,r*.15,0,7); c.fill(); }
function motoPB53(c,x,y,s,T){ c.save(); c.translate(x,y); c.scale(s,s); c.lineCap='round'; c.lineJoin='round'; rouePB53(c,-118,-58,58,T); rouePB53(c,132,-58,58,T); c.strokeStyle='#495057'; c.lineWidth=13; c.beginPath(); c.moveTo(-118,-58); c.lineTo(-20,-82); c.stroke(); c.strokeStyle='#ced4da'; c.beginPath(); c.moveTo(132,-58); c.lineTo(84,-206); c.stroke(); c.fillStyle='#495057'; c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.roundRect(-44,-126,92,70,14); c.fill(); c.stroke(); c.strokeStyle='#adb5bd'; c.lineWidth=12; c.beginPath(); c.moveTo(-20,-66); c.quadraticCurveTo(-80,-64,-120,-118); c.stroke();
  c.fillStyle='#e8590c'; c.strokeStyle='#7a2e05'; c.lineWidth=4; c.beginPath(); c.moveTo(-172,-178); c.lineTo(-70,-156); c.lineTo(10,-160); c.quadraticCurveTo(56,-196,90,-190); c.lineTo(62,-118); c.lineTo(-60,-124); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.roundRect(-140,-182,150,22,10); c.fill(); c.fillStyle='#e8590c'; c.beginPath(); c.moveTo(80,-152); c.quadraticCurveTo(150,-156,198,-112); c.quadraticCurveTo(146,-134,86,-132); c.closePath(); c.fill(); c.stroke(); c.restore(); }
function guidonPB53(c,x,y,s){ c.save(); c.translate(x,y); c.scale(s,s); c.strokeStyle='#212529'; c.lineWidth=11; c.lineCap='round'; c.beginPath(); c.moveTo(86,-206); c.lineTo(60,-226); c.stroke(); c.restore(); plaquePB53(c,x+122*s,y-232*s,100*s,null,null); }

FILMS['compter-possibilites']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.105,'01-question':15.685,'01b-reponse':13.48,'02-commentaire':6.355,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['compter-possibilites'];
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix de la carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[s.length>14?ix[i]+1:ix[i+1]-1][0]]); };

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;font-size:58px!important;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', GRIS='#495057';
  const XG=528, m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const finTitre=m0('Pour')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqPB53(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formulePB53(c,T,parts,x,y,taille,o);
    const enR=T>=r&&T<com;
    if(T<q){ pistePB53(c); const sx=400, sy=640+5*Math.sin(T*9), z=1.28; motoPB53(c,sx,sy,z,T); margoPB53(c,sx-64*z,sy-112*z,1.15*z*.86,{guidon:true,maillot:'#1c7ed6',coiffe:'casque'}); guidonPB53(c,sx,sy,z); { const u=.99*z, X=sx-64*z, Y=sy-112*z; c.fillStyle='rgba(116,192,252,.5)'; c.strokeStyle='#212529'; c.lineWidth=7; c.beginPath(); c.roundRect(X-12*u,Y-214*u,78*u,40*u,14); c.fill(); c.stroke(); }
      et(m0('moto'),'moto de cross',250,70,54,VERT); et(m0('trois'),'3 autocollants',770,70,54,BLEU); [[2,m0('deux')],[5,m0('cinq')],[7,m0('sept')]].forEach(([n,t],k)=>{ if(T>=t) collePB53(c,800+k*0+(k-1)*0+k*95-45,215,42*Math.min(1.1,zoom(T,t,.35)),n); }); tab.maj(); return; }
    c.fillStyle='#1f3b2c'; c.fillRect(0,0,1056,720);
    if(T>=com){ et(mc('toi'),`À toi${NBSP}!`,XG,68,58,ORANGE); [2,5,7,8].forEach((n,k)=>{ if(T>=(k<3?mc('avec'):mc('quatrième'))) collePB53(c,213+k*210,255,82,n,{lueur:k===3?1:0}); }); et(mc('autocollant'),'avec le 8 en plus',XG,430,58,BLEU); et(mc('Réponds')-.6,`combien de numéros${NBSP}?`,XG,600,66,ROSE,{lueur:1}); tab.maj(); return; }
    if(!enR){ [2,5,7].forEach((n,k)=>collePB53(c,150,130+k*150,62,n)); if(T>=mq("J'en")) plaquePB53(c,650,235,470,null,null); et(mq('deux'),'un seul autocollant de chaque',650,450,44,BLEU,{maxW:720}); et(mq('Combien'),`combien de numéros${NBSP}?`,XG,610,64,ROSE,{lueur:1}); tab.maj(); return; }
    const t1=mr('Trois'), t2=mr('deux'), t6=mr('six'); [[2,[5,7]],[5,[2,7]],[7,[2,5]]].forEach(([a,bs],i)=>{ const x=190+i*338; if(T>=t1+i*.3) collePB53(c,x,62,46,a); bs.forEach((b,j)=>{ const t=t2+i*.22+j*.1; if(T<t) return; plaquePB53(c,x,180+j*145,205,a,b,{lueur:T>=mr('vingt-cinq')&&((a===2&&b===5)||(a===5&&b===2&&T>=mr('cinquante-deux')))?1:0}); }); });
    et(mr('choix'),'1er chiffre : 3 choix',260,434,42,BLEU,{maxW:480}); et(t2,'2e chiffre : 2 choix',795,434,42,ORANGE,{maxW:480});
    fo([[mr('Trois',2),'3'],[mr('fois'),' × '],[mr('deux',2),'2'],[t6,' = 6',VERT]],XG,558,74,{lueur:T>=t6&&T<mr('A')?1:0});
    et(mr('répète'),'✗ A : 22, 55, 77 impossibles',265,670,38,ROUGE,{maxW:475}); et(mr('confond'),'✗ B : 25 et 52 confondus',795,668,38,ROUGE,{maxW:480});
    tab.maj();
  }

  const qd=dit('01-question');
  const phraseQ=[phraseE('2 autocollants.',[mq('deux'),mq('deux')]),phraseE('Combien de numéros',[mq('Combien'),mq('de'),mq('numéros')]),phraseE(`différents${NBSP}?`,[mq('différents')])];
  const rep=[phraseE('3 × 2 = 6',[mr('Trois',2),mr('fois'),mr('deux',2),mr('six'),mr('six')])];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`Combien de numéros<br>possibles${NBSP}?`,ardoiseMini([["2, 5, 7","#ffd43b"],["25, 52…","#ff8787"]]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"Le motocross",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf('C'),tBon:lettre('01b-reponse','C')-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',["9","3","6"]),
      tete:[[r+.1,'Réponse '],[lettre('01b-reponse','C'),'C !']],reponse:rep,suite:[] },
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
      else if(T<com) g.montre();
      else if(T<f){ T<tRepC?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
