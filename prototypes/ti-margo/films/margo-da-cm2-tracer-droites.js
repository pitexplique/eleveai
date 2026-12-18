/* ============================================================
   Série Ti Margo, droites et angles CM2 (lot 9 de la fin du CM2) — SHORT 78 : « La balle au prisonnier », 18/12/2026.
   Voix (« Go avec 2 retouches » du 17/12) : manim/voix/margo-da-cm2-tracer-droites-short.json.
   Ligne parallèle à la ligne du fond, à 5 m : un point à 5 m d'un bout, à angle droit. A à l'œil, B mesurer la ligne du fond, C 5 m à l'autre bout → C. À toi : les deux instruments.
   Ceinture blanche. Dessins propres à l'épisode (suffixe DA78).
   ============================================================ */

/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleDA78(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteDA78(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteDA78(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqDA78(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteDA78(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteDA78(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Ti Margo en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, ≈ 215 px à s = 1 ; mains = où vont les deux mains ; acc = accroupi (px) ; ouverte = bouche bée ; avant / apres = dessins en plus */
function margoDA78(c,x,yBas,s,{coiffe=null,mains=[[-20,-92],[40,-94]],pieds=[[-22,0],[22,0]],acc=0,ouverte=0,a=0,haut=null,apres=null}={}){ c.save(); c.translate(x,yBas); c.rotate(a); c.scale(s,s);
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
function texteDA78(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* UN POINT en croix et son nom : (x, y) = le point ; nom = la lettre, posée à (x + dx, y + dy) (à l'extérieur de la figure, jamais sur un trait) ; taille ≥ 30 */
function pointDA78(c,x,y,nom,{cote=[30,-34],taille=44,r=12,coul='#212529',coulNom='#c92a2a',lueur=0,z=1}={}){ if(z<=0) return; r*=Math.min(1.15,z);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,lueur)})`; c.beginPath(); c.arc(x,y,r*2.6,0,7); c.fill(); }
  c.strokeStyle=coul; c.lineWidth=Math.max(4,r*.42); c.lineCap='round'; c.beginPath(); c.moveTo(x-r,y-r); c.lineTo(x+r,y+r); c.moveTo(x+r,y-r); c.lineTo(x-r,y+r); c.stroke();
  if(nom){ c.save(); c.font=`900 ${taille}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.lineWidth=7; c.strokeStyle='rgba(255,255,255,.85)'; c.lineJoin='round'; c.strokeText(nom,x+cote[0],y+cote[1]); c.fillStyle=coulNom; c.fillText(nom,x+cote[0],y+cote[1]); c.restore(); } }
/* UNE DOUBLE FLÈCHE d'écart entre P et Q (n'importe quelle direction), et son texte à (tx, ty) s'il y en a un */
function ecartDA78(c,P,Q,{coul='#ffc078',lw=6,txt='',tx=0,ty=0,taille=44}={}){ const L=Math.hypot(Q[0]-P[0],Q[1]-P[1])||1, ux=(Q[0]-P[0])/L, uy=(Q[1]-P[1])/L, h=Math.min(22,L*.3);
  c.strokeStyle=c.fillStyle=coul; c.lineWidth=lw; c.lineCap='butt'; c.beginPath(); c.moveTo(P[0]+ux*h*.8,P[1]+uy*h*.8); c.lineTo(Q[0]-ux*h*.8,Q[1]-uy*h*.8); c.stroke();
  for(const [p,s] of [[P,1],[Q,-1]]){ c.beginPath(); c.moveTo(...p); c.lineTo(p[0]+s*ux*h-uy*h*.55,p[1]+s*uy*h+ux*h*.55); c.lineTo(p[0]+s*ux*h+uy*h*.55,p[1]+s*uy*h-ux*h*.55); c.fill(); }
  if(txt) ecrire(c,txt,tx,ty,taille,coul); }
/* UN TRAIT DE CRAIE de P à Q (u = tracé) */
function craieTDA78(c,P,Q,{u=1,coul='#f8f9fa',lw=9}={}){ if(u<=0) return; u=Math.min(1,u); c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.beginPath(); c.moveTo(...P); c.lineTo(P[0]+(Q[0]-P[0])*u,P[1]+(Q[1]-P[1])*u); c.stroke(); }
/* LE BALLON rouge */
function balleDA78(c,x,y,r=34){ c.fillStyle='#e03131'; c.strokeStyle='#862e2e'; c.lineWidth=4; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke(); c.strokeStyle='rgba(255,255,255,.7)'; c.beginPath(); c.arc(x,y,r*.6,-2.4,-1.2); c.stroke(); }
/* LA GOMME */
function gommeDA78(c,x,y){ c.fillStyle='#faa2c1'; c.strokeStyle='#a61e4d'; c.lineWidth=4; c.beginPath(); c.roundRect(x-70,y-34,140,68,12); c.fill(); c.stroke(); c.fillStyle='#4dabf7'; c.fillRect(x-70,y-34,50,68); c.strokeRect(x-70,y-34,140,68); }

FILMS['tracer-droites']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':9.135,'01-question':19.62,'01b-reponse':11.625,'02-commentaire':7.59,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['tracer-droites'];
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix de la carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[s.length>14?ix[i]+1:ix[i+1]-1][0]]); };

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;font-size:58px!important;} #carte .choix{font-size:44px!important;line-height:1.08;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', GRIS='#495057';
  const XG=528, m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const finTitre=m0('Je')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqDA78(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formuleDA78(c,T,parts,x,y,taille,o);
    const enR=T>=r&&T<com;
    const Y=560, XA=150, XB=906, H=300, YP=Y-H;
    c.fillStyle='#5c6b7a'; c.fillRect(0,0,1056,720);
    if(T>=com){ c.fillStyle='#fffdf5'; c.fillRect(0,0,1056,720);
      regleRD(c,90,270,60,{n:6}); equerreFA(c,650,450,{a:0,sens:1,L1:300,L2:200}); compasFA(c,260,620,150,{a:0}); gommeDA78(c,780,560);
      et(mc('toi'),`À toi${NBSP}!`,528,70,56,ORANGE); et(mc('parallèle'),`une parallèle${NBSP}: ? et ?`,528,192,52,ROSE,{lueur:1}); tab.maj(); return; }
    craieTDA78(c,[XA,Y],[XB,Y]); ecrire(c,'ligne du fond',528,Y+60,40,'#dee2e6');
    if(T<q){ margoDA78(c,300,520,1.1,{mains:[[-30,-110],[60,-150]],apres:k=>{ balleDA78(k,-38,-104,28); k.fillStyle='#fff'; k.fillRect(56,-176,12,34); }});
      if(T>=m0('parallèle')){ c.save(); c.setLineDash([18,14]); craieTDA78(c,[XA,YP],[XB,YP],{coul:'rgba(255,212,59,.8)'}); c.restore(); } et(m0('cinq'),'à 5 m',740,YP-70,52,ORANGE); et(m0('prisonnier'),'balle au prisonnier',528,68,50,BLEU); tab.maj(); return; }
    const P1=[XA,YP], P2=[XB,YP], tB=enR?mr('cinq',2):1e9;
    codeFA(c,[XA,Y],[XA+80,Y],[XA,Y-80],{t:36}); ecartDA78(c,[XA-50,Y-8],[XA-50,YP+8],{coul:'#ffc078'}); craieTDA78(c,[XA,Y],[XA,YP],{lw:4,coul:'rgba(255,255,255,.5)'});
    c.save(); c.translate(XA-86,(Y+YP)/2); c.rotate(-Math.PI/2); ecrire(c,'5 m',0,0,46,'#ffc078'); c.restore();
    pointDA78(c,...P1,'',{coul:'#fff',lueur:!enR&&T>=mq('point')&&T<mq('Et')+.5?1:0});
    if(!enR){ et(mq('maintenant'),`et maintenant${NBSP}?`,528,170,52,ROSE,{lueur:1}); tab.maj(); return; }
    if(T>=tB){ codeFA(c,[XB,Y],[XB-80,Y],[XB,Y-80],{t:36}); ecartDA78(c,[XB+50,Y-8],[XB+50,YP+8],{coul:'#ffc078'}); craieTDA78(c,[XB,Y],[XB,YP],{lw:4,coul:'rgba(255,255,255,.5)'}); c.save(); c.translate(XB+86,(Y+YP)/2); c.rotate(-Math.PI/2); ecrire(c,'5 m',0,0,46,'#ffc078'); c.restore(); pointDA78(c,...P2,'',{coul:'#fff',lueur:T<mr('relie')?1:0}); }
    if(T>=mr('relie')) craieTDA78(c,P1,P2,{u:entreE(T,mr('relie'),mr('points')+.3),coul:'#ffd43b'});
    et(mr('écart'),`même écart${NBSP}: 5 m`,528,170,52,VERT); et(mr('parallèle'),'parallèle !',528,420,52,VERT,{lueur:1});
    if(T>=mr('joue')){ const v=lisse(entreE(T,mr('joue'),com-.2)); balleDA78(c,200+600*v,420-160*Math.sin(v*Math.PI)); }
    tab.maj();
  }

  const qd=dit('01-question');
  const phraseQ=[phraseE(`À un bout${NBSP}: 5 m,`,[mq('À'),mq('un'),mq('bout'),mq('cinq'),mq('mètres')]),phraseE('à angle droit, un point.',[mq('à',2),mq('angle'),mq('droit'),mq('un',2),mq('point')]),phraseE(`Et maintenant${NBSP}?`,[mq('Et'),mq('maintenant')])];
  const rep=[phraseE("5 m à l'autre bout",[mr('cinq',2),mr('mètres',2),mr('de'),mr("l'autre"),mr("l'autre")])];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`Une parallèle<br>à 5 m${NBSP}?`,ardoiseMini([["5 m","#ffd43b"],["→ ?","#ff8787"]]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"La balle au prisonnier",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf('C'),tBon:lettre('01b-reponse','C')-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',["je trace<br>à l’œil","je mesure la<br>ligne du fond","je mesure 5 m<br>à l’autre bout"]),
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
