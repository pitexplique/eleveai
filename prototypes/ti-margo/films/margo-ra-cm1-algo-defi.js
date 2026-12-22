/* ============================================================
   Série Ti Margo, repérage et algorithmique CM1 (lot 11 de la fin du CM1) — SHORT 111 : « La course des sauterelles » (micro algo_defi), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-ra-cm1-algo-defi-short.json.
   Grande course de sauterelles dans un pré ; chacune a un dossard et suit son programme ; Ti Margo donne le départ avec un petit drapeau.
   Verte : répéter 3 fois, avancer de 5 → 15 cases. Jaune : répéter 2 fois, avancer de 6, puis avancer de 2 → 14 cases. 15 > 14 : la verte gagne → A.
   Commentaire : une rouge répète 4 fois, avancer de 4 cases ; bat-elle la verte ? Ceinture blanche.
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoRa111(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
const lerpRa111=(a,b,f)=>a+(b-a)*f, douxRa111=f=>{ f=Math.max(0,Math.min(1,f)); return f*f*(3-2*f); };
const SVRa111=['#40c057','#2b8a3e'], SJRa111=['#fcc419','#e67700'], SRRa111=['#fa5252','#a61e1e'];
/* Une SAUTERELLE de profil, tournée vers la droite : (x, yBas), s ; co = [couleur, contour] ; saut = 0 au sol → 1 en l'air (pattes tendues) ; dossard = le numéro */
function sauterelleRa111(c,x,yBas,s,co,{saut=0,dossard=null}={}){ c.save(); c.translate(x,yBas-Math.sin(Math.PI*Math.min(1,saut))*60*s/.5*.5); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
  const [V,F]=co; c.strokeStyle=F; c.lineWidth=6;
  for(const dx of [40,80]){ c.beginPath(); c.moveTo(dx,-50); c.lineTo(dx+10+saut*10,-22+saut*10); c.lineTo(dx+4,0+saut*10); c.stroke(); }
  c.fillStyle=V; c.lineWidth=5; c.beginPath(); c.ellipse(20,-62,100,30,-.06,0,7); c.fill(); c.stroke();
  c.fillStyle=F; c.globalAlpha=.35; c.beginPath(); c.ellipse(-10,-74,80,16,-.1,0,7); c.fill(); c.globalAlpha=1;
  const a=-.6+saut*1.6; c.save(); c.translate(-30,-60); c.rotate(a); c.fillStyle=V; c.beginPath(); c.ellipse(-34,-6,48,14,0,0,7); c.fill(); c.stroke(); c.restore();
  c.save(); c.translate(-30,-60); c.rotate(a); c.translate(-80,-6); c.rotate(-a*1.8+1.6); c.strokeStyle=F; c.lineWidth=7; c.beginPath(); c.moveTo(0,0); c.lineTo(66,0); c.stroke(); c.restore();
  c.fillStyle=V; c.beginPath(); c.ellipse(126,-72,34,28,.2,0,7); c.fill(); c.stroke();
  c.fillStyle='#fff'; c.beginPath(); c.arc(136,-80,11,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(139,-80,6,0,7); c.fill();
  c.strokeStyle=F; c.lineWidth=4; c.beginPath(); c.moveTo(130,-96); c.quadraticCurveTo(150,-170,200,-176); c.moveTo(120,-98); c.quadraticCurveTo(130,-160,170,-184); c.stroke();
  if(dossard!==null){ c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.roundRect(-4,-92,52,46,6); c.fill(); c.stroke(); ecrire(c,String(dossard),22,-68,36,'#212529'); }
  c.restore(); }
/* Le PRÉ : ciel, herbe, ligne de départ blanche en x = 300 */
function preRa111(c){ c.fillStyle='#d0ebff'; c.fillRect(0,0,1056,720); c.fillStyle='#b2f2bb'; c.fillRect(0,360,1056,360); c.fillStyle='#8ce99a'; for(let x=0;x<1056;x+=48){ c.beginPath(); c.moveTo(x,720); c.lineTo(x+14,640); c.lineTo(x+28,720); c.fill(); }
  c.fillStyle='#fff'; c.fillRect(300,380,14,340); c.fillStyle='#ffe066'; for(const [x,y] of [[860,430],[960,520],[760,600]]){ c.beginPath(); c.arc(x,y,12,0,7); c.fill(); } }
/* Une PISTE graduée de 17 cases (0 → 16) : (x, y), s la case ; la case de départ en jaune */
function pisteRa111(c,x,y,s){ c.fillStyle='rgba(255,255,255,.1)'; c.fillRect(x,y,17*s,s); c.strokeStyle='#74c0fc'; c.lineWidth=2; for(let i=0;i<=17;i++){ c.beginPath(); c.moveTo(x+i*s,y); c.lineTo(x+i*s,y+s); c.stroke(); } c.beginPath(); c.moveTo(x,y); c.lineTo(x+17*s,y); c.moveTo(x,y+s); c.lineTo(x+17*s,y+s); c.stroke();
  for(const i of [0,5,10,15]) ecrire(c,String(i),x+i*s+s/2,y+s+24,26,'#e9ecef'); }

FILMS['algo-defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.73, '01-question':23.255, '01b-reponse':17.4, '02-commentaire':8.86, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const W=window.CUES['algo-defi'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; }; /* la lettre du CHOIX, dite après une pause, pas un point A, B ou C de la figure */
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{font-size:58px!important;min-height:100px;} #carte .q{font-size:54px!important;}'; document.head.append(css);

  const m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; const z=zoom(T,t,.45), k=Math.min(1.15,z)*taille; c.save(); c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[4,1052]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-50,-50,1160,830); };
  const tReponds=mc('Réponds');
  const z3=(T,t)=>T>=t?zoom(T,t,.3):0;
  const finTitre=m0('Grande')-.08, tCo=m0('course'), tPr=m0('programme'), tLa=m0('Laquelle');
  const qVe=mq('verte'), qTr=mq('trois'), qCi=mq('cinq'), qJa=mq('jaune'), qDx=mq('deux'), qSi=mq('six'), qD2=mq('deux',2), qLa=mq('Laquelle');
  const rTr=mr('trois'), rFo=mr('fois'), rCi=mr('cinq'), rQu=mr('quinze'), rDx=mr('deux'), rF2=mr('fois',2), rSi=mr('six'), rDz=mr('douze'), rPl=mr('plus'), rD2=mr('deux',2), rQt=mr('quatorze'), rGa=mr('gagne'), rSe=mr('seule'), rCa=mr('case'), rJ2=mr('jaune',2), rSa=mr('sauts');
  const cQu=mc('quatre'), cQ2=mc('quatre',2), cBa=mc('Bat-elle');
  const PX=50, PS=56;
  /* la case occupée à l'instant T : des sauts [instant, de, à] ; renvoie [case, saut en cours 0 → 1] */
  const hop=(T,S)=>{ let p=S[0][1], sa=0; for(const [t,a,b] of S){ if(T>=t){ const f=Math.min(1,(T-t)/.28); p=lerpRa111(a,b,douxRa111(f)); sa=f<1?f:0; } } return [p,sa]; };
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : le pré, deux sauterelles sur la ligne de départ, Ti Margo et son drapeau */
      preRa111(c); const go=T>=tLa?Math.max(0,Math.sin((T-tLa)*6)):0;
      sauterelleRa111(c,150,520,.9,SVRa111,{dossard:1,saut:go*.3}); sauterelleRa111(c,150,690,.9,SJRa111,{dossard:2,saut:go*.3});
      margoRa111(c,640,705,.85,{}); c.strokeStyle='#495057'; c.lineWidth=6; c.beginPath(); c.moveTo(760,640); c.lineTo(760,430); c.stroke(); c.fillStyle='#e03131'; c.beginPath(); c.moveTo(760,430); c.lineTo(850,458); c.lineTo(760,488); c.closePath(); c.fill();
      if(T<tPr) et(c,T,tCo,`grande course${NBSP}!`,528,72,62,ORANGE); else if(T<tLa) et(c,T,tPr,'chacune son programme',528,72,60,BLEU); else et(c,T,tLa,`la plus loin${NBSP}?`,528,72,62,VERT); }
    else if(T>=com){ /* à toi : la rouge, 4 fois 4 cases */
      ardoise(c); blocRepeterRSA(c,40,240,620,4,[{txt:T>=cQ2-.1?'avancer de 4 cases':NBSP,taille:42}],{hTete:92,hb:80,taille:44,z:z3(T,cQu-.1)});
      sauterelleRa111(c,830,380,.6,SRRa111,{dossard:3}); sauterelleRa111(c,830,620,.45,SVRa111,{dossard:1}); if(T>=cBa) et(c,T,cBa,'la verte : 15',840,470,44,VERT);
      if(T<cBa) et(c,T,com+.2,`À toi${NBSP}!`,528,84,66,ORANGE); else et(c,T,cBa,`Bat‑elle la verte${NBSP}?`,528,84,58,ORANGE); }
    else if(T>=rGa-.12){ /* 15 > 14 : la verte gagne ; les deux pièges */
      ardoise(c); et(c,T,rGa,`la verte gagne${NBSP}!`,528,70,64,VERT,1); ligneTA(c,T,528,200,[['15',rGa,J],['>',rGa+.2],['14',rGa+.4]],100);
      piegeTA(c,T,'B',110,340,['la jaune : 14 cases'],rGa+.4,rGa+.6,rSe+.2,{taille:62,r:40,maxW:840}); piegeTA(c,T,'C',110,470,['pas ensemble : 15 et 14'],rSe,rCa,rCa+.6,{taille:62,r:40,maxW:840});
      if(T>=rJ2) et(c,T,rJ2,'grands sauts, mais moins souvent',528,630,46,BLEU); }
    else if(T>=r){ /* les deux pistes : 3 × 5 = 15 ; 2 × 6 = 12, + 2 = 14 */
      ardoise(c); const Y1=120, Y2=390;
      pisteRa111(c,PX,Y1,PS); pisteRa111(c,PX,Y2,PS);
      const [p1,s1]=hop(T,[[rCi,0,5],[rCi+.3,5,10],[rCi+.6,10,15]]), [p2,s2]=hop(T,[[rSi,0,6],[rSi+.3,6,12],[rPl,12,14]]);
      sauterelleRa111(c,PX+PS/2+p1*PS-20,Y1+PS-4,.32,SVRa111,{saut:s1}); sauterelleRa111(c,PX+PS/2+p2*PS-20,Y2+PS-4,.32,SJRa111,{saut:s2});
      ligneTA(c,T,528,Y1+130,[['3',rTr],['×',rFo],['5',rCi],['=',rQu],['15',rQu,J]],70);
      ligneTA(c,T,290,Y2+130,[['2',rDx],['×',rF2],['6',rSi],['=',rDz],['12',rDz]],70); ligneTA(c,T,770,Y2+130,[['12',rPl],['+',rPl],['2',rD2],['=',rQt],['14',rQt,J]],70);
      et(c,T,r+.1,'la verte',200,60,48,VERT); if(T>=mr('jaune')) et(c,T,mr('jaune'),'la jaune',200,Y2-56,48,ORANGE); }
    else { /* les deux programmes ; laquelle va le plus loin ? */
      ardoise(c);
      blocRepeterRSA(c,40,130,600,3,[{txt:T>=qCi-.1?'avancer de 5 cases':NBSP,taille:40}],{hTete:76,hb:66,taille:40,z:z3(T,qTr-.1)});
      blocRepeterRSA(c,40,350,600,2,[{txt:T>=qSi-.1?'avancer de 6 cases':NBSP,taille:40}],{hTete:76,hb:66,taille:40,z:z3(T,qDx-.1)});
      blocRSA(c,40,556,600,70,'avancer de 2 cases',{taille:40,z:z3(T,qD2-.1)});
      if(T>=qVe) sauterelleRa111(c,800,290,.5,SVRa111,{dossard:1}); if(T>=qJa) sauterelleRa111(c,800,520,.5,SJRa111,{dossard:2});
      if(T>=qLa) et(c,T,qLa,`la plus loin${NBSP}?`,528,60,58,ORANGE); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:lettreT('01b-reponse','A')-r,
    phrase:[ph(`Laquelle va le${NBSP}plus${NBSP}loin${NBSP}?`,qLa,mq('va'),mq('le'))],pause:pauseQ,
    choix:[['La verte','verte',2],['La jaune','jaune',2],['Elles arrivent ensemble','ensemble']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','A'),'A !']],reponse:[ph('15 cases',rQu,mr('cases'))],suite:[] };
  poserMiniature(outils,q+12,'Laquelle va<br>le plus loin ?',ardoiseMini([['Verte : 3 fois 5','#8ce99a'],['Jaune : 2 fois 6, puis 2'],['la plus loin ?']],560,310));
  return { clips,FIN,titre:"La course des sauterelles",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
