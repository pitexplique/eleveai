/* ============================================================
   Série Ti Margo, droites et angles CM2 (lot 9 de la fin du CM2) — SHORT 79 : « La course en ville », 18/12/2026.
   Voix (« Go avec 2 retouches » du 17/12) : manim/voix/margo-da-cm2-droites-defi-short.json.
   Le parcours : rue 2 perpendiculaire à la rue 1, rue 3 perpendiculaire à la rue 2 : A parallèles, B perpendiculaires, C sécantes → A. À toi : la rue 4 et la rue 1.
   Ceinture blanche. Dessins propres à l'épisode (suffixe DA79).
   ============================================================ */

/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleDA79(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteDA79(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteDA79(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqDA79(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteDA79(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteDA79(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Ti Margo en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, ≈ 215 px à s = 1 ; mains = où vont les deux mains ; acc = accroupi (px) ; ouverte = bouche bée ; avant / apres = dessins en plus */
function margoDA79(c,x,yBas,s,{coiffe=null,mains=[[-20,-92],[40,-94]],pieds=[[-22,0],[22,0]],acc=0,ouverte=0,a=0,haut=null,apres=null}={}){ c.save(); c.translate(x,yBas); c.rotate(a); c.scale(s,s);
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
function texteDA79(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* UNE DOUBLE FLÈCHE d'écart entre P et Q (n'importe quelle direction), et son texte à (tx, ty) s'il y en a un */
function ecartDA79(c,P,Q,{coul='#ffc078',lw=6,txt='',tx=0,ty=0,taille=44}={}){ const L=Math.hypot(Q[0]-P[0],Q[1]-P[1])||1, ux=(Q[0]-P[0])/L, uy=(Q[1]-P[1])/L, h=Math.min(22,L*.3);
  c.strokeStyle=c.fillStyle=coul; c.lineWidth=lw; c.lineCap='butt'; c.beginPath(); c.moveTo(P[0]+ux*h*.8,P[1]+uy*h*.8); c.lineTo(Q[0]-ux*h*.8,Q[1]-uy*h*.8); c.stroke();
  for(const [p,s] of [[P,1],[Q,-1]]){ c.beginPath(); c.moveTo(...p); c.lineTo(p[0]+s*ux*h-uy*h*.55,p[1]+s*uy*h+ux*h*.55); c.lineTo(p[0]+s*ux*h+uy*h*.55,p[1]+s*uy*h-ux*h*.55); c.fill(); }
  if(txt) ecrire(c,txt,tx,ty,taille,coul); }
/* UNE RUE vue d'en haut : bande grise de P à Q et la droite du milieu */
function rueSDA79(c,P,Q,{lueur=0,coul='#e8590c',larg=70}={}){ c.lineCap='butt'; c.strokeStyle='#adb5bd'; c.lineWidth=larg; c.beginPath(); c.moveTo(...P); c.lineTo(...Q); c.stroke();
  if(lueur>0){ c.strokeStyle=`rgba(255,212,59,${.75*lueur})`; c.lineWidth=30; c.beginPath(); c.moveTo(...P); c.lineTo(...Q); c.stroke(); }
  c.strokeStyle=coul; c.lineWidth=8; c.beginPath(); c.moveTo(...P); c.lineTo(...Q); c.stroke(); }
const nomRDA79=(c,txt,x,y,coul='#1864ab',t=36)=>{ c.save(); c.font=`900 ${t}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.lineWidth=7; c.strokeStyle='#fff'; c.strokeText(txt,x,y); c.fillStyle=coul; c.fillText(txt,x,y); c.restore(); };
/* UN IMMEUBLE de la ville (façade) */
function batSDA79(c,x,yBas,w,h,co){ c.fillStyle=co; c.strokeStyle='#495057'; c.lineWidth=4; c.fillRect(x,yBas-h,w,h); c.strokeRect(x,yBas-h,w,h); c.fillStyle='#fff3bf'; for(let j=0;j<Math.floor(h/80);j++) for(let i=0;i<Math.floor(w/60);i++) c.fillRect(x+16+i*60,yBas-h+20+j*80,30,40); }

FILMS['droites-defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':6.94,'01-question':19.815,'01b-reponse':7.925,'02-commentaire':10.57,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['droites-defi'];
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
  const finTitre=m0('Je')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqDA79(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formuleDA79(c,T,parts,x,y,taille,o);
    const enR=T>=r&&T<com;
    const Y1=540, X2=420, Y3=200, A=[60,Y1], B=[X2,Y1], C=[X2,Y3], D=[996,Y3], X4=880;
    c.fillStyle='#d3f9d8'; c.fillRect(0,0,1056,720);
    if(T<q){ c.fillStyle='#a5d8ff'; c.fillRect(0,0,1056,720); batSDA79(c,40,560,220,360,'#ffa8a8'); batSDA79(c,300,560,180,280,'#ffe066'); batSDA79(c,520,560,240,420,'#b197fc'); batSDA79(c,800,560,200,320,'#8ce99a'); c.fillStyle='#868e96'; c.fillRect(0,560,1056,160);
      const x=lisse(entreE(T,acc+1,q-1))*500+250; margoDA79(c,x,660,1.05,{mains:[[-60,-90],[70,-140]],pieds:[[-30+20*Math.sin(T*9),0],[30-20*Math.sin(T*9),0]],apres:k=>{ k.fillStyle='#fff'; k.fillRect(-20,-118,48,40); k.fillStyle='#c92a2a'; k.font='900 26px "Segoe UI"'; k.textAlign='center'; k.fillText('12',4,-90); k.fillStyle='#e64980'; k.fillRect(-26,-210,88,12); }});
      for(const [k,dx] of [[0,-180],[1,180]]){ c.fillStyle='rgba(73,80,87,.55)'; c.beginPath(); c.arc(x+dx,520,26,0,7); c.fill(); c.fillRect(x+dx-18,545,36,100); }
      et(m0('droit'),'à angle droit !',528,70,56,ORANGE); tab.maj(); return; }
    const lu13=T>=r&&T<com&&T>=mr('rue')?1:0;
    rueSDA79(c,A,[B[0]+35,B[1]],{lueur:lu13}); rueSDA79(c,[X2,Y1+35],[X2,Y3-35]); rueSDA79(c,[C[0]-35,C[1]],D,{lueur:lu13});
    if(T>=com) rueSDA79(c,[X4,Y3-35],[X4,640],{coul:'#c2255c'});
    nomRDA79(c,'rue 1',200,Y1+80); nomRDA79(c,'rue 2',X2+100,370); nomRDA79(c,'rue 3',700,Y3-70);
    codeFA(c,B,[B[0]-60,B[1]],[B[0],B[1]-60],{t:36}); codeFA(c,C,[C[0],C[1]+60],[C[0]+60,C[1]],{t:36});
    if(T>=com){ codeFA(c,[X4,Y3],[X4-60,Y3],[X4,Y3+60],{t:36}); nomRDA79(c,'rue 4',X4-105,420,'#c2255c'); et(mc('toi'),`À toi${NBSP}!`,200,90,58,ORANGE); et(mc('Est-elle'),`rue 4 et rue 1${NBSP}: ?`,560,645,46,ROSE,{lueur:1}); tab.maj(); return; }
    if(T<r){ et(mq('Comment'),`rue 1 et rue 3${NBSP}?`,760,400,46,ROSE,{lueur:1}); tab.maj(); return; }
    if(T>=mr('parallèles')){ c.save(); c.setLineDash([16,12]); c.strokeStyle='#e8590c'; c.lineWidth=6; c.beginPath(); c.moveTo(B[0]+35,Y1); c.lineTo(1020,Y1); c.moveTo(36,Y3); c.lineTo(C[0]-35,Y3); c.stroke(); c.restore(); ecartDA79(c,[230,Y3+8],[230,Y1-8],{coul:'#2b8a3e',lw:7}); ecartDA79(c,[760,Y3+8],[760,Y1-8],{coul:'#2b8a3e',lw:7}); }
    et(mr('parallèles'),'parallèles entre elles',600,645,44,VERT,{lueur:1});
    tab.maj();
  }

  const qd=dit('01-question');
  const phraseQ=[phraseE('Rue 2 perpendiculaire',[mq('rue'),mq('deux'),mq('perpendiculaire')]),phraseE('à rue 1.',[mq('à'),mq('rue',2),mq('un')]),phraseE('Rue 3 perpendiculaire',[mq('rue',3),mq('trois'),mq('perpendiculaire',2)]),phraseE('à rue 2.',[mq('à',2),mq('rue',4),mq('deux',2)]),phraseE(`Rue 1 et rue 3${NBSP}?`,[mq('Comment'),mq('un',2),mq('et'),mq('rue',6),mq('trois',2)])];
  const rep=[phraseE('parallèles',[mr('parallèles')])];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`Rue 1 et rue 3${NBSP}?`,ardoiseMini([["rue 1, rue 3","#ffd43b"],["→ ?","#ff8787"]]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"La course en ville",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf('A'),tBon:lettre('01b-reponse','A')-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',["parallèles","perpendiculaires","sécantes"]),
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
