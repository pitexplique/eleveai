/* ============================================================
   « 6e, 16 micros sans vidéo propre » — SHORT 16 : « Les boîtes de croquettes » (vision_denombrer), ceinture BLANCHE, 25/12/2026.
   Voix : manim/voix/6e-cubes-denombrer-short.json (Julie −6). Socle : films/6e-sm.js (6e-restes.js, 6e-algebre.js, 6e-commun.js).
   Ti Margo range les boîtes de croquettes du chat : un tas de 2 × 2 sur 2 étages ; « je vois 7 boîtes, donc il y en a 7 ! »…
   mais il fait le tour du tas : une boîte est cachée tout au fond, en bas. Question → B (2 × 2 = 4, deux étages : 8).
   Ouf : 8 boîtes, le chat a de quoi manger tout le mois. Commentaire : les bottes de foin des chevaux, 3 sur 3, sur 2 étages.
   ⛔ Le tas est VRAI (smC16Pose : rien ne flotte) et on y voit EXACTEMENT 7 boîtes (smC16Vues) : la 8e, (0, 0, 1), n'a
   aucune face visible. Perspective cavalière (fuyantes à 45°, coefficient 0,5), dessin étage par étage, du fond vers l'avant.
   Ti Margo couvre le bas gauche de l'ardoise (x 150 → 500, y > 600). Dessins propres à ce film : préfixe smC16.
   ⛔ Tout dessin composé paraît en fondu sur une TOILE À PART (smC16Fondu) : jamais de fantôme pièce par pièce.
   ============================================================ */
/* Un fondu propre : le dessin f(o) est fait sur une toile à part (même transformation), puis posé avec l'opacité al */
const smC16Toiles=[]; let smC16Prof=0;
function smC16Fondu(c,al,f){ if(al<=0) return; if(al>=1){ f(c); return; }
  const W=c.canvas.width, H=c.canvas.height; let t=smC16Toiles[smC16Prof]; if(!t) t=smC16Toiles[smC16Prof]=document.createElement('canvas');
  if(t.width!==W||t.height!==H){ t.width=W; t.height=H; }
  const o=t.getContext('2d'); o.setTransform(1,0,0,1,0,0); o.globalAlpha=1; o.clearRect(0,0,W,H); o.setTransform(c.getTransform());
  smC16Prof++; try{ f(o); } finally { smC16Prof--; }
  c.save(); c.setTransform(1,0,0,1,0,0); c.globalAlpha*=al; c.drawImage(t,0,0); c.restore(); }

/* ── Les empilements (perspective cavalière) : x à droite, y en haut, z vers le fond ; o = {e, ox, oy (le coin avant bas gauche)} ── */
const smC16D=.3536;
function smC16P(o,x,y,z){ return [o.ox+(x+smC16D*z)*o.e, o.oy-(y+smC16D*z)*o.e]; }
function smC16Teinte(hex,f){ const n=parseInt(hex.slice(1),16), m=v=>Math.round(f>=0?v+(255-v)*f:v*(1+f));
  return `rgb(${m(n>>16&255)},${m(n>>8&255)},${m(n&255)})`; }
function smC16Mix(a,b,u){ if(u<=0) return a; if(u>=1) return b; const pa=parseInt(a.slice(1),16), pb=parseInt(b.slice(1),16);
  return '#'+[16,8,0].map(s=>Math.round(((pa>>s)&255)*(1-u)+((pb>>s)&255)*u).toString(16).padStart(2,'0')).join(''); }
function smC16Pose(pos,nom){
  for(const [x,y,z] of pos){ if(y<=0) continue; let a=0;
    for(const [x2,y2,z2] of pos) if(Math.abs(y2-(y-1))<1e-6) a+=Math.max(0,Math.min(x+1,x2+1)-Math.max(x,x2))*Math.max(0,Math.min(z+1,z2+1)-Math.max(z,z2));
    if(a<.999) throw new Error(`${nom} : la boîte ${x},${y},${z} flotte`); }
  return pos; }
const smC16Pave=(L,H,P)=>{ const r=[]; for(let y=0;y<H;y++) for(let z=0;z<P;z++) for(let x=0;x<L;x++) r.push([x,y,z]); return r; };
function smC16Vues(pos){ const S=new Set(pos.map(p=>p.join(','))), r=[];
  for(const [x,y,z] of pos){ const f=[]; if(!S.has([x,y,z-1].join(','))) f.push('av'); if(!S.has([x,y+1,z].join(','))) f.push('haut'); if(!S.has([x+1,y,z].join(','))) f.push('dr');
    if(f.length) r.push([[x,y,z],f]); } return r; }
function smC16Face(o,[x,y,z],f){ const Q=(a,b,d)=>smC16P(o,x+a,y+b,z+d);
  return f==='av'?[Q(0,0,0),Q(1,0,0),Q(1,1,0),Q(0,1,0)]:f==='haut'?[Q(0,1,0),Q(1,1,0),Q(1,1,1),Q(0,1,1)]:[Q(1,0,0),Q(1,0,1),Q(1,1,1),Q(1,1,0)]; }
function smC16Poly(c,pts){ c.beginPath(); pts.forEach((q,j)=>j?c.lineTo(...q):c.moveTo(...q)); c.closePath(); }
/* Des boîtes (cubes) opaques, étage par étage, du fond vers l'avant ; motif 'boite' (croquettes) ou 'foin' (botte de foin) */
function smC16Cubes(c,pos,o,{coul='#f76707',trait='#5c2a00',lw=4,motif='boite'}={}){
  const tri=[...pos].sort((a,b)=>(a[1]-b[1])||(b[2]-a[2])||(a[0]-b[0])), e=o.e;
  for(const p of tri){ const [x,y,z]=p, Q=(a,b,d)=>smC16P(o,x+a,y+b,z+d), col=typeof coul==='function'?coul(x,y,z):coul;
    c.save(); c.lineJoin='round';
    for(const [f,t] of [['av',0],['haut',.3],['dr',-.25]]){ c.fillStyle=smC16Teinte(col,t); c.strokeStyle=trait; c.lineWidth=lw; smC16Poly(c,smC16Face(o,p,f)); c.fill(); c.stroke(); }
    const [X0,Y0]=Q(0,0,0);
    if(motif==='boite'){ /* l'étiquette : une tête de chat et un poisson */
      c.fillStyle='#fff9db'; c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=2; c.beginPath(); c.roundRect(X0+.13*e,Y0-.8*e,.74*e,.5*e,.06*e); c.fill(); c.stroke();
      const hx=X0+.34*e, hy=Y0-.52*e, r=.12*e; c.fillStyle='#495057';
      c.beginPath(); c.moveTo(hx-r*.95,hy-r*.35); c.lineTo(hx-r*.8,hy-r*1.45); c.lineTo(hx-r*.2,hy-r*.85); c.closePath(); c.fill();
      c.beginPath(); c.moveTo(hx+r*.95,hy-r*.35); c.lineTo(hx+r*.8,hy-r*1.45); c.lineTo(hx+r*.2,hy-r*.85); c.closePath(); c.fill();
      c.beginPath(); c.arc(hx,hy,r,0,7); c.fill(); c.fillStyle='#ffe066'; for(const dx of [-.4,.4]){ c.beginPath(); c.arc(hx+dx*r,hy-r*.1,r*.2,0,7); c.fill(); }
      const fx=X0+.66*e, fy=Y0-.52*e; c.fillStyle='#339af0'; c.beginPath(); c.ellipse(fx,fy,.12*e,.065*e,0,0,7); c.fill();
      c.beginPath(); c.moveTo(fx+.09*e,fy); c.lineTo(fx+.19*e,fy-.07*e); c.lineTo(fx+.19*e,fy+.07*e); c.closePath(); c.fill(); }
    else if(motif==='foin'){ /* la paille et les deux ficelles rouges */
      c.strokeStyle='rgba(166,120,0,.55)'; c.lineWidth=2.5; c.lineCap='round';
      for(let k=0;k<9;k++){ const a=Math.abs(Math.sin(k*12.9898+x*3+y*7+z*5)*43758.5)%1, b=Math.abs(Math.sin(k*78.233+x*5+y*3+z*7)*12345.6)%1;
        const px=X0+(.12+.76*a)*e, py=Y0-(.12+.76*b)*e; c.beginPath(); c.moveTo(px-.06*e,py+.02*e); c.lineTo(px+.06*e,py-.02*e); c.stroke(); }
      c.strokeStyle='rgba(201,42,42,.7)'; c.lineWidth=Math.max(2.5,e*.03);
      for(const v of [.5]){ c.beginPath(); c.moveTo(...Q(v,0,0)); c.lineTo(...Q(v,1,0)); c.lineTo(...Q(v,1,1)); c.stroke(); } }
    c.restore(); } }
function smC16Fantome(c,p,o,coul,al=1){ if(al<=0) return; const [x,y,z]=p, Q=(a,b,d)=>smC16P(o,x+a,y+b,z+d);
  c.save(); c.globalAlpha*=Math.min(1,al); c.save(); c.globalAlpha*=.35; c.fillStyle=coul; smC16Poly(c,[Q(0,0,0),Q(1,0,0),Q(1,0,1),Q(1,1,1),Q(0,1,1),Q(0,1,0)]); c.fill(); c.restore();
  c.strokeStyle=coul; c.lineWidth=5; c.setLineDash([12,8]); c.lineCap='round';
  for(const [a,b] of [[[0,0,0],[1,0,0]],[[1,0,0],[1,1,0]],[[1,1,0],[0,1,0]],[[0,1,0],[0,0,0]],[[0,0,1],[1,0,1]],[[1,0,1],[1,1,1]],[[1,1,1],[0,1,1]],[[0,1,1],[0,0,1]],
    [[0,0,0],[0,0,1]],[[1,0,0],[1,0,1]],[[1,1,0],[1,1,1]],[[0,1,0],[0,1,1]]]){ c.beginPath(); c.moveTo(...Q(...a)); c.lineTo(...Q(...b)); c.stroke(); }
  c.restore(); }
/* Le chat de Ti Margo, couché, réveillé (tête à gauche si dir = 1) : (x, yBas) = le milieu du ventre posé */
function smC16Chat(c,x,yBas,s=1,T=0,dir=1){ c.save(); c.translate(x,yBas); c.scale(s*dir,s); c.lineJoin='round'; c.lineCap='round';
  const G='#adb5bd', B='#343a40', b=1+.03*Math.sin(T*2), q=6*Math.sin(T*1.6);
  c.strokeStyle=B; c.lineWidth=17; c.beginPath(); c.moveTo(62,-14); c.quadraticCurveTo(88,-30+q,80,-70+q); c.stroke(); c.strokeStyle=G; c.lineWidth=10; c.stroke();
  c.fillStyle=G; c.strokeStyle=B; c.lineWidth=4; c.beginPath(); c.ellipse(10,-32*b,64,32*b,0,0,7); c.fill(); c.stroke();
  c.strokeStyle='rgba(52,58,64,.55)'; c.lineWidth=5; for(const px of [0,22,44]){ c.beginPath(); c.moveTo(px,-62*b+2); c.quadraticCurveTo(px+8,-50*b,px+2,-38*b); c.stroke(); }
  c.strokeStyle=B; c.lineWidth=4; c.fillStyle=G;
  for(const [a,t,b2] of [[[-70,-48],[-72,-76],[-54,-60]],[[-44,-62],[-30,-80],[-28,-54]]]){ c.beginPath(); c.moveTo(...a); c.lineTo(...t); c.lineTo(...b2); c.closePath(); c.fill(); c.stroke(); }
  c.beginPath(); c.arc(-48,-36,27,0,7); c.fill(); c.stroke();
  c.fillStyle='#ffc9c9'; c.beginPath(); c.moveTo(-66,-54); c.lineTo(-68,-68); c.lineTo(-57,-58); c.closePath(); c.fill();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.ellipse(-48,-25,12,8,0,0,7); c.fill();
  c.fillStyle='#e64980'; c.beginPath(); c.moveTo(-52,-31); c.lineTo(-44,-31); c.lineTo(-48,-26); c.closePath(); c.fill();
  for(const ex of [-59,-38]){ c.fillStyle='#ffe066'; c.beginPath(); c.ellipse(ex,-41,5.5,6.5,0,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.ellipse(ex,-41,2,5,0,0,7); c.fill(); }
  c.fillStyle=G; c.strokeStyle=B; c.lineWidth=4; c.beginPath(); c.ellipse(-22,-5,15,6,0,0,7); c.fill(); c.stroke();
  c.restore(); }
/* Un petit cœur : (x, y) = le centre */
function smC16Coeur(c,x,y,r,coul='#ff6b6b'){ c.save(); c.fillStyle=coul; c.beginPath(); c.moveTo(x,y+r); c.bezierCurveTo(x-r*1.6,y-r*.2,x-r*.8,y-r*1.4,x,y-r*.5); c.bezierCurveTo(x+r*.8,y-r*1.4,x+r*1.6,y-r*.2,x,y+r); c.fill(); c.restore(); }
/* Un cheval de profil, tête à gauche (vers le foin) : (x, yBas) = le sol sous le ventre ; s = l'échelle (1 → ≈ 300 px de long) */
function smC16Cheval(c,x,yBas,s,T=0,coul='#a0522d',crin='#3b2412'){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
  const B='rgba(0,0,0,.35)', h=2*Math.sin(T*1.3);
  c.strokeStyle=crin; c.lineWidth=16; c.beginPath(); c.moveTo(96,-150); c.quadraticCurveTo(128,-120,118,-62); c.stroke();
  c.fillStyle=coul; c.strokeStyle=B; c.lineWidth=4;
  for(const lx of [-72,-48,50,74]){ c.beginPath(); c.roundRect(lx-8,-118,16,108,6); c.fill(); c.stroke(); c.fillStyle='#343a40'; c.fillRect(lx-9,-14,18,14); c.fillStyle=coul; }
  c.beginPath(); c.ellipse(0,-140,104,46,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(-64,-168); c.quadraticCurveTo(-96,-200,-112,-236+h); c.lineTo(-84,-252+h); c.quadraticCurveTo(-54,-206,-30,-176); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(-128,-226+h,48,24,-.55,0,7); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(-96,-258+h); c.lineTo(-90,-284+h); c.lineTo(-80,-256+h); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle=crin; c.lineWidth=12; c.beginPath(); c.moveTo(-86,-258+h); c.quadraticCurveTo(-62,-214,-34,-182); c.stroke();
  c.fillStyle='rgba(0,0,0,.35)'; c.beginPath(); c.ellipse(-162,-210+h,6,4,-.5,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-118,-240+h,5.5,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(-116,-242+h,1.8,0,7); c.fill();
  c.restore(); }

FILMS['cubes-denombrer']=function(outils){
  const DUR={'00-accroche':10.205,'01-douter':5.24,'02-question':16.145,'02b-reponse':10.515,'03-ouf':5.19,'04-commentaire':10.195,'05-abonne':6.1};
  const V=rsVoix();
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.5,'01-douter':.6,'02-question':8.4,'02b-reponse':.6,'03-ouf':.8,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,rat,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  /* 23/12 (défaut de socle réglé ici, comme les shorts A et B) : bureau et plante réduits, rentrés dans le cadre, montrés seulement en plan large */
  const CL=poserClasse(); CL.bureau.scale.setScalar(.6); CL.bureau.position.x=-1.912; CL.pot.scale.setScalar(.5); CL.pot.position.set(2.74,0,-3.9);
  const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortAl();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:54px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}#carte .choix span{font-size:.9em;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-douter',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k), m5=k=>marque('05-abonne',k);
  const finTitre=m0(9)-.08, finR=mr(9)-.08, tB=mr(1);
  const JA=AL_TOTAL, OK=AL_OK, RO=AL_FAUX, SF='rgba(0,0,0,0)', N='\u00a0', E0='#74c0fc', E1='#8ce99a', ORANGE='#f76707';
  const fondu=smC16Fondu;
  /* le tas : 2 boîtes sur 2, sur 2 étages ; on en VOIT 7 ; la 8e (0, 0, 1) est cachée au fond, en bas */
  const TAS=smC16Pose(smC16Pave(2,2,2),'tas'), VUES=smC16Vues(TAS), CACHEE=[0,0,1], OT={e:150,ox:110,oy:560};
  const ORDRE=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,1,1],[1,1,1],[1,0,1]];
  const FOIN=smC16Pose(smC16Pave(3,2,3),'foin'), OF={e:100,ox:110,oy:560};
  if(TAS.length!==8||VUES.length!==7||VUES.some(([p])=>p.join()===CACHEE.join())||ORDRE.some(p=>!VUES.some(([v])=>v.join()===p.join()))||FOIN.length!==18)
    throw new Error('croquettes : le tas ne montre pas 7 boîtes');
  const sol=(c,x0,x1)=>{ c.fillStyle='#8a5a2b'; c.fillRect(x0,560,x1-x0,12); };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi en commentaire : les bottes de foin des chevaux, 3 sur 3, sur 2 étages */
      sol(c,60,1040);
      fondu(c,alAp(T,com,.5),o=>smC16Cubes(o,FOIN,OF,{coul:'#f2c94c',trait:'#6b5200',lw:5,motif:'foin'}));
      fondu(c,alAp(T,m4(10),.5),o=>{ smC16Cheval(o,705,560,.7,T); smC16Cheval(o,945,560,.55,T+1.3,'#e9ecef','#868e96'); });
      if(T>=m4(7)) etiqCraie(c,'bottes de foin',313,200,40*alZ(T,m4(7)),JA,SF);
      if(T>=m4(13)) etiqCraie(c,'3 sur 3',800,110,46*alZ(T,m4(13)),JA,SF);
      if(T>=m4(16)) etiqCraie(c,'2 étages',800,190,46*alZ(T,m4(16)),JA,SF);
      if(T>=m4(19)) etiqCraie(c,'combien de bottes ?',525,641,40*alZ(T,m4(19)),AL_BLANC,SF);
      tab.maj(); return; }
    if(T>=finTitre&&T<q){ /* le tas : je vois 7 boîtes, donc 7 ?… je fais le tour : une boîte cachée tout au fond, en bas */
      sol(c,60,1000);
      fondu(c,alAp(T,m0(9),.5),o=>smC16Cubes(o,TAS,OT,{coul:ORANGE}));
      /* les 7 boîtes qu'on voit, montrées une à une (leurs faces visibles) */
      if(T>=m0(11)){ const aF=T<rat?1:1-alAp(T,rat,.5); c.save(); c.lineJoin='round';
        ORDRE.forEach((p,k)=>{ const tk=m0(11)+(m0(15)-m0(11))*k/6; if(T<tk) return; c.globalAlpha=aF*alAp(T,tk,.2);
          const fs=VUES.find(([v])=>v.join()===p.join())[1]; for(const fc of fs){ c.strokeStyle=JA; c.lineWidth=7; smC16Poly(c,smC16Face(OT,p,fc)); c.stroke(); } }); c.restore(); }
      if(T>=m0(15)) etiqCraie(c,'je vois 7 boîtes',800,190,46*alZ(T,m0(15)),JA,SF);
      if(T>=m0(22)) etiqCraie(c,T<rat?'donc 7 en tout !':'7 en tout ?',800,280,46*alZ(T,m0(22)),T<rat?JA:RO,SF);
      /* je fais le tour du tas : une flèche qui passe derrière, par-dessus */
      if(T>=m1(4)){ const u=Math.min(1,(T-m1(4))/Math.max(.4,m1(7)-m1(4))), cx=313, cy=357, rx=290, ry=330, a0=.35, a1=a0-u*(Math.PI+.7);
        c.save(); c.strokeStyle=AL_BLANC; c.lineWidth=6; c.setLineDash([16,10]); c.lineCap='round'; c.beginPath(); c.ellipse(cx,cy,rx,ry,0,a0,a1,true); c.stroke(); c.setLineDash([]);
        if(u>=1){ const px=cx+rx*Math.cos(a1), py=cy+ry*Math.sin(a1), tx=-rx*Math.sin(a1), ty=ry*Math.cos(a1), l=Math.hypot(tx,ty), dx=-tx/l, dy=-ty/l;
          c.fillStyle=AL_BLANC; c.beginPath(); c.moveTo(px+dx*24,py+dy*24); c.lineTo(px-dy*14,py+dx*14); c.lineTo(px+dy*14,py-dx*14); c.closePath(); c.fill(); }
        c.restore(); }
      smC16Fantome(c,CACHEE,OT,RO,alAp(T,m1(11),.4));
      if(T>=m1(11)) etiqCraie(c,'une boîte cachée !',830,400,36*alZ(T,m1(11)),RO,SF);
      if(T>=m1(14)) etiqCraie(c,'tout au fond, en bas',830,470,34*alZ(T,m1(14)),AL_BLANC,SF);
      tab.maj(); return; }
    if(T>=finR&&T<com){ /* la réponse : un étage, 2 × 2 = 4 ; deux étages : 8 ; la boîte cachée ; puis ouf : le chat */
      sol(c,60,1000);
      const u0=alAp(T,finR,.5);
      fondu(c,u0,o=>{ smC16Cubes(o,TAS,OT,{coul:(x,y)=>y?E1:E0}); smC16Fantome(o,CACHEE,OT,'#1864ab',alAp(T,mr(16),.4)); });
      rsLigne(c,T,[{s:'un étage :',t:finR},{s:'2',t:finR},{s:'×',t:finR},{s:'2',t:finR},{s:'=',t:finR},{s:'4',t:finR,coul:E0}],800,190,44);
      rsLigne(c,T,[{s:'2 étages :',t:mr(9)},{s:'8 boîtes',t:mr(11),coul:OK}],800,280,46);
      if(T>=mr(16)) etiqCraie(c,'la cachée, au fond ✓',800,370,38*alZ(T,mr(16)),E0,SF);
      if(T>=ouf){ fondu(c,alAp(T,m3(5),.5),o=>smC16Chat(o,850,560,1,T,1)); if(T>=m3(9)) smC16Coeur(c,860,440,14*Math.min(1.2,alZ(T,m3(9)))); }
      tab.maj(); return; }
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-douter'), a3=dit('03-ouf'), a4=dit('04-commentaire'), qd=dit('02-question'), dr=dit('02b-reponse');
  const groupes=[
    groupe(acc+.1,finTitre,330,58,a0('Salut ! Je range'),a0('les boîtes de croquettes'),a0('du chat.')),
    ...suiteDe(rat,60,62,[a0('Je regarde mon tas :'),a0('je vois 7 boîtes.')],[a0('Donc il y en a 7 !')]),
    ...suiteDe(q,60,62,[a1('Hum… je fais'),a1('le tour du tas…')],[a1('et une boîte est cachée'),a1('tout au fond, en bas !')])];
  qd('Question !');
  const phraseQ=[qd('Mon tas a 2 étages,'),qd('de 2 boîtes sur 2.'),qd('Combien de boîtes en tout ?')];
  const tq=k=>mq(k)-q;
  const choix=[['7'+N+'boîtes',tq(16),tq(17)],['8'+N+'boîtes',tq(19),tq(20)],['12'+N+'boîtes',tq(22),tq(23)]];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.jusque('Un'); const rep=[dr('Un étage :'),dr('2 × 2 = 4 boîtes.')];
  groupes.push(
    ...suiteDe(ouf,60,62,[dr('Deux étages :'),dr('8 boîtes.')],[dr('Une boîte était cachée'),dr('au fond.')]),
    ...suiteDe(com,60,62,[a3('8 boîtes de croquettes.')],[a3('Le chat a de quoi manger'),a3('tout le mois !')]),
    ...suiteDe(f,60,60,[a4('À toi : un tas'),a4('de bottes de foin')],[a4('pour les chevaux,'),a4('3 sur 3, sur 2 étages.')],[a4('Combien de bottes ?')],[a4('Réponds en commentaire !')]));

  const mini=ardoiseMini([['tas de croquettes'],['je vois 7 boîtes','#ffd43b']],296,226);
  poserMiniature(outils,acc+1,'Je vois 7 boîtes\u00a0:<br>7 en tout\u00a0?'+PARI,mini);
  alSansVide(groupes);
  V.rendre();
  return { clips,FIN,titre:'Les boîtes de croquettes',ceinture:0,finTitre,groupes,finClip:'05-abonne',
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
      else if(T<rat){ T<m0(17)?g.montre():g.fier(); }
      else if(T<q) g.oups();
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tB?g.ouvre():g.pouce(); }
      else if(T<ouf) g.montre();
      else if(T<com) g.fier();
      else if(T<f){ T<m4(20)?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
