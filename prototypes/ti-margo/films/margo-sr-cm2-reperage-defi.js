/* ============================================================
   Série Ti Margo, symétrie et repérage CM2 (lot 11 de la fin du CM2) — SHORT 106 : « Le golf », 19/12/2026 (mère n° 19).
   Voix (« go » du 19/12) : manim/voix/margo-sr-cm2-reperage-defi-short.json.
   La balle en (1 ; 2), le trou en (5 ; 2) : quel déplacement ? → A 4 vers la droite (même 2e nombre : même hauteur).
   À toi : le trou suivant en (5 ; 6), quel déplacement depuis (5 ; 2) ? (réponse non donnée).
   Ceinture blanche. Dessins propres à l'épisode (suffixe SR106). Repère sur le green : carreau 72 px, origine (290, 566), 0 → 6 et 0 → 6 (corr-3b).
   ============================================================ */

/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqSR106(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteSR106(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteSR106(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Ti Margo en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, ≈ 215 px à s = 1 ; mains = où vont les deux mains ; acc = accroupi (px) ; ouverte = bouche bée ; avant / apres = dessins en plus */
function margoSR106(c,x,yBas,s,{coiffe=null,mains=[[-20,-92],[40,-94]],pieds=[[-22,0],[22,0]],acc=0,ouverte=0,a=0,haut=null,apres=null}={}){ c.save(); c.translate(x,yBas); c.rotate(a); c.scale(s,s);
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
function texteSR106(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* UN POLYGONE RÉGULIER de n côtés, centre (x, y), rayon R (centre → sommet), tourné de rot ; renvoie ses sommets */
function polySR106(n,x,y,R,rot=0){ return Array.from({length:n},(_,i)=>[x+R*Math.cos(rot+i*2*Math.PI/n),y+R*Math.sin(rot+i*2*Math.PI/n)]); }
function traceSR106(c,P,{fond=null,trait='#8a5a2b',lw=12}={}){ c.beginPath(); P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.closePath(); if(fond){ c.fillStyle=fond; c.fill(); } if(trait){ c.strokeStyle=trait; c.lineWidth=lw; c.lineJoin='round'; c.stroke(); } }
/* DEUX ou TROIS PETITS TRAITS de codage au milieu du segment p → q (n traits, perpendiculaires) */
function codeSR106(c,p,q,n,coul='#c2255c',L=26){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]), ux=(q[0]-p[0])/d, uy=(q[1]-p[1])/d;
  c.strokeStyle=coul; c.lineWidth=7; c.lineCap='round'; for(let i=0;i<n;i++){ const o=(i-(n-1)/2)*14, x=mx+ux*o, y=my+uy*o; c.beginPath(); c.moveTo(x-uy*L/2,y+ux*L/2); c.lineTo(x+uy*L/2,y-ux*L/2); c.stroke(); } }
/* une étiquette posée À CÔTÉ du segment p → q, côté opposé au point g (centre de la figure), à la distance e */
function horsSR106(p,q,g,e){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]); let nx=-(q[1]-p[1])/d, ny=(q[0]-p[0])/d; if((mx-g[0])*nx+(my-g[1])*ny<0){ nx=-nx; ny=-ny; } return [mx+nx*e,my+ny*e]; }
/* LE REPÈRE : origine (ox, oy), carreau s, n carreaux vers la droite, m vers le haut ; axes fléchés, nombres sous l'axe du bas et à gauche */
function repereSR106(c,ox,oy,s,n,m,{trait='#b08d57',axe='#5c3d1e',num='#5c3d1e'}={}){ c.save(); c.lineCap='round';
  c.strokeStyle=trait; c.lineWidth=2.5; for(let i=1;i<=n;i++){ c.beginPath(); c.moveTo(ox+i*s,oy); c.lineTo(ox+i*s,oy-m*s-s*.2); c.stroke(); }
  for(let j=1;j<=m;j++){ c.beginPath(); c.moveTo(ox,oy-j*s); c.lineTo(ox+n*s+s*.2,oy-j*s); c.stroke(); }
  c.strokeStyle=axe; c.fillStyle=axe; c.lineWidth=5; const X=ox+n*s+s*.5, Y=oy-m*s-s*.5;
  c.beginPath(); c.moveTo(ox,oy); c.lineTo(X,oy); c.moveTo(ox,oy); c.lineTo(ox,Y); c.stroke();
  c.beginPath(); c.moveTo(X+14,oy); c.lineTo(X-6,oy-11); c.lineTo(X-6,oy+11); c.closePath(); c.fill(); c.beginPath(); c.moveTo(ox,Y-14); c.lineTo(ox-11,Y+6); c.lineTo(ox+11,Y+6); c.closePath(); c.fill();
  c.fillStyle=num; c.font=`800 ${s*.38}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle';
  for(let i=0;i<=n;i++) c.fillText(String(i),i?ox+i*s:ox-s*.26,oy+s*.4); for(let j=1;j<=m;j++) c.fillText(String(j),ox-s*.36,oy-j*s); c.restore(); }
/* Une flèche de (x1, y1) vers (x2, y2), tracée jusqu'à la fraction k */
function flecheSR106(c,x1,y1,x2,y2,coul,k=1,lw=9){ if(k<=0) return; const x=x1+(x2-x1)*k, y=y1+(y2-y1)*k, a=Math.atan2(y2-y1,x2-x1); c.save(); c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=lw; c.lineCap='round';
  c.beginPath(); c.moveTo(x1,y1); c.lineTo(x-Math.cos(a)*lw,y-Math.sin(a)*lw); c.stroke(); c.translate(x,y); c.rotate(a); c.beginPath(); c.moveTo(lw*1.2,0); c.lineTo(-lw*1.6,-lw*1.5); c.lineTo(-lw*1.6,lw*1.5); c.closePath(); c.fill(); c.restore(); }
/* Le trou (et son drapeau) en (x, y) ; la balle de golf en (x, y) */
function trouSR106(c,x,y,s,coul='#fa5252'){ c.fillStyle='#212529'; c.beginPath(); c.ellipse(x,y,s*.24,s*.13,0,0,7); c.fill(); c.strokeStyle='#f8f9fa'; c.lineWidth=4; c.beginPath(); c.moveTo(x,y); c.lineTo(x,y-s*1.1); c.stroke();
  c.fillStyle=coul; c.beginPath(); c.moveTo(x,y-s*1.1); c.lineTo(x+s*.5,y-s*.95); c.lineTo(x,y-s*.8); c.closePath(); c.fill(); }
function balleSR106(c,x,y,r=13){ c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=2; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke(); c.fillStyle='#dee2e6'; for(const [a,b] of [[-.35,-.2],[.25,-.35],[.1,.3],[-.3,.3]]){ c.beginPath(); c.arc(x+a*r,y+b*r,r*.13,0,7); c.fill(); } }

FILMS['reperage-defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={"00-accroche":6.24,"01-question":17.98,"01b-reponse":10.855,"02-commentaire":9.275,"03-abonne":6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{"00-accroche":1.4,"01-question":8.4,"01b-reponse":1.6,"02-commentaire":1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['reperage-defi'];
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[s.length>14?ix[i]+1:ix[i+1]-1][0]]); };

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;font-size:42px!important;line-height:1.08;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a';
  const m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const finTitre=m0('golf')-.08, tB=lettre('01b-reponse','A');
  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const OX=290, OY=566, S=72, /* corr-3b (20/12) : repère plus petit et remonté, halos du bas loin des nombres et du cadre */ pt=(i,j)=>[OX+i*S,OY-j*S], pr=(T,t,d=.7)=>Math.max(0,Math.min(1,(T-t)/d));
  const GREEN={trait:'rgba(255,255,255,.55)',axe:'#fff',num:'#fff'};
  function gazon(c){ c.fillStyle='#40c057'; c.fillRect(0,0,1056,720); c.fillStyle='rgba(255,255,255,.08)'; for(let k=0;k<12;k++) c.fillRect(k*96,0,48,720); }
  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqSR106(c,T,t,txt,x,y,taille,coul,o);
    gazon(c);
    if(T<q){ trouSR106(c,760,430,120); balleSR106(c,300,470,20);
      et(m0('balle'),'la balle',300,560,44,BLEU,{maxW:400}); et(m0('trou'),'le trou',760,560,44,ROUGE,{maxW:400}); et(m0('minimum'),'un minimum de coups',528,660,44,ORANGE,{lueur:1,maxW:1000}); tab.maj(); return; }
    repereSR106(c,OX,OY,S,6,6,GREEN); const B=pt(1,2), H=pt(5,2);
    if(T<com){ const rep=T>=r, tm=rep?mr('Même'):1e9, t5=rep?mr('cinq'):1e9, t4=rep?mr('quatre'):1e9, td=rep?mr('Dans'):1e9;
      if(T>=tm){ c.strokeStyle='rgba(255,212,59,.9)'; c.lineWidth=6; c.setLineDash([14,10]); c.beginPath(); c.moveTo(OX,B[1]); c.lineTo(OX+6.3*S,B[1]); c.stroke(); c.setLineDash([]); }
      flecheSR106(c,B[0],B[1]-34,H[0]-6,H[1]-34,ORANGE,pr(T,t4));
      trouSR106(c,...H,70); const kb=pr(T,td,1); if(kb<1) balleSR106(c,B[0]+(H[0]-B[0])*kb,B[1]);
      if(!rep){ et(mq('balle'),`balle (1${NBSP};${NBSP}2)`,B[0]+110,B[1]+36,29,BLEU,{fond:'#fff'}); et(mq('trou'),`trou (5${NBSP};${NBSP}2)`,H[0]+100,H[1]+36,29,ROUGE,{fond:'#fff'}); /* corr-3 (20/12) : sous les points, loin de la graduation 3 et du drapeau ; corr-3b : au milieu de la rangée 1-2, à droite des points, plus sur la ligne 1 */
        et(mq('déplacement'),`quel déplacement${NBSP}?`,528,663,42,ROSE,{lueur:1,maxW:1000}); }
      else { et(tm,'même 2e nombre : même hauteur',528,44,38,VERT,{maxW:1000}); if(T>=t5) et(t5,'5 − 1 = 4 →',528,663,42,ORANGE,{lueur:1,maxW:1000});
        if(T>=td) et(td,`dans le trou${NBSP}!`,H[0],H[1]-2*S,36,ROSE,{fond:'#fff',maxW:400}); }
      tab.maj(); return; }
    const N=pt(5,6); trouSR106(c,...H,70); trouSR106(c,...N,70,'#fab005');
    et(com,`À toi${NBSP}!`,430,58,56,ORANGE); et(mc('suivant'),['le trou suivant',`(5${NBSP};${NBSP}6)`],N[0]+225,N[1]+40,30,BLEU,{fond:'#fff',maxW:230}); /* corr-3 : loin du bout des lignes de la grille */
    et(mc('déplacement'),`quel déplacement depuis (5${NBSP};${NBSP}2)${NBSP}?`,528,663,38,ROSE,{lueur:1,maxW:1000});
    tab.maj();
  }
  const phraseQ=[phraseE(`Ma balle est en (1${NBSP};${NBSP}2),`,[mq('Ma'),mq('balle'),mq('est'),mq('en'),mq('un')]),phraseE(`et le trou en (5${NBSP};${NBSP}2).`,[mq('et'),mq('le'),mq('trou'),mq('en',2),mq('cinq')]),phraseE(`Quel déplacement pour la balle${NBSP}?`,[mq('Quel'),mq('déplacement'),mq('pour'),mq('la'),mq('balle',2)])];
  const rep=[phraseE('même 2e nombre : même hauteur',[mr('Même'),mr('second'),mr('nombre'),mr('nombre'),mr('même',2),mr('hauteur')]),phraseE('de 1 à 5 : 4 vers la droite',[mr('De'),mr('un'),mr('à',3),mr('cinq'),mr('cinq'),mr('quatre'),mr('vers'),mr('la',3),mr('droite')])];
  poserMiniature(outils,q-.3,`Quel déplacement${NBSP}?`,ardoiseMini([["le golf","#f8f9fa"],["de la balle jusqu'au trou ?","#ffd43b"]]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"Le golf",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf('A'),tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',["4 vers la droite","5 vers la droite","4 vers le haut"]),
      tete:[[r+.1,'Réponse '],[tB,'A !']],reponse:rep,suite:[] },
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
