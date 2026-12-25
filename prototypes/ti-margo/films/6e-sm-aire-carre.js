/* ============================================================
   « 6e, 16 micros sans vidéo propre » — SHORT 13 : « La paille du poney » (aire_carre), ceinture JAUNE, 25/12/2026.
   Voix : manim/voix/6e-aire-carre-short.json (Julie −6). Socle : films/6e-sm.js (6e-restes.js, 6e-algebre.js, 6e-commun.js).
   Ti Margo prépare le box du poney, carré de 4 m de côté, et commande de la paille pour 4 × 2 = 8 m² : elle ne couvre que la moitié.
   Question → B (côté × côté : 4 × 4 = 16 m², pas 4 × 2). Ouf : 16 m² de paille, le poney se roule dedans.
   Commentaire : une mare à grenouilles carrée de 1,5 m de côté.
   ⛔ Longueurs JUSTES : 100 px/m (le box 4 m → 400 px, la paille 2 m → 200 px), 200 px/m (la mare 1,5 m → 300 px).
   Ti Margo couvre le bas gauche de l'ardoise (x 150 → 500, y > 600). Dessins propres à ce film : préfixe smC13.
   ============================================================ */
/* Un poney de profil, tête à gauche, trapu (pattes courtes, crinière blonde fournie), sabots sur yBas.
   pose 'debout' ou 'couche' (couché sur le ventre, pattes repliées, il se roule en se balançant) ;
   humeur : 0 calme, −1 pas content (sourcil froncé, oreille couchée, bouche en bas), 1 ravi (yeux plissés, sourire) */
function smC13Poney(c,x,yBas,s=1,T=0,{pose='debout',humeur=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
  const R='#c8834a', B='#6b3a16', M='#fff3bf', MB='#d9b45a', bal=Math.sin(T*2)*3, couche=pose==='couche', dy=couche?-22:-80;
  if(couche){ c.rotate(Math.sin(T*3.2)*.07); }
  /* la queue (fournie, blonde) */
  c.strokeStyle=MB; c.lineWidth=26; c.beginPath(); if(couche){ c.moveTo(92,dy-46); c.quadraticCurveTo(140,dy-30,150+bal,dy+2); } else { c.moveTo(92,dy-46); c.quadraticCurveTo(126+bal,dy-18,116+bal,dy+44); } c.stroke();
  c.strokeStyle=M; c.lineWidth=16; c.stroke();
  /* les pattes : debout, courtes et épaisses ; couché, repliées sous le corps */
  if(!couche){ for(const [px,f] of [[-40,1],[46,1],[-68,0],[72,0]]){ c.fillStyle=f?'#a86a38':R; c.strokeStyle=B; c.lineWidth=3; c.beginPath(); c.roundRect(px-13,-86,26,76,8); c.fill(); c.stroke();
      c.fillStyle='#343a40'; c.beginPath(); c.roundRect(px-15,-18,30,18,5); c.fill(); } }
  else { c.fillStyle=R; c.strokeStyle=B; c.lineWidth=3; c.beginPath(); c.roundRect(-112,-24,70,24,11); c.fill(); c.stroke(); c.beginPath(); c.roundRect(40,-26,80,26,12); c.fill(); c.stroke();
    c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-118,-22,18,20,5); c.fill(); c.beginPath(); c.roundRect(112,-24,18,22,5); c.fill(); }
  /* le cou (sous le corps : son bas est caché), puis le corps */
  const hx=-128, hy=dy-126;
  c.fillStyle=R; c.strokeStyle=B; c.lineWidth=4; c.beginPath(); c.moveTo(-50,dy-78); c.quadraticCurveTo(-80,dy-112,hx+18,hy-22); c.lineTo(hx-6,hy+22); c.quadraticCurveTo(-96,dy-40,-78,dy-14); c.closePath(); c.fill(); c.stroke();
  c.fillStyle=R; c.strokeStyle=B; c.lineWidth=4; c.beginPath(); c.ellipse(0,dy-34,102,56,0,0,7); c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.18)'; c.beginPath(); c.ellipse(-6,dy-14,64,20,0,0,7); c.fill();
  /* la tête */
  c.fillStyle=R; c.strokeStyle=B; c.lineWidth=4;
  c.save(); c.translate(hx,hy); c.rotate(-.42); c.beginPath(); c.ellipse(0,0,48,31,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#e8b98a'; c.beginPath(); c.ellipse(-32,4,19,21,0,0,7); c.fill(); c.fillStyle='#6b3a16'; c.beginPath(); c.arc(-40,-2,3.5,0,7); c.fill(); c.restore();
  /* l'oreille (couchée en arrière si pas content) */
  c.fillStyle=R; c.strokeStyle=B; c.lineWidth=3; c.beginPath(); if(humeur<0){ c.moveTo(hx+8,hy-28); c.lineTo(hx+44,hy-40); c.lineTo(hx+22,hy-14); } else { c.moveTo(hx+2,hy-26); c.lineTo(hx+12,hy-62); c.lineTo(hx+24,hy-24); } c.closePath(); c.fill(); c.stroke();
  /* la crinière blonde, en touffes le long du cou, et le toupet */
  c.fillStyle=M; c.strokeStyle=MB; c.lineWidth=3;
  for(let k=0;k<6;k++){ const u=k/5, px=hx+26+(-54-(hx+26))*u, py=hy-24+((dy-72)-(hy-24))*u; c.beginPath(); c.arc(px+4,py-6,17-u*3,0,7); c.fill(); c.stroke(); }
  c.beginPath(); c.ellipse(hx-12,hy-30,15,10,-.5,0,7); c.fill(); c.stroke();
  /* l'œil, le sourcil, la bouche */
  const ex=hx-6, ey=hy-10;
  if(humeur>0){ c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(ex,ey+2,8,1.15*Math.PI,1.85*Math.PI); c.stroke(); }
  else { c.fillStyle='#212529'; c.beginPath(); c.ellipse(ex,ey,7,8,0,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(ex-2,ey-3,2.5,0,7); c.fill(); }
  if(humeur<0){ c.strokeStyle='#212529'; c.lineWidth=4.5; c.beginPath(); c.moveTo(ex-14,ey-20); c.lineTo(ex+10,ey-12); c.stroke(); }
  c.strokeStyle='#6b3a16'; c.lineWidth=3.5; c.beginPath(); const mx=hx-30, my=hy+26;
  if(humeur<0) c.arc(mx,my+8,9,1.2*Math.PI,1.8*Math.PI); else if(humeur>0) c.arc(mx,my-4,10,.1*Math.PI,.8*Math.PI); else { c.moveTo(mx-8,my); c.lineTo(mx+6,my+2); } c.stroke();
  c.restore(); }
/* Le poney en fondu SANS transparence pièce par pièce (sinon les pattes se voient à travers le corps) :
   on le dessine sur une toile à part, puis on la pose avec l'opacité voulue */
let smC13Toile=null;
function smC13PoneyFondu(c,al,...args){ if(al<=0) return; if(al>=1){ smC13Poney(c,...args); return; }
  const W=c.canvas.width, H=c.canvas.height; if(!smC13Toile) smC13Toile=document.createElement('canvas');
  if(smC13Toile.width!==W||smC13Toile.height!==H){ smC13Toile.width=W; smC13Toile.height=H; }
  const o=smC13Toile.getContext('2d'); o.setTransform(1,0,0,1,0,0); o.clearRect(0,0,W,H); o.setTransform(c.getTransform()); smC13Poney(o,...args);
  c.save(); c.setTransform(1,0,0,1,0,0); c.globalAlpha=al; c.drawImage(smC13Toile,0,0); c.restore(); }

/* Le box vu de dessus : coin (x, y), côté a ; sol de terre, bordure de planches */
function smC13Box(c,x,y,a){ c.fillStyle='#7d6a55'; c.fillRect(x,y,a,a); c.strokeStyle='rgba(0,0,0,.18)'; c.lineWidth=2;
  for(let k=1;k<6;k++){ c.beginPath(); c.moveTo(x+6,y+a*k/6+((k*37)%9)); c.lineTo(x+a-6,y+a*k/6-((k*23)%7)); c.stroke(); }
  c.strokeStyle='#b07a45'; c.lineWidth=12; c.strokeRect(x,y,a,a); c.strokeStyle='#7c4a03'; c.lineWidth=2; c.strokeRect(x-6,y-6,a+12,a+12); c.strokeRect(x+6,y+6,a-12,a-12); }
/* De la paille étalée sur le rectangle (x, y, w, h) : jaune, avec des brins (le dessin ne sort pas du rectangle) */
function smC13Paille(c,x,y,w,h,a=1){ if(a<=0||w<=0||h<=0) return; c.save(); c.globalAlpha*=a; c.beginPath(); c.rect(x,y,w,h); c.clip();
  c.fillStyle='#f6d365'; c.fillRect(x,y,w,h); c.strokeStyle='#d4a017'; c.lineWidth=3; c.lineCap='round';
  for(let k=0;k<Math.floor(w*h/420);k++){ const px=x+((k*73)%997)/997*w, py=y+((k*151)%991)/991*h, an=((k*37)%17)/17*Math.PI; c.beginPath(); c.moveTo(px,py); c.lineTo(px+Math.cos(an)*16,py+Math.sin(an)*16); c.stroke(); }
  c.restore(); }
/* Une botte de paille (rectangle aux coins arrondis, deux liens) : coin (x, y), w × h */
function smC13Botte(c,x,y,w,h,a=1){ if(a<=0) return; c.save(); c.globalAlpha*=a; c.fillStyle='#f6d365'; c.strokeStyle='#b08900'; c.lineWidth=4; c.beginPath(); c.roundRect(x,y,w,h,12); c.fill(); c.stroke();
  c.save(); c.clip(); c.strokeStyle='#d4a017'; c.lineWidth=3; for(let k=0;k<14;k++){ const py=y+6+k*(h-12)/13; c.beginPath(); c.moveTo(x+4,py); c.lineTo(x+w-4,py+((k%3)-1)*4); c.stroke(); } c.restore();
  c.strokeStyle='#e8590c'; c.lineWidth=5; for(const f of [.3,.7]){ c.beginPath(); c.moveTo(x+w*f,y+2); c.lineTo(x+w*f,y+h-2); c.stroke(); } c.restore(); }
/* Une grenouille assise (vue de face), le bas sur yBas */
function smC13Grenouille(c,x,yBas,s=1,T=0){ c.save(); c.translate(x,yBas); c.scale(s,s); const g='#51cf66', B='#2b8a3e', gonfle=1+.06*Math.max(0,Math.sin(T*3));
  c.fillStyle=g; c.strokeStyle=B; c.lineWidth=3; for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*26,-10,18,10,sx*.3,0,7); c.fill(); c.stroke(); }
  c.beginPath(); c.ellipse(0,-28,30,24,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#d3f9d8'; c.beginPath(); c.ellipse(0,-20,18*gonfle,12*gonfle,0,0,7); c.fill();
  c.fillStyle=g; for(const sx of [-1,1]){ c.beginPath(); c.arc(sx*15,-50,11,0,7); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.arc(sx*15,-51,7,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(sx*15,-51,3.5,0,7); c.fill(); c.fillStyle=g; }
  c.strokeStyle=B; c.lineWidth=2.5; c.beginPath(); c.arc(0,-36,12,.2*Math.PI,.8*Math.PI); c.stroke(); c.restore(); }
/* Une feuille de nénuphar (ellipse avec une encoche) */
function smC13Nenuphar(c,x,y,r){ c.fillStyle='#2f9e44'; c.strokeStyle='#1b5e20'; c.lineWidth=3; c.beginPath(); c.moveTo(x,y); c.ellipse(x,y,r,r*.55,0,.25,Math.PI*2-.25); c.closePath(); c.fill(); c.stroke(); }

FILMS['aire-carre']=function(outils){
  const DUR={'00-accroche':11.64,'01-rater':6.88,'02-question':13.255,'02b-reponse':9.68,'03-ouf':5.715,'04-commentaire':9.145,'05-abonne':6.1};
  const V=rsVoix();
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.5,'01-rater':.6,'02-question':8.4,'02b-reponse':.6,'03-ouf':.8,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,rat,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  /* 23/12 (défaut de socle réglé ici, comme les shorts A et B) : bureau et plante réduits, rentrés dans le cadre, montrés seulement en plan large */
  const CL=poserClasse(); CL.bureau.scale.setScalar(.6); CL.bureau.position.x=-1.912; CL.pot.scale.setScalar(.5); CL.pot.position.set(2.74,0,-3.9);
  const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortAl();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:54px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}#carte .choix span{font-size:.9em;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-rater',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k), m5=k=>marque('05-abonne',k);
  const finTitre=m0(7)-.08, finR=mr(9)-.08, tB=mr(1);
  const JA=AL_TOTAL, OK=AL_OK, RO=AL_FAUX, SF='rgba(0,0,0,0)', N='\u00a0';
  const KB=100, a=4*KB, X0=90, Y0=110, KM=200, am=1.5*KM;
  alVerifier(KB,[[a,4,'box 4 m'],[a/2,2,'paille 2 m']],'box'); alVerifier(KM,[[am,1.5,'mare 1,5 m']],'mare');
  const lisse=u=>u*u*(3-2*u);
  const sol=(al=1)=>{ c0.save(); c0.globalAlpha=al; c0.fillStyle='#5c940d'; c0.fillRect(530,470,500,16); c0.restore(); };
  let c0=null;

  function dessiner(T){ const c=tab.c; c0=c; tab.effacer();
    if(T>=com){ /* le défi en commentaire : la mare à grenouilles carrée de 1,5 m */
      const x=528-am/2, y=130;
      c.fillStyle='#8ce99a'; c.beginPath(); c.roundRect(x-16,y-16,am+32,am+32,14); c.fill();
      c.fillStyle='#339af0'; c.fillRect(x,y,am,am); c.strokeStyle='rgba(255,255,255,.35)'; c.lineWidth=3;
      for(let k=0;k<4;k++){ const yy=y+50+k*66, d=Math.sin(T*1.5+k)*8; c.beginPath(); c.moveTo(x+30+d,yy); c.quadraticCurveTo(x+70+d,yy-8,x+110+d,yy); c.stroke(); }
      smC13Nenuphar(c,x+95,y+212,62); smC13Nenuphar(c,x+215,y+98,50); smC13Nenuphar(c,x+240,y+245,34);
      smC13Grenouille(c,x+95,y+215,1.4,T); smC13Grenouille(c,x+215,y+100,1.15,T+1);
      if(T>=m4(8)) etiqCraie(c,'1,5 m',528,y-62,52*alZ(T,m4(8)),JA,SF);
      if(T>=m4(11)) etiqCraie(c,'1,5 m',x+am+115,y+am/2,52*alZ(T,m4(11)),JA,SF);
      if(T>=m4(15)) etiqCraie(c,'aire : ? m²',528,540,58*alZ(T,m4(15)),AL_BLANC);
      tab.maj(); return; }
    if(T>=finTitre&&T<q){ /* le box de 4 m ; la paille pour 4 × 2 = 8 m² ; elle ne couvre que la moitié */
      smC13Box(c,X0,Y0,a); sol();
      if(T>=m0(10)) etiqCraie(c,'4 m',X0+a/2,Y0-52,50*alZ(T,m0(10)),JA,SF);
      if(T>=m0(13)) etiqCraie(c,'4 m',X0+a+72,Y0+a/2,50*alZ(T,m0(13)),JA,SF);
      const u=T>=m1(2)?lisse(borne01((T-m1(2))/Math.max(.5,m1(7)-m1(2)))):0;
      smC13Botte(c,532,388,110,82,T>=m0(18)?alAp(T,m0(18),.4)*(1-u):0);
      smC13Paille(c,X0+6,Y0+6,a/2-6,(a-12)*u);
      if(T>=m1(7)){ c.save(); c.globalAlpha=alAp(T,m1(7),.4); c.strokeStyle=RO; c.lineWidth=5; c.setLineDash([12,9]); c.strokeRect(X0+a/2+10,Y0+16,a/2-26,a-32); c.restore();
        etiqCraie(c,'?',X0+3*a/4,Y0+a/2,80*alZ(T,m1(7)),RO,SF); }
      smC13Poney(c,820,470,1.05,T,{humeur:T>=m1(11)?-1:0});
      if(T>=m0(20)) rsLigne(c,T,[{s:'4',t:m0(20)},{s:'×',t:m0(21)},{s:'2',t:m0(22)},{s:'=',t:m0(23)},{s:'8 m²',t:m0(23),coul:T>=rat?RO:JA}],X0+a/2,565,54);
      if(T>=m1(7)) etiqCraie(c,'que la moitié !',820,545,48*alZ(T,m1(7)),RO);
      tab.maj(); return; }
    if(T>=finR&&T<com){ /* la réponse : 4 × 4 = 16 m², les 16 carrés de 1 m² ; puis ouf : toute la paille, le poney se roule dedans */
      smC13Box(c,X0,Y0,a);
      const plein=T>=ouf?lisse(borne01((T-ouf)/.8)):0;
      smC13Paille(c,X0+6,Y0+6,a/2-6+(a/2-6)*plein,a-12);
      for(let k=0;k<16;k++){ const tk=mr(9)+(mr(12)-mr(9))*k/16; if(T<tk) continue; const i=k%4, j=Math.floor(k/4), al=alAp(T,tk,.25)*(T>=ouf?1-plein*.6:1);
        c.save(); c.globalAlpha=al; c.strokeStyle='#f8f9fa'; c.lineWidth=3; c.strokeRect(X0+i*KB+6,Y0+j*KB+6,KB-12,KB-12); c.restore();
        if(T<ouf){ c.save(); c.globalAlpha=al; etiqCraie(c,String(k+1),X0+(i+.5)*KB,Y0+(j+.5)*KB,36,AL_BLANC,'rgba(31,59,44,.75)'); c.restore(); } }
      if(T<ouf){ sol(); smC13Poney(c,820,470,1.05,T,{humeur:0});
        rsLigne(c,T,[{s:'4',t:mr(9)},{s:'×',t:mr(10)},{s:'4',t:mr(11)},{s:'=',t:mr(12)},{s:'16 m²',t:mr(12),coul:OK}],X0+a/2,565,56);
        rsLigne(c,T,[{s:'pas',t:mr(15),coul:RO},{s:'4',t:mr(16),coul:RO},{s:'×',t:mr(17),coul:RO},{s:'2',t:mr(18),coul:RO},{s:'✗',t:mr(18),coul:RO}],820,545,48); }
      else { const tR=m3(6), uR=alAp(T,tR,.5);
        if(uR<1){ sol(1-uR); smC13PoneyFondu(c,1-uR,820,470,1.05,T,{humeur:1}); }
        smC13PoneyFondu(c,uR,289,470,.85,T,{pose:'couche',humeur:1});
        etiqCraie(c,'16 m² ✓',X0+a/2,565,62*alZ(T,ouf),OK);
        if(T>=m3(12)) etiqCraie(c,'il est ravi !',800,330,54*alZ(T,m3(12)),OK); }
      tab.maj(); return; }
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-rater'), a3=dit('03-ouf'), a4=dit('04-commentaire'), qd=dit('02-question'), dr=dit('02b-reponse');
  const groupes=[
    groupe(acc+.1,finTitre,330,58,a0('Salut ! Je prépare'),a0('le box du poney !')),
    ...suiteDe(rat,60,62,[a0('Il est carré,'),a0('4 mètres de côté.')],[a0('Je commande de la paille'),a0('pour 4 fois 2 :'),a0('8 mètres carrés.')]),
    ...suiteDe(q,60,62,[a1('Hum… la paille ne couvre'),a1('que la moitié du box.')],[a1('Le poney me regarde,'),a1('pas content !')])];
  qd('Question !');
  const phraseQ=[qd('Quelle est l’aire'),qd('du box ?')];
  const tq=k=>mq(k)-q;
  const choix=[['8'+N+'m²',tq(6),tq(7)],['16'+N+'m²',tq(10),tq(11)],['4'+N+'m²',tq(14),tq(15)]];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.jusque('L’aire'); const rep=[dr('L’aire du carré, c’est'),dr('côté × côté :')];
  groupes.push(
    ...suiteDe(ouf,60,62,[dr('4 fois 4 :'),dr('16 mètres carrés.')],[dr('Pas 4 fois 2 !')]),
    ...suiteDe(com,60,62,[a3('16 mètres carrés de paille.')],[a3('Le poney se roule dedans :'),a3('il est ravi !')]),
    ...suiteDe(f,60,60,[a4('À toi : une mare à grenouilles')],[a4('carrée a 1,5 mètre de côté.')],[a4('Quelle est son aire ?')],[a4('Réponds en commentaire !')]));

  const mini=ardoiseMini([['box : 4 m de côté'],['paille : 8 m² ?','#ffd43b']],296,226);
  poserMiniature(outils,acc+1,'Un box de 4\u00a0m\u00a0:<br>8\u00a0m² de paille\u00a0?'+PARI,mini);
  alSansVide(groupes);
  V.rendre();
  return { clips,FIN,titre:'La paille du poney',ceinture:1,finTitre,groupes,finClip:'05-abonne',
    cuts:[finTitre,rat,q,r,finR,ouf,com,f],
    question:{ qc:'02-question',rc:'02b-reponse',finR,cpt:fin('02-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,choix,
      tete:[[r,'Réponse '],[tB,'B !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T); majFinAl(T,m5(6),m5(9));
      const dansQ=T>=q&&T<finR, dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansQ&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansQ||dansF}); CL.bureau.visible=CL.pot.visible=(dansQ||dansF)&&!window.MINI;
      /* 23/12 (comme les shorts A et B) : la bonne réponse grossit au plus de 4 % (short.js : 14 %, elle touchait les bords de la carte) */
      { const z=a=>T<tB?1:1+a*Math.sin(Math.min(1,(T-tB)/.8)*Math.PI), e=document.getElementById(['cA','cB','cC'][1]); if(e) e.style.scale=String(z(.04)/z(.14)); }

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.montre();
      else if(T<rat){ T<m0(20)?g.montre():g.fier(); }
      else if(T<q) g.oups();
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tB?g.ouvre():g.pouce(); }
      else if(T<ouf) g.montre();
      else if(T<com) g.fier();
      else if(T<f){ T<m4(16)?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
