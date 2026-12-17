/* ============================================================
   Série Ti Margo, problèmes CM2 (lot 6 de la fin du CM2) — SHORT 56 : « L'escrime », 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-pb-cm2-probleme-defi-short.json.
   26 touches à deux, 4 de plus pour moi : A 15, B 17, C 13 → A (26 − 4 = 22, 22 ÷ 2 = 11, 11 + 4 = 15). À toi : 30 touches, 6 de plus (18). Barres de la fille E, à l'échelle.
   Ceinture blanche. Dessins propres à l'épisode (suffixe PB56).
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formulePB56(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`;
  let ws=parts.map(p=>c.measureText(p[1]).width), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W);
  if(k<1){ taille*=k; c.font=`800 ${taille}px "Segoe UI"`; ws=parts.map(p=>c.measureText(p[1]).width); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.textAlign='left'; c.textBaseline='middle'; let xx=x-W/2;
  parts.forEach((p,i)=>{ if(T>=p[0]){ c.fillStyle=p[2]||coul; c.fillText(p[1],xx,y+taille*.04); } xx+=ws[i]; }); c.restore(); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqPB56(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Le petit Ti Margo dessiné : (x, yBas) = ses pieds ; ≈ 215 px à s = 1 */
function margoPB56(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
  if(coiffe==='casque'){ c.fillStyle=teinte; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=4; c.beginPath(); c.moveTo(-28,-206); c.quadraticCurveTo(-22,-254,24,-254); c.quadraticCurveTo(70,-252,76,-206); c.closePath(); c.fill(); c.stroke();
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
/* Un texte dont la virgule des nombres décimaux est plus grande et en rouge ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function textePB56(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(?<=\d),(?=\d)/), x0=x;
  l.forEach((m,i)=>{ if(i){ c.font=`800 ${taille*1.22}px "Segoe UI"`; if(trace){ c.fillStyle=cv; c.fillText(',',x,y); } x+=c.measureText(',').width; }
    c.font=`800 ${taille}px "Segoe UI"`; if(trace){ c.fillStyle=coul; c.fillText(m,x,y); } x+=c.measureText(m).width; }); c.restore(); return x-x0; }
/* La BARRE des problèmes (même aspect dans 49, 50, 51 et 56) : x = le bord gauche, y = le milieu, u = les px pour 1 unité (les longueurs sont donc proportionnelles) ;
   parts = [[longueur, 'texte', {coul, pointille, vu}], …] : bleu = connu, jaune '#ffe066' = cherché (« ? »), orange '#ffc078' = l'écart ; pointille = ce qui manque ; nom = écrit au-dessus, à gauche ; renvoie le bord droit */
function barrePB56(c,x,y,u,parts,{h=84,nom='',taille=52,tn=44}={}){ let xx=x; if(nom) textePB56(c,nom,x,y-h/2-tn*.7,tn,'#f8f9fa');
  for(const [n,txt,{coul='#74c0fc',pointille=0,vu=1}={}] of parts){ const w=n*u; if(vu>0){ c.save(); c.globalAlpha=Math.min(1,vu); c.fillStyle=pointille?'rgba(255,192,120,.2)':coul; c.strokeStyle=pointille?'#ffc078':'#f8f9fa'; c.lineWidth=4; c.lineJoin='round'; if(pointille) c.setLineDash([14,9]); c.beginPath(); c.rect(xx,y-h/2,w,h); c.fill(); c.stroke(); c.setLineDash([]);
      if(txt){ const t=Math.min(taille,(w-14)/textePB56(c,txt,0,0,1,'','',false)), l=textePB56(c,txt,0,0,t,'','',false); textePB56(c,txt,xx+w/2-l/2,y+t*.04,t,pointille?'#ffc078':'#212529'); } c.restore(); } xx+=w; } return xx; }
/* L'ACCOLADE d'une barre, de x0 à x1, pointe vers le bas (s = 1) ou vers le haut (s = -1), avec son texte */
function accoladePB56(c,x0,x1,y,txt,taille=48,coul='#ffe066',s=1){ const m=(x0+x1)/2, r=16; c.strokeStyle=coul; c.lineWidth=5; c.lineCap='round'; c.lineJoin='round'; c.beginPath(); c.moveTo(x0,y); c.quadraticCurveTo(x0,y+s*r,x0+r,y+s*r); c.lineTo(m-r,y+s*r); c.quadraticCurveTo(m,y+s*r,m,y+s*r*2); c.quadraticCurveTo(m,y+s*r,m+r,y+s*r); c.lineTo(x1-r,y+s*r); c.quadraticCurveTo(x1,y+s*r,x1,y); c.stroke(); ecrire(c,txt,m,y+s*(r*2+taille*.68),taille,coul); }
/* La SALLE d'escrime : murs, drapeaux, piste grise */
function sallePB56(c){ c.fillStyle='#dbe4ff'; c.fillRect(0,0,1056,450); c.fillStyle='#bac8ff'; for(let k=0;k<7;k++) c.fillRect(k*165,0,12,450); c.fillStyle='#d8b98a'; c.fillRect(0,440,1056,280); c.fillStyle='#adb5bd'; c.beginPath(); c.moveTo(60,530); c.lineTo(996,530); c.lineTo(1056,640); c.lineTo(0,640); c.closePath(); c.fill(); c.strokeStyle='#f8f9fa'; c.lineWidth=7; c.stroke(); c.beginPath(); c.moveTo(528,530); c.lineTo(528,640); c.stroke(); }
/* Un ESCRIMEUR en blanc, (x, yBas) = ses pieds ; dir = 1 : tourné à droite ; releve = masque relevé ; u = l'épée levée pour saluer (0 à 1) */
function escrimeurPB56(c,x,yBas,s,{dir=1,releve=0,u=0}={}){ c.save(); c.translate(x,yBas); c.scale(dir,1); const px=70*s, py=-140*s, a=-.2-u*1.15, l=152*s; c.lineCap='round'; c.strokeStyle='#868e96'; c.lineWidth=4*s; c.beginPath(); c.moveTo(px,py); c.lineTo(px+l*Math.cos(a),py+l*Math.sin(a)); c.stroke(); margoPB56(c,0,0,s,{maillot:'#f8f9fa'}); c.save(); c.translate(px,py); c.rotate(a); c.scale(s,s); c.fillStyle='#ffd43b'; c.strokeStyle='#a86a00'; c.lineWidth=3; c.beginPath(); c.ellipse(13,0,6,17,0,0,7); c.fill(); c.stroke(); c.strokeStyle='#343a40'; c.lineWidth=9; c.beginPath(); c.moveTo(-12,0); c.lineTo(8,0); c.stroke(); c.restore();
  c.save(); c.scale(s,s); c.translate(22,releve?-224:-176); if(releve) c.rotate(-.35); c.fillStyle=releve?'#495057':'#343a40'; c.strokeStyle='#f8f9fa'; c.lineWidth=7; c.beginPath(); if(releve) c.ellipse(0,0,46,25,0,0,7); else c.ellipse(0,0,52,50,0,0,7); c.fill(); c.stroke(); c.save(); c.clip(); c.strokeStyle='#adb5bd'; c.lineWidth=2; c.beginPath(); for(let k=-5;k<6;k++){ c.moveTo(k*11,-60); c.lineTo(k*11,60); c.moveTo(-60,k*11); c.lineTo(60,k*11); } c.stroke(); c.restore(); if(!releve){ c.fillStyle='#f8f9fa'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.roundRect(-34,40,68,24,9); c.fill(); c.stroke(); } c.restore(); c.restore(); }

FILMS['probleme-defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':6.94,'01-question':15.475,'01b-reponse':15.885,'02-commentaire':8.505,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['probleme-defi'];
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix de la carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;font-size:58px!important;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', GRIS='#495057';
  const XG=528, m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const finTitre=m0('l\'escrime')-.2;

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqPB56(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formulePB56(c,T,parts,x,y,taille,o);
    const enR=T>=r&&T<com;
    if(T<q){ sallePB56(c); const u=entreE(T,1.6,2.3)-entreE(T,4.6,5.3); escrimeurPB56(c,235,592,1.6,{releve:1,u}); escrimeurPB56(c,820,592,1.6,{dir:-1,u}); et(m0("l'escrime"),'escrime',528,66,58,VERT); et(m0('vingt-six'),'26 touches à nous deux',528,660,50,BLEU,{lueur:1}); et(m0('adversaire'),'mon adversaire',868,132,40,GRIS,{maxW:310}); et(m0('moi'),'moi',225,132,44,ORANGE); tab.maj(); return; }
    if(T>=com){ et(mc('toi'),`À toi${NBSP}!`,XG,68,58,ORANGE); et(mc('trente'),'30 touches à nous deux',XG,215,68,BLEU); et(mc('six'),'6 de plus pour moi',XG,365,68,ORANGE); et(mc('Combien'),[`combien de touches`,`pour moi${NBSP}?`],XG,560,66,ROSE,{lueur:1}); tab.maj(); return; }
    if(!enR){ sallePB56(c); escrimeurPB56(c,290,590,1.2,{releve:1}); escrimeurPB56(c,766,590,1.2,{dir:-1}); et(q,'26 touches à nous deux',XG,66,58,BLEU); et(mq('quatre'),T>=mq('adversaire')?'moi : 4 de plus que mon adversaire':'moi : 4 de plus',XG,195,52,ORANGE,{maxW:1000}); et(mq('Combien'),`combien pour moi${NBSP}?`,XG,650,56,ROSE,{lueur:1}); tab.maj(); return; }
    const t22=mr('vingt-deux'), t11=mr('onze'), t15=mr('quinze'), LB=lettre('01b-reponse','B'), LC=lettre('01b-reponse','C'), n=T>=t11?'11':'?', J='#ffe066'; barrePB56(c,70,98,46,[[11,n,{coul:J}],[4,'4',{coul:'#ffc078'}]],{h:68,nom:'moi',tn:40}); barrePB56(c,70,228,46,[[11,n]],{h:68,nom:'mon adversaire',tn:40}); et(mr('Vingt-six'),['26','en tout'],900,160,52,BLEU);
    fo([[mr('Vingt-six'),'26'],[mr('moins'),' − '],[mr('quatre'),'4'],[t22,' = 22',ORANGE]],270,345,64); fo([[mr('moitié'),'22 ÷ 2'],[t11,' = 11',BLEU]],790,345,64); fo([[mr('onze',2),'11'],[mr('plus'),' + '],[mr('quatre',2),'4'],[t15,' = 15 pour moi',VERT]],XG,478,78,{lueur:T>=t15&&T<LB?1:0}); et(LB-.2,'✗ B : 13 + 4',270,630,54,ROUGE); et(LC-.2,'✗ C : la moitié de 26',760,630,54,ROUGE,{maxW:540});
    tab.maj();
  }

  const qd=dit('01-question');
  const phraseQ=[phraseE("J'en ai 4 de plus",[mq("J'en"),mq('ai'),mq('quatre'),mq('de'),mq('plus')]),phraseE('que mon adversaire.',[mq('que'),mq('mon'),mq('adversaire')])]; qd.jusque('Combien'); phraseQ.push(qd('Combien de touches'),qd(`ai-je marquées${NBSP}?`));
  const rep=[phraseE('11 + 4 = 15',[mr('onze',2),mr('plus'),mr('quatre',2),mr('quinze'),mr('quinze')])];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`26 touches à deux,<br>4 de plus pour moi :<br>combien${NBSP}?`,ardoiseMini([["26 touches","#ffd43b"],["4 de plus","#8ce99a"]]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"L'escrime",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf('A'),tBon:lettre('01b-reponse','A')-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',["15","17","13"]),
      tete:[[r+.1,'Réponse '],[lettre('01b-reponse','A'),'A !']],reponse:rep,suite:[] },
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
