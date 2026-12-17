/* ============================================================
   Série Ti Margo, division et moitiés CM2 (lot 4 de la fin du CM2) — SHORT 35 : « Le bobsleigh », 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-dv-cm2-division-reste-short.json.
   27 athlètes, 4 par bob, tous en même temps : A 6, B 3, C 7 → C (27 ÷ 4 = 6, reste 3 ; 6 bobs pleins + 1). À toi : 30 athlètes.
   Ceinture blanche. Dessins propres à l'épisode (suffixe DV35).
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleDV35(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`;
  let ws=parts.map(p=>c.measureText(p[1]).width), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W);
  if(k<1){ taille*=k; c.font=`800 ${taille}px "Segoe UI"`; ws=parts.map(p=>c.measureText(p[1]).width); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.textAlign='left'; c.textBaseline='middle'; let xx=x-W/2;
  parts.forEach((p,i)=>{ if(T>=p[0]){ c.fillStyle=p[2]||coul; c.fillText(p[1],xx,y+taille*.04); } xx+=ws[i]; }); c.restore(); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqDV35(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Le petit Ti Margo dessiné : (x, yBas) = ses pieds ; ≈ 215 px à s = 1 */
function margoDV35(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
const MAILDV35=['#e03131','#1c7ed6','#f59f00','#9c36b5'];
/* Un BOB vu de côté, l'avant à droite : (x, yBas), s ; n athlètes casqués dedans ; dash = le bob de plus */
function bobDV35(c,x,yBas,s,n,{coul='#1971c2',dash=0,lueur=0,m=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round'; if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.roundRect(-122,-104,246,112,22); c.fill(); }
  for(let k=0;k<n;k++){ const a=52-k*40; c.fillStyle=MAILDV35[(k+m)%4]; c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.roundRect(a-17,-58,34,34,10); c.fill(); c.stroke(); c.beginPath(); c.arc(a,-72,20,0,7); c.fill(); c.stroke(); c.fillStyle='#e7f5ff'; c.beginPath(); c.roundRect(a+1,-80,19,14,6); c.fill(); c.stroke(); }
  c.strokeStyle='#adb5bd'; c.lineWidth=7; c.beginPath(); c.moveTo(-96,0); c.lineTo(88,0); c.quadraticCurveTo(108,0,112,-14); c.stroke(); for(const k of [-62,58]){ c.beginPath(); c.moveTo(k,-14); c.lineTo(k,0); c.stroke(); }
  c.fillStyle=dash?'#e8590c':coul; c.strokeStyle='#0b2545'; c.lineWidth=4; c.beginPath(); c.moveTo(-112,-44); c.lineTo(62,-44); c.quadraticCurveTo(104,-42,118,-20); c.quadraticCurveTo(114,-10,92,-10); c.lineTo(-104,-10); c.quadraticCurveTo(-116,-12,-112,-44); c.closePath(); c.fill(); c.stroke(); if(dash){ c.strokeStyle='#e8590c'; c.lineWidth=5; c.setLineDash([14,10]); c.beginPath(); c.roundRect(-121,-104,244,114,18); c.stroke(); c.setLineDash([]); } if(1){ c.fillStyle='#fff'; c.beginPath(); c.moveTo(-108,-32); c.lineTo(76,-32); c.lineTo(94,-22); c.lineTo(-108,-22); c.fill(); } c.restore(); }
/* Un ATHLÈTE casqué, debout : (x, yBas), ≈ 100 px à s = 1 */
function athleteDV35(c,x,yBas,s,k,{lueur=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; if(lueur>0){ c.fillStyle='rgba(255,212,59,.6)'; c.beginPath(); c.ellipse(0,-50,34,60,0,0,7); c.fill(); } c.fillStyle='#343a40'; c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.roundRect(-15,-34,13,34,4); c.roundRect(2,-34,13,34,4); c.fill(); c.fillStyle=MAILDV35[k%4]; c.beginPath(); c.roundRect(-20,-66,40,38,11); c.fill(); c.stroke(); c.beginPath(); c.arc(0,-82,19,0,7); c.fill(); c.stroke(); c.fillStyle='#e7f5ff'; c.beginPath(); c.roundRect(-11,-89,22,13,6); c.fill(); c.stroke(); c.restore(); }
/* La PISTE de glace : ciel, montagnes, sapins, le couloir de glace bordé */
function pisteDV35(c,T,{y=470,h=250}={}){ c.fillStyle='#a5d8ff'; c.fillRect(0,0,1056,720); c.fillStyle='#dbe9f5'; c.beginPath(); c.moveTo(0,300); c.lineTo(170,110); c.lineTo(330,270); c.lineTo(520,70); c.lineTo(720,280); c.lineTo(880,130); c.lineTo(1056,290); c.lineTo(1056,720); c.lineTo(0,720); c.fill(); c.fillStyle='#2b6e4f'; for(let k=0;k<13;k++){ const x=20+k*86, b=y-12-(k*37)%24; c.beginPath(); c.moveTo(x-30,b); c.lineTo(x,b-96); c.lineTo(x+30,b); c.fill(); } c.fillStyle='#fff'; c.fillRect(0,y-26,1056,30); c.fillStyle='#c5e8fb'; c.fillRect(0,y,1056,h); c.strokeStyle='rgba(255,255,255,.9)'; c.lineWidth=5; c.lineCap='round'; for(let k=0;k<9;k++){ const a=1200-((k*173+T*130)%1380), b=y+34+(k*61)%Math.max(60,h-60); c.beginPath(); c.moveTo(a,b); c.lineTo(a+90,b); c.stroke(); } c.strokeStyle='#4dabf7'; c.lineWidth=9; c.beginPath(); c.moveTo(0,y); c.lineTo(1056,y); c.stroke(); }

FILMS['division-reste']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.4,'01-question':13.74,'01b-reponse':14.455,'02-commentaire':5.005,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['division-reste'];
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix de la carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;font-size:58px!important;}#carte .q{font-size:43px!important;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', GRIS='#495057';
  const XG=528, m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const finTitre=m0('Au')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqDV35(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formuleDV35(c,T,parts,x,y,taille,o);
    const enR=T>=r&&T<com;
    if(T<q){ pisteDV35(c,T,{y:430,h:290}); const t27=m0('vingt-sept'); if(T<m0("Aujourd'hui")-.1){ margoDV35(c,175,690,1.35,{coiffe:'casque',maillot:'#1c7ed6'}); bobDV35(c,640+14*Math.sin(T*2),650,2.35,4); et(m0('bobsleigh'),'le bobsleigh',320,70,60,BLEU); et(m0('quatre'),'4 par bob',640,355,62,ORANGE,{lueur:1}); }
      else { margoDV35(c,150,690,1.35,{coiffe:'casque',maillot:'#1c7ed6'}); for(let i=0;i<26;i++) if(T>=m0("Aujourd'hui")+i*.04) athleteDV35(c,330+(i%9)*78,490+Math.floor(i/9)*104,.95,i); et(t27,'27 athlètes',590,90,72,ROSE,{lueur:1}); et(m0("Aujourd'hui"),'avec moi',165,290,44,VERT); } tab.maj(); return; }
    if(T>=com){ pisteDV35(c,T,{y:270,h:450}); et(mc('toi'),`À toi${NBSP}!`,XG,68,58,ORANGE); if(T>=mc('trente')) for(let i=0;i<30;i++) athleteDV35(c,84+(i%10)*99,395+Math.floor(i/10)*138,1.22,i); et(mc('trente'),`30 athlètes : combien de bobs${NBSP}?`,XG,170,54,ROSE,{lueur:1}); tab.maj(); return; }
    if(!enR){ pisteDV35(c,T,{y:250,h:470}); for(let i=0;i<27;i++) athleteDV35(c,62+(i%9)*69,355+Math.floor(i/9)*114,1.02,i); et(q,'27 athlètes',330,170,56,ROSE); bobDV35(c,850,440,1.45,4); et(mq('bobs'),'4 par bob',850,525,52,ORANGE); et(mq('tout'),'tout le monde en même temps',XG,660,54,BLEU,{lueur:1}); et(q,`combien de bobs${NBSP}?`,XG,62,54,VERT); tab.maj(); return; }
    pisteDV35(c,T,{y:128,h:592}); const t6=mr('six'), tr=mr('reste'), tS=mr('Six',2), t1=mr('un'), t7=mr('sept');
    for(let j=0;j<6;j++) if(T>=mr('quatre')+j*.12) bobDV35(c,138+(j%4)*258,265+Math.floor(j/4)*140,1.02,4,{coul:['#1971c2','#2b8a3e','#862e9c'][j%3],m:j,lueur:T>=tS&&T<t1?1:0});
    if(T>=t1) bobDV35(c,138+2*258,405,1.02,3,{dash:1,lueur:T<mr('laisse')?1:0}); else if(T>=tr) for(let k=0;k<3;k++) athleteDV35(c,590+k*64,405,1.02,k);
    fo([[mr('Vingt-sept'),'27'],[mr('divisé'),' ÷ '],[mr('quatre'),'4'],[t6,' = 6',VERT],[tr,', reste 3',ROUGE]],XG,66,70);
    fo([[tS,'6 bobs pleins'],[t1,' + 1 bob',ORANGE],[t7,' = 7 bobs',VERT]],XG,510,66,{maxW:1000,lueur:T>=t7&&T<mr('laisse')?1:0});
    et(mr('laisse')-.2,'✗ A : 3 athlètes en haut !',290,645,46,ROUGE,{maxW:540}); et(mr('donne')-.2,"✗ B : c'est le reste",815,645,46,ROUGE,{maxW:440});
    tab.maj();
  }

  const qd=dit('01-question');
  qd.jusque('Combien'); const phraseQ=[qd('Combien de bobs faut-il'),qd('pour que tout le monde'),qd(`descende en même temps${NBSP}?`)];
  const rep=[phraseE('6 bobs + 1 bob = 7',[mr('Six',2),mr('bobs'),mr('un'),mr('un'),mr('un'),mr('sept'),mr('sept')])];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`27 athlètes,<br>4 par bob${NBSP}?`,ardoiseMini([["27 ÷ 4","#ffd43b"],["= ?","#ff8787"]]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"Le bobsleigh",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf('C'),tBon:lettre('01b-reponse','C')-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',["6","3","7"]),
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
