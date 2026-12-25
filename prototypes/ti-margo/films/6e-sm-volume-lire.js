/* ============================================================
   « 6e, 16 micros sans vidéo propre » — SHORT 15 : « La gourde de 1,5 litre » (volume_lire), ceinture JAUNE, 25/12/2026.
   Voix : manim/voix/6e-volume-lire-short.json (Julie −6). Socle : films/6e-sm.js (6e-restes.js, 6e-algebre.js, 6e-commun.js).
   Ti Margo : sa gourde de randonnée contient 1,5 L ; « en unités cubes ? Facile : 1,5 cm³ ! » ; mais 1 cm³ est un petit dé :
   sa gourde ne contiendrait qu'une goutte.
   Question → B (1 L = 1 dm³, donc 1,5 L = 1,5 dm³ ; 1,5 m³, ce serait plus que 7 baignoires).
   Ouf : la gourde est pleine, et son chien boit aussi pendant la pause. Commentaire : le bocal des poissons-clowns, 2,5 L.
   ⛔ Longueurs JUSTES : 14 px/cm (la gourde Ø 9 cm × 24 cm ≈ 1,5 L ; le dé de 1 cm ; la goutte de 1,5 mL ; le bloc de
   1,5 dm³ = 10 × 10 × 15 cm) ; les baignoires viennent APRÈS le fondu de la gourde (autre échelle, jamais ensemble).
   Ti Margo couvre le bas gauche de l'ardoise (x 150 → 500, y > 600). Dessins propres à ce film : préfixe smC15.
   ⛔ Tout dessin composé paraît en fondu sur une TOILE À PART (smC15Fondu) : jamais de fantôme pièce par pièce.
   ============================================================ */
/* Un fondu propre : le dessin f(o) est fait sur une toile à part (même transformation), puis posé avec l'opacité al */
const smC15Toiles=[]; let smC15Prof=0;
function smC15Fondu(c,al,f){ if(al<=0) return; if(al>=1){ f(c); return; }
  const W=c.canvas.width, H=c.canvas.height; let t=smC15Toiles[smC15Prof]; if(!t) t=smC15Toiles[smC15Prof]=document.createElement('canvas');
  if(t.width!==W||t.height!==H){ t.width=W; t.height=H; }
  const o=t.getContext('2d'); o.setTransform(1,0,0,1,0,0); o.globalAlpha=1; o.clearRect(0,0,W,H); o.setTransform(c.getTransform());
  smC15Prof++; try{ f(o); } finally { smC15Prof--; }
  c.save(); c.setTransform(1,0,0,1,0,0); c.globalAlpha*=al; c.drawImage(t,0,0); c.restore(); }

/* La gourde de randonnée, en plastique transparent : le bas au milieu (x, yBas) ; k px/cm ; corps Ø 9 cm × 24 cm (≈ 1,5 L) ;
   niv (0 → 1) = l'eau dans le corps ; goutte = une seule goutte au fond (1,5 mL : rayon 0,7 cm) */
function smC15Gourde(c,x,yBas,k,niv=1,goutte=0){ const w=9*k, h=24*k, y0=yBas-h, nw=4*k, ys=y0-1.5*k, yn=ys-1.5*k, cw=5*k, ch=2.5*k; c.save(); c.lineJoin='round';
  const corps=()=>{ c.beginPath(); c.moveTo(x-w/2,yBas-14); c.lineTo(x-w/2,y0); c.quadraticCurveTo(x-w/2,ys,x-nw/2,ys); c.lineTo(x-nw/2,yn); c.lineTo(x+nw/2,yn); c.lineTo(x+nw/2,ys);
    c.quadraticCurveTo(x+w/2,ys,x+w/2,y0); c.lineTo(x+w/2,yBas-14); c.quadraticCurveTo(x+w/2,yBas,x+w/2-14,yBas); c.lineTo(x-w/2+14,yBas); c.quadraticCurveTo(x-w/2,yBas,x-w/2,yBas-14); c.closePath(); };
  corps(); c.fillStyle='rgba(231,245,255,.16)'; c.fill();
  if(niv>0){ c.save(); corps(); c.clip(); const he=h*Math.min(1,niv); c.fillStyle='rgba(51,154,240,.72)'; c.fillRect(x-w/2,yBas-he,w,he);
    c.fillStyle='rgba(165,216,255,.8)'; c.fillRect(x-w/2,yBas-he,w,5); c.restore(); }
  if(goutte>0){ c.save(); c.globalAlpha*=Math.min(1,goutte); c.fillStyle='#339af0'; c.strokeStyle='#e7f5ff'; c.lineWidth=2; const r=.7*k, gy=yBas-4-r;
    c.beginPath(); c.moveTo(x,gy-r*1.9); c.quadraticCurveTo(x+r*1.1,gy-r*.6,x+r,gy); c.arc(x,gy,r,0,Math.PI); c.quadraticCurveTo(x-r*1.1,gy-r*.6,x,gy-r*1.9); c.fill(); c.stroke(); c.restore(); }
  corps(); c.strokeStyle='#e7f5ff'; c.lineWidth=4; c.stroke();
  c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=5; c.lineCap='round'; c.beginPath(); c.moveTo(x-w/2+14,y0+20); c.lineTo(x-w/2+14,y0+h*.55); c.stroke();
  c.fillStyle='#1971c2'; c.strokeStyle='#0b3d7a'; c.lineWidth=3; c.beginPath(); c.roundRect(x-cw/2,yn-ch,cw,ch+2,6); c.fill(); c.stroke();
  c.strokeStyle='#0b3d7a'; c.lineWidth=5; c.beginPath(); c.arc(x,yn-ch-.9*k,.9*k,Math.PI*.85,Math.PI*2.15); c.stroke();
  c.restore(); }
/* Un pavé de verre en perspective cavalière (face avant x, y, w, h ; décalage ox, oy < 0), rempli d'eau jusqu'à eau (0 → 1) */
function smC15Pave(c,x,y,w,h,ox,oy,{bord='#f8f9fa',lw=4,face='rgba(165,216,255,.12)',eau=0,coulEau='rgba(51,154,240,.55)'}={}){
  const F=[[x,y],[x+w,y],[x+w,y+h],[x,y+h]], B=F.map(([a,b])=>[a+ox,b+oy]);
  const poly=(pts,fill)=>{ c.fillStyle=fill; c.beginPath(); pts.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.closePath(); c.fill(); };
  c.save(); c.lineJoin='round'; poly(B,face); poly([F[3],F[2],B[2],B[3]],face);
  if(eau>0){ const he=h*Math.min(1,eau), up=p=>[p[0],p[1]-he];
    poly([up(F[3]),up(F[2]),F[2],F[3]],coulEau); poly([F[2],B[2],up(B[2]),up(F[2])],coulEau); poly([up(F[3]),up(F[2]),up(B[2]),up(B[3])],'rgba(165,216,255,.6)'); }
  poly([F[1],B[1],B[2],F[2]],face); c.strokeStyle=bord; c.lineWidth=lw;
  const seg=(a,b,d=false)=>{ c.setLineDash(d?[10,8]:[]); c.beginPath(); c.moveTo(...a); c.lineTo(...b); c.stroke(); };
  seg(B[0],B[3],true); seg(B[3],B[2],true); seg(B[3],F[3],true); seg(B[0],B[1]); seg(B[1],B[2]); seg(F[0],B[0]); seg(F[1],B[1]); seg(F[2],B[2]);
  c.setLineDash([]); c.beginPath(); c.rect(x,y,w,h); c.stroke(); c.restore(); }
/* Un dé à jouer de côté a (blanc, points noirs), face avant (x, y), décalage o */
function smC15De(c,x,y,a,o){ c.save(); c.lineJoin='round'; c.strokeStyle='#495057'; c.lineWidth=1.5;
  c.fillStyle='#e9ecef'; c.beginPath(); c.moveTo(x,y); c.lineTo(x+o,y-o); c.lineTo(x+a+o,y-o); c.lineTo(x+a,y); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#ced4da'; c.beginPath(); c.moveTo(x+a,y); c.lineTo(x+a+o,y-o); c.lineTo(x+a+o,y+a-o); c.lineTo(x+a,y+a); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#f8f9fa'; c.fillRect(x,y,a,a); c.strokeRect(x,y,a,a); c.fillStyle='#212529'; c.beginPath(); c.arc(x+a/2,y+a/2,a*.13,0,7); c.fill(); c.restore(); }
/* Une baignoire vue de côté (pieds compris) : coin haut gauche (x, y), largeur w (hauteur ≈ 0,45 w) */
function smC15Baignoire(c,x,y,w){ const h=w*.4; c.save(); c.lineJoin='round';
  c.fillStyle='#adb5bd'; for(const fx of [x+w*.15,x+w*.85]){ c.beginPath(); c.roundRect(fx-9,y+h-6,18,22,5); c.fill(); }
  c.fillStyle='#f8f9fa'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.moveTo(x-8,y); c.lineTo(x+w+8,y); c.lineTo(x+w,y+h*.6); c.quadraticCurveTo(x+w-6,y+h,x+w*.8,y+h); c.lineTo(x+w*.2,y+h); c.quadraticCurveTo(x+6,y+h,x,y+h*.6); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#74c0fc'; c.beginPath(); c.roundRect(x+6,y+8,w-12,12,6); c.fill();
  c.strokeStyle='#868e96'; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(x+w-14,y); c.lineTo(x+w-14,y-22); c.lineTo(x+w-34,y-22); c.stroke(); c.restore(); }
/* Le chien de Ti Margo, de profil (tête à gauche), qui boit dans sa gamelle (posée devant lui) ; pattes sur yBas */
function smC15Chien(c,x,yBas,s=1,T=0){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
  const R='#d9a066', B='#7c4a03', O='#8a5a2b', q=Math.sin(T*6)*.35;
  /* la gamelle */
  c.fillStyle='#e03131'; c.strokeStyle='#862e2e'; c.lineWidth=3; c.beginPath(); c.moveTo(-168,-30); c.lineTo(-92,-30); c.lineTo(-100,0); c.lineTo(-160,0); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#74c0fc'; c.beginPath(); c.ellipse(-130,-30,36,7,0,0,7); c.fill();
  /* la queue qui remue */
  c.save(); c.translate(66,-92); c.rotate(-.5+q); c.strokeStyle=B; c.lineWidth=16; c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(24,-18,30,-50); c.stroke(); c.strokeStyle=R; c.lineWidth=10; c.stroke(); c.restore();
  /* les pattes */
  for(const [px,f] of [[-44,0],[46,0],[-24,1],[62,1]]){ c.fillStyle=f?R:'#c08a55'; c.strokeStyle=B; c.lineWidth=3; c.beginPath(); c.roundRect(px-9,-62,18,62,7); c.fill(); c.stroke(); }
  /* le corps, le cou qui descend vers la gamelle */
  c.fillStyle=R; c.strokeStyle=B; c.lineWidth=4; c.beginPath(); c.moveTo(-50,-104); c.quadraticCurveTo(-82,-96,-96,-62); c.lineTo(-70,-48); c.quadraticCurveTo(-56,-70,-36,-74); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(8,-86,70,32,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#e03131'; c.beginPath(); c.moveTo(-58,-98); c.lineTo(-44,-74); c.lineTo(-34,-80); c.lineTo(-48,-103); c.closePath(); c.fill();
  /* la tête baissée, le museau dans la gamelle, l'oreille tombante, l'œil fermé (il est content) */
  c.fillStyle=R; c.strokeStyle=B; c.lineWidth=4; c.beginPath(); c.arc(-98,-56,25,0,7); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(-120,-44,18,12,.5,0,7); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-133,-50,5,0,7); c.fill();
  c.fillStyle='#ff8fa3'; c.beginPath(); c.ellipse(-128,-31,5,7,0,0,7); c.fill();
  c.fillStyle=O; c.strokeStyle=B; c.lineWidth=3; c.beginPath(); c.ellipse(-82,-56,11,22,-.35,0,7); c.fill(); c.stroke();
  c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.arc(-104,-64,6,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* Un poisson-clown (tête du côté dir), centre (x, y), taille s (1 → 110 px de long) */
function smC15Clown(c,x,y,s,T=0,dir=1){ c.save(); c.translate(x,y); c.scale(s*dir,s); c.lineJoin='round';
  const O='#fd7e14', K='#212529', q=Math.sin(T*6)*.2;
  c.fillStyle=O; c.strokeStyle=K; c.lineWidth=3; c.beginPath(); c.moveTo(-34,0); c.quadraticCurveTo(-56,-24+q*20,-58,-18); c.quadraticCurveTo(-52,0,-58,18); c.quadraticCurveTo(-56,24+q*20,-34,0); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(0,-22,22,10,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(4,0,40,22,0,0,7); c.fill(); c.stroke();
  c.save(); c.beginPath(); c.ellipse(4,0,40,22,0,0,7); c.clip(); for(const bx of [22,0,-22]){ c.fillStyle=K; c.fillRect(bx-7,-24,14,48); c.fillStyle='#f8f9fa'; c.fillRect(bx-4.5,-24,9,48); } c.restore();
  c.beginPath(); c.ellipse(4,0,40,22,0,0,7); c.stroke();
  c.fillStyle='#fff'; c.beginPath(); c.arc(32,-6,5.5,0,7); c.fill(); c.fillStyle=K; c.beginPath(); c.arc(33,-6,3,0,7); c.fill(); c.restore(); }
/* Le bocal rond des poissons-clowns, posé sur une étagère : centre (x, y), rayon r ; T fait nager les poissons */
function smC15Bocal(c,x,y,r,T=0){ c.save();
  rsBois(c,x-r-50,y+r*.95,2*r+100,18,{coul:'#b07a45',veines:false});
  const ouv=Math.PI*.3, rond=()=>{ c.beginPath(); c.arc(x,y,r,-Math.PI/2+ouv,-Math.PI/2-ouv+2*Math.PI); };
  c.fillStyle='rgba(231,245,255,.14)'; rond(); c.fill();
  c.save(); rond(); c.closePath(); c.clip(); const yE=y-r*.42;
  c.fillStyle='rgba(51,154,240,.5)'; c.fillRect(x-r,yE,2*r,2*r); c.strokeStyle='rgba(255,255,255,.6)'; c.lineWidth=3; c.beginPath(); for(let i=0;i<=16;i++){ const px=x-r+2*r*i/16, py=yE+3*Math.sin(T*2+i); i?c.lineTo(px,py):c.moveTo(px,py); } c.stroke();
  c.fillStyle='#e9c46a'; c.fillRect(x-r,y+r*.62,2*r,r);
  c.strokeStyle='#2f9e44'; c.lineWidth=8; c.lineCap='round'; for(const [dx,k] of [[-r*.55,0],[-r*.45,1.4]]){ const o=8*Math.sin(T*1.3+k); c.beginPath(); c.moveTo(x+dx,y+r*.66); c.quadraticCurveTo(x+dx+o*2,y+r*.25,x+dx-o,y-r*.05); c.stroke(); }
  smC15Clown(c,x+r*.12+r*.2*Math.sin(T*.7),y+r*.05,.85,T,Math.cos(T*.7)>0?1:-1); smC15Clown(c,x+r*.22-r*.18*Math.sin(T*.6+1),y+r*.42,.7,T+1,Math.cos(T*.6+1)>0?-1:1);
  c.restore();
  rond(); c.strokeStyle='#e7f5ff'; c.lineWidth=6; c.stroke();
  c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.arc(x,y,r*.82,Math.PI*1.1,Math.PI*1.32); c.stroke();
  c.restore(); }
/* Le chemin de la randonnée : une bande d'herbe et de terre, le haut sur y */
function smC15Chemin(c,y,x0=30,x1=1030){ c.fillStyle='#5c940d'; c.fillRect(x0,y,x1-x0,16); c.fillStyle='#8a5a2b'; c.fillRect(x0,y+16,x1-x0,10); }

FILMS['volume-lire']=function(outils){
  const DUR={'00-accroche':12.43,'01-rater':7.65,'02-question':16.88,'02b-reponse':14.71,'03-ouf':5.645,'04-commentaire':9.995,'05-abonne':6.1};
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
  const finTitre=m0(5)-.08, finR=mr(8)-.08, tB=mr(1);
  const JA=AL_TOTAL, OK=AL_OK, RO=AL_FAUX, BL=AL_BAR_T, SF='rgba(0,0,0,0)', N='\u00a0';
  const KG=14, XG=160, YS=560, fondu=smC15Fondu;
  if(!alVerifier(KG,[[126,9,'gourde 9 cm'],[336,24,'gourde 24 cm'],[14,1,'dé 1 cm'],[140,10,'bloc 10 cm'],[210,15,'bloc 15 cm']],'gourde')) throw new Error('gourde : mesure fausse');
  if(Math.abs(Math.PI*4.5*4.5*24-1500)>60||10*10*15!==1500) throw new Error('gourde : pas 1,5 L');
  const lisse=u=>u*u*(3-2*u);
  let c0=null;

  function dessiner(T){ const c=tab.c; c0=c; tab.effacer();
    if(T>=com){ /* le défi en commentaire : le bocal des poissons-clowns, 2,5 L ; combien de dm³ ? */
      fondu(c,alAp(T,com,.5),o=>smC15Bocal(o,330,330,170,T));
      if(T>=m4(7)) etiqCraie(c,'2,5 L',770,250,66*alZ(T,m4(7)),JA,SF);
      alProg(c,[[m4(9),'combien'],[m4(11),'combien de dm³ ?']],T,770,390,52,AL_BLANC);
      tab.maj(); return; }
    if(T>=finTitre&&T<q){ /* la gourde de 1,5 L ; « en unités cubes ? » ; « 1,5 cm³ ! » ; mais 1 cm³ = un petit dé : une goutte */
      smC15Chemin(c,YS);
      const vide=T>=m1(9)?lisse(borne01((T-m1(9))/Math.max(.5,m1(13)-m1(9)))):0;
      smC15Gourde(c,XG,YS,KG,.95*(1-vide),alAp(T,m1(13),.3));
      if(T>=m0(6)) etiqCraie(c,'1,5 L',380,330,58*alZ(T,m0(6)),JA,SF);
      alProg(c,[[m0(8),'le prof'],[m0(10),'le prof demande :']],T,700,92,42,AL_BLANC);
      if(T>=m0(11)) etiqCraie(c,'en unités cubes ?',700,170,52*alZ(T,m0(11)),AL_BLANC,SF);
      const cF=T>=rat?RO:JA; rsLigne(c,T,[{s:'Facile :',t:m0(14),coul:cF},{s:'1,5',t:m0(15),coul:cF},{s:'cm³ !',t:m0(16),coul:cF}],700,265,56);
      if(T>=m1(1)){ fondu(c,alAp(T,m1(1),.4),o=>{ smC15De(o,776,YS-14,14,4); });
        if(T>=m1(3)){ c.save(); c.globalAlpha=alAp(T,m1(3),.4); c.strokeStyle=TOUR; c.lineWidth=4; c.beginPath(); c.arc(785,YS-9,24,0,7); c.stroke(); c.restore(); } }
      alProg(c,[[m1(1),'1 cm³'],[m1(4),'1 cm³ : un petit dé']],T,800,485,40,TOUR);
      if(T>=m1(13)) etiqCraie(c,'qu’une goutte !',455,413,44*alZ(T,m1(13)),RO,SF);
      tab.maj(); return; }
    if(T>=finR&&T<com){ /* la réponse : 1,5 L = 1,5 dm³ (le bloc de 10 × 10 × 15 cm, à la même échelle) ; 1,5 m³ : plus que 7 baignoires ;
         puis ouf : la gourde pleine, le chien boit */
      const tM=mr(15), aG=T<tM?1:(T<ouf?1-alAp(T,tM,.5):alAp(T,ouf+.4,.4)), aB=T<ouf?alAp(T,tM+.3,.5):1-alAp(T,ouf,.4);
      fondu(c,aG,o=>{ smC15Chemin(o,YS); smC15Gourde(o,XG,YS,KG,.95);
        if(T<ouf){ if(T>=mr(13)) smC15Fondu(o,alAp(T,mr(13),.5),p=>{ smC15Pave(p,330,YS-210,140,210,49,-49,{eau:1});
              p.save(); p.strokeStyle='rgba(255,255,255,.75)'; p.lineWidth=3; p.setLineDash([9,7]); p.beginPath(); p.moveTo(330,YS-140); p.lineTo(470,YS-140); p.lineTo(519,YS-189); p.stroke(); p.restore(); });
          if(T>=mr(13)) etiqCraie(o,'1,5 dm³',424,255,52*alZ(T,mr(13)),OK,SF);
          rsLigne(o,T,[{s:'1,5',t:mr(9)},{s:'L',t:mr(10)},{s:'=',t:mr(11)},{s:'1,5',t:mr(12),coul:OK},{s:'dm³',t:mr(13),coul:OK}],790,200,60); }
        else { if(T>=m3(3)) etiqCraie(o,'pleine ✓',380,355,54*alZ(T,m3(3)),OK,SF);
          if(T>=m3(6)) smC15Fondu(o,alAp(T,m3(6),.5),p=>smC15Chien(p,760,YS,1.05,T));
          if(T>=m3(12)) etiqCraie(o,'Ouf !',800,200,84*alZ(T,m3(12)),OK,SF); } });
      if(aB>0) fondu(c,aB,o=>{ if(T>=mr(16)) etiqCraie(o,'1,5 m³',528,120,66*alZ(T,mr(16)),RO,SF);
        for(let k=0;k<7;k++){ const tk=mr(21)+(mr(24)-mr(21))*k/7; if(T<tk) continue; const row=k<4?0:1, i=row?k-4:k, x=row?192+i*236:74+i*236, y=row?375:225;
          smC15Fondu(o,alAp(T,tk,.3),p=>smC15Baignoire(p,x,y,200)); }
        if(T>=mr(21)) etiqCraie(o,'plus que 7 baignoires !',528,545,48*alZ(T,mr(21)),RO,SF); });
      tab.maj(); return; }
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-rater'), a3=dit('03-ouf'), a4=dit('04-commentaire'), qd=dit('02-question'), dr=dit('02b-reponse');
  const groupes=[
    groupe(acc+.1,finTitre,330,58,a0('Salut !'),a0('Ma gourde de randonnée')),
    ...suiteDe(rat,60,62,[a0('contient 1,5 litre.')],[a0('Le prof demande :'),a0('en unités cubes ?')],[a0('Facile :'),a0('1,5 centimètre cube !')]),
    ...suiteDe(q,60,62,[a1('Hum… 1 centimètre cube,'),a1('c’est un petit dé.')],[a1('Ma gourde ne contiendrait'),a1('qu’une goutte !')])];
  qd('Question !');
  const phraseQ=[qd('1,5 litre,'),qd('c’est combien ?')];
  const tq=k=>mq(k)-q;
  const choix=[['1,5'+N+'cm³',tq(5),tq(6)],['1,5'+N+'dm³',tq(9),tq(10)],['1,5'+N+'m³',tq(13),tq(14)]];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.jusque('1'); const rep=[dr('1 litre, c’est'),dr('1 décimètre cube.')];
  groupes.push(
    ...suiteDe(ouf,60,62,[dr('Donc 1,5 litre,'),dr('c’est 1,5 décimètre cube.')],[dr('Et 1,5 mètre cube, ce serait'),dr('plus que 7 baignoires !')]),
    ...suiteDe(com,60,62,[a3('Ma gourde est pleine,')],[a3('et mon chien boit aussi'),a3('pendant la pause. Ouf !')]),
    ...suiteDe(f,60,60,[a4('À toi : le bocal')],[a4('des poissons-clowns')],[a4('contient 2,5 litres.')],[a4('Combien de décimètres cubes ?')],[a4('Réponds en commentaire !')]));

  const mini=ardoiseMini([['gourde : 1,5 L'],['1,5 cm³ ?','#ffd43b']],296,226);
  poserMiniature(outils,acc+1,'Gourde de 1,5\u00a0L\u00a0:<br>1,5\u00a0cm³\u00a0?'+PARI,mini);
  alSansVide(groupes);
  V.rendre();
  return { clips,FIN,titre:'La gourde de 1,5 litre',ceinture:1,finTitre,groupes,finClip:'05-abonne',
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
      else if(T<rat){ T<m0(14)?g.montre():g.fier(); }
      else if(T<q) g.oups();
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tB?g.ouvre():g.pouce(); }
      else if(T<ouf) g.montre();
      else if(T<com) g.fier();
      else if(T<f){ T<m4(13)?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
