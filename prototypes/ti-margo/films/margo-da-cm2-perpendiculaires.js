/* ============================================================
   Série Ti Margo, droites et angles CM2 (lot 9 de la fin du CM2) — SHORT 77 : « Les poteaux de rugby », 18/12/2026.
   Voix (« Go avec 2 retouches » du 17/12) : manim/voix/margo-da-cm2-perpendiculaires-short.json.
   Le H des poteaux : l'équerre colle entre la barre et le poteau : A parallèles, B perpendiculaires, C alignés → B. À toi : les deux grands poteaux entre eux.
   Ceinture blanche. Dessins propres à l'épisode (suffixe DA77).
   ============================================================ */

/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleDA77(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteDA77(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteDA77(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqDA77(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteDA77(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteDA77(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Ti Margo en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, ≈ 215 px à s = 1 ; mains = où vont les deux mains ; acc = accroupi (px) ; ouverte = bouche bée ; avant / apres = dessins en plus */
function margoDA77(c,x,yBas,s,{coiffe=null,mains=[[-20,-92],[40,-94]],pieds=[[-22,0],[22,0]],acc=0,ouverte=0,a=0,haut=null,apres=null}={}){ c.save(); c.translate(x,yBas); c.rotate(a); c.scale(s,s);
  const V='#7cc242', VF='#2b8a3e', JA='#ffe066'; c.lineCap='round'; c.lineJoin='round'; const pied=(px,py,i)=>{ const gx=acc?px*1.9:px*1.1, gy=acc?-52:-40; c.strokeStyle=i?V:VF; c.lineWidth=17; c.beginPath(); c.moveTo(0,-62+acc); c.quadraticCurveTo(gx,gy,px,py-8); c.stroke(); c.fillStyle=i?V:VF; c.beginPath(); c.ellipse(px+8,py-5,17,8,0,0,7); c.fill(); };
  c.strokeStyle=V; c.lineWidth=18; c.beginPath(); c.moveTo(-22,-70+acc); c.quadraticCurveTo(-95,-60+acc*.6,-100,-20); c.quadraticCurveTo(-102,6,-76,4); c.stroke();
  c.strokeStyle=VF; c.lineWidth=3; c.beginPath(); c.moveTo(-22,-80+acc); c.quadraticCurveTo(-106,-70+acc*.6,-110,-20); c.stroke();
  pieds.forEach(([px,py],i)=>pied(px,py,i)); c.translate(0,acc);
  c.strokeStyle=haut||VF; c.lineWidth=13; c.beginPath(); c.moveTo(-14,-122); c.lineTo(...mains[0]); c.stroke(); c.fillStyle=VF; c.beginPath(); c.arc(...mains[0],9,0,7); c.fill();
  c.fillStyle=haut||V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(0,-98,34,50,.06,0,7); c.fill(); c.stroke();
  if(!haut){ c.fillStyle=JA; c.beginPath(); c.ellipse(8,-94,18,38,.06,0,7); c.fill(); }
  c.strokeStyle=haut||V; c.lineWidth=13; c.beginPath(); c.moveTo(16,-122); c.lineTo(...mains[1]); c.stroke(); c.fillStyle=V; c.beginPath(); c.arc(...mains[1],9,0,7); c.fill();
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(16,-166,44,34,0,0,7); c.fill(); c.stroke();
  for(const [ex,ey] of [[-2,-196],[34,-195]]){ c.fillStyle=V; c.beginPath(); c.arc(ex,ey,17,0,7); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex,ey-1,12,0,7); c.fill(); c.fillStyle='#1c3f7a'; c.beginPath(); c.arc(ex+3,ey,7,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(ex+5,ey-3,2.5,0,7); c.fill(); }
  if(coiffe==='bonnet'){ c.fillStyle='#e03131'; c.strokeStyle='#a61e1e'; c.lineWidth=3; c.beginPath(); c.moveTo(-18,-206); c.quadraticCurveTo(-14,-246,16,-246); c.quadraticCurveTo(46,-246,50,-206); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.roundRect(-22,-214,76,14,7); c.arc(16,-250,10,0,7); c.fill(); }
  if(ouverte){ c.fillStyle='#5c1f0e'; c.beginPath(); c.ellipse(34,-150,13,12,0,0,7); c.fill(); c.fillStyle='#ff8787'; c.beginPath(); c.ellipse(34,-145,8,5,0,0,7); c.fill(); }
  else { c.strokeStyle='#5c1f0e'; c.lineWidth=5; c.beginPath(); c.arc(30,-160,18,.1*Math.PI,.75*Math.PI); c.stroke(); }
  if(apres) apres(c); c.restore(); }
/* Un texte, avec la virgule des nombres décimaux plus grande et en rouge, et « ¤ » dessiné comme la lettre x en italique, en couleur ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteDA77(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* LE H : poteaux à xg et xd, du sol yS jusqu'en haut yH ; la barre à la hauteur yB ; lueurs = {g, d, b} */
function hRugbyDA77(c,xg,xd,yS,yH,yB,{lu={}}={}){ const L=(x0,y0,x1,y1,l)=>{ if(l>0){ c.strokeStyle=`rgba(255,212,59,${.65*Math.min(1,l)})`; c.lineWidth=46; c.lineCap='round'; c.beginPath(); c.moveTo(x0,y0); c.lineTo(x1,y1); c.stroke(); } };
  L(xg,yS-110,xg,yH,lu.g); L(xd,yS-110,xd,yH,lu.d);   /* lueur au-dessus du socle bleu : les cartes du bas restent loin */ L(xg,yB,xd,yB,lu.b); c.lineCap='butt';
  c.strokeStyle='#f8f9fa'; c.lineWidth=20; c.beginPath(); c.moveTo(xg,yS); c.lineTo(xg,yH); c.moveTo(xd,yS); c.lineTo(xd,yH); c.moveTo(xg,yB); c.lineTo(xd,yB); c.stroke();
  c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.moveTo(xg+10,yS); c.lineTo(xg+10,yH); c.moveTo(xd+10,yS); c.lineTo(xd+10,yH); c.moveTo(xg,yB+10); c.lineTo(xd,yB+10); c.stroke();
  c.fillStyle='#1c7ed6'; for(const x of [xg,xd]) c.fillRect(x-22,yS-110,44,110); }
/* LE BALLON ovale */
function ballonDA77(c,x,y,a=0,s=1){ c.save(); c.translate(x,y); c.rotate(a); c.scale(s,s); c.fillStyle='#a0522d'; c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.ellipse(0,0,46,28,0,0,7); c.fill(); c.stroke(); c.strokeStyle='#fff'; c.lineWidth=4; c.beginPath(); c.moveTo(-16,0); c.lineTo(16,0); for(let k=-12;k<=12;k+=8){ c.moveTo(k,-6); c.lineTo(k,6); } c.stroke(); c.restore(); }

FILMS['perpendiculaires']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.635,'01-question':15.73,'01b-reponse':9.465,'02-commentaire':7.97,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['perpendiculaires'];
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix de la carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[s.length>14?ix[i]+1:ix[i+1]-1][0]]); };

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;font-size:58px!important;} #carte .choix{font-size:50px!important;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', GRIS='#495057';
  const XG=528, m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const finTitre=m0('Avant')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqDA77(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formuleDA77(c,T,parts,x,y,taille,o);
    const enR=T>=r&&T<com;
    const XG=300, XD=760, YS=600, YH=50, YB=420, Cn=[XG,YB];
    c.fillStyle='#a5d8ff'; c.fillRect(0,0,1056,720); c.fillStyle='#51cf66'; c.fillRect(0,560,1056,160); c.strokeStyle='#fff'; c.lineWidth=6; c.beginPath(); c.moveTo(0,600); c.lineTo(1056,600); c.stroke();
    if(T>=com){ hRugbyDA77(c,XG,XD,YS,YH,YB,{lu:{g:T>=mc('poteaux')?1:0,d:T>=mc('poteaux')?1:0}}); et(mc('toi'),`À toi${NBSP}!`,528,150,60,ORANGE);
      if(T>=mc('parallèles')){ rondNombreE(c,'?',528,290,56,{coul:'#fff'}); et(mc('parallèles'),'parallèles ou perpendiculaires ?',528,656,40,ROSE,{maxW:900}); } tab.maj(); return; }
    if(T<q){ hRugbyDA77(c,XG,XD,YS,YH,YB,{lu:{g:T>=m0('grands')?1:0,d:T>=m0('grands')?1:0,b:T>=m0('barre')?1:0}});
      margoDA77(c,145,682,1.02,{mains:[[-30,-110],[62,-128]],apres:k=>ballonDA77(k,80,-132,-.5,.8)});
      et(m0('rugby'),'les poteaux de rugby',528,662,40,BLEU); tab.maj(); return; }
    hRugbyDA77(c,XG,XD,YS,YH,YB,{lu:{g:!enR&&T>=mq('poteau')?1:0,b:!enR&&T>=mq('barre')?1:0}});
    equerreFA(c,...Cn,{a:0,sens:1,L1:280,L2:200,lueurCoin:!enR&&T>=mq('colle')?1:0,alpha:enR&&T>=mr('droit')?.45:1});
    if(!enR){ et(mq('Comment'),`comment sont-ils${NBSP}?`,528,655,46,ROSE);   /* 6e tour : sans halo, à 25 px du cadre bas */ tab.maj(); return; }
    if(T>=mr('angle')) codeFA(c,Cn,[XG+100,YB],[XG,YB-100],{t:46,u:entreE(T,mr('angle'),mr('angle')+.5)});
    et(mr('droit'),'angle droit',540,515,48,VERT); et(mr('perpendiculaires'),'perpendiculaires',528,657,48,VERT);
    if(T>=mr('passe')){ const v=lisse(entreE(T,mr('passe'),mr('poteaux')+.4)); ballonDA77(c,180+350*v,560-420*v+120*v*v,-1.2+3*v,1); }
    tab.maj();
  }

  const qd=dit('01-question');
  const phraseQ=[phraseE("L'équerre colle entre",[mq("L'équerre"),mq('colle'),mq('entre')]),phraseE('la barre et le poteau.',[mq('la'),mq('barre'),mq('et'),mq('le'),mq('poteau')]),phraseE(`Comment sont-ils${NBSP}?`,[mq('Comment'),mq('sont-ils')])];
  const rep=[phraseE('perpendiculaires',[mr('perpendiculaires')])];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`Perpendiculaires${NBSP}?`,ardoiseMini([["poteau + barre","#ffd43b"],["→ ?","#ff8787"]]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"Les poteaux de rugby",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf('B'),tBon:lettre('01b-reponse','B')-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',["parallèles","perpendiculaires","alignés"]),
      tete:[[r+.1,'Réponse '],[lettre('01b-reponse','B'),'B !']],reponse:rep,suite:[] },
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
