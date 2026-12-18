/* ============================================================
   Série Ti Margo, droites et angles CM2 (lot 9 de la fin du CM2) — SHORT 80 : « La pince du homard » (micro angle_reconnaitre), 18/12/2026.
   Voix (« Go avec 2 retouches » du 17/12, question retouchée) : manim/voix/margo-da-cm2-angle-short.json.
   Le fond de la mer ; le homard ouvre sa pince ; Ti Margo (masque, tuba) recule. Les deux bords de la pince forment un angle :
   A deux droites parallèles, B deux demi-droites de même origine, C un seul segment → B. À toi : un objet qui s'ouvre et forme un angle.
   Ceinture blanche. Dessins propres à l'épisode (suffixe DA80).
   ============================================================ */

const radDA80=d=>d*Math.PI/180, versDA80=(S,a,L)=>[S[0]+L*Math.cos(radDA80(a)),S[1]-L*Math.sin(radDA80(a))];
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqDA80(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Le fond de la mer : eau en dégradé, rayons, sable, algues, bulles */
function merDA80(c,T){ const g=c.createLinearGradient(0,0,0,720); g.addColorStop(0,'#4dabf7'); g.addColorStop(1,'#1864ab'); c.fillStyle=g; c.fillRect(0,0,1056,720);
  c.fillStyle='rgba(255,255,255,.07)'; for(const x of [120,420,760]){ c.beginPath(); c.moveTo(x,0); c.lineTo(x+90,0); c.lineTo(x+230,560); c.lineTo(x+120,560); c.closePath(); c.fill(); }
  c.fillStyle='#e9c46a'; c.beginPath(); c.moveTo(0,600); c.quadraticCurveTo(300,575,560,598); c.quadraticCurveTo(820,620,1056,590); c.lineTo(1056,720); c.lineTo(0,720); c.closePath(); c.fill();
  c.fillStyle='#d4a373'; for(let k=0;k<16;k++){ c.beginPath(); c.arc((k*173)%1040+10,640+(k*41)%70,5,0,7); c.fill(); }
  c.lineCap='round'; for(const [x,h,col] of [[40,170,'#2b8a3e'],[70,120,'#37b24d'],[1010,190,'#2b8a3e'],[985,130,'#37b24d']]){ c.strokeStyle=col; c.lineWidth=16; c.beginPath(); c.moveTo(x,610); for(let k=1;k<=6;k++) c.lineTo(x+Math.sin(T*1.6+k+x)*14,610-h*k/6); c.stroke(); }
  c.strokeStyle='rgba(255,255,255,.7)'; c.lineWidth=3; for(let k=0;k<6;k++){ const x=(k*197+40)%1000+20, y=560-((T*60+k*130)%560); c.beginPath(); c.arc(x+Math.sin(T*2+k)*8,y,6+k%3*3,0,7); c.stroke(); } }
/* LE HOMARD : S = l'articulation de la grosse pince ; ses deux doigts partent de S vers a1 (le doigt fixe) et a2 (le doigt qui bouge), longs de L.
   Les bords des doigts sont droits (leur ligne du milieu = les côtés de l'angle). lueur = les deux doigts s'éclairent. */
function homardDA80(c,S,a1,a2,{L=330,lueur=0,T=0}={}){ c.save(); c.lineJoin='round'; c.lineCap='round'; const R='#e03131', RF='#a51d1d';
  /* le corps à droite, la queue en éventail, les antennes */
  const B=[S[0]+250,S[1]-24]; c.save(); c.translate(...B); c.scale(.74,.74); c.translate(-B[0],-B[1]);
  c.fillStyle=R; c.strokeStyle=RF; c.lineWidth=5;
  for(let k=0;k<4;k++){ c.beginPath(); c.ellipse(B[0]+110+k*52,B[1]+18+k*8,40,54-k*5,0,0,7); c.fill(); c.stroke(); }
  c.beginPath(); c.moveTo(B[0]+300,B[1]+40); c.lineTo(B[0]+360,B[1]-10); c.lineTo(B[0]+372,B[1]+44); c.lineTo(B[0]+360,B[1]+98); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(B[0],B[1],110,72,-.08,0,7); c.fill(); c.stroke();
  c.strokeStyle=RF; c.lineWidth=5; for(const d of [-1,1]){ c.beginPath(); c.moveTo(B[0]-90,B[1]-30); c.quadraticCurveTo(B[0]-200,B[1]-200-d*20,B[0]-60+d*80,B[1]-290); c.stroke(); }
  for(const k of [0,1,2]){ c.strokeStyle=RF; c.lineWidth=8; c.beginPath(); c.moveTo(B[0]-20+k*50,B[1]+60); c.lineTo(B[0]-40+k*50,B[1]+130); c.lineTo(B[0]-60+k*50,B[1]+150); c.stroke(); }
  for(const d of [-28,8]){ c.fillStyle='#212529'; c.beginPath(); c.arc(B[0]-80+d*.6,B[1]-58+d*.3,12,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(B[0]-83+d*.6,B[1]-62+d*.3,4,0,7); c.fill(); }
  c.restore();
  /* le bras qui porte la pince */
  c.strokeStyle=RF; c.lineWidth=46; c.beginPath(); c.moveTo(B[0]-50,B[1]+16); c.quadraticCurveTo(S[0]+170,S[1]+50,S[0]+70,S[1]); c.stroke(); c.strokeStyle=R; c.lineWidth=36; c.stroke();
  /* la paume de la pince */
  c.fillStyle=R; c.strokeStyle=RF; c.lineWidth=5; c.beginPath(); c.ellipse(S[0]+70,S[1],105,62,radDA80(-(a1+a2)/2+180)*0,0,7); c.fill(); c.stroke();
  /* les deux doigts : polygones droits, épais à la base, fins au bout, petites dents sur le bord intérieur */
  const doigt=(a,autre)=>{ const u=[Math.cos(radDA80(a)),-Math.sin(radDA80(a))], n=[-u[1],u[0]], s=Math.sign((autre-a+540)%360-180)||1, ni=[n[0]*-s,n[1]*-s], w0=34, P=(l,w)=>[S[0]+u[0]*l+n[0]*w,S[1]+u[1]*l+n[1]*w];
    if(lueur>0){ c.strokeStyle=`rgba(255,212,59,${.8*Math.min(1,lueur)})`; c.lineWidth=86; c.beginPath(); c.moveTo(...P(10,0)); c.lineTo(...P(L,0)); c.stroke(); }
    c.fillStyle=R; c.strokeStyle=RF; c.lineWidth=5; c.beginPath(); c.moveTo(...P(0,w0)); c.lineTo(...P(L*.82,w0*.45)); c.quadraticCurveTo(...P(L,0),...P(L*.82,-w0*.45)); c.lineTo(...P(0,-w0)); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#ffc9c9'; for(let k=0;k<6;k++){ const l=70+k*36, w=w0*(1-l/L*.6)*.82; const p=[S[0]+u[0]*l+ni[0]*w,S[1]+u[1]*l+ni[1]*w]; c.beginPath(); c.arc(p[0],p[1],7,0,7); c.fill(); } };
  doigt(a1,a2); doigt(a2,a1);
  c.fillStyle=RF; c.beginPath(); c.arc(S[0],S[1],12,0,7); c.fill(); c.restore(); }
/* Le petit Ti Margo dessiné, masque et tuba : (x, yBas) = ses pieds ; ≈ 215 px à s = 1 ; dir = -1 : il regarde à gauche */
function margoDA80(c,x,yBas,s,{dir=1,nage=0}={}){ c.save(); c.translate(x,yBas); c.scale(s*dir,s); c.rotate(-.25*nage);
  const V='#7cc242', VF='#2b8a3e', JA='#ffe066'; c.lineCap='round'; c.lineJoin='round';
  c.strokeStyle=V; c.lineWidth=18; c.beginPath(); c.moveTo(-22,-70); c.quadraticCurveTo(-95,-60,-100,-20); c.quadraticCurveTo(-102,6,-76,4); c.stroke();
  for(const [sg,coul] of [[-1,VF],[1,V]]){ c.strokeStyle=coul; c.lineWidth=17; c.beginPath(); c.moveTo(0,-62); c.lineTo(sg*14,-32); c.lineTo(sg*14+4,-4); c.stroke();
    c.fillStyle='#fab005'; c.beginPath(); c.ellipse(sg*14+18,-4,26,8,0,0,7); c.fill(); }
  c.strokeStyle=VF; c.lineWidth=13; c.beginPath(); c.moveTo(-8,-120); c.lineTo(-38,-90); c.stroke();
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(0,-98,34,50,.12,0,7); c.fill(); c.stroke();
  c.fillStyle=JA; c.beginPath(); c.ellipse(14,-94,15,36,.12,0,7); c.fill();
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(22,-166,44,34,0,0,7); c.fill(); c.stroke();
  for(const [ex,ey] of [[6,-196],[40,-194]]){ c.fillStyle=V; c.beginPath(); c.arc(ex,ey,17,0,7); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex,ey-1,12,0,7); c.fill(); c.fillStyle='#1c3f7a'; c.beginPath(); c.arc(ex+3,ey,7,0,7); c.fill(); }
  /* le masque (verre bleuté sur les deux yeux) et le tuba */
  c.fillStyle='rgba(165,216,255,.55)'; c.strokeStyle='#1971c2'; c.lineWidth=6; c.beginPath(); c.roundRect(-16,-216,78,42,16); c.fill(); c.stroke();
  c.strokeStyle='#1971c2'; c.lineWidth=7; c.beginPath(); c.moveTo(-16,-196); c.lineTo(-24,-178); c.stroke();
  c.strokeStyle='#fd7e14'; c.lineWidth=12; c.beginPath(); c.moveTo(-26,-160); c.lineTo(-30,-176); c.lineTo(-30,-262); c.stroke(); c.strokeStyle='#212529'; c.lineWidth=12; c.beginPath(); c.moveTo(-30,-262); c.lineTo(-30,-272); c.stroke();
  c.strokeStyle='#5c1f0e'; c.lineWidth=5; c.beginPath(); c.arc(38,-156,14,.1*Math.PI,.9*Math.PI); c.stroke();
  c.strokeStyle=V; c.lineWidth=13; c.beginPath(); c.moveTo(10,-120); c.lineTo(48,-112); c.lineTo(66,-146); c.stroke();
  c.restore(); }
/* Les objets du « À toi » : des ciseaux ouverts, un livre ouvert, une porte entrouverte (vue de dessus) ; un arc orange dans chaque angle */
function ciseauxDA80(c,S,o){ for(const a of [180+o/2,180-o/2]){ const P=versDA80(S,a,250), Q=versDA80(S,a+180,62), R=versDA80(S,a+180,112); c.strokeStyle='#868e96'; c.lineWidth=22; c.lineCap='round'; c.beginPath(); c.moveTo(...S); c.lineTo(...P); c.stroke();
    c.strokeStyle='#e03131'; c.lineWidth=14; c.beginPath(); c.moveTo(...S); c.lineTo(...Q); c.stroke(); c.beginPath(); c.arc(...R,30,0,7); c.stroke(); }
  c.fillStyle='#495057'; c.beginPath(); c.arc(...S,9,0,7); c.fill(); }
function livreDA80(c,S,o){ const L=250; for(const [a,col] of [[90+o/2,'#fff'],[90-o/2,'#f8f9fa']]){ const P=versDA80(S,a,L); c.strokeStyle='#1c7ed6'; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(...S); c.lineTo(...P); c.stroke(); c.strokeStyle=col; c.lineWidth=14; c.stroke(); } }
function porteDA80(c,S,o){ c.fillStyle='#868e96'; c.fillRect(S[0]-150,S[1],140,26); c.fillRect(S[0],S[1],150,26); const P=versDA80(S,o,210); c.strokeStyle='#8a5a2b'; c.lineWidth=22; c.lineCap='butt'; c.beginPath(); c.moveTo(...S); c.lineTo(...P); c.stroke(); c.fillStyle='#495057'; c.beginPath(); c.arc(...S,10,0,7); c.fill(); }
function arcDA80(c,S,a1,a2,r,{lueur=0}={}){ const t1=-radDA80(a1), t2=-radDA80(a2); let d=t2-t1; while(d>Math.PI) d-=2*Math.PI; while(d<-Math.PI) d+=2*Math.PI;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*Math.min(1,lueur)})`; c.beginPath(); c.moveTo(...S); c.arc(S[0],S[1],r*1.6,t1,t1+d,d<0); c.closePath(); c.fill(); }
  c.fillStyle='rgba(255,192,120,.6)'; c.beginPath(); c.moveTo(...S); c.arc(S[0],S[1],r,t1,t1+d,d<0); c.closePath(); c.fill(); c.strokeStyle='#f08c00'; c.lineWidth=7; c.beginPath(); c.arc(S[0],S[1],r,t1,t1+d,d<0); c.stroke(); }

FILMS['angle']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':7.585,'01-question':17.145,'01b-reponse':10.56,'02-commentaire':7.235,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['angle'];
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix de la carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:46px!important;} #carte .choix{min-height:96px;font-size:44px!important;line-height:1.08;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a';
  const m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const finTitre=m0('Ce')-.08;
  const S=[450,315], A1=198, OUV=48;   /* l'articulation de la pince ; le doigt fixe vers 200°, la pince ouverte de 48° */
  const ouvert=T=>T<m0('pince')-.1?6:6+(OUV-6)*douxE(entreE(T,m0('pince')-.1,m0('pince')+.9));

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqDA80(c,T,t,txt,x,y,taille,coul,o);
    if(T>=com){ /* à toi : des objets qui s'ouvrent */
      merDA80(c,T); et(mc('toi'),`À toi${NBSP}!`,528,60,50,ORANGE);
      const o=T<mc('objet')?0:douxE(entreE(T,mc('objet'),mc("s'ouvre")+.6));
      const Sc=[290,190], Sl=[600,480], Sp=[830,470];
      if(T>=mc('objet')){ ciseauxDA80(c,Sc,8+44*o); livreDA80(c,Sl,10+80*o); porteDA80(c,Sp,60*o);
        et(mc('objet'),'les ciseaux',240,370,40,BLEU); et(mc('objet')+.3,'le livre',600,550,40,BLEU); et(mc('objet')+.6,'la porte',830,550,40,BLEU);
        if(T>=mc('angle')){ arcDA80(c,Sc,180+(8+44*o)/2,180-(8+44*o)/2,70); arcDA80(c,Sl,90+(10+80*o)/2,90-(10+80*o)/2,70); arcDA80(c,Sp,60*o,0,70); } }
      et(mc('angle'),`un objet qui forme un angle${NBSP}?`,528,650,48,ROSE,{lueur:1});
      tab.maj(); return; }
    merDA80(c,T);
    const enQ=T>=q, enR=T>=r, o=enQ?OUV:ouvert(T), A2=A1-o;
    /* Ti Margo recule quand il voit la pince */
    if(!enQ){ const rec=entreE(T,m0('Attention')-.2,m0('doigts')+.4); margoDA80(c,190-rec*70,690,.9,{nage:rec}); }
    homardDA80(c,S,A1,A2,{T,lueur:enQ&&!enR&&T>=mq('bords')&&T<mq('angle')+.8?1:0});
    if(!enQ){ et(m0('homard'),'un homard',800,70,52,ROUGE); if(T>=m0('angle')) arcDA80(c,S,A2,A1,92); et(m0('angle'),'un angle !',245,85,52,ORANGE,{lueur:1}); tab.maj(); return; }
    if(T>=mq('angle')) arcDA80(c,S,A2,A1,92);
    if(!enR){ et(mq('bords'),'les deux bords de la pince',528,660,46,BLEU); tab.maj(); return; }
    /* la réponse : deux demi-droites de même origine, le sommet */
    const td=mr('demi-droites'), u=entreE(T,td-.2,td+.6);
    if(u>0){ c.strokeStyle='#ffd43b'; c.lineWidth=9; c.lineCap='round'; for(const a of [A1,A2]){ const P=versDA80(S,a,380*u); c.beginPath(); c.moveTo(...S); c.lineTo(...P); c.stroke(); } }
    if(T>=mr('point')){ const cl=T<mr('sommet')+1.2?.5+.5*Math.sin(T*10):1; c.fillStyle=`rgba(255,212,59,${.55*cl})`; c.beginPath(); c.arc(...S,34,0,7); c.fill(); c.fillStyle='#ffd43b'; c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(...S,14,0,7); c.fill(); c.stroke(); }
    et(td,'deux demi-droites',300,60,48,'#1864ab');
    et(mr('sommet'),'le sommet',480,470,50,VERT,{lueur:1});
    if(T>=mr('parallèles')){ c.save(); c.fillStyle='rgba(255,255,255,.88)'; c.beginPath(); c.roundRect(30,560,996,140,22); c.fill(); c.strokeStyle='#c92a2a'; c.lineWidth=7; c.lineCap='round';
      for(const y of [598,662]){ c.beginPath(); c.moveTo(70,y); c.lineTo(400,y); c.stroke(); } c.restore();
      et(mr('parallèles'),'✗ A : jamais de sommet',716,630,48,ROUGE); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd.jusque('Les'); const phraseQ=[qd('Les deux bords'),qd('de sa pince'),qd('forment un angle.'),qd('De quoi'),qd(`est-il fait${NBSP}?`)];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const rd=dit('01b-reponse'); rd.jusque('Les'); const rep=[rd('Les deux demi-droites'),rd('partent du même point.')];
  const miniC=`<svg width="330" height="250" viewBox="0 0 330 250"><rect width="330" height="250" rx="22" fill="#1c7ed6"/>`+
    `<path d="M210 140 L40 200 L60 186 L200 132Z" fill="#e03131" stroke="#a51d1d" stroke-width="5"/><path d="M210 132 L50 70 L66 86 L200 140Z" fill="#e03131" stroke="#a51d1d" stroke-width="5"/>`+
    `<path d="M150 158 A62 62 0 0 0 150 112 L210 136Z" fill="#ffc078" stroke="#f08c00" stroke-width="5"/><ellipse cx="250" cy="136" rx="60" ry="40" fill="#e03131" stroke="#a51d1d" stroke-width="5"/></svg>`;
  poserMiniature(outils,q-.3,'Un angle<br>dans la pince&nbsp;?',miniC);
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:'La pince du homard',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf('B'),tBon:lettre('01b-reponse','B')-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',['deux droites<br>parallèles','deux demi-droites<br>de même origine','un seul segment']),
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
      else if(T<com){ T>=mr('sommet')?g.fier():g.montre(); }
      else if(T<f){ T<tRepC?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
