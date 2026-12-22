/* ============================================================
   Série Ti Margo, algèbre CM1 (lot 6 de la fin du CM1) — SHORT 56 : « L'orang-outan et son petit » (micro algebre_relation), 22/12/2026.
   Voix (« go » du 22/12) : manim/voix/margo-al-cm1-relation-short.json.
   Le petit 2 ans, la maman 15 ans ; le petit 9 ans → la maman 22 ans (13 ans d'écart) ; A 22, B 24, C 15 → A. Commentaire : le petit à 12 ans.
   Ceinture blanche. Dessins propres à l'épisode (suffixe Al56).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoAl56(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
function bandeauAl56(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
/* Une TÊTE + un CORPS d'orang-outan assis, de face : (x, yBas) le bas du corps, s ; clair = le petit */
function singeAl56(c,x,yBas,s,clair=false){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
  const P=clair?'#e8793a':'#c0561e', F=clair?'#8a5a44':'#5c3a2e', M=clair?'#e0b48f':'#c68e6a';
  c.fillStyle=P; c.strokeStyle='#7a2e0b'; c.lineWidth=4; for(const sg of [-1,1]){ c.beginPath(); c.ellipse(sg*52,-22,42,26,0,0,7); c.fill(); c.stroke(); c.fillStyle=F; c.beginPath(); c.ellipse(sg*70,6,20,12,0,0,7); c.fill(); c.fillStyle=P; }
  c.beginPath(); c.ellipse(0,-120,80,102,0,0,7); c.fill(); c.stroke(); c.strokeStyle='rgba(122,46,11,.5)'; c.lineWidth=3; for(let i=0;i<7;i++){ c.beginPath(); c.moveTo(-54+i*18,-170); c.lineTo(-60+i*18,-80); c.stroke(); }
  c.fillStyle=P; c.strokeStyle='#7a2e0b'; c.lineWidth=4; c.beginPath(); c.arc(0,-252,62,0,7); c.fill(); c.stroke();
  c.fillStyle=F; c.beginPath(); c.ellipse(0,-242,46,50,0,0,7); c.fill(); c.fillStyle=M; c.beginPath(); c.ellipse(0,-222,30,22,0,0,7); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.arc(-16,-258,8,0,7); c.arc(16,-258,8,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(-15,-257,4.5,0,7); c.arc(17,-257,4.5,0,7); c.fill();
  c.beginPath(); c.arc(-5,-230,2.5,0,7); c.arc(5,-230,2.5,0,7); c.fill(); c.strokeStyle='#5c2d12'; c.lineWidth=3; c.beginPath(); c.arc(0,-220,10,.2*Math.PI,.8*Math.PI); c.stroke(); c.restore(); }
/* La MAMAN orang-outan assise, qui serre son PETIT contre elle */
function orangsAl56(c,x,yBas,s){ singeAl56(c,x,yBas,s); singeAl56(c,x+6*s,yBas-50*s,s*.48,true); c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round';
  for(const [a,b,e,f] of [[-70,-200,-96,-110],[-96,-110,24,-70],[70,-200,96,-120],[96,-120,-16,-58]]){ c.strokeStyle='#7a2e0b'; c.lineWidth=40; c.beginPath(); c.moveTo(a,b); c.lineTo(e,f); c.stroke(); c.strokeStyle='#c0561e'; c.lineWidth=32; c.stroke(); }
  c.fillStyle='#5c3a2e'; c.beginPath(); c.arc(24,-70,15,0,7); c.arc(-16,-58,15,0,7); c.fill(); c.restore(); }
/* Une BRANCHE de bois, horizontale, le dessus à y ; feuilles */
function brancheAl56(c,x0,x1,y){ c.fillStyle='#6b4423'; c.strokeStyle='#3b2314'; c.lineWidth=4; c.beginPath(); c.roundRect(x0,y,x1-x0,34,16); c.fill(); c.stroke();
  c.fillStyle='#2f9e44'; for(let x=x0+30;x<x1;x+=110){ c.beginPath(); c.ellipse(x,y+40,30,16,.4,0,7); c.fill(); } }
/* La FORÊT, plein cadre */
function foretAl56(c,T){ c.fillStyle='#d3f9d8'; c.fillRect(-50,-50,1160,830); c.fillStyle='#8ce99a'; for(let i=0;i<8;i++){ c.beginPath(); c.arc(i*150,120+(i%2)*60,120,0,7); c.fill(); }
  c.fillStyle='#51cf66'; for(let i=0;i<8;i++){ c.beginPath(); c.arc(70+i*150,40+(i%3)*30,100,0,7); c.fill(); } c.fillStyle='#2b8a3e'; c.fillRect(-50,620,1160,200);
  c.fillStyle='#6b4423'; c.fillRect(140,120,70,520); c.fillRect(890,160,60,480);
  c.strokeStyle='#37b24d'; c.lineWidth=5; for(let i=0;i<5;i++){ const x=300+i*130; c.beginPath(); c.moveTo(x,0); c.quadraticCurveTo(x+Math.sin(T+i)*20,140,x+10,230+(i%2)*40); c.stroke(); } }
/* Un TABLEAU à deux lignes (comme au paysage) */
function tableauAl56(c,T,x0,y0,wl,wc,h,noms,cases,{taille=80,tn=54,tG=-1e9}={}){ if(T<tG) return; const n=cases[0].length, W=wl+n*wc; c.strokeStyle='rgba(255,255,255,.75)'; c.lineWidth=4;
  c.beginPath(); c.roundRect(x0,y0,W,2*h,14); c.moveTo(x0,y0+h); c.lineTo(x0+W,y0+h); for(let i=0;i<n;i++){ c.moveTo(x0+wl+i*wc,y0); c.lineTo(x0+wl+i*wc,y0+2*h); } c.stroke();
  noms.forEach(([s,t],j)=>{ if(T>=t) ecrire(c,s,x0+wl/2,y0+h*(j+.5),tn,j?'#ffc078':'#74c0fc'); });
  cases.forEach((L,j)=>L.forEach(([s,t,coul],i)=>{ if(s&&T>=t) ecrire(c,s,x0+wl+(i+.5)*wc,y0+h*(j+.5),taille*Math.min(1.08,zoom(T,t,.35)),coul||CRAIE.blanc); })); }

FILMS['relation']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.3, '01-question':16.635, '01b-reponse':15.3, '02-commentaire':5.34, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['relation'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{font-size:58px!important;min-height:100px;}'; document.head.append(css);

  const m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; const z=zoom(T,t,.45), k=Math.min(1.15,z)*taille; c.save(); c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[4,1052]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-50,-50,1160,830); };
  const tReponds=mc('Réponds');
  const finTitre=m0('Voici')-.08, tMam=m0('maman'), tSon=m0('Son');
  const t2=mq('deux'), t15=mq('quinze'), t9=mq('neuf'), tQuel=mq('quel'), tElle=mq('aura-t-elle');
  const t15r=mr('Quinze'), tMo=mr('moins'), t2r=mr('deux'), t13=mr('treize'), tPl=mr('plus'), tEc=mr("L'écart"), t9r=mr('neuf'), tPl2=mr('plus',2), t13b=mr('treize',2), t22=mr('vingt-deux'), LB=lettreT('01b-reponse','B'), LC=lettreT('01b-reponse','C'), tAj=mr('ajoute'), tEc2=mr("l'écart",2), tOu=mr('oublie'), tAu=mr('aussi');
  const t12=mc('douze'), tAns=mc('ans');
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : la maman orang-outan et son petit */
      foretAl56(c,T); brancheAl56(c,120,700,470); orangsAl56(c,400,472,.82); brancheAl56(c,760,1060,560); margoAl56(c,880,562,.7,{coiffe:'chapeau'});
      if(T<tSon) et(c,T,tMam,'maman orang-outan',528,96,66,ROSE); else et(c,T,tSon,'son petit reste avec elle',528,96,58,ORANGE,1); }
    else if(T>=com){ /* à toi */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,72,66,ORANGE);
      tableauAl56(c,T,90,170,300,280,130,[['le petit',com],['la maman',com]],[[['2 ans',com],['12 ans',t12]],[['15 ans',com],['?',tAns+.2,J]]],{taille:70,tn:46});
      brancheAl56(c,180,880,650); orangsAl56(c,400,652,.62); margoAl56(c,770,652,.62); }
    else if(T>=LB-.12){ /* les deux pièges */
      ardoise(c); ligneTA(c,T,528,130,[['9',q],['+',q,J],['13',q],['=',q],['22',q,OK]],140);
      piegeTA(c,T,'B',130,350,['9 + 15'],LB,tAj,tEc2+.4,{taille:92,r:44,maxW:800}); piegeTA(c,T,'C',130,530,['elle vieillit aussi !'],LC,tOu,tAu+.3,{taille:80,r:44,maxW:800}); }
    else if(T>=t15r-.1){ /* 15 − 2 = 13 ; 9 + 13 = 22 */
      ardoise(c); ligneTA(c,T,528,110,[['15',t15r],['−',tMo,J],['2',t2r],['=',t13-.05],['13',t13]],120);
      et(c,T,tPl,'13 ans de plus',528,240,66,ORANGE,T>=tEc&&T<t9r?1:0);
      ligneTA(c,T,528,400,[['9',t9r],['+',tPl2,J],['13',t13b],['=',t22-.05],['22',t22,OK]],140); et(c,T,t22+.4,'22 ans',528,540,70,VERT); }
    else { /* le petit 2 ans, la maman 15 ans ; le petit 9 ans, la maman ? */
      ardoise(c); tableauAl56(c,T,90,170,300,280,130,[['le petit',t2],['la maman',t15]],[[['2 ans',t2],['9 ans',t9]],[['15 ans',t15],['?',tElle,J]]],{taille:70,tn:46});
      brancheAl56(c,180,880,650); orangsAl56(c,400,652,.62); margoAl56(c,770,652,.62);
      bandeauAl56(c,T,[['la',tQuel],['maman',tQuel+.1],[':',tElle],['?',tElle+.1,J]],96); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:lettreT('01b-reponse','A')-r,
    phrase:[ph('Quel âge',tQuel,mq('âge')),ph(`aura-t-elle${NBSP}?`,tElle)],pause:pauseQ,
    choix:[['22 ans','vingt-deux'],['24 ans','vingt-quatre'],['15 ans','quinze',2]].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','A'),'A !']],reponse:[ph(`22${NBSP}ans`,t22)],suite:[] };
  poserMiniature(outils,q-.3,'Quel âge<br>aura-t-elle ?',ardoiseMini([['petit : 2 ans','#ffd43b'],['maman : 15 ans'],['petit : 9 ans → ?']],560,310));
  return { clips,FIN,titre:"L'orang-outan et son petit",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
