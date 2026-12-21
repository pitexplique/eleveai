/* ============================================================
   Série Ti Margo, multiplication et division CM1 (lot 5 de la fin du CM1) — SHORT 47 : « Le rafting » (micro division_posee), 21/12/2026.
   Voix (« go » du 21/12) : manim/voix/margo-mu-cm1-division-posee-short.json.
   78 personnes, 6 par bateau : A 11, B 468, C 13 → C (78 ÷ 6 = 13). Commentaire : 84 ÷ 6.
   Ceinture blanche. Dessins propres à l'épisode (suffixe Mu47).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoMu47(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
/* Le bandeau du haut du short, OPAQUE, et sa ligne de calcul */
function bandeauMu47(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
/* Un BUSTE de personne, de face : (x, y) le centre du visage, r = le rayon ; pour compter des clients, des élèves… */
function busteMu47(c,x,y,r,{haut='#4dabf7',peau='#c68642',cheveux='#3b2314',z=1,alpha=1}={}){ if(z<=0||alpha<=0) return; const k=Math.min(1.06,z)*r/20; c.save(); c.globalAlpha=alpha; c.translate(x,y); c.scale(k,k); c.lineWidth=1.6; c.strokeStyle='#212529';
  c.fillStyle=haut; c.beginPath(); c.moveTo(-24,41); c.quadraticCurveTo(-24,19,0,19); c.quadraticCurveTo(24,19,24,41); c.closePath(); c.fill(); c.stroke(); c.fillStyle=peau; c.beginPath(); c.arc(0,0,19,0,7); c.fill(); c.stroke();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-3,19.5,Math.PI,0); c.quadraticCurveTo(8,-11,0,-10); c.quadraticCurveTo(-10,-11,-19.5,-3); c.closePath(); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(-6.5,2,2.2,0,7); c.arc(6.5,2,2.2,0,7); c.fill(); c.strokeStyle='#5c2d12'; c.lineWidth=2; c.beginPath(); c.arc(0,6,6,.15*Math.PI,.85*Math.PI); c.stroke(); c.restore(); }
const HAUTSMu47=['#4dabf7','#f06595','#69db7c','#ffa94d','#9775fa','#ff8787','#3bc9db'], PEAUXMu47=['#c68642','#8d5524','#f1c27d','#e0ac69','#5c3a1e'], CHEVMu47=['#3b2314','#1a1008','#b5651d','#212529','#d9a441'];
/* la même personne garde ses couleurs : mineMu47(i) */
const mineMu47=i=>({haut:HAUTSMu47[(i*3)%7],peau:PEAUXMu47[(i*2)%5],cheveux:CHEVMu47[(i*4+1)%5]});
/* La RIVIÈRE entre les rochers, horizon yS ; vagues animées */
function riviereMu47(c,T,yS){ c.fillStyle='#d0ebff'; c.fillRect(-50,-50,1160,830); c.fillStyle='#37804a'; for(let i=0;i<9;i++){ c.beginPath(); c.moveTo(-60+i*140,yS+10); c.lineTo(10+i*140,yS-120-(i%3)*30); c.lineTo(80+i*140,yS+10); c.closePath(); c.fill(); } c.fillStyle='#339af0'; c.fillRect(-50,yS,1160,600);
  c.strokeStyle='#e7f5ff'; c.lineWidth=7; c.lineCap='round'; for(let l=0;l<5;l++) for(let i=0;i<8;i++){ const x=((i*170+l*76+T*60)%1300)-100, y=yS+38+l*62; c.beginPath(); c.moveTo(x-34,y); c.quadraticCurveTo(x-17,y-20,x,y); c.quadraticCurveTo(x+17,y-20,x+34,y); c.stroke(); } }
function rocherMu47(c,x,y,w){ c.save(); c.fillStyle='#868e96'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.moveTo(x-w/2,y); c.lineTo(x-w*.36,y-w*.4); c.lineTo(x-w*.05,y-w*.56); c.lineTo(x+w*.3,y-w*.36); c.lineTo(x+w/2,y); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='#fff'; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(x-w*.56,y+2); c.quadraticCurveTo(x-w*.28,y-14,x,y+2); c.quadraticCurveTo(x+w*.28,y+16,x+w*.56,y); c.stroke(); c.restore(); }
/* Le BATEAU gonflable de côté : (x, yBas), s ; dessous et dessus : on peint Ti Margo entre les deux */
function coqueMu47(c,x,yBas,s,devant){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineWidth=5; c.strokeStyle='#8a6500'; if(!devant){ c.fillStyle='#e0a800'; c.beginPath(); c.roundRect(-210,-92,420,56,28); c.fill(); c.stroke(); } else { c.fillStyle='#ffd43b'; c.beginPath(); c.moveTo(-252,-104); c.quadraticCurveTo(-236,-62,-190,-66); c.lineTo(190,-66); c.quadraticCurveTo(236,-62,252,-104); c.quadraticCurveTo(290,-40,226,-8); c.quadraticCurveTo(0,14,-226,-8); c.quadraticCurveTo(-290,-40,-252,-104); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='#e03131'; c.lineWidth=9; c.beginPath(); c.moveTo(-216,-34); c.quadraticCurveTo(0,-14,216,-34); c.stroke(); } c.restore(); }
function rameurMu47(c,x,y,r,i){ const m=mineMu47(i); busteMu47(c,x,y,r,{haut:'#e8590c',peau:m.peau,cheveux:'#e03131'}); c.save(); c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.lineWidth=2.5; c.beginPath(); c.arc(x,y-r*.16,r*1.04,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.restore(); }
/* L'équipage : Ti Margo et 5 personnes = 6 places */
function raftMu47(c,T,x,y,s){ const h=Math.sin(T*2.2)*8, a=Math.sin(T*2.2)*.03; c.save(); c.translate(x,y+h); c.rotate(a); coqueMu47(c,0,0,s,false); for(let i=0;i<5;i++) rameurMu47(c,(-186+i*64)*s,-136*s,29*s,i); margoMu47(c,146*s,-34*s,s*.92,{coiffe:'casque',maillot:'#e8590c'});
  c.strokeStyle='#8a5a2b'; c.lineWidth=9*s; c.lineCap='round'; const p=Math.sin(T*2.2)*14; c.beginPath(); c.moveTo(210*s,-166*s); c.lineTo((262+p)*s,-20*s); c.stroke(); c.fillStyle='#1c7ed6'; c.beginPath(); c.ellipse((268+p)*s,-4*s,15*s,34*s,-.33,0,7); c.fill(); coqueMu47(c,0,0,s,true); c.restore(); }

FILMS['division-posee']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':9.78, '01-question':16.915, '01b-reponse':18.58, '02-commentaire':6.605, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['division-posee'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{font-size:58px!important;min-height:100px;}'; document.head.append(css);

  const m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T>=t) etiquetteME(c,s,x,y,taille,{z:zoom(T,t,.45),coul,lueur}); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-50,-50,1160,830); };
  const tReponds=mc('Réponds');
  const finTitre=m0('Je')-.08, tRa=m0('rafting'), t6=m0('six');
  const t78=mq('Soixante-dix-huit'), tComb=mq('Combien');
  const t7=mr('Sept'), t1=mr('une'), tR=mr('une',2), t10=mr('Dix'), tp=mr('plus'), t8=mr('huit'), t18=mr('dix-huit'), t18b=mr('Dix-huit',2), t3=mr('trois'), t13=mr('Treize'), LA=lettreT('01b-reponse','A'), LB=lettreT('01b-reponse','B'), tOu=mr('oublie'), tRe=mr('reste',2), tMu=mr('multiplie');
  const t84=mc('quatre-vingt-quatre'), t6c=mc('six');
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : la descente */
      riviereMu47(c,T,330); rocherMu47(c,130,440,210); rocherMu47(c,950,420,170); raftMu47(c,T,520,650,1.35); if(T<t6) et(c,T,tRa,'le rafting',528,92,72,ROSE); else et(c,T,t6,'6 places par bateau',528,92,72,ORANGE,1); }
    else if(T>=com){ /* à toi */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,78,66,ORANGE); et(c,T,t84,'84 personnes',528,215,76,BLEU); et(c,T,t6c,'6 par bateau',528,345,76,ROSE); ligneTA(c,T,528,550,[['84',t84],['÷',t6c-.15,J],['6',t6c],['=',t6c+.4],['?',t6c+.5,J]],180); }
    else if(T>=LA-.12){ /* les deux pièges */
      ardoise(c); ligneTA(c,T,528,130,[['78',q],['÷',q,J],['6',q],['=',q],['13',q,OK]],140);
      piegeTA(c,T,'A',130,350,['la dizaine oubliée'],LA,tOu,tRe,{taille:84,r:44,maxW:800}); piegeTA(c,T,'B',130,530,['78 × 6 = 468'],LB,tMu-.1,tMu+.4,{taille:88,r:44,maxW:800}); }
    else if(T>=t7-.1){ /* la potence */
      ardoise(c); potenceMU(c,T,240,115,{div:'78',par:'6',taille:182,quot:[['1',t1],['3',t3]],lignes:[[['1',0,tR],['8',1,t8,CRAIE.ret,true]],[['0',1,t3+.4]]],rond:[[0,0,0,t7,t1+.4],[0,1,1,t18b,t3+.4]]});
      if(T<t10) ecrire(c,T>=t1?(T>=tR?'1, reste 1':'1 dizaine'):'7 dizaines ÷ 6',735,540,T>=t1?76:62,'#74c0fc'); else if(T<t18b) ligneTA(c,T,740,540,[['10',t10,CRAIE.ret],['+',tp,J],['8',t8],['=',t18-.05],['18',t18,CRAIE.ret]],92,{maxW:560}); else if(T<t13) ligneTA(c,T,740,540,[['18',t18b,CRAIE.ret],['÷',t18b+.5,J],['6',t18b+.9],['=',t3-.05],['3',t3,OK]],92,{maxW:560}); else et(c,T,t13,'13 bateaux',740,540,76,VERT); }
    else { /* 78 personnes, 6 par bateau */
      riviereMu47(c,T,300); rocherMu47(c,120,400,180); rocherMu47(c,980,400,150); raftMu47(c,T,560,668,1.15); bandeauMu47(c,T,[['78',t78],['÷',t78+.5,J],['6',t78+.6],['=',tComb],['?',tComb+.1,J]],96); et(c,T,t78+.7,'78 personnes',290,215,60,BLEU); et(c,T,t78+1.1,'6 par bateau',780,215,60,ORANGE); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:lettreT('01b-reponse','C')-r,
    phrase:[ph('Combien',tComb),ph(`de bateaux${NBSP}?`,mq('de'),mq('bateaux'))],pause:pauseQ,
    choix:[['11','onze'],['468','quatre'],['13','treize']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','C'),'C !']],reponse:[ph(`13${NBSP}bateaux`,t13)],suite:[] };
  poserMiniature(outils,q-.3,'78 ÷ 6<br>posée',ardoiseMini([['78 personnes','#ffd43b'],['6 par bateau'],['78 ÷ 6 = ?']],560,310));
  return { clips,FIN,titre:"Le rafting",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question,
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
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
