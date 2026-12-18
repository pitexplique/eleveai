/* ============================================================
   Série Ti Margo, droites et angles CM2 (lot 9 de la fin du CM2) — SHORT 76 : « Les barres parallèles », 18/12/2026.
   Voix (« Go avec 2 retouches » du 17/12) : manim/voix/margo-da-cm2-paralleles-short.json.
   Les barres parallèles vues de dessus : A même longueur, B même couleur, C même écart → C ; coupée plus courte, une barre reste parallèle. À toi : paires de côtés parallèles d'un rectangle.
   Ceinture blanche. Dessins propres à l'épisode (suffixe DA76).
   ============================================================ */

/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleDA76(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteDA76(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteDA76(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqDA76(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteDA76(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteDA76(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Ti Margo en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, ≈ 215 px à s = 1 ; mains = où vont les deux mains ; acc = accroupi (px) ; ouverte = bouche bée ; avant / apres = dessins en plus */
function margoDA76(c,x,yBas,s,{coiffe=null,mains=[[-20,-92],[40,-94]],pieds=[[-22,0],[22,0]],acc=0,ouverte=0,a=0,haut=null,apres=null}={}){ c.save(); c.translate(x,yBas); c.rotate(a); c.scale(s,s);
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
function texteDA76(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* UNE DOUBLE FLÈCHE d'écart entre P et Q (n'importe quelle direction), et son texte à (tx, ty) s'il y en a un */
function ecartDA76(c,P,Q,{coul='#ffc078',lw=6,txt='',tx=0,ty=0,taille=44}={}){ const L=Math.hypot(Q[0]-P[0],Q[1]-P[1])||1, ux=(Q[0]-P[0])/L, uy=(Q[1]-P[1])/L, h=Math.min(22,L*.3);
  c.strokeStyle=c.fillStyle=coul; c.lineWidth=lw; c.lineCap='butt'; c.beginPath(); c.moveTo(P[0]+ux*h*.8,P[1]+uy*h*.8); c.lineTo(Q[0]-ux*h*.8,Q[1]-uy*h*.8); c.stroke();
  for(const [p,s] of [[P,1],[Q,-1]]){ c.beginPath(); c.moveTo(...p); c.lineTo(p[0]+s*ux*h-uy*h*.55,p[1]+s*uy*h+ux*h*.55); c.lineTo(p[0]+s*ux*h+uy*h*.55,p[1]+s*uy*h-ux*h*.55); c.fill(); }
  if(txt) ecrire(c,txt,tx,ty,taille,coul); }
/* LES DEUX BARRES vues de dessus : de x0 à x1 (la 2e jusqu'à x2), aux hauteurs y1 et y2 ; poteaux aux bouts */
function barresDA76(c,x0,x1,x2,y1,y2,{lueur=0}={}){ for(const [y,xb] of [[y1,x1],[y2,x2]]){ if(lueur>0){ c.strokeStyle=`rgba(255,212,59,${.6*lueur})`; c.lineWidth=46; c.lineCap='round'; c.beginPath(); c.moveTo(x0,y); c.lineTo(xb,y); c.stroke(); }
    c.lineCap='round'; c.strokeStyle='#8a5a2b'; c.lineWidth=26; c.beginPath(); c.moveTo(x0,y); c.lineTo(xb,y); c.stroke(); c.strokeStyle='#d9a066'; c.lineWidth=9; c.beginPath(); c.moveTo(x0,y-5); c.lineTo(xb,y-5); c.stroke();
    c.fillStyle='#495057'; for(const x of [x0+60,xb-60]){ c.beginPath(); c.arc(x,y,17,0,7); c.fill(); } } }

FILMS['paralleles']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.285,'01-question':15.355,'01b-reponse':10.725,'02-commentaire':7.755,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['paralleles'];
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix de la carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[s.length>14?ix[i]+1:ix[i+1]-1][0]]); };

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;font-size:58px!important;} #carte .choix{font-size:42px!important;line-height:1.08;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', GRIS='#495057';
  const XG=528, m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const finTitre=m0('En')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqDA76(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formuleDA76(c,T,parts,x,y,taille,o);
    const enR=T>=r&&T<com;
    const X0=110, X1=946, Y1=250, Y2=470;
    if(T>=com){ c.fillStyle='#1f3b2c'; c.fillRect(0,0,1056,720); const R=[230,190,600,330]; c.strokeStyle='#f8f9fa'; c.lineWidth=10; c.lineJoin='miter'; c.strokeRect(...R);
      et(mc('toi'),`À toi${NBSP}!`,528,80,60,ORANGE); if(T<mc('paires')) et(mc('rectangle'),'un rectangle',528,600,48,BLEU); et(mc('paires'),`côtés parallèles${NBSP}: ? paires`,528,600,52,ROSE,{lueur:1});
      tab.maj(); return; }
    if(T<q){ c.fillStyle='#fff4e6'; c.fillRect(0,0,1056,720); c.fillStyle='#74c0fc'; c.fillRect(0,560,1056,160);
      c.fillStyle='#868e96'; for(const x of [200,856]) for(const dy of [0,40]){ c.fillRect(x-8,300+dy,16,260-dy); }
      for(const [y,cl] of [[300,'#a0642c'],[340,'#8a5a2b']]){ c.strokeStyle=cl; c.lineWidth=20; c.lineCap='round'; c.beginPath(); c.moveTo(150,y); c.lineTo(906,y); c.stroke(); }
      const a=Math.sin(T*2.2)*.15; margoDA76(c,528,525,1,{a,mains:[[-60,-200],[60,-200]],pieds:[[-14,0],[14,0]],apres:k=>{ k.fillStyle='#e64980'; k.fillRect(-36,-130,72,60); }});
      et(m0('gymnastique'),'gymnastique',528,70,58,BLEU); et(m0('parallèles'),'les barres parallèles',528,650,52,VERT,{lueur:1}); tab.maj(); return; }
    c.fillStyle='#d0ebff'; c.fillRect(0,0,1056,720); c.fillStyle='#4dabf7'; c.fillRect(60,170,936,380);
    const k=enR?lisse(entreE(T,mr('coupais'),mr('courte')+.3)):0, X2=X1-300*k;
    barresDA76(c,X0,X1,X2,Y1,Y2,{lueur:!enR&&T>=mq('barres')&&T<mq('parallèles')+1?1:0});
    if(!enR){ et(mq('Pourquoi'),'vues de dessus',528,90,50,BLEU); et(mq('parallèles'),`pourquoi «${NBSP}parallèles${NBSP}»${NBSP}?`,528,640,52,ROSE,{lueur:1}); tab.maj(); return; }
    if(T>=mr("l'écart")) for(let i=0;i<3;i++){ const x=X0+90+i*(X2-X0-180)/2; ecartDA76(c,[x,Y1+16],[x,Y2-16],{coul:'#e8590c',lw:8}); } /* 3 doubles flèches égales, toujours sous la barre coupée */
    et(mr("l'écart"),'même écart',528,90,60,VERT,{lueur:T<mr('Même')?1:0}); et(mr('resteraient'),'toujours parallèles',528,640,56,VERT,{lueur:1});
    tab.maj();
  }

  const qd=dit('01-question');
  const phraseQ=[phraseE('Pourquoi dit-on',[mq('Pourquoi'),mq('dit-on')]),phraseE('que ces barres',[mq('que'),mq('ces'),mq('barres')]),phraseE(`sont parallèles${NBSP}?`,[mq('sont'),mq('parallèles')])];
  const rep=[phraseE("l'écart ne change pas",[mr("l'écart"),mr('ne'),mr('change'),mr('pas')])];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`Pourquoi<br>parallèles${NBSP}?`,ardoiseMini([["2 barres","#f8f9fa"],["parallèles ?","#ffd43b"]]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"Les barres parallèles",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf('C'),tBon:lettre('01b-reponse','C')-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',["elles ont la<br>même longueur","elles ont la<br>même couleur","elles gardent<br>le même écart"]),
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
