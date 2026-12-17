/* ============================================================
   Série Ti Margo, défi des tables et calcul CM1 (lot 4 de la fin du CM1) — SHORT 34 : « Les grands serpents » (micro calcul_decimal_soustraction), 17/12/2026.
   Voix (« go » du 17/12) : manim/voix/margo-ca-cm1-soustraire-decimaux-short.json.
   Python 6,2 m, boa 2,8 m : A 3,4, B 4,6, C 4,4 → A. Commentaire : anaconda 5,1 m et boa 2,8 m.
   Serpents à l'échelle, alignés à gauche. Ceinture blanche. Dessins propres à l'épisode (suffixe Ca34).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoCa34(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
function bandeauCa34(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
/* Un SERPENT calme, étendu : la queue en x0, le museau en x0 + L ; y = le milieu, ep = l'épaisseur ; fond, motif = couleurs */
function serpentCa34(c,x0,y,L,ep,fond,motif,T=0){ c.save(); c.lineCap='round'; c.lineJoin='round'; const yo=x=>Math.sin((x-x0)*.02+T*.5)*ep*.16*Math.min(1,(x0+L-x)/90), tete=ep*1.5, xT=x0+L-tete; const trace=(a,b)=>{ c.beginPath(); for(let x=a;x<=b;x+=8) c.lineTo(x,y+yo(x)); c.lineTo(b,y+yo(b)); };
  const N=Math.round(L/9); for(const [q,coul] of [[7,'#212529'],[0,fond]]) for(let i=0;i<N;i++){ const x=x0+ep*.2+(xT-x0)*i/(N-1), g=Math.min(1,.2+.8*i/(N*.22),1); c.fillStyle=coul; c.beginPath(); c.arc(x,y+yo(x),(ep*g+q)/2,0,7); c.fill(); }
  c.fillStyle=motif; const m=Math.round((xT-x0)/(ep*1.35)); for(let i=2;i<m;i++){ const x=x0+(xT-x0)*(i+.2)/m; c.beginPath(); c.ellipse(x,y+yo(x),ep*.42,ep*.25,0,0,7); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.ellipse(x0+L-tete*.56,y,tete*.56,ep*.66,0,0,7); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.arc(x0+L-tete*.5,y-ep*.24,ep*.2,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(x0+L-tete*.46,y-ep*.24,ep*.1,0,7); c.fill(); c.lineWidth=3; c.beginPath(); c.moveTo(x0+L-tete*.1,y+ep*.18); c.quadraticCurveTo(x0+L-tete*.32,y+ep*.38,x0+L-tete*.6,y+ep*.28); c.stroke(); c.restore(); }
const pythonCa34=(c,x0,y,E,ep,T)=>serpentCa34(c,x0,y,6.2*E,ep,'#e9c46a','#8a5a2b',T), boaCa34=(c,x0,y,E,ep,T)=>serpentCa34(c,x0,y,2.8*E,ep,'#e08e79','#8f3d2e',T), anacondaCa34=(c,x0,y,E,ep,T)=>serpentCa34(c,x0,y,5.1*E,ep,'#7c9a52','#2f4020',T);
/* La FORÊT chaude et humide */
function foretCa34(c,yS){ c.fillStyle='#b2f2bb'; c.fillRect(-50,-50,1160,830); for(let i=0;i<6;i++){ const x=50+i*196; c.fillStyle='#7a5230'; c.fillRect(x-17,-50,34,yS+60); c.strokeStyle='#2b8a3e'; c.lineWidth=8; c.beginPath(); c.moveTo(x+70,-50); c.quadraticCurveTo(x+100,yS*.3,x+66,yS*.55); c.stroke(); } for(let i=0;i<15;i++){ const x=-10+i*78; c.fillStyle=i%2?'#2b8a3e':'#37a04b'; c.beginPath(); c.ellipse(x,(i*31)%40-6,78,44,0,0,7); c.fill(); }
  for(let i=0;i<12;i++){ const x=10+i*96; c.fillStyle=i%2?'#40916c':'#2d6a4f'; for(const g of [-.8,-.3,.3,.8]){ c.save(); c.translate(x,yS+6); c.rotate(g); c.beginPath(); c.ellipse(0,-48,13,52,0,0,7); c.fill(); c.restore(); } } c.fillStyle='#9c7a4d'; c.fillRect(-50,yS,1160,900); }
/* Une COTE : double flèche horizontale */
function coteCa34(c,x0,x1,y,coul,ep=7){ c.save(); c.strokeStyle=c.fillStyle=coul; c.lineWidth=ep; const p=ep*3.2; c.beginPath(); c.moveTo(x0+p*.8,y); c.lineTo(x1-p*.8,y); c.stroke(); for(const [x,s] of [[x0,-1],[x1,1]]){ c.beginPath(); c.moveTo(x,y); c.lineTo(x-s*p,y-p*.6); c.lineTo(x-s*p,y+p*.6); c.closePath(); c.fill(); } c.restore(); }

FILMS['soustraire-decimaux']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':9.58, '01-question':16.18, '01b-reponse':15.53, '02-commentaire':9.38, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['soustraire-decimaux'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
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
  const finTitre=m0('python')-.35, tPy=m0('python'), t62=m0('six'), tBo=m0('boa'), t28=m0('deux',2);
  const tComb=mq('Combien'), tPyQ=mq('python'), tBoQ=mq('boa');
  const rC=mr('casse'), r12=mr('douze'), rM=mr('moins'), r8=mr('huit'), r4=mr('quatre'), s5=mr('Cinq'), sM=mr('moins',2), s2=mr('deux'), s3=mr('trois'), t34=mr('Trois',2), LB=lettreT('01b-reponse','B'), tCal=mr('calcule'), tEnv=mr("l'envers"), LC=lettreT('01b-reponse','C'), tOu=mr('oublie'), tCas=mr('cassée');
  const cAn=mc('anaconda'), c51=mc('cinq'), cCo=mc('Combien'), cBo=mc('boa'), E=152;
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : Ti Margo mesure les serpents */
      foretCa34(c,430); margoCa34(c,205,448,1.35,{coiffe:'chapeau',maillot:'#c2a878'}); c.save(); c.fillStyle='#ffec99'; c.strokeStyle='#8a6a00'; c.lineWidth=4; c.beginPath(); c.rect(306,246,330,24); c.fill(); c.stroke(); for(let i=1;i<22;i++){ c.beginPath(); c.moveTo(306+i*15,270); c.lineTo(306+i*15,i%5?260:253); c.stroke(); } c.fillStyle='#ffd43b'; c.beginPath(); c.roundRect(268,222,64,64,14); c.fill(); c.stroke(); c.restore();
      pythonCa34(c,56,506,E,52,T); boaCa34(c,56,662,E,48,T); if(T>=t62) et(c,T,tPy,`python${NBSP}: 6,2${NBSP}m`,740,400,60,ORANGE); else et(c,T,tPy,'python',740,400,60,ORANGE); if(T>=t28) et(c,T,tBo,`boa${NBSP}: 2,8${NBSP}m`,770,660,60,ROSE); else et(c,T,tBo,'boa',770,660,60,ROSE); }
    else if(T>=com){ /* à toi : l'anaconda */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,170,74,62,ORANGE); if(T>=cAn) anacondaCa34(c,60,246,E,56,T); if(T>=c51) ligneTA(c,T,640,130,[['anaconda :',cAn],['5,1 m',c51,J]],72); else ligneTA(c,T,640,130,[['anaconda',cAn]],72);
      if(T>=cBo){ boaCa34(c,60,400,E,50,T); ligneTA(c,T,760,400,[['boa :',cBo],['2,8 m',cBo,J]],72); } ligneTA(c,T,528,590,[['5,1',cCo],['−',cCo+.2,J],['2,8',cBo],['=',cBo+.3],['?',cBo+.3,J]],140); }
    else if(T>=rC-.5){ /* 6,2 − 2,8 : je casse une unité */
      ardoise(c); poseeCA(c,T,260,178,['6,2','2,8'],{taille:140,signe:'−',casses:[{r:'u',t:rC,v:'5'},{r:'di',t:r12,v:'12'}],res:'3,4',tRes:{di:r4,u:s3},lueurs:{di:T>=r12&&T<s5-.1?1:0,u:T>=s5-.1&&T<t34?1:0}});
      if(T<LB-.1){ ligneTA(c,T,780,200,[['12',r12],['−',rM,J],['8',r8],['=',r4],['4',r4]],100); ligneTA(c,T,780,370,[['5',s5],['−',sM,J],['2',s2],['=',s3],['3',s3]],100); }
      else { piegeTA(c,T,'B',560,190,['dixièmes',"à l'envers"],LB,tCal,tEnv+.3,{taille:62,r:42,maxW:400}); piegeTA(c,T,'C',560,410,['unité cassée,','pas enlevée'],LC,tOu,tCas,{taille:62,r:42,maxW:400}); }
      ligneTA(c,T,528,658,[['3,4 m de plus',t34,OK]],84); }
    else { /* les deux serpents alignés à gauche */
      ardoise(c); ligneTA(c,T,528,86,[['6,2',tComb],['−',tComb+.2,J],['2,8',tComb+.4],['=',tComb+.6],['?',tComb+.6,J]],104); c.save(); c.setLineDash([16,12]); c.strokeStyle=CRAIE.gris; c.lineWidth=4; c.beginPath(); c.moveTo(56,170); c.lineTo(56,650); c.stroke(); c.restore();
      ligneTA(c,T,390,206,[['python :',q],['6,2 m',q,J]],72); pythonCa34(c,56,310,E,60,T); boaCa34(c,56,490,E,54,T); ligneTA(c,T,270,592,[['boa :',q],['2,8 m',q,J]],72); if(T>=tBoQ){ coteCa34(c,56+2.8*E,56+6.2*E,490,'#ff8787',8); ligneTA(c,T,740,570,[['?',tBoQ,J],['de plus',tBoQ]],84); } }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:lettreT('01b-reponse','A')-r,
    phrase:[ph('Combien de mètres',tComb,mq('de'),mq('mètres')),ph(`de plus${NBSP}?`,mq('plus'))],pause:pauseQ,
    choix:[[`3,4${NBSP}m`,'trois'],[`4,6${NBSP}m`,'quatre',2],[`4,4${NBSP}m`,'quatre',3]].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','A'),'A !']],reponse:[ph(`3,4${NBSP}m de plus`,t34)],suite:[] };
  poserMiniature(outils,q-.3,'6,2 − 2,8',ardoiseMini([['python : 6,2 m','#ffd43b'],['boa : 2,8 m','#ffa8d4'],['? m de plus']],560,310));
  return { clips,FIN,titre:"Les grands serpents",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
