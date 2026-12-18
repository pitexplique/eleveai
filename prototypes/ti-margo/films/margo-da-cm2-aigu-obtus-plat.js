/* ============================================================
   Série Ti Margo, droites et angles CM2 (lot 9 de la fin du CM2) — SHORT 85 : « L'albatros », 18/12/2026.
   Voix (« Go avec 2 retouches » du 17/12) : manim/voix/margo-da-cm2-aigu-obtus-plat-short.json.
   Les deux ailes sur une même ligne, le sommet au milieu du corps : A un angle droit (piège : « la ligne est droite »), B obtus, C plat → C.
   À toi : le pouce et l'index écartés. Aucun rapporteur, aucun degré. Ceinture blanche. Dessins propres à l'épisode (suffixe DA85) ;
   coin de feuille et contrôles recopiés des dessins partagés de la fille 2 (fille-2-da-dessins.js).
   ============================================================ */

/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqDA85(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteDA85(c,s,0,0,q,'',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteDA85(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Un texte ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteDA85(c,s,x,y,taille,coul,trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(String(s)).width; if(trace){ c.fillStyle=coul; c.fillText(String(s),x,y); } c.restore(); return w; }
/* Ti Margo en entier, dessiné à plat : (x, yBas) = les pieds, ≈ 215 px à s = 1 */
function margoDA85(c,x,yBas,s,{mains=[[-20,-92],[40,-94]],ouverte=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  const V='#7cc242', VF='#2b8a3e', JA='#ffe066'; c.lineCap='round'; c.lineJoin='round';
  const pied=(px,py,i)=>{ c.strokeStyle=i?V:VF; c.lineWidth=17; c.beginPath(); c.moveTo(0,-62); c.quadraticCurveTo(px*1.1,-40,px,py-8); c.stroke(); c.fillStyle=i?V:VF; c.beginPath(); c.ellipse(px+8,py-5,17,8,0,0,7); c.fill(); };
  c.strokeStyle=V; c.lineWidth=18; c.beginPath(); c.moveTo(-22,-70); c.quadraticCurveTo(-95,-60,-100,-20); c.quadraticCurveTo(-102,6,-76,4); c.stroke();
  [[-22,0],[22,0]].forEach(([px,py],i)=>pied(px,py,i));
  c.strokeStyle=VF; c.lineWidth=13; c.beginPath(); c.moveTo(-14,-122); c.lineTo(...mains[0]); c.stroke(); c.fillStyle=VF; c.beginPath(); c.arc(...mains[0],9,0,7); c.fill();
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(0,-98,34,50,.06,0,7); c.fill(); c.stroke();
  c.fillStyle=JA; c.beginPath(); c.ellipse(8,-94,18,38,.06,0,7); c.fill();
  c.strokeStyle=V; c.lineWidth=13; c.beginPath(); c.moveTo(16,-122); c.lineTo(...mains[1]); c.stroke(); c.fillStyle=V; c.beginPath(); c.arc(...mains[1],9,0,7); c.fill();
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(16,-166,44,34,0,0,7); c.fill(); c.stroke();
  for(const [ex,ey] of [[-2,-196],[34,-195]]){ c.fillStyle=V; c.beginPath(); c.arc(ex,ey,17,0,7); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex,ey-1,12,0,7); c.fill(); c.fillStyle='#1c3f7a'; c.beginPath(); c.arc(ex+3,ey-4,7,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(ex+5,ey-7,2.5,0,7); c.fill(); }
  if(ouverte){ c.fillStyle='#5c1f0e'; c.beginPath(); c.ellipse(34,-150,13,12,0,0,7); c.fill(); c.fillStyle='#ff8787'; c.beginPath(); c.ellipse(34,-145,8,5,0,0,7); c.fill(); }
  else { c.strokeStyle='#5c1f0e'; c.lineWidth=5; c.beginPath(); c.arc(30,-160,18,.1*Math.PI,.75*Math.PI); c.stroke(); }
  c.restore(); }
/* L'ALBATROS de face, ailes étendues sur une même ligne : (x, y) = le milieu du corps (le sommet de l'angle), W = la demi-envergure */
function albatrosDA85(c,x,y,W,s=1){ c.save(); c.translate(x,y); c.scale(s,s); W/=s; c.lineJoin='round'; c.lineCap='round';
  for(const d of [-1,1]){ c.fillStyle='#f8f9fa'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(d*26,-16); c.lineTo(d*W,-10); c.quadraticCurveTo(d*(W+18),0,d*W,8); for(let k=1;k<=7;k++){ const xx=d*(W-k*(W-30)/7); c.lineTo(xx+d*10,k%2?22:12); } c.lineTo(d*26,16); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#343a40'; c.beginPath(); c.moveTo(d*W*.7,-12); c.lineTo(d*W,-10); c.quadraticCurveTo(d*(W+18),0,d*W,8); c.lineTo(d*W*.7,18); c.closePath(); c.fill(); }
  c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.ellipse(0,8,34,58,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.arc(0,-62,28,0,7); c.fill(); c.stroke(); c.fillStyle='#ffc9a3'; c.strokeStyle='#d9480f'; c.lineWidth=3; c.beginPath(); c.moveTo(-9,-56); c.lineTo(9,-56); c.lineTo(0,-22); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#212529'; for(const d of [-1,1]){ c.beginPath(); c.arc(d*11,-68,4.5,0,7); c.fill(); } c.restore(); }
/* UN COIN DE FEUILLE (recopié de la fille 2) : coin droit en S, un bord vers « a » degrés (long L1), l'autre vers a + 90 × sens (long L2) */
function coinFeuilleDA85(c,S,a,sens,{L1=260,L2=200,z=1,lueurCoin=0,ombre=true}={}){ if(!(z>0)) return; const k=Math.min(1.06,z), t1=a*Math.PI/180, t2=(a+90*sens)*Math.PI/180;
  const u1=[Math.cos(t1),-Math.sin(t1)], u2=[Math.cos(t2),-Math.sin(t2)], P=(s1,s2)=>[S[0]+(u1[0]*s1+u2[0]*s2)*k,S[1]+(u1[1]*s1+u2[1]*s2)*k];
  if(Math.abs(u1[0]*u2[0]+u1[1]*u2[1])>1e-9) throw new Error('coinFeuille : coin pas droit');
  const bord=[P(0,0),P(L1,0)]; for(let i=1;i<=8;i++) bord.push(P(L1-(i%2)*10,L2*i/8*.98)); for(let i=7;i>=0;i--) bord.push(P(L1*i/8,L2-(i%2)*10));
  c.save(); if(ombre){ c.fillStyle='rgba(0,0,0,.22)'; c.beginPath(); bord.forEach(([x,y],i)=>i?c.lineTo(x+8,y+8):c.moveTo(x+8,y+8)); c.closePath(); c.fill(); }
  c.fillStyle='#fffdf5'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.lineJoin='round'; c.beginPath(); bord.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y)); c.closePath(); c.fill(); c.stroke();
  c.save(); c.clip(); c.strokeStyle='#a5d8ff'; c.lineWidth=2.5; for(let s=34;s<L2;s+=30){ c.beginPath(); c.moveTo(...P(0,s)); c.lineTo(...P(L1,s)); c.stroke(); } c.restore();
  c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(...P(0,L2*.9)); c.lineTo(...P(0,0)); c.lineTo(...P(L1*.9,0)); c.stroke();
  if(lueurCoin>0){ c.fillStyle=`rgba(255,212,59,${.5*Math.min(1,lueurCoin)})`; c.beginPath(); c.arc(...P(16,16),44,0,7); c.fill(); c.strokeStyle=`rgba(240,140,0,${Math.min(1,lueurCoin)})`; c.lineWidth=10; c.lineCap='round'; c.beginPath(); c.moveTo(...P(70,0)); c.lineTo(...P(0,0)); c.lineTo(...P(0,70)); c.stroke(); }
  c.restore(); }
/* CONTRÔLE : l'angle a1 → a2 vaut-il exactement 90° ? (lève une erreur sinon) */
function droitDA85(a1,a2){ const d=Math.abs(((a2-a1)%360+540)%360-180); if(Math.abs(d-90)>1e-9) throw new Error('angle dit droit = '+d+'°'); return true; }
const versDA85=(S,a,L)=>[S[0]+L*Math.cos(a*Math.PI/180),S[1]-L*Math.sin(a*Math.PI/180)];
/* Une MAIN ouverte, paume en (x, y) ; le pouce vers « ap » degrés, l'index vers « ai » ; renvoie le creux entre les deux (le sommet) */
function mainDA85(c,x,y,ap,ai){ const pe='#f1c27d', tr='#b07a3c'; c.save(); c.lineCap='round'; c.lineJoin='round';
  const doigt=(a,L,e,d0)=>{ const [x0,y0]=versDA85([x,y],a,d0), [x1,y1]=versDA85([x,y],a,d0+L); c.strokeStyle=tr; c.lineWidth=e+6; c.beginPath(); c.moveTo(x0,y0); c.lineTo(x1,y1); c.stroke(); c.strokeStyle=pe; c.lineWidth=e; c.stroke(); };
  for(const [a,L] of [[ai-24,34],[ai-44,34],[ai-64,30]]) doigt(a,L,40,78);
  c.fillStyle=pe; c.strokeStyle=tr; c.lineWidth=5; c.beginPath(); c.ellipse(x,y,92,104,0,0,7); c.fill(); c.stroke(); c.fillStyle=pe; c.fillRect(x-60,y+60,120,90); c.strokeStyle=tr; c.beginPath(); c.moveTo(x-60,y+90); c.lineTo(x-60,y+150); c.moveTo(x+60,y+90); c.lineTo(x+60,y+150); c.stroke();
  doigt(ai,170,42,30); doigt(ap,140,46,40); c.restore(); return [x,y]; }

FILMS['aigu-obtus-plat']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':7.615,'01-question':16.365,'01b-reponse':12.06,'02-commentaire':8.695,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['aigu-obtus-plat'];
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[s.length>14?ix[i]+1:ix[i+1]-1][0]]); };

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;font-size:58px!important;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a';
  const XG=528, m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const finTitre=m0('Voici')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqDA85(c,T,t,txt,x,y,taille,coul,o);
    if(T<q){ /* l'océan */
      const g=c.createLinearGradient(0,0,0,470); g.addColorStop(0,'#4dabf7'); g.addColorStop(1,'#d0ebff'); c.fillStyle=g; c.fillRect(0,0,1056,720);
      c.fillStyle='#fff'; for(const [x,y] of [[140,90],[900,120]]){ c.beginPath(); c.ellipse(x,y,70,24,0,0,7); c.ellipse(x+50,y-14,46,22,0,0,7); c.fill(); }
      c.fillStyle='#1971c2'; c.fillRect(0,470,1056,250); c.strokeStyle='#74c0fc'; c.lineWidth=5; for(let j=0;j<4;j++){ c.beginPath(); for(let x=0;x<=1056;x+=12) c.lineTo(x,500+j*60+8*Math.sin(x/40+T*2+j)); c.stroke(); }
      const yb=235+10*Math.sin(T*1.3); albatrosDA85(c,528,yb,330);
      if(T>=m0('plus')&&T<q-.2){ const y=yb+70; c.strokeStyle=c.fillStyle='#c2255c'; c.lineWidth=6; c.beginPath(); c.moveTo(200,y); c.lineTo(856,y); c.stroke(); for(const [x,d] of [[184,1],[872,-1]]){ c.beginPath(); c.moveTo(x,y); c.lineTo(x+d*24,y-14); c.lineTo(x+d*24,y+14); c.closePath(); c.fill(); } et(m0('plus'),`plus de 3${NBSP}m`,528,y+58,52,ROSE); }
      /* le bateau et Ti Margo qui lève les yeux */
      const yv=600+6*Math.sin(T*2); margoDA85(c,200,yv-6,.9,{mains:[[-40,-120],[56,-190]],ouverte:1}); c.fillStyle='#8a5a2b'; c.strokeStyle='#4a2f10'; c.lineWidth=5; c.beginPath(); c.moveTo(60,yv); c.lineTo(380,yv); c.lineTo(340,yv+70); c.lineTo(100,yv+70); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#fff'; c.fillRect(70,yv+8,300,10);
      tab.maj(); return; }
    c.fillStyle='#1f3b2c'; c.fillRect(0,0,1056,720);
    if(T>=com){ /* à toi : le pouce et l'index */
      et(mc('toi'),`À toi${NBSP}!`,XG,70,54,ORANGE);
      const S=mainDA85(c,600,360,170,78); if(T>=mc('pouce')){ c.strokeStyle='#ffd43b'; c.lineWidth=9; c.beginPath(); c.arc(S[0],S[1],185,-80*Math.PI/180,-168*Math.PI/180,true); c.stroke(); const [qx,qy]=versDA85(S,124,222); ecrire(c,'?',qx,qy,90,'#ffd43b'); }
      et(mc('pouce'),["j'écarte le pouce","et l'index"],225,452,50,BLEU,{maxW:360});
      et(mc('Ton'),`aigu, droit ou obtus${NBSP}?`,XG,638,54,ROSE,{lueur:1,maxW:900});
      tab.maj(); return; }
    const S=[528,320], W=440, enR=T>=r;
    if(enR&&T>=mr('ligne')){ c.strokeStyle='rgba(255,212,59,.9)'; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(S[0]-W-14,S[1]); c.lineTo(S[0]+W+14,S[1]); c.stroke(); }
    albatrosDA85(c,...S,W,1.5);
    if(T>=mq('ligne')){ c.strokeStyle='#e8590c'; c.lineWidth=6; c.setLineDash([18,12]); c.beginPath(); c.moveTo(60,S[1]); c.lineTo(996,S[1]); c.stroke(); c.setLineDash([]); c.fillStyle='#e8590c'; c.beginPath(); c.arc(...S,13,0,7); c.fill(); c.strokeStyle='#fff'; c.lineWidth=3; c.stroke(); }
    if(!enR){
      et(mq('ligne'),'2 ailes sur une même ligne',XG,530,46,'#212529',{maxW:900});
      et(mq('Quel'),`quel angle${NBSP}?`,XG,643,50,ROSE,{lueur:1});
      tab.maj(); return; }
    /* la réponse : l'angle plat, puis le piège de l'angle droit */
    if(T>=mr('plat')){ c.strokeStyle='#ffd43b'; c.lineWidth=8; c.beginPath(); c.arc(...S,165,0,Math.PI,true); c.stroke(); }
    et(mr('plat'),'angle plat',XG,86,58,VERT,{lueur:T<mr('Attention')?1:0});
    if(T>=mr('droit')){ const P=[150,680], a1=0, a2=90; droitDA85(a1,a2); coinFeuilleDA85(c,P,a1,1,{L1:200,L2:170,z:Math.min(1,(T-mr('droit'))/.5)}); c.strokeStyle='#1864ab'; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(...versDA85(P,a2,175)); c.lineTo(...P); c.lineTo(...versDA85(P,a1,205)); c.stroke(); codeFA(c,P,versDA85(P,a1,1),versDA85(P,a2,1),{t:36}); }
    et(mr('piège'),['piège :','ligne droite ≠ angle droit'],690,506,40,ROUGE,{maxW:620});
    et(mr('coin'),["l'angle droit :","le coin d'une feuille"],690,634,42,BLEU,{maxW:640});
    tab.maj();
  }

  const qd=dit('01-question');
  const phraseQ=[phraseE('Ses 2 ailes sont sur une même ligne.',[mq('ses'),mq('deux'),mq('ailes'),mq('sont'),mq('sur'),mq('une'),mq('même'),mq('ligne')]),
    phraseE('Quel angle',[mq('Quel'),mq('angle')]),phraseE(`forment-elles${NBSP}?`,[mq('forment-elles')])];
  const rep=[phraseE(`Une même ligne${NBSP}:`,[mr('une'),mr('même'),mr('ligne')]),phraseE('angle plat.',[mr('angle'),mr('plat')])];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`Les ailes de l'albatros&nbsp;:<br>quel angle${NBSP}?`,ardoiseMini([["droit ?","#74c0fc"],["obtus ?","#ffc078"],["plat ?","#b2f2bb"]]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"L'albatros",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf('C'),tBon:lettre('01b-reponse','C')-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',["un angle droit","un angle obtus","un angle plat"]),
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
