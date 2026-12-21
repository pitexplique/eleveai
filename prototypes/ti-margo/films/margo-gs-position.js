/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 39 : « Les animaux de la savane » (notion « Se repérer dans l'espace », micro gs_espace_position), 21/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-gs-formes-reperes.md. Voix : manim/voix/margo-gs-position-short.json.
   Tout le film en PLEIN ÉCRAN : la savane au soleil couchant, un point d'eau. Cinq animaux de face, dans l'ordre : autruche, zèbre, LION, rhinocéros, hippopotame ;
   le lion est au centre exact du rang (x = 540), les autres à intervalles égaux de chaque côté.
   Question : « Qui est au milieu ? » A le lion, B le zèbre, C l'hippopotame → A. À la fin, le lion baisse la tête et boit : son museau touche l'eau.
   Ceinture blanche. Compte à rebours 10 s. Rien à lire, aucun chiffre.
   ============================================================ */
FILMS['position']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':8.51,'01-question':16.415,'01b-reponse':18.085,'02-fin':3.14};
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-question':10.4,'01b-reponse':2.4});
  const {clips,FIN,m,question}=K, [acc,q,r,f]=K.t;
  const m0=m('00-accroche'), tTres=m0('très'), tAlors=m0('Alors'), tBoi=m0('boire');
  const mq=m('01-question'), noms=['lion','zèbre',"l'hippopotame"].map(w=>mq(w));
  const mr=m('01b-reponse'), tDe1=mr('deux'), tLau=mr("l'autre"), tDe2=mr('deux',2), tMil=mr('milieu'), tLio=mr('lion'), tZeb=mr('zèbre'), tAut=mr("l'autruche"), tLi2=mr('lion',2), tHip=mr("l'hippopotame"), tSan=mr('santé');
  const tCam=tSan-.45, finTitre=tAlors-.3, passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u;

  /* ---------- les outils de dessin (suffixe SA) ---------- */
  const forme=(c,k,s,w,fn)=>{ c.beginPath(); fn(c); if(k){ c.fillStyle=k; c.fill(); } if(s){ c.strokeStyle=s; c.lineWidth=w; c.stroke(); } };
  const ell=(x,y,rx,ry=rx,a=0)=>c=>c.ellipse(x,y,rx,ry,a,0,2*PI), boite=(x,y,w,h,rr=8)=>c=>c.roundRect(x,y,w,h,rr);
  const RS=1.7;
  function spriteSA(dessin,[x0,y0,w,h]){ const M=26, im=document.createElement('canvas'); im.width=Math.ceil((w+2*M)*RS); im.height=Math.ceil((h+2*M)*RS); const d=im.getContext('2d'); d.setTransform(RS,0,0,RS,(M-x0)*RS,(M-y0)*RS); d.lineJoin='round'; d.lineCap='round'; dessin(d);
    const b=document.createElement('canvas'); b.width=im.width; b.height=im.height; const e=b.getContext('2d'); for(let k=0;k<28;k++) e.drawImage(im,Math.cos(k*PI/14)*11*RS,Math.sin(k*PI/14)*11*RS); e.globalCompositeOperation='source-in'; e.fillStyle='#ffe34d'; e.fillRect(0,0,b.width,b.height);
    return {im,or:b,cadre:[x0-M,y0-M,im.width/RS,im.height/RS],boite:[x0,y0,w,h]}; }
  const halo=(c,S,l)=>{ if(l<=.01) return; c.save(); c.globalAlpha*=Math.min(1,l); c.shadowColor='#ffffff'; c.shadowBlur=30; c.drawImage(S.or,...S.cadre); c.restore(); };
  const image=(c,S)=>c.drawImage(S.im,...S.cadre);

  /* ---------- les animaux, vus de face, les pieds en (0, 0) ---------- */
  const oeil=(c,x,y,rr)=>{ forme(c,'#fff','#2b1d14',3.5,ell(x,y,rr,rr*1.1)); forme(c,'#212529',null,0,ell(x,y+1,rr*.62)); forme(c,'#fff',null,0,ell(x+rr*.24,y-rr*.3,rr*.24)); };
  const AUTRUCHE=spriteSA(c=>{ const R='#f2a99a', B='#8a4536'; for(const g of [-1,1]){ for(const [k,w] of [[B,25],[R,15]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(g*30,-170); c.lineTo(g*36,-94); c.lineTo(g*32,-14); c.stroke(); } forme(c,R,B,5,ell(g*36,-94,13,12)); for(const a of [-13,11]) forme(c,R,B,5,ell(g*32+a,-9,12,8,a*.02)); }
    /* les plumes : blanches dessous et aux ailes, noires dessus */ for(const [x,y] of [[-62,-168],[-32,-154],[0,-150],[32,-154],[62,-168]]) forme(c,'#ffffff','#868e96',5,ell(x,y,26,24)); for(const g of [-1,1]) forme(c,'#ffffff','#868e96',5,ell(g*76,-206,20,38,g*-.2));
    forme(c,'#2f343b','#0f1114',6,d=>{ const n=14; for(let i=0;i<=n;i++){ const a=i*2*PI/n, x=Math.cos(a)*78, y=-218+Math.sin(a)*60; if(!i) d.moveTo(x,y); else { const am=(i-.5)*2*PI/n; d.quadraticCurveTo(Math.cos(am)*96,-218+Math.sin(am)*76,x,y); } } }); c.strokeStyle='#6c757d'; c.lineWidth=5; for(const [x,y] of [[-46,-226],[-16,-206],[18,-212],[48,-228],[-30,-250],[34,-254]]){ c.beginPath(); c.arc(x,y,13,.3,PI-.3); c.stroke(); }
    /* le long cou, la petite tête */ for(const [k,w] of [[B,40],[R,29]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(0,-290); c.quadraticCurveTo(-7,-336,0,-396); c.stroke(); } forme(c,'#ffffff','#868e96',5,d=>{ for(let i=0;i<=8;i++){ const x=-32+i*8, y=-272+(i%2?14:0); i?d.lineTo(x,y):d.moveTo(x,y); } d.quadraticCurveTo(24,-298,0,-300); d.quadraticCurveTo(-24,-298,-32,-272); d.closePath(); });
    c.strokeStyle='#5c3317'; c.lineWidth=5; for(const x of [-13,-4,5,14]){ c.beginPath(); c.moveTo(x*.8,-432); c.lineTo(x*1.5,-458); c.stroke(); } forme(c,R,B,6,ell(0,-408,41,33)); forme(c,'#ffa733','#8a4b00',5,d=>{ d.moveTo(-23,-399); d.quadraticCurveTo(0,-418,23,-399); d.quadraticCurveTo(15,-370,0,-367); d.quadraticCurveTo(-15,-370,-23,-399); d.closePath(); }); c.strokeStyle='#8a4b00'; c.lineWidth=4; c.beginPath(); c.moveTo(-18,-391); c.quadraticCurveTo(0,-380,18,-391); c.stroke(); for(const g of [-1,1]) oeil(c,g*24,-418,13); },[-100,-462,200,464]);
  const ZEBRE=spriteSA(c=>{ const N='#2b2d33', B='#ffffff';
    for(const g of [-1,1]) forme(c,'#d5d9de',N,5,boite(g*52-15,-140,30,128,12)); /* les pattes de derrière */
    const patte=g=>boite(g*32-19,-160,38,152,14), poitrail=ell(0,-196,76,84); for(const g of [-1,1]){ forme(c,B,N,6,patte(g)); c.save(); c.beginPath(); patte(g)(c); c.clip(); c.strokeStyle=N; c.lineWidth=11; for(let k=0;k<4;k++){ c.beginPath(); c.moveTo(g*32-24,-128+k*26); c.quadraticCurveTo(g*32,-118+k*26,g*32+24,-128+k*26); c.stroke(); } c.restore(); forme(c,N,N,4,boite(g*32-20,-24,40,22,6)); }
    forme(c,B,N,6,poitrail); c.save(); c.beginPath(); poitrail(c); c.clip(); c.strokeStyle=N; c.lineWidth=12; for(let k=0;k<5;k++) for(const g of [-1,1]){ c.beginPath(); c.moveTo(g*84,-256+k*30); c.quadraticCurveTo(g*44,-226+k*28,g*12,-214+k*28); c.stroke(); } c.restore();
    /* les oreilles, la crinière droite, la tête longue */ for(const g of [-1,1]){ forme(c,B,N,6,ell(g*46,-392,17,34,g*.42)); forme(c,'#f7b7c3',null,0,ell(g*46,-388,8,20,g*.42)); } forme(c,N,N,5,d=>{ d.moveTo(-27,-372); d.bezierCurveTo(-34,-410,-18,-432,0,-436); d.bezierCurveTo(18,-432,34,-410,27,-372); d.closePath(); }); c.strokeStyle=B; c.lineWidth=7; for(const g of [-1,1]){ c.beginPath(); c.moveTo(g*9,-386); c.quadraticCurveTo(g*12,-408,g*6,-421); c.stroke(); }
    const tete=d=>{ d.moveTo(0,-392); d.bezierCurveTo(58,-394,66,-338,50,-304); d.quadraticCurveTo(40,-280,42,-252); d.bezierCurveTo(42,-214,-42,-214,-42,-252); d.quadraticCurveTo(-40,-280,-50,-304); d.bezierCurveTo(-66,-338,-58,-394,0,-392); d.closePath(); }; forme(c,B,N,6,tete); c.save(); c.beginPath(); tete(c); c.clip(); c.strokeStyle=N; c.lineWidth=9; for(const y of [-380,-362]){ c.beginPath(); c.moveTo(-26,y-12); c.quadraticCurveTo(0,y+14,26,y-12); c.stroke(); } for(const g of [-1,1]) for(const [y,l] of [[-306,26],[-288,24]]){ c.beginPath(); c.moveTo(g*62,y-6); c.lineTo(g*(62-l-8),y+4); c.stroke(); } forme(c,'#4d5058',null,0,ell(0,-234,60,34)); c.restore(); forme(c,null,N,6,tete);
    for(const g of [-1,1]){ forme(c,'#17181b',null,0,ell(g*16,-246,7,9)); oeil(c,g*31,-332,13.5); } c.strokeStyle='#ffffff'; c.lineWidth=4; c.beginPath(); c.arc(0,-240,18,.5,PI-.5); c.stroke(); },[-84,-440,168,440]);
  /* le lion : le corps et la tête à part (il la secoue, il la baisse pour boire) */
  const LCORPS=spriteSA(c=>{ const J='#f2b24c', B='#7a4510'; for(const [k,w] of [[B,24],[J,13]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(58,-74); c.quadraticCurveTo(104,-60,88,-122); c.stroke(); } forme(c,'#8f4a14',B,5,ell(87,-134,14,21,-.1)); for(const g of [-1,1]){ forme(c,'#dd9a36',B,6,ell(g*56,-54,32,48)); forme(c,'#dd9a36',B,5,ell(g*62,-12,26,12)); }
    forme(c,J,B,6,ell(0,-128,74,84)); forme(c,'#fbd892',null,0,ell(0,-112,40,58)); for(const g of [-1,1]){ forme(c,J,B,6,boite(g*30-21,-120,42,112,18)); forme(c,J,B,6,ell(g*30,-15,28,15)); c.strokeStyle=B; c.lineWidth=4; for(const a of [-9,9]){ c.beginPath(); c.moveTo(g*30+a,-16); c.lineTo(g*30+a,-6); c.stroke(); } } },[-98,-216,204,218]);
  const criniere=c=>{ for(const [R,n,k,b] of [[88,14,'#a5551a','#5c2c08'],[72,12,'#c96f26','#a5551a']]) forme(c,k,b,6,d=>{ for(let i=0;i<=n;i++){ const a=i*2*PI/n, x=Math.cos(a)*R, y=Math.sin(a)*R; if(!i) d.moveTo(x,y); else { const am=(i-.5)*2*PI/n; d.quadraticCurveTo(Math.cos(am)*R*1.24,Math.sin(am)*R*1.24,x,y); } } d.closePath(); }); };
  const LCRIN=spriteSA(criniere,[-112,-112,224,224]);
  const teteLion=dort=>spriteSA(c=>{ const J='#f7bd5a', B='#7a4510'; criniere(c); for(const g of [-1,1]){ forme(c,J,B,5,ell(g*48,-52,19)); forme(c,'#f7a8a0',null,0,ell(g*48,-50,9)); } forme(c,J,B,6,ell(0,0,61,60)); forme(c,'#fff0cf',null,0,ell(-16,28,22,19)); forme(c,'#fff0cf',null,0,ell(16,28,22,19)); forme(c,'#fff0cf',B,4,ell(0,45,14,11));
    forme(c,'#fff0cf',null,0,ell(-15,27,21,17)); forme(c,'#fff0cf',null,0,ell(15,27,21,17)); forme(c,'#7a2e1d','#4d1608',3,d=>{ d.moveTo(-15,8); d.quadraticCurveTo(0,1,15,8); d.quadraticCurveTo(9,23,0,24); d.quadraticCurveTo(-9,23,-15,8); d.closePath(); }); c.strokeStyle='#4d1608'; c.lineWidth=4; c.beginPath(); c.moveTo(0,24); c.lineTo(0,32); c.moveTo(-19,34); c.quadraticCurveTo(-8,45,0,32); c.quadraticCurveTo(8,45,19,34); c.stroke();
    c.lineWidth=2.6; for(const g of [-1,1]) for(const d of [-5,4,13]){ c.beginPath(); c.moveTo(g*28,24+d*.5); c.lineTo(g*58,18+d*1.4); c.stroke(); } for(const g of [-1,1]) if(dort){ c.strokeStyle='#2b1d14'; c.lineWidth=5.5; c.beginPath(); c.arc(g*25,-20,12,.25,PI-.25); c.stroke(); } else oeil(c,g*25,-14,12.5); },[-112,-112,224,224]);
  const LTETE=teteLion(false), LTETE2=teteLion(true);
  const TL=[0,-222];     /* la tête du lion, debout */
  const RHINO=spriteSA(c=>{ const G='#a9b0b8', S='#8b939c', B='#3f464e'; for(const g of [-1,1]) forme(c,S,B,6,boite(g*66-22,-116,44,106,16)); forme(c,G,B,6,ell(0,-168,95,98)); for(const g of [-1,1]){ forme(c,G,B,6,boite(g*38-29,-124,58,120,20)); for(const a of [-15,0,15]) forme(c,'#f1f3f5',B,3,d=>{ d.ellipse(g*38+a,-7,7,9,0,PI,0); d.closePath(); }); }
    for(const g of [-1,1]){ forme(c,G,B,6,ell(g*56,-298,17,31,g*.35)); forme(c,'#e7b3b3',null,0,ell(g*56,-294,8,18,g*.35)); }
    const tete=d=>{ d.moveTo(0,-292); d.bezierCurveTo(62,-294,74,-246,64,-206); d.quadraticCurveTo(60,-184,68,-154); d.bezierCurveTo(70,-104,-70,-104,-68,-154); d.quadraticCurveTo(-60,-184,-64,-206); d.bezierCurveTo(-74,-246,-62,-294,0,-292); d.closePath(); }; forme(c,'#b9c0c8',B,6,tete); c.strokeStyle='rgba(63,70,78,.45)'; c.lineWidth=4; for(const g of [-1,1]){ c.beginPath(); c.moveTo(g*52,-190); c.quadraticCurveTo(g*36,-180,g*44,-166); c.stroke(); }
    /* deux cornes, l'une derrière l'autre */ forme(c,'#efe3c8',B,5,d=>{ d.moveTo(-19,-268); d.quadraticCurveTo(-9,-300,0,-330); d.quadraticCurveTo(9,-300,19,-268); d.quadraticCurveTo(0,-258,-19,-268); d.closePath(); }); forme(c,'#fff4dc',B,6,d=>{ d.moveTo(-29,-176); d.quadraticCurveTo(-15,-228,0,-292); d.quadraticCurveTo(15,-228,29,-176); d.quadraticCurveTo(0,-160,-29,-176); d.closePath(); }); c.strokeStyle='rgba(130,110,70,.5)'; c.lineWidth=3.5; for(const y of [-190,-208]){ c.beginPath(); c.moveTo(-18,y); c.quadraticCurveTo(0,y+9,18,y); c.stroke(); }
    for(const g of [-1,1]){ forme(c,'#3f464e',null,0,ell(g*36,-148,8,11,g*.4)); oeil(c,g*47,-222,12.5); } c.strokeStyle=B; c.lineWidth=5; c.beginPath(); c.arc(0,-150,32,.6,PI-.6); c.stroke(); },[-100,-336,200,338]);
  const HIPPO=spriteSA(c=>{ const G='#b58bb0', S='#966d92', B='#4d2f4a', L='#e2b3cf'; for(const g of [-1,1]) forme(c,S,B,6,boite(g*66-23,-104,46,96,18)); forme(c,G,B,6,ell(0,-148,96,94)); for(const g of [-1,1]){ forme(c,G,B,6,boite(g*42-30,-96,60,92,22)); for(const a of [-15,0,15]) forme(c,'#f8e8f1',B,3,d=>{ d.ellipse(g*42+a,-7,7,8,0,PI,0); d.closePath(); }); }
    for(const g of [-1,1]){ forme(c,G,B,6,ell(g*52,-270,16,17)); forme(c,L,null,0,ell(g*52,-268,8,9)); } forme(c,G,B,6,ell(0,-214,64,58)); for(const g of [-1,1]) forme(c,G,B,5,ell(g*32,-246,21,20));
    /* le gros museau, deux dents */ for(const g of [-1,1]) forme(c,'#fffdf2',B,4,boite(g*30-9,-104,18,26,6)); forme(c,'#c79bc2',B,6,d=>{ d.moveTo(0,-198); d.bezierCurveTo(70,-206,96,-172,90,-136); d.bezierCurveTo(84,-94,34,-96,0,-98); d.bezierCurveTo(-34,-96,-84,-94,-90,-136); d.bezierCurveTo(-96,-172,-70,-206,0,-198); d.closePath(); }); for(const g of [-1,1]){ forme(c,B,null,0,ell(g*34,-174,11,8,g*.3)); forme(c,'rgba(255,140,170,.35)',null,0,ell(g*64,-146,15,11)); oeil(c,g*32,-248,12.5); } c.strokeStyle=B; c.lineWidth=5; c.beginPath(); c.moveTo(-56,-126); c.quadraticCurveTo(0,-104,56,-126); c.stroke(); },[-100,-292,200,294]);

  /* le rang : mêmes intervalles, le lion au centre exact ; les pieds suivent le bord de l'eau */
  const PAS=214, X=k=>540+(k-2)*PAS, Y=[746,716,706,716,746], ECH=[1,1,1.02,1.02,1.04], HAUT=[462,436,334,336,292];
  const HOR=560, EAU=[540,836,640,132];

  /* ---------- la savane, au soleil couchant ---------- */
  const SAVANE=decorGF(c=>{ let g=c.createLinearGradient(0,0,0,HOR); g.addColorStop(0,'#5b4a9e'); g.addColorStop(.34,'#c9628f'); g.addColorStop(.7,'#ff9a56'); g.addColorStop(1,'#ffd98a'); c.fillStyle=g; c.fillRect(0,0,1080,HOR+40);
    g=c.createRadialGradient(214,430,40,214,430,430); g.addColorStop(0,'rgba(255,244,190,.95)'); g.addColorStop(1,'rgba(255,220,140,0)'); c.fillStyle=g; c.fillRect(0,0,1080,HOR); forme(c,'#fff0a8',null,0,ell(214,430,92)); c.fillStyle='rgba(255,226,200,.5)'; for(const [x,y,w] of [[640,180,300],[860,216,220],[60,250,190],[420,300,190]]){ c.beginPath(); c.roundRect(x,y,w,16,8); c.fill(); }
    c.fillStyle='#a8607a'; c.beginPath(); c.moveTo(0,HOR+20); c.lineTo(0,HOR-46); c.quadraticCurveTo(200,HOR-92,430,HOR-30); c.quadraticCurveTo(700,HOR-88,1080,HOR-40); c.lineTo(1080,HOR+20); c.closePath(); c.fill();
    /* les acacias, au loin */ for(const [x,s] of [[432,.62],[648,.5],[1006,.92]]){ c.save(); c.translate(x,HOR+8); c.scale(s,s); c.strokeStyle='#4a2338'; c.lineCap='round'; c.lineWidth=15; c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(-8,-70,6,-130); c.moveTo(0,-64); c.lineTo(-52,-136); c.moveTo(4,-86); c.lineTo(58,-140); c.stroke(); c.fillStyle='#5c3a3a'; for(const [u,v,rx,ry] of [[0,-160,128,24],[-20,-182,84,22],[44,-178,70,18]]){ c.beginPath(); c.ellipse(u,v,rx,ry,0,0,7); c.fill(); } c.restore(); }
    g=c.createLinearGradient(0,HOR,0,1920); g.addColorStop(0,'#eeb45a'); g.addColorStop(.3,'#e0a04a'); g.addColorStop(1,'#c98238'); c.fillStyle=g; c.fillRect(0,HOR,1080,1920-HOR);
    c.strokeStyle='rgba(140,84,24,.55)'; c.lineCap='round'; for(let k=0;k<80;k++){ const x=(k*173+40)%1080, y=HOR+22+(k*97)%1330, s=.5+(y-HOR)/1000; if(((x-540)/690)**2+((y-836)/170)**2<1) continue; c.lineWidth=4*s; for(const d of [-9,0,9]){ c.beginPath(); c.moveTo(x+d*.4*s,y); c.lineTo(x+d*s,y-26*s); c.stroke(); } }
    /* le point d'eau : la boue humide, puis l'eau qui reflète le ciel */ forme(c,'#a8682c',null,0,ell(EAU[0],EAU[1]+6,EAU[2]+34,EAU[3]+22)); g=c.createLinearGradient(0,700,0,970); g.addColorStop(0,'#7fc0e8'); g.addColorStop(.6,'#4a93cf'); g.addColorStop(1,'#2f6fae'); forme(c,g,'#e8f6ff',5,ell(...EAU)); },true);
  const dansEau=(c,fn)=>{ c.save(); c.beginPath(); ell(...EAU)(c); c.clip(); fn(); c.restore(); };
  function vagues(c,T){ dansEau(c,()=>{ c.strokeStyle='rgba(255,255,255,.5)'; c.lineWidth=5; c.lineCap='round'; for(let k=0;k<13;k++){ const x=((k*197+T*12)%1180)-50, y=800+(k*53)%150, w=36+k%3*20; c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+w/2,y-7,x+w,y); c.stroke(); } }); }
  function herbes(c,T){ c.save(); c.lineCap='round'; for(const [x,y,n,s] of [[34,1010,7,1],[1050,1004,7,1],[1034,1890,9,1.4],[40,1900,9,1.4],[560,1912,8,1.1]]) for(let k=0;k<n;k++){ const b=.12*Math.sin(T*1.8+k*.7+x), h=(66+(k*29)%46)*s, x0=x+(k-n/2)*11*s; c.strokeStyle=k%2?'#a86a1e':'#d69a35'; c.lineWidth=7*s; c.beginPath(); c.moveTo(x0,y); c.quadraticCurveTo(x0,y-h*.6,x0+h*(b+(k-n/2)*.06),y-h); c.stroke(); } c.restore(); }

  /* un animal du rang : k = sa place ; z = l'échelle ; l = le halo ; bas = la tête du lion baissée (0 → 1) ; secoue = l'angle de sa tête */
  const SPR=[AUTRUCHE,ZEBRE,null,RHINO,HIPPO];
  function animal(c,k,x,y,z,T,{l=0,bas=0,secoue=0,miroir=false}={}){ c.save(); c.translate(x,y); const s=ECH[k]*z, v=miroir?0:.006*Math.sin(T*2+k*1.7); c.scale(s,s*(1+v)*(miroir?-1:1));
    if(k!==2){ halo(c,SPR[k],l); image(c,SPR[k]); }
    else { const hx=TL[0], hy=mel(TL[1],22+3*Math.sin(T*7)*bas,bas), tete=fn=>{ c.save(); c.translate(hx,hy); c.rotate(secoue); fn(); c.restore(); }; halo(c,LCORPS,l); tete(()=>halo(c,LTETE,l)); image(c,LCORPS);
      if(bas>.02){ /* le dos doré, puis la crinière du cou : elles suivent la tête */ c.save(); c.globalAlpha*=Math.min(1,bas*2); forme(c,'#f2b24c',null,0,ell(0,-140,66,66)); c.strokeStyle='#7a4510'; c.lineWidth=5; for(const g of [-1,1]){ c.beginPath(); c.arc(g*40,-158,26,PI*1.15,PI*1.85); c.stroke(); } c.restore(); c.save(); c.translate(0,hy-60*bas); image(c,LCRIN); c.restore(); }
      tete(()=>image(c,bas>.75?LTETE2:LTETE)); }
    c.restore(); }
  function rang(c,T,L=[0,0,0,0,0],{bas=0,secoue=0}={}){ dansEau(c,()=>{ for(let k=0;k<5;k++){ c.globalAlpha=k===2?.26*Math.max(0,1-bas*2.5):.26; animal(c,k,X(k),Y[k]+4,1,T,{miroir:true}); } });
    for(let k=0;k<5;k++){ c.fillStyle='rgba(80,40,10,.34)'; c.beginPath(); c.ellipse(X(k),Y[k]-2,96,13,0,0,7); c.fill(); } for(let k=0;k<5;k++) if(k!==2) animal(c,k,X(k),Y[k],1,T,{l:L[k]});
    if(bas>.6) ronds(c,T,(bas-.6)/.4); animal(c,2,X(2),Y[2],1,T,{l:L[2],bas,secoue}); if(bas>.6) lape(c,T,(bas-.6)/.4); }
  /* des ronds dans l'eau autour du museau, et un peu d'eau devant le menton : il touche l'eau */
  const MUS=Y[2]+ECH[2]*80;
  function ronds(c,T,a){ dansEau(c,()=>{ for(let k=0;k<3;k++){ const u=((T*.55+k/3)%1); c.strokeStyle=`rgba(255,255,255,${.85*a*(1-u)})`; c.lineWidth=6; c.beginPath(); c.ellipse(X(2),MUS,64+150*u,16+38*u,0,0,7); c.stroke(); } }); }
  function lape(c,T,a){ c.save(); c.globalAlpha=a; c.beginPath(); c.rect(X(2)-150,MUS-6,300,80); c.clip(); const g=c.createLinearGradient(0,MUS-10,0,MUS+60); g.addColorStop(0,'rgba(105,175,225,.75)'); g.addColorStop(1,'rgba(74,147,207,1)'); c.fillStyle=g; c.beginPath(); c.ellipse(X(2),MUS+24,112,34,0,0,7); c.fill(); c.strokeStyle='#ffffff'; c.lineWidth=5; c.lineCap='round'; c.beginPath(); c.ellipse(X(2),MUS+4,52+4*Math.sin(T*7),10,0,.15,PI-.15); c.stroke(); c.restore(); }

  /* ---------- le chapeau de Ti Margo, ses jumelles sur le ventre (3D) ---------- */
  { const b=new THREE.Group(); b.position.set(0,.47,-.2); b.rotation.x=-.2; tete.add(b); const kaki=toon(0xe3c078), brun=toon(0x7a4a22), noir=toon(0x343a40), verre=toon(0x74c0fc);
    piece(b,new THREE.CylinderGeometry(.92,.98,.07,40).scale(1,1,.86),kaki,[0,.02,0]); piece(b,new THREE.SphereGeometry(1,32,16,0,Math.PI*2,0,Math.PI/2).scale(.56,.52,.5),kaki,[0,.03,0]); piece(b,new THREE.CylinderGeometry(.575,.585,.13,40,1,true).scale(1,1,.9),brun,[0,.12,0],null);
    const j=new THREE.Group(); j.position.set(0,.5,.47); j.rotation.x=.12; tronc.add(j); for(const g of [-1,1]){ piece(j,new THREE.CylinderGeometry(.115,.145,.36,20),noir,[g*.15,0,0],CONTOUR_FIN); piece(j,new THREE.CylinderGeometry(.12,.12,.03,20),verre,[g*.15,-.19,.0],null); piece(j,new THREE.CylinderGeometry(.09,.09,.1,20),brun,[g*.15,.22,0],CONTOUR_FIN); piece(j,new THREE.CapsuleGeometry(.018,.62,4,8).rotateZ(g*-.42),brun,[g*.27,.5,-.06],null); } piece(j,new THREE.BoxGeometry(.16,.1,.1),noir,[0,.03,0],CONTOUR_FIN); }

  /* ---------- le film ---------- */
  const GRAND={x:470,sol:1740,ech:215,ry:.04}, PETIT={x:206,sol:1690,ech:150,ry:.14};
  const F=[2,1,4].map(k=>({type:'disque',x:X(k),y:Y[k]-HAUT[k]*ECH[k]/2,t:HAUT[k]*ECH[k]*.97})), O={dirs:[-PI/2,-PI/2,-PI/2],r:42,ep:4};
  function dessiner(T){ const c=K.fond; SAVANE(c); vagues(c,T);
    if(T<q){ /* ils arrivent de loin, chacun dans sa file, et s'arrêtent au bord de l'eau */ const A=[4,0,3,1,2].map(k=>[k,passe(T,-1.6+.25*((k*2)%5),tBoi-.5+.12*k)]); if(A.every(a=>a[1]>=1)) rang(c,T);
      else A.sort((a,b)=>a[1]-b[1]).forEach(([k,u])=>{ const z=mel(.2,1,u), x=540+(X(k)-540)*mel(.42,1,u), y=mel(HOR+22,Y[k],u), b=u<1&&u>0?Math.abs(Math.sin(T*6+k))*9*z:0; c.fillStyle='rgba(80,40,10,.3)'; c.beginPath(); c.ellipse(x,y,94*z,13*z,0,0,7); c.fill(); if(u>.85) dansEau(c,()=>{ c.globalAlpha=.26*passe(u,.85,1); animal(c,k,x,y+4,z,T,{miroir:true}); }); animal(c,k,x,y-b,z,T); }); }
    else if(T<r) rang(c,T,[0,lumGF(T,noms[1],noms[1]+1.05),lumGF(T,noms[0],noms[0]+1.05),0,lumGF(T,noms[2],noms[2]+1.05)]);
    else { const g1=lumGF(T,tDe1,tLau-.5), g2=lumGF(T,tDe2,tMil-.6), li=Math.max(lumGF(T,tMil-.1,tZeb-.5),lumGF(T,tLi2,tHip-.5)), se=T>=tLio&&T<tLio+1.3?.2*Math.sin((T-tLio)*17)*Math.sin((T-tLio)/1.3*PI):0;
      rang(c,T,T>=tCam?[0,0,0,0,0]:[Math.max(g1,lumGF(T,tAut,tHip-.5)),Math.max(g1,lumGF(T,tZeb,tAut-.1)),li,g2,Math.max(g2,lumGF(T,tHip,tCam-.1))],{bas:passe(T,tSan-.3,tSan+.75),secoue:se}); }
    herbes(c,T); if(T>=q&&T<tCam) K.pastilles(c,T,0,F,O); }

  /* la carte : les mêmes animaux, en gros plan */
  const css=document.createElement('style'); const puce=(k,h,id)=>{ const u=document.createElement('canvas'); u.width=330; u.height=186; const d=u.getContext('2d'); const s=186/h; d.save(); d.scale(s,s); d.translate(165/s,HAUT[k]+8); if(k===2){ image(d,LCORPS); d.translate(...TL); image(d,LTETE); } else image(d,SPR[k]); d.restore(); css.textContent+=`.${id}{display:block;width:330px;height:186px;background:url(${u.toDataURL('image/png')}) center/330px 186px no-repeat;}`; return `<i class="${id}"></i>`; };
  const C=[puce(2,232,'saA'),puce(1,240,'saB'),puce(4,232,'saC')]; document.head.append(css); const chauffe=document.createElement('div'); chauffe.style.cssText='position:fixed;left:-900px;top:0;'; chauffe.innerHTML=C.join(''); document.body.append(chauffe);
  const laQuestion=question({qc:'01-question',rc:'01b-reponse',bonne:0,finR:tCam,choix:C.map((s,i)=>[s,noms[i]])});
  /* la miniature : les cinq animaux au bord de l'eau */
  const cv=document.createElement('canvas'); cv.width=1000; cv.height=560; { const c=cv.getContext('2d'), s=.92; c.beginPath(); c.roundRect(0,0,1000,560,40); c.clip(); c.translate(500-540*s,-196*s); c.scale(s,s); SAVANE(c); rang(c,0); }
  miniShortGS(outils,q-.3,`Qui est au milieu${NBSP}?`,`<svg width="1000" height="560" viewBox="0 0 1000 560"><image href="${cv.toDataURL('image/png')}" width="1000" height="560"/></svg>`);
  const plein=T=>T>=tCam||T<q?GRAND:PETIT;
  const joue=jouerGF(K,dessiner,{acc,qs:[[q,r,tCam]],f,plein,
    geste:(P,T,g)=>{ if(T>=tCam){ g.fier(); return true; } if(T>=tTres-.5&&T<tAlors-.1){ /* il a chaud : il s'évente */ P.gesteD='ouverte'; P.md.set(.62,2.5+.05*Math.sin(T*14),.75); P.cd.set(.86,1.8,.3); P.tourneD=.5*Math.sin(T*14); P.tetZ=.1; return true; } return false; }});
  return { clips,FIN,titre:'Les animaux de la savane',ceinture:0,finTitre,groupes:[],finClip:K.dernier,cuts:[q,r,tCam,f],question:laQuestion,
    jouer:(P,T,cam)=>{ joue(P,T,cam); if(window.MINI) scene.taille=.485; } };
};
