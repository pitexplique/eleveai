/* ============================================================
   « 6e, 16 micros sans vidéo propre » — PAYSAGE 12 : « Convertir des aires » (aire_convertir), ceinture verte, 25/12/2026.
   Voix : manim/voix/6e-aire-convertir.json (Julie −6). Socle : films/6e-sm-paysage.js (filmAlgebreP du lot 6).
   Baptiste, agriculteur : son blé, ses vaches dans les prés, sa grange ; les champs en hectares, la grange en mètres carrés.
   Pourquoi 100 : 1 m² = 10 rangées de 10 dm² ; le tableau des aires (deux colonnes par unité) ; 1 ha = 100 m × 100 m = 10 000 m².
   Q1 → B (3,5 × 100 = 350 dm²) ; piège : longueurs × 10, aires × 100 (10 × 10) ;
   Q2 → C (3 × 10 000 = 30 000 m²) ; défi : 2,4 ha = 24 000 m², 24 000 ÷ 4 000 = 6 vaches.
   ⛔ Longueurs JUSTES (alVerifier) : 400 px/m (le mètre carré, 40 px le dm), 250 px/m (piège), 3 px/m (l'hectare et le terrain de foot),
   1,25 px/m (le champ de 3 ha), 2 px/m (le pré de 2,4 ha, 6 parcelles de 4 000 m²).
   Pendant une question, x < 512. Dessins propres à ce film : préfixe smC12.
   ============================================================ */
/* Baptiste, agriculteur : chemise rouge, salopette en jean, chapeau de paille, une fourche (dents vers le bas, loin du visage) */
function smC12Baptiste(c,x,yBas,s,T,bras='bas'){ alPerso(c,x,yBas,s,{peau:'#f1c27d',cheveux:'#6b4a2b',coiffure:'court',haut:'#c92a2a',bas:'#364fc7',tablier:'#364fc7',chaussures:'#5c3d1e',bras,T,
  tete:c=>{ c.fillStyle='#f4d58d'; c.strokeStyle='#a07c1a'; c.lineWidth=3; c.beginPath(); c.roundRect(-32,-352,64,40,14); c.fill(); c.stroke();
    c.fillStyle='#c92a2a'; c.fillRect(-32,-324,64,8);
    c.fillStyle='#f4d58d'; c.beginPath(); c.ellipse(0,-314,64,11,0,0,7); c.fill(); c.stroke(); },
  outil:(c,x,y)=>{ c.strokeStyle='#8a5a2b'; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(x,y-38); c.lineTo(x,y+70); c.stroke();
    c.strokeStyle='#adb5bd'; c.lineWidth=5; c.beginPath(); c.moveTo(x-16,y+70); c.lineTo(x+16,y+70); for(const dx of [-16,0,16]){ c.moveTo(x+dx,y+70); c.lineTo(x+dx,y+104); } c.stroke(); }}); }
/* Une vache debout (tête du côté gauche si dir = 1), pattes sur yBas ; la queue se balance doucement */
function smC12Vache(c,x,yBas,s,T=0,dir=1){ c.save(); c.translate(x,yBas); c.scale(dir*s,s); c.lineJoin='round'; c.lineCap='round'; c.strokeStyle='#343a40'; c.lineWidth=5;
  c.save(); c.translate(206,-262); c.rotate(.12*Math.sin(T*2)); c.lineWidth=11; c.strokeStyle='#e9ecef'; c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(44,40,34,140); c.stroke(); c.fillStyle='#343a40'; c.beginPath(); c.ellipse(34,152,11,24,0,0,7); c.fill(); c.restore();
  c.fillStyle='#dee2e6'; for(const px of [-110,170]){ c.beginPath(); c.roundRect(px-17,-130,34,124,8); c.fill(); c.stroke(); }
  c.fillStyle='#f783ac'; c.beginPath(); c.ellipse(98,-112,50,32,0,0,7); c.fill(); c.stroke(); for(const px of [76,98,120]){ c.beginPath(); c.roundRect(px-6,-92,12,26,6); c.fill(); c.stroke(); }
  c.fillStyle='#fff'; c.beginPath(); c.roundRect(-205,-290,420,178,70); c.fill(); c.stroke();
  c.save(); c.clip(); c.fillStyle='#343a40'; for(const [a,b,r1,r2,g] of [[-90,-262,62,42,.3],[60,-240,70,50,-.3],[170,-150,52,40,.4],[-30,-130,44,26,0]]){ c.beginPath(); c.ellipse(a,b,r1,r2,g,0,7); c.fill(); } c.restore();
  c.beginPath(); c.roundRect(-205,-290,420,178,70); c.stroke();
  c.fillStyle='#fff'; for(const px of [-150,196]){ c.beginPath(); c.roundRect(px-17,-140,34,134,8); c.fill(); c.stroke(); } c.fillStyle='#343a40'; for(const px of [-150,-110,170,196]){ c.beginPath(); c.roundRect(px-18,-18,36,18,5); c.fill(); }
  c.save(); c.translate(-236,-278+4*Math.sin(T*1.6));
  c.fillStyle='#343a40'; c.beginPath(); c.ellipse(46,-38,30,14,.3,0,7); c.fill(); c.beginPath(); c.ellipse(-48,-38,30,14,-.3,0,7); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.roundRect(-42,-62,84,124,36); c.fill(); c.stroke(); c.fillStyle='#343a40'; c.beginPath(); c.ellipse(20,-24,20,26,.2,0,7); c.fill();
  c.fillStyle='#ffc9c9'; c.beginPath(); c.ellipse(0,48,46,28,0,0,7); c.fill(); c.stroke(); c.fillStyle='#868e96'; c.beginPath(); c.arc(-16,46,5,0,7); c.arc(16,46,5,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-18,-14,7,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(20,-14,8,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(20,-14,5,0,7); c.fill(); c.restore();
  c.restore(); }
/* Un champ de blé vu de dessus : coin (x, y), w × h ; des rangs d'épis dorés */
function smC12Ble(c,x,y,w,h){ c.save(); c.beginPath(); c.rect(x,y,w,h); c.clip(); c.fillStyle='#b08a1e'; c.fillRect(x,y,w,h);
  const pas=22; for(let j=0;j*pas<h+pas;j++) for(let i=0;i*16<w+16;i++){ const ex=x+8+i*16+(j%2)*8, ey=y+10+j*pas;
    c.strokeStyle='#8a6d12'; c.lineWidth=2; c.beginPath(); c.moveTo(ex,ey+9); c.lineTo(ex,ey+16); c.stroke();
    c.fillStyle='#ffd43b'; c.beginPath(); c.ellipse(ex,ey+2,4.5,8,0,0,7); c.fill(); }
  c.restore(); c.strokeStyle='#ffe066'; c.lineWidth=4; c.strokeRect(x,y,w,h); }
/* Un pré vu de face : herbe verte, touffes ; coin (x, y), w × h */
function smC12Pre(c,x,y,w,h){ c.save(); c.fillStyle='#51cf66'; c.fillRect(x,y,w,h); c.beginPath(); c.rect(x,y,w,h); c.clip(); c.strokeStyle='#2b8a3e'; c.lineWidth=3; c.lineCap='round';
  for(let j=0;j<Math.ceil(h/34);j++) for(let i=0;i<Math.ceil(w/46);i++){ const tx=x+20+i*46+(j%2)*23, ty=y+24+j*34; c.beginPath(); c.moveTo(tx-6,ty-8); c.lineTo(tx,ty+2); c.lineTo(tx+6,ty-8); c.moveTo(tx,ty+2); c.lineTo(tx,ty-11); c.stroke(); }
  c.restore(); c.strokeStyle='#2b8a3e'; c.lineWidth=4; c.strokeRect(x,y,w,h); }
/* La grange : murs rouges, toit, porte à croix blanche ; (x, yBas) = le bas gauche, w × h ; porte (0 → 1) = la porte surlignée */
function smC12Grange(c,x,yBas,w,h,porte=0){ const hm=h*.62, yt=yBas-hm; c.save(); c.lineJoin='round';
  c.fillStyle='#862e2e'; c.strokeStyle='#5c1a1a'; c.lineWidth=4; c.beginPath(); c.moveTo(x-14,yt+4); c.lineTo(x+w/2,yBas-h); c.lineTo(x+w+14,yt+4); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#c92a2a'; c.beginPath(); c.rect(x,yt,w,hm); c.fill(); c.stroke();
  c.strokeStyle='rgba(0,0,0,.18)'; c.lineWidth=2; for(let k=1;k<8;k++){ c.beginPath(); c.moveTo(x+w*k/8,yt+4); c.lineTo(x+w*k/8,yBas); c.stroke(); }
  c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(x+w/2-20,yBas-h*.82,40,32,4); c.fill();
  const pw=w*.36, ph=hm*.68, px=x+(w-pw)/2, py=yBas-ph;
  c.fillStyle='#a51111'; c.strokeStyle='#f8f9fa'; c.lineWidth=6; c.beginPath(); c.rect(px,py,pw,ph); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(px,py); c.lineTo(px+pw,yBas); c.moveTo(px+pw,py); c.lineTo(px,yBas); c.stroke();
  if(porte>0){ c.globalAlpha=porte; c.strokeStyle='#ffd43b'; c.lineWidth=7; c.strokeRect(px-9,py-9,pw+18,ph+9); }
  c.restore(); }
/* Un terrain de foot vu de dessus : coin (x, y), w × h ; moitie = seulement la moitié gauche (la ligne médiane à droite) */
function smC12Foot(c,x,y,w,h,moitie=false){ c.save(); c.fillStyle='#2f9e44'; c.fillRect(x,y,w,h);
  c.fillStyle='rgba(255,255,255,.07)'; const nb=moitie?3:6; for(let k=0;k<nb;k+=2) c.fillRect(x+w*k/nb,y,w/nb,h);
  c.strokeStyle='#f8f9fa'; c.lineWidth=3; c.strokeRect(x+2,y+2,w-4,h-4);
  const L=moitie?2*w:w, sb=L*.157, hb=h*.59, cr=h*.134;
  c.strokeRect(x+2,y+h/2-hb/2,sb,hb);
  if(moitie){ c.beginPath(); c.arc(x+w-2,y+h/2,cr,Math.PI/2,Math.PI*1.5); c.stroke(); }
  else { c.strokeRect(x+w-2-sb,y+h/2-hb/2,sb,hb); c.beginPath(); c.moveTo(x+w/2,y+2); c.lineTo(x+w/2,y+h-2); c.stroke(); c.beginPath(); c.arc(x+w/2,y+h/2,cr,0,7); c.stroke(); }
  c.restore(); }
/* Un carré quadrillé n × n (coin (x, y), côté a) : tracé des lignes de 0 à u ; rangee = une rangée surlignée (indice) */
function smC12Quadrille(c,x,y,a,n,u=1,coul='rgba(248,249,250,.7)',lw=2){ if(u<=0) return; c.save(); c.strokeStyle=coul; c.lineWidth=lw;
  for(let k=1;k<n;k++){ const l=a*Math.min(1,u*1.2); c.beginPath(); c.moveTo(x,y+a*k/n); c.lineTo(x+l,y+a*k/n); c.moveTo(x+a*k/n,y); c.lineTo(x+a*k/n,y+l); c.stroke(); } c.restore(); }

FILMS['aire-convertir']=function(outils){
  const DUR={'00-garde':9.665,'01-situation':12.355,'02-pourquoi-100':14.64,'03-tableau':13.01,'04-hectare':10.905,'05-question':21.465,'05b-reponse':15.28,
    '06-piege':13.87,'07-question':17.34,'07b-reponse':8.575,'08-defi':15.695,'08b-correction':13.54,'09-finale':14.06,'10-abonne':6.1};
  const V=rsVoix(); let S0=null; const K=(cl,i)=>V.K(S0.A)(cl,i);
  const zz=alZ, ap=alAp, JA=AL_TOTAL, OK=AL_OK, RO=AL_FAUX, BL=AL_BAR_T, N=' ', SF='rgba(0,0,0,0)';
  const ph=(txt,...ts)=>[ts[0],ts[ts.length-1],txt,ts];
  const kM=350, kP=250, kH=3, kC=1.4, kD=2, kE=2.5;
  alVerifier(kM,[[350,1,'1 m'],[35,.1,'1 dm']],'baptiste mètre carré');
  alVerifier(kP,[[250,1,'piège 1 m'],[25,.1,'piège 1 dm']],'baptiste piège');
  alVerifier(kH,[[300,100,'hectare 100 m'],[315,105,'foot 105 m'],[204,68,'foot 68 m'],[157.5,52.5,'demi-terrain 52,5 m']],'baptiste hectare');
  alVerifier(kC,[[420,300,'champ 300 m'],[140,100,'champ 100 m']],'baptiste champ 3 ha');
  alVerifier(kD,[[400,200,'pré 200 m'],[240,120,'pré 120 m'],[400/3,200/3,'parcelle 66,7 m'],[120,60,'parcelle 60 m']],'baptiste pré (défi)');
  alVerifier(kD,[[200*kD/3,200/3,'petit pré 66,7 m'],[120,60,'petit pré 60 m']],'baptiste vache du défi');
  alVerifier(kE,[[500,200,'pré 200 m'],[300,120,'pré 120 m'],[500/3,200/3,'parcelle 66,7 m'],[150,60,'parcelle 60 m']],'baptiste pré (correction)');
  if(Math.round(200*120)!==24000||Math.round(200/3*60)!==4000) throw new Error('pré : mauvaise aire');
  const UNITES=['km²','hm²','dam²','m²','dm²','cm²','mm²'];
  const sol=(c,x0,x1,y)=>{ c.fillStyle='#8a5a2b'; c.fillRect(x0,y,x1-x0,12); };
  const fondu=(c,a,f)=>{ if(a<=0) return; c.save(); c.globalAlpha=a; f(); c.restore(); };

  { const css=document.createElement('style'); css.textContent='body #carte .q{font-size:38px!important;}'; document.head.append(css); }
  const film=filmAlgebreP(outils,{ DUR, titre:'Convertir des aires', ceinture:3,
    mini:'3 hectares\u00a0:<br>combien de m²\u00a0?', tMini:S=>S.e3+7.2,
    questions:[
      { choix:['35'+N+'dm²','350'+N+'dm²','3'+N+'500'+N+'dm²'], bonne:1, lettres:[1,1,1],
        phrase:S=>{ S0=S; const q=i=>K('05-question',i); return [ph('La porte de la grange',q(1),q(2),q(3),q(4),q(5)),ph('a une aire de 3,5 m².',q(6),q(7),q(8),q(9),q(10),q(11)),ph('Combien de dm² ?',q(13),q(14),q(15),q(16))]; },
        reponse:S=>{ S0=S; const r=i=>K('05b-reponse',i); return [ph('Aires : × 100 ;',r(4),r(4),r(6),r(8),r(8)),ph('3,5 × 100 = 350 dm².',r(9),r(10),r(11),r(12),r(12),r(13))]; } },
      { choix:['300'+N+'m²','3'+N+'000'+N+'m²','30'+N+'000'+N+'m²'], bonne:2, lettres:[1,1,1],
        phrase:S=>{ S0=S; const q=i=>K('07-question',i); return [ph('Le champ de blé',q(1),q(2),q(3),q(4)),ph('mesure 3 ha.',q(5),q(6),q(7)),ph('Combien de m² ?',q(8),q(9),q(10),q(11))]; },
        reponse:S=>{ S0=S; const r=i=>K('07b-reponse',i); return [ph('1 ha = 10'+N+'000 m² ;',r(2),r(3),r(4),r(5),r(8),r(8)),ph('3 × 10'+N+'000 = 30'+N+'000 m².',r(9),r(10),r(11),r(13),r(13),r(16))]; } } ],
    dessiner(c,T,S){ S0=S;
      outils.legende.style.transform=(T<S.sit||T>=S.ap)?'translateX(150px)':''; outils.$('titre').style.transform=T<S.sit?'translateY(-12px)':'';
      if(T>=S.ap){ /* ce que tu as appris */
        const kf=i=>K('09-finale',i);
        alProg(c,[[kf(7),'aires'],[kf(11),'aires : × 100'],[kf(17),'aires : × 100 à chaque unité']],T,528,190,52,JA);
        alProg(c,[[kf(18),'1 m²'],[kf(22),'1 m² = 100 dm²']],T,528,290,54,AL_BLANC);
        alProg(c,[[kf(25),'1 ha'],[kf(28),'1 ha = 10'+N+'000 m²']],T,528,390,54,OK);
        fondu(c,ap(T,kf(22),.5),()=>{ c.fillStyle='rgba(165,216,255,.25)'; c.fillRect(200,460,200,200); c.strokeStyle='#f8f9fa'; c.lineWidth=4; c.strokeRect(200,460,200,200); smC12Quadrille(c,200,460,200,10,1,'rgba(248,249,250,.6)',2); });
        fondu(c,ap(T,kf(27),.5),()=>{ smC12Pre(c,660,610,360,60); smC12Vache(c,840,648,.36,T,1); });
        return; }
      if(T>=S.co){ /* correction : 2,4 ha = 24 000 m² ; 24 000 ÷ 4 000 = 6 vaches ; Meuh ! */
        alBandeauDefi(c,T,S.co,'Correction');
        const kc=i=>K('08b-correction',i), x0=40, y0=150, w=200*kE, h=120*kE;
        smC12Pre(c,x0,y0,w,h);
        if(T>=kc(14)) fondu(c,ap(T,kc(14),.5),()=>{ c.strokeStyle='#f8f9fa'; c.lineWidth=4; c.setLineDash([12,9]); c.beginPath();
          for(const k of [1,2]){ c.moveTo(x0+w*k/3,y0); c.lineTo(x0+w*k/3,y0+h); } c.moveTo(x0,y0+h/2); c.lineTo(x0+w,y0+h/2); c.stroke(); c.setLineDash([]); });
        for(let k=0;k<6;k++){ const tk=kc(18)+.15*k; /* les 6 vaches arrivent avec « 6 vaches », pas avant */ if(T<tk) continue; const i=k%3, j=Math.floor(k/3);
          fondu(c,ap(T,tk,.35),()=>smC12Vache(c,x0+w*(i+.5)/3+4,y0+h*(j+1)/2-26,.2,T+k,k%2?-1:1)); }
        if(T>=kc(20)){ fondu(c,ap(T,kc(20),.3),()=>{ c.fillStyle='#f8f9fa'; c.beginPath(); c.moveTo(130,y0+h+14); c.lineTo(112,y0+h+42); c.lineTo(156,y0+h+42); c.closePath(); c.fill(); });
          etiqCraie(c,'Meuh !',190,y0+h+76,50*zz(T,kc(20)),'#343a40','#f8f9fa'); }
        rsLigne(c,T,[{s:'2,4 ha',t:kc(1)},{s:'=',t:kc(3)},{s:'2,4',t:kc(4)},{s:'×',t:kc(5)},{s:'10'+N+'000',t:kc(6)}],815,200,44);
        rsLigne(c,T,[{s:'=',t:kc(8)},{s:'24'+N+'000 m²',t:kc(8),coul:JA}],815,280,48);
        rsLigne(c,T,[{s:'24'+N+'000',t:kc(12)},{s:'÷',t:kc(14)},{s:'4'+N+'000',t:kc(16)},{s:'=',t:kc(18)},{s:'6',t:kc(18),coul:OK}],815,390,46);
        if(T>=kc(18)) etiqCraie(c,'6 vaches ✓',815,480,58*zz(T,kc(18)),OK);
        return; }
      if(T>=S.de){ /* le défi : le pré de 2,4 ha ; une vache a besoin de 4 000 m² ; combien de vaches ? */
        alBandeauDefi(c,T,S.de);
        const kd=i=>K('08-defi',i), x0=260, y0=150, w=200*kD, h=120*kD;
        sol(c,-40,210,520); smC12Baptiste(c,110,520,.8,T,T>=kd(4)&&T<kd(16)?'montre':'bas');
        fondu(c,ap(T,kd(5),.5),()=>smC12Pre(c,x0,y0,w,h));
        if(T>=kd(9)) etiqCraie(c,'pré : 2,4 ha',x0+w/2,440,46*zz(T,kd(9)),JA);
        fondu(c,ap(T,kd(12),.5),()=>{ smC12Pre(c,839,220,200*kD/3,60*kD); smC12Vache(c,908,326,.2,T,1); /* 25/12 (relecture C) : le petit pré = UNE parcelle de 4 000 m² (66,7 m × 60 m) à la même échelle que le pré */ });
        if(T>=kd(16)) etiqCraie(c,'1 vache : 4'+N+'000 m²',905,440,38*zz(T,kd(16)),AL_BLANC);
        if(T>=kd(23)) etiqCraie(c,'combien de vaches ?',528,530,46*zz(T,kd(23)),AL_BLANC);
        return; }
      if(T>=S.q2){ /* question 2 : le champ de blé de 3 ha ; réponse : 3 carrés de 1 ha = 3 × 10 000 m² */
        const kq=i=>K('07-question',i), kr=i=>K('07b-reponse',i), a=100*kC, x0=46, y0=160;
        fondu(c,ap(T,kq(2),.5),()=>smC12Ble(c,x0,y0,3*a,a));
        const enRep=T>=S.r2;
        if(!enRep){ smC12Baptiste(c,-30,700,.62,T,'bas');
          if(T>=kq(6)) etiqCraie(c,'champ de blé : 3 ha',256,360,40*zz(T,kq(6)),JA);
          if(T>=kq(10)) etiqCraie(c,'combien de m² ?',256,440,42*zz(T,kq(10)),AL_BLANC);
          return; }
        fondu(c,ap(T,kr(2),.4),()=>{ c.strokeStyle='#f8f9fa'; c.lineWidth=4; c.setLineDash([10,8]); c.beginPath(); for(const k of [1,2]){ c.moveTo(x0+k*a,y0); c.lineTo(x0+k*a,y0+a); } c.stroke(); c.setLineDash([]); });
        if(T>=kr(2)) for(let k=0;k<3;k++) etiqCraie(c,'1 ha',x0+(k+.5)*a,130,32,JA,SF);
        for(let k=0;k<3;k++){ const tk=kr(9)+(kr(11)-kr(9))*k/2; if(T>=tk) fondu(c,ap(T,tk,.3),()=>{ c.strokeStyle=OK; c.lineWidth=6; c.strokeRect(x0+k*a+6,y0+6,a-12,a-12); }); }
        rsLigne(c,T,[{s:'1 ha',t:kr(2)},{s:'=',t:kr(4)},{s:'10'+N+'000 m²',t:kr(5),coul:JA}],256,360,44);
        rsLigne(c,T,[{s:'3',t:kr(9)},{s:'×',t:kr(10)},{s:'10'+N+'000',t:kr(11)},{s:'=',t:kr(13)},{s:'30'+N+'000 m²',t:kr(13),coul:OK}],256,440,40);
        return; }
      if(T>=S.pi){ /* le piège : longueurs × 10, aires × 100 ; une aire = longueur × longueur */
        alBandeauPiege(c,T,S.pi);
        const kp=i=>K('06-piege',i), xb=115, yb=280, xs=665, ys=200, a=kP;
        if(T>=kp(5)){ etiqCraie(c,'longueurs',240,150,44*zz(T,kp(5)),BL,SF);
          fondu(c,ap(T,kp(5),.5),()=>{ c.strokeStyle=BL; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(xb,yb); c.lineTo(xb+a,yb); c.stroke();
            c.lineWidth=3; for(let k=0;k<=10;k++){ const hh=k%10?14:24; c.beginPath(); c.moveTo(xb+k*a/10,yb-hh); c.lineTo(xb+k*a/10,yb+hh); c.stroke(); } }); }
        if(T>=kp(9)){ rsLigne(c,T,[{s:'1 m',t:kp(9)},{s:'=',t:kp(9)},{s:'10 dm',t:kp(9)}],240,360,40); etiqCraie(c,'× 10',455,280,60*zz(T,kp(9)),BL); }
        if(T>=kp(15)){ etiqCraie(c,'aires',790,150,44*zz(T,kp(15)),JA,SF);
          fondu(c,ap(T,kp(15),.5),()=>{ c.fillStyle='rgba(255,212,59,.15)'; c.fillRect(xs,ys,a,a); c.strokeStyle=JA; c.lineWidth=5; c.strokeRect(xs,ys,a,a); });
          smC12Quadrille(c,xs,ys,a,10,ap(T,kp(15),.9),'rgba(255,212,59,.7)',2); }
        if(T>=kp(17)) etiqCraie(c,'× 100',1030,325,56*zz(T,kp(17)),JA);
        rsLigne(c,T,[{s:'aire',t:kp(20)},{s:'=',t:kp(21)},{s:'longueur',t:kp(23)},{s:'×',t:kp(24)},{s:'longueur',t:kp(26)}],528,560,44);
        rsLigne(c,T,[{s:'10',t:kp(27)},{s:'×',t:kp(28)},{s:'10',t:kp(29)},{s:'=',t:kp(29)+.4},{s:'100',t:kp(29)+.4,coul:JA}],528,645,48);
        return; }
      if(T>=S.q1){ /* question 1 : la porte de la grange, 3,5 m² ; réponse : × 100 */
        const kq=i=>K('05-question',i), kr=i=>K('05b-reponse',i), gx=100, gy=400, gw=310, gh=280;
        sol(c,50,460,gy); smC12Grange(c,gx,gy,gw,gh,T>=kq(2)?ap(T,kq(2),.4):0);
        const enRep=T>=S.r1;
        if(!enRep){ smC12Baptiste(c,-30,700,.62,T,'bas');
          if(T>=kq(10)) etiqCraie(c,'porte : 3,5 m²',256,470,42*zz(T,kq(10)),JA);
          if(T>=kq(15)) etiqCraie(c,'combien de dm² ?',256,560,42*zz(T,kq(15)),AL_BLANC);
          return; }
        rsLigne(c,T,[{s:'aires :',t:kr(4)},{s:'× 100',t:kr(8),coul:JA}],256,455,42);
        rsLigne(c,T,[{s:'3,5',t:kr(9)},{s:'×',t:kr(10)},{s:'100',t:kr(11)},{s:'=',t:kr(12)},{s:'350 dm²',t:kr(12),coul:OK}],256,530,40);
        rsLigne(c,T,[{s:'A :',t:kr(15),coul:RO},{s:'× 10',t:kr(18),coul:RO},{s:'(longueurs) ✗',t:kr(22),coul:RO}],256,600,36);
        rsLigne(c,T,[{s:'C :',t:kr(23),coul:RO},{s:'× 1'+N+'000 ✗',t:kr(26),coul:RO}],256,665,36);
        return; }
      if(T>=S.e3){ /* l'hectare : un carré de 100 m de côté = 10 000 m² ; à peu près un terrain de foot et demi */
        const kh=i=>K('04-hectare',i), a=100*kH, x0=160, y0=280, fx=560, fy=300, fw=105*kH, fh=68*kH;
        fondu(c,ap(T,kh(1),.5),()=>{ c.fillStyle='rgba(140,233,154,.18)'; c.fillRect(x0,y0,a,a); c.strokeStyle=OK; c.lineWidth=5; c.strokeRect(x0,y0,a,a); });
        if(T>=kh(1)) etiqCraie(c,'1 ha',x0+a/2,y0+a/2,70*zz(T,kh(1)),OK,SF);
        if(T>=kh(6)){ etiqCraie(c,'100 m',x0+a/2,y0-40,42*zz(T,kh(6)),JA,SF); etiqCraie(c,'100 m',x0-80,y0+a/2,38*zz(T,kh(6)),JA,SF); }
        rsLigne(c,T,[{s:'100',t:kh(10)},{s:'×',t:kh(11)},{s:'100',t:kh(12)},{s:'=',t:kh(13)},{s:'10'+N+'000 m²',t:kh(13),coul:JA}],700,110,48);
        if(T>=kh(16)) etiqCraie(c,'1 ha = 10'+N+'000 m²',700,195,50*zz(T,kh(16)),OK);
        fondu(c,ap(T,kh(21),.5),()=>smC12Foot(c,fx,fy,fw,fh));
        fondu(c,ap(T,kh(25),.5),()=>smC12Foot(c,fx+fw+20,fy,fw/2,fh,true));
        if(T>=kh(21)) etiqCraie(c,'≈ 1 terrain de foot et demi',800,555,34*zz(T,kh(21)),AL_BLANC);
        return; }
      if(T>=S.e2){ /* le tableau des aires : deux colonnes par unité ; on décale de deux chiffres ; 1 m² = 100 dm² = 10 000 cm² */
        const kt=i=>K('03-tableau',i), cw=72, x0=24, yh=140, hh=80, hd=90, a0=ap(T,kt(2),.6);
        const vu=[kt(18),kt(22),kt(26)], allume=i=>(i===3&&T>=vu[0])||(i===4&&T>=vu[1])||(i===5&&T>=vu[2]);
        fondu(c,a0,()=>{ for(let i=0;i<7;i++){ const x=x0+i*2*cw, al=allume(i);
            c.fillStyle=al?'rgba(255,212,59,.18)':'rgba(255,255,255,.06)'; c.strokeStyle=al?JA:AL_BLANC; c.lineWidth=al?6:4;
            c.beginPath(); c.roundRect(x+4,yh,2*cw-8,hh+hd,10); c.fill(); c.stroke();
            c.beginPath(); c.moveTo(x+4,yh+hh); c.lineTo(x+2*cw-4,yh+hh); c.stroke();
            ecrire(c,UNITES[i],x+cw,yh+hh/2+2,UNITES[i].length>3?36:42,al?JA:AL_BLANC); } });
        if(T>=kt(9)) fondu(c,ap(T,kt(9),.5),()=>{ c.strokeStyle=JA; c.lineWidth=3; c.setLineDash([8,7]); c.beginPath(); for(let i=0;i<7;i++){ const x=x0+i*2*cw+cw; c.moveTo(x,yh+hh+8); c.lineTo(x,yh+hh+hd-8); } c.stroke(); c.setLineDash([]); });
        const chiffre=(col,s,t)=>{ if(T>=t) ecrire(c,s,x0+(col+.5)*cw,yh+hh+hd/2+2,58*Math.min(1.12,zz(T,t)),AL_BLANC); };
        chiffre(7,'1',kt(18)); chiffre(8,'0',kt(22)); chiffre(9,'0',kt(22)+.12); chiffre(10,'0',kt(26)); chiffre(11,'0',kt(26)+.12);
        const arc=(i0,t,coul)=>{ if(T<t) return; const xa=x0+(i0+.5)*cw, xb=xa+2*cw, u=ap(T,t,.5), y=yh+hh+hd+16;
          c.save(); c.strokeStyle=coul; c.lineWidth=5; c.lineCap='round'; c.beginPath(); for(let k=0;k<=20*u;k++){ const v=k/20, px=xa+(xb-xa)*v, py=y+Math.sin(v*Math.PI)*40; k?c.lineTo(px,py):c.moveTo(px,py); } c.stroke();
          if(u>=1){ c.fillStyle=coul; c.beginPath(); c.moveTo(xb,y-4); c.lineTo(xb-14,y+16); c.lineTo(xb+8,y+18); c.closePath(); c.fill(); } c.restore(); };
        arc(7,kt(14),OK); arc(9,kt(26),OK);
        if(T>=kt(16)) etiqCraie(c,'2 chiffres',x0+8.5*cw,yh+hh+hd+96,36*zz(T,kt(16)),OK,SF);
        rsLigne(c,T,[{s:'1 m²',t:kt(18)},{s:'=',t:kt(21)},{s:'100 dm²',t:kt(22),coul:JA}],528,500,52);
        rsLigne(c,T,[{s:'1 m²',t:kt(26)},{s:'=',t:kt(26)},{s:'10'+N+'000 cm²',t:kt(26),coul:JA}],528,600,52);
        return; }
      if(T>=S.e1){ /* pourquoi 100 : 1 m² = 10 rangées de 10 petits carrés de 1 dm² */
        const kq=i=>K('02-pourquoi-100',i), a=kM, x0=200, y0=150, u=a/10;
        fondu(c,ap(T,kq(1),.5),()=>{ c.fillStyle='rgba(165,216,255,.16)'; c.fillRect(x0,y0,a,a); c.strokeStyle='#f8f9fa'; c.lineWidth=5; c.strokeRect(x0,y0,a,a); });
        if(T>=kq(1)&&T<kq(15)+.6){ c.save(); c.globalAlpha=T<kq(15)?1:1-ap(T,kq(15),.6); etiqCraie(c,'1 m²',x0+a/2,y0+a/2,84*zz(T,kq(1)),'#a5d8ff',SF); c.restore(); }
        if(T>=kq(7)){ etiqCraie(c,'1 m',x0+a/2,y0-38,44*zz(T,kq(7)),JA,SF); etiqCraie(c,'1 m',x0-75,y0+a/2,44*zz(T,kq(7)),JA,SF); }
        if(T>=kq(16)) for(let j=0;j<10;j++){ const tj=kq(16)+.08*j; if(T>=tj) fondu(c,ap(T,tj,.25)*(j%2?.22:.12),()=>{ c.fillStyle='#a5d8ff'; c.fillRect(x0,y0+j*u,a,u); }); }
        if(T>=kq(19)) fondu(c,ap(T,kq(19),.4),()=>{ c.fillStyle='rgba(255,212,59,.45)'; c.fillRect(x0,y0,a,u); c.strokeStyle=JA; c.lineWidth=4; c.strokeRect(x0+2,y0+2,a-4,u-4); });
        smC12Quadrille(c,x0,y0,a,10,ap(T,kq(15),.9));
        if(T>=kq(15)) etiqCraie(c,'1 dm',x0+u/2+8,y0+a+40,34*zz(T,kq(15)),BL,SF);
        if(T>=kq(16)) etiqCraie(c,'10 rangées',850,230,46*zz(T,kq(16)),AL_BLANC);
        if(T>=kq(19)) etiqCraie(c,'de 10 petits carrés',850,300,42*Math.min(1.12,zz(T,kq(19))),JA);
        rsLigne(c,T,[{s:'10',t:kq(22)},{s:'×',t:kq(23)},{s:'10',t:kq(24)},{s:'=',t:kq(25)},{s:'100',t:kq(25),coul:JA}],850,400,56);
        rsLigne(c,T,[{s:'1 m²',t:kq(27)},{s:'=',t:kq(30)},{s:'100 dm²',t:kq(31),coul:OK}],850,510,54);
        return; }
      if(T>=S.sit-.35){ /* Baptiste, agriculteur : le blé, les vaches dans les prés, la grange ; champs en ha, grange en m² */
        const ks=i=>K('01-situation',i);
        smC12Baptiste(c,100,690,1.2,T,T>=ks(3)&&T<ks(28)?'montre':'bas');
        if(T>=ks(6)) etiqCraie(c,'agriculteur',560,60,50*zz(T,ks(6)),JA);
        fondu(c,ap(T,ks(10),.5),()=>smC12Ble(c,330,130,330,200));
        fondu(c,ap(T,ks(13),.5),()=>{ smC12Pre(c,700,130,430,200); smC12Vache(c,830,312,.3,T,1); smC12Vache(c,1025,252,.3,T+1.3,-1); });
        if(T>=ks(24)) etiqCraie(c,'champs : en ha',495,385,42*zz(T,ks(22)),JA);
        fondu(c,ap(T,ks(28),.5),()=>{ sol(c,780,1080,690); smC12Grange(c,800,690,260,260); });
        if(T>=ks(30)) etiqCraie(c,'grange : en m²',560,600,42*zz(T,ks(30)),JA);
        return; }
    } });
  /* 23/12 (défaut de socle réglé EN LOCAL, comme les films A et B) : dans la fin, la main gauche redescend près du corps, à la hanche */
  { const j0=film.jouer, tF=film.cuts[film.cuts.length-1];
    film.jouer=function(P,T,cam){ const r=j0.apply(this,arguments); if(T>=tF&&!window.MINI){ P.mg.set(-.55,1.86,.36); P.cg.set(-.7,1.6,.12); } return r; }; }
  V.rendre();
  return film;
};
