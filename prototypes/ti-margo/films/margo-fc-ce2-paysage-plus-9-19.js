/* ============================================================
   Série Ti Margo, fractions et calcul mental additif CE2 (lot 3 de la fin du CE2) — PAYSAGE 42 : « Les bagues du bijoutier » (micro ce2_calcul_ajouter_9_19), 13/12/2026.
   Voix (« go » du 12/12) : manim/voix/margo-fc-ce2-plus-9-19-paysage.json.
   Elias, bijoutier : 46 + 9 = 46 + 10 − 1 = 55 ; 55 + 19 = 55 + 20 − 1 = 74 ; 74 + 8 = 74 + 10 − 2 = 82 ; + 18 = + 20 − 2.
   Q1 : 37 + 9 ? A 47, B 45, C 46 → C (47 = oublier d'enlever 1). Q2 : 128 + 19 ? A 148, B 147, C 149 → B (149 = + 1 au lieu de − 1).
   Droite des nombres, bonds orange. Questions et réponses à x < 512. Ceinture blanche. Suffixe Fc42P.
   ============================================================ */

/* Une ligne écrite morceau par morceau : parts = [[texte, instant, couleur, instant du trait qui barre], …], centrée en cx, réduite si plus large que maxW */
function ligneFc42PE(c,T,cx,y,parts,taille,maxW=1000){ c.font=`800 ${taille}px "Segoe UI"`; const esp=taille*.3;
  let W=parts.reduce((a,[s])=>a+c.measureText(s).width,0)+esp*(parts.length-1); const k=W>maxW?maxW/W:1; taille*=k; W*=k;
  c.font=`800 ${taille}px "Segoe UI"`; let x=cx-W/2; const X=[];
  parts.forEach(([s,t,coul,barre])=>{ const w=c.measureText(s).width; X.push([x,x+w]); if(T>=t){ ecrire(c,s,x+w/2,y,taille,coul);
    if(barre&&T>=barre){ c.strokeStyle=coul; c.lineWidth=Math.max(5,taille*.09); c.lineCap='round'; c.beginPath(); c.moveTo(x-6,y); c.lineTo(x+w+6,y); c.stroke(); } } x+=w+esp*k; }); return X; }
/* La droite des nombres de a à b, de X0 à X1, graduée de 10 en 10 : marques = [[v, texte, couleur, instant, dy]] ; renvoie x(v) */
function droiteFc42PE(c,X0,X1,Y,a,b,marques,T,taille=56){ const xv=v=>X0+(X1-X0)*(v-a)/(b-a);
  c.strokeStyle=CRAIE.blanc; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(X0-20,Y); c.lineTo(X1+20,Y); c.stroke();
  for(let v=Math.ceil(a/10)*10;v<=b;v+=10){ c.lineWidth=3; c.beginPath(); c.moveTo(xv(v),Y-10); c.lineTo(xv(v),Y+10); c.stroke(); }
  for(const [v,txt,coul,t,dy=0] of marques){ if(T<t) continue; const x=xv(v); c.lineWidth=5; c.beginPath(); c.moveTo(x,Y-16); c.lineTo(x,Y+16); c.stroke();
    if(dy){ c.lineWidth=2; c.beginPath(); c.moveTo(x,Y+18); c.lineTo(x,Y+22+dy); c.stroke(); }
    ecrire(c,txt,x,Y+54+dy,taille*Math.min(1.06,zoom(T,t,.4)),coul); }
  return xv; }
/* Un bond orange de va à vb, vers la droite ou vers la gauche (u = 0..1 tracé), étiquette au sommet */
function bondFc42PE(c,xv,Y,va,vb,u,txt,h=80,taille=54){ if(u<=0) return; u=Math.min(1,u); const xa=xv(va), xb=xv(vb), xm=(xa+xb)/2, sg=xb>xa?1:-1;
  c.strokeStyle='#ff922b'; c.lineWidth=7; c.lineCap='round'; c.beginPath();
  for(let i=0;i<=40*u;i++){ const s=i/40, x=xa+(xb-xa)*s, y=Y-8-4*h*s*(1-s); i?c.lineTo(x,y):c.moveTo(x,y); } c.stroke();
  if(u>=1){ c.fillStyle='#ff922b'; c.beginPath(); c.moveTo(xb,Y-8); c.lineTo(xb-16*sg,Y-28); c.lineTo(xb+4*sg,Y-30); c.closePath(); c.fill();
    ecrire(c,txt,xm,Y-h-34,taille,'#ffa94d'); } }
/* Une bague (anneau doré, une pierre) */
function bagueFc42PE(c,x,y,r=22,pierre='#e64980'){ c.strokeStyle='#fab005'; c.lineWidth=r*.32; c.beginPath(); c.ellipse(x,y,r,r*.8,0,0,7); c.stroke();
  c.strokeStyle='#ffe066'; c.lineWidth=r*.1; c.beginPath(); c.ellipse(x,y,r*.95,r*.75,0,Math.PI*1.1,Math.PI*1.6); c.stroke();
  c.fillStyle=pierre; c.beginPath(); c.moveTo(x,y-r*1.25); c.lineTo(x+r*.42,y-r*.82); c.lineTo(x,y-r*.6); c.lineTo(x-r*.42,y-r*.82); c.closePath(); c.fill(); }
const PIERRES_FC42=['#e64980','#1c7ed6','#2b8a3e','#ae3ec9','#f03e3e'];
/* La vitrine pleine de bagues (verre, coussin bleu) */
function vitrineFc42PE(c,x,y,w,h,rangs=3,cols=4,r=24){ c.fillStyle='#8a5a2b'; c.fillRect(x-8,y+h,w+16,26); c.fillStyle='#1864ab'; c.fillRect(x,y,w,h);
  for(let i=0;i<rangs;i++) for(let j=0;j<cols;j++) bagueFc42PE(c,x+w*(j+.5)/cols,y+h*(i+.6)/rangs,r,PIERRES_FC42[(i*cols+j)%5]);
  c.fillStyle='rgba(208,235,255,.28)'; c.fillRect(x,y,w,h); c.strokeStyle='#dee2e6'; c.lineWidth=6; c.strokeRect(x,y,w,h);
  c.strokeStyle='rgba(255,255,255,.6)'; c.lineWidth=5; c.beginPath(); c.moveTo(x+20,y+h-20); c.lineTo(x+70,y+20); c.stroke(); }
/* Un plateau de bagues posé sur l'établi */
function plateauFc42PE(c,x,y,n,r=24){ const w=n*r*2.6+20; c.fillStyle='#212529'; c.beginPath(); c.roundRect(x-w/2,y-r*1.5,w,r*3,12); c.fill();
  for(let i=0;i<n;i++) bagueFc42PE(c,x-w/2+20+r*1.3+i*r*2.6,y+4,r,PIERRES_FC42[i%5]); }
/* Le carton de la commande */
function cartonFc42PE(c,x,yBas,w,h){ c.fillStyle='#d9a066'; c.fillRect(x-w/2,yBas-h,w,h); c.fillStyle='#c08552'; c.beginPath(); c.moveTo(x-w/2,yBas-h); c.lineTo(x-w/2+30,yBas-h-40); c.lineTo(x+w/2+30,yBas-h-40); c.lineTo(x+w/2,yBas-h); c.fill();
  c.fillStyle='#b07040'; c.beginPath(); c.moveTo(x+w/2,yBas-h); c.lineTo(x+w/2+30,yBas-h-40); c.lineTo(x+w/2+30,yBas-40); c.lineTo(x+w/2,yBas); c.fill();
  c.strokeStyle='#e9c46a'; c.lineWidth=14; c.beginPath(); c.moveTo(x,yBas-h); c.lineTo(x,yBas); c.stroke(); }
/* ELIAS, le bijoutier : chemise blanche, tablier de cuir, loupe à l'œil, une lime à la main */
function eliasFc42PE(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#c68642';
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(-40,-230,36,200,8); c.roundRect(4,-230,36,200,8); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-48,-36,46,36,8); c.roundRect(2,-36,46,36,8); c.fill();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-56,-430,112,230,26); c.fill();
  c.fillStyle='#8a5a2b'; c.beginPath(); c.roundRect(-46,-360,92,190,12); c.fill(); c.strokeStyle='#6b4423'; c.lineWidth=4; c.beginPath(); c.moveTo(-30,-360); c.lineTo(-20,-420); c.moveTo(30,-360); c.lineTo(20,-420); c.stroke();
  c.strokeStyle='#f8f9fa'; c.lineWidth=24; c.lineCap='round'; c.beginPath(); c.moveTo(-46,-405); c.lineTo(-96,-320); c.moveTo(46,-405); c.lineTo(-30,-300); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-98,-314,16,0,7); c.arc(-34,-296,16,0,7); c.fill();
  c.strokeStyle='#adb5bd'; c.lineWidth=8; c.beginPath(); c.moveTo(-34,-296); c.lineTo(-92,-262); c.stroke(); bagueFc42PE(c,-104,-306,14,'#1c7ed6');
  c.fillStyle=PEAU; c.fillRect(-12,-462,24,36); c.beginPath(); c.arc(0,-494,42,0,7); c.fill();
  c.fillStyle='#343a40'; c.beginPath(); c.arc(0,-508,44,Math.PI*1.02,Math.PI*1.98); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(14,-490,5,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-34,-506,26,30,6); c.fill(); c.fillStyle='#74c0fc'; c.beginPath(); c.arc(-21,-491,9,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.moveTo(-8,-500); c.lineTo(40,-512); c.stroke();
  c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(0,-476,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }

FILMS['plus-9-19']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':4.835,'01-plus-9':10.785,'02-plus-19':7.105,'03-plus-8':11.385,'04-question':16.12,'04b-reponse':10.43,
    '05-question':17.025,'05b-reponse':11.715,'06-appris':10.68,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-plus-9':1.2,'02-plus-19':1.2,'03-plus-8':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,p9,p19,p8,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;min-height:96px;} #carte .q{font-size:40px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tElias0=m0('Elias'), tBijoutier0=m0('bijoutier'), tBagues0=m0('bagues');
  const m1=(w,k=1)=>mot('01-plus-9',w,k), t46_1=m1('quarante-six'), t9_1=m1('neuf'), t9_1b=m1('neuf',2), tCest1=m1("c'est"), tAj1=m1('ajouter',2), t10_1=m1('dix'), tEnl1=m1('enlever'), t1_1=m1('un'), t56_1=m1('cinquante-six'), t55_1=m1('cinquante-cinq');
  const m2=(w,k=1)=>mot('02-plus-19',w,k), t19_2=m2('dix-neuf'), tAj2=m2("j'ajoute"), t20_2=m2('vingt'), t75_2=m2('soixante-quinze'), tEnl2=m2("j'enlève"), t1_2=m2('un'), t74_2=m2('soixante-quatorze');
  const m3=(w,k=1)=>mot('03-plus-8',w,k), t8_3=m3('huit'), tAj3=m3("j'ajoute"), t10_3=m3('dix'), tEnl3=m3("j'enlève"), t2_3=m3('deux'), t84_3=m3('quatre-vingt-quatre'), t82_3=m3('quatre-vingt-deux'),
    t18_3=m3('dix-huit'), tCest3=m3("c'est"), t20_3=m3('vingt'), t2_3b=m3('deux',2);
  const mq1=(w,k=1)=>mot('04-question',w,k), t37Q=mq1('Trente-sept'), tVitrineQ=mq1('vitrine'), t9Q=mq1('neuf'), tCombienQ=mq1('Combien');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tC1=mr1('C'), tPlusR=mr1('plus'), t10R=mr1('dix'), t47R=mr1('quarante-sept'), tMoinsR=mr1('moins'), t1R=mr1('un'), t46R=mr1('quarante-six'),
    t47R2=mr1('quarante-sept',2), tOublierR=mr1('oublier'), tDenlR=mr1("d'enlever"), t1R2=mr1('un',2);
  const mq2=(w,k=1)=>mot('05-question',w,k), tCommandeQ=mq2('commande'), t128Q=mq2('cent'), t19Q=mq2('dix-neuf'), tCombienQ2=mq2('Combien');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tB2=mr2('B'), tPlusR2=mr2('plus'), t20R2=mr2('vingt'), t148R=mr2('quarante-huit'), tMoinsR2=mr2('moins'), t1R2b=mr2('un'), t147R=mr2('quarante-sept'),
    t149R=mr2('quarante-neuf'), tAjouteR=mr2('ajouté'), tLieuR=mr2('lieu'), tLenleverR=mr2("l'enlever");
  const mA=(w,k=1)=>mot('06-appris',w,k), t9A=mA('neuf'), t10A=mA('dix'), t1A=mA('un'), t19A=mA('dix-neuf'), t20A=mA('vingt'), t1A2=mA('un',2), t8A=mA('huit'), t10A2=mA('dix',2), t2A=mA('deux');
  const finTitre=tElias0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6';
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, OR='#ffa94d', BL='#74c0fc', RG='#ff8787';
  const U=(T,a,b)=>entreE(T,a,b);

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      ligneFc42PE(c,T,500,170,[['+ 9',t9A,J],['=',t10A,B],['+ 10',t10A,OR],['− 1',t1A,OR]],96,900);
      ligneFc42PE(c,T,500,350,[['+ 19',t19A,J],['=',t20A,B],['+ 20',t20A,OR],['− 1',t1A2,OR]],96,900);
      ligneFc42PE(c,T,500,530,[['+ 8',t8A,J],['=',t10A2,B],['+ 10',t10A2,OR],['− 2',t2A,OR]],96,900);
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=p8){ /* 03 : 74 + 8 = 74 + 10 − 2 = 82 ; + 18 = + 20 − 2 */
      ligneFc42PE(c,T,500,80,[['74',p8,BL],['+',t8_3,B],['8',t8_3,OR],['=',t82_3,B],['82',t82_3,OK]],92,900);
      if(T<t18_3) ligneFc42PE(c,T,500,180,[['+ 8',t8_3,J],['=',tAj3,B],['+ 10',t10_3,OR],['− 2',t2_3,OR]],66,700);
      else ligneFc42PE(c,T,500,180,[['+ 18',t18_3,J],['=',tCest3,B],['+ 20',t20_3,OR],['− 2',t2_3b,OR]],66,700);
      const xv=droiteFc42PE(c,80,900,410,70,90,[[74,'74',BL,p8],[84,'84',J,t84_3],[82,'82',OK,t82_3,46]],T,60);
      bondFc42PE(c,xv,410,74,84,U(T,tAj3,t10_3+.3),'+ 10',100); bondFc42PE(c,xv,410,84,82,U(T,tEnl3,t2_3+.3),'− 2',56);
      ligneFc42PE(c,T,500,610,[['74',tAj3,BL],['+',tAj3,B],['10',t10_3,OR],['−',tEnl3,B],['2',t2_3,OR],['=',t82_3,B],['82',t82_3,OK]],88,900);
      tab.maj(); return; }
    if(T>=p19){ /* 02 : 55 + 19 = 55 + 20 − 1 = 74 */
      ligneFc42PE(c,T,500,80,[['55',p19,BL],['+',t19_2,B],['19',t19_2,OR],['=',t74_2,B],['74',t74_2,OK]],92,900);
      ligneFc42PE(c,T,500,180,[['+ 19',t19_2,J],['=',tAj2,B],['+ 20',t20_2,OR],['− 1',t1_2,OR]],66,700);
      const xv=droiteFc42PE(c,80,900,410,50,80,[[55,'55',BL,p19],[75,'75',J,t75_2],[74,'74',OK,t74_2,46]],T,60);
      bondFc42PE(c,xv,410,55,75,U(T,tAj2,t20_2+.3),'+ 20',100); bondFc42PE(c,xv,410,75,74,U(T,tEnl2,t1_2+.3),'− 1',50);
      ligneFc42PE(c,T,500,630,[['55',tAj2,BL],['+',tAj2,B],['20',t20_2,OR],['−',tEnl2,B],['1',t1_2,OR],['=',t74_2,B],['74',t74_2,OK]],88,900);
      tab.maj(); return; }
    if(T>=p9){ /* 01 : 46 + 9 = 46 + 10 − 1 = 55 */
      ligneFc42PE(c,T,500,80,[['46',t46_1,BL],['+',t9_1,B],['9',t9_1,OR],['=',t55_1,B],['55',t55_1,OK]],92,900);
      if(T>=t9_1b) ligneFc42PE(c,T,500,180,[['+ 9',t9_1b,J],['=',tCest1,B],['+ 10',t10_1,OR],['− 1',t1_1,OR]],66,700);
      const xv=droiteFc42PE(c,80,900,410,40,60,[[46,'46',BL,t46_1],[56,'56',J,t56_1],[55,'55',OK,t55_1,46]],T,60);
      bondFc42PE(c,xv,410,46,56,U(T,tAj1,t10_1+.3),'+ 10',100); bondFc42PE(c,xv,410,56,55,U(T,tEnl1,t1_1+.3),'− 1',50);
      ligneFc42PE(c,T,500,630,[['46',tAj1,BL],['+',tAj1,B],['10',t10_1,OR],['−',tEnl1,B],['1',t1_1,OR],['=',t55_1,B],['55',t55_1,OK]],88,900);
      tab.maj(); return; }
    /* l'accroche : l'atelier, la vitrine, l'établi, Elias */
    c.fillStyle='#fff4e6'; c.fillRect(-120,-60,1300,820); c.fillStyle='#e9ecef'; c.fillRect(-120,600,1300,200);
    c.fillStyle='#ffe8cc'; c.fillRect(380,60,260,190); c.strokeStyle='#8a5a2b'; c.lineWidth=10; c.strokeRect(380,60,260,190); c.beginPath(); c.moveTo(510,60); c.lineTo(510,250); c.stroke();
    vitrineFc42PE(c,-40,300,340,250,3,4,26);
    c.fillStyle='#a0522d'; c.fillRect(360,540,420,34); c.fillStyle='#8a5a2b'; c.fillRect(380,574,30,140); c.fillRect(730,574,30,140);
    plateauFc42PE(c,520,512,3,22);
    eliasFc42PE(c,880,720,.95);
    if(T>=tElias0) etiquetteME(c,'Elias',880,80,62,{z:zoom(T,tElias0,.45),coul:BLEU});
    if(T>=tBijoutier0) etiquetteME(c,'bijoutier',560,320,58,{z:zoom(T,tBijoutier0,.45),coul:ORANGE});
    tab.maj();
  }
  /* Q1 : 37 + 9 ; réponse 37 + 10 − 1 = 46 ; 47 = oublier d'enlever 1 */
  function question1(c,T){ const enR=T>=r1;
    if(enR||T>=t37Q){ ligneFc42PE(c,T,210,80,[['37',enR?r1:t37Q,BL],['+',enR?r1:t9Q,B],['9',enR?r1:t9Q,OR],['=',enR?r1:tCombienQ,B],['?',enR?r1:tCombienQ,RG]],80,480); }
    const marques=[[37,'37',BL,enR?r1:t37Q]]; if(enR){ marques.push([47,'47',J,t47R]); marques.push([46,'46',OK,t46R,70]); }
    const xv=droiteFc42PE(c,-50,460,260,30,50,marques,T,60);
    if(!enR){ if(T>=tVitrineQ){ vitrineFc42PE(c,-60,380,250,230,3,3,28); etiquetteME(c,'37 bagues',65,668,48,{z:zoom(T,tVitrineQ,.45),coul:BLEU}); }
      if(T>=t9Q){ plateauFc42PE(c,350,470,3,26); plateauFc42PE(c,350,570,3,26); plateauFc42PE(c,350,670-14,3,26); }
      if(T>=t9Q) etiquetteME(c,'9 sur l’établi',350,384,46,{z:zoom(T,t9Q,.45),coul:ORANGE});
      return; }
    bondFc42PE(c,xv,260,37,47,U(T,tPlusR,t10R+.3),'+ 10',70); bondFc42PE(c,xv,260,47,46,U(T,tMoinsR,t1R+.3),'− 1',40);
    ligneFc42PE(c,T,210,560,[['37',tPlusR,BL],['+',tPlusR,B],['10',t10R,OR],['−',tMoinsR,B],['1',t1R,OR],['=',t46R,B],['46',t46R,OK]],70,470);
    if(T>=t47R2) ligneFc42PE(c,T,210,648,[['47',t47R2,RG,tOublierR],['oublier',tOublierR,B],["d'enlever",tDenlR,B],['1',t1R2,J]],56,470);
  }
  /* Q2 : 128 + 19 ; réponse 128 + 20 − 1 = 147 ; 149 = + 1 au lieu de − 1 */
  function question2(c,T){ const enR=T>=r2;
    if(enR||T>=t128Q){ ligneFc42PE(c,T,210,80,[['128',enR?r2:t128Q,BL],['+',enR?r2:t19Q,B],['19',enR?r2:t19Q,OR],['=',enR?r2:tCombienQ2,B],['?',enR?r2:tCombienQ2,RG]],80,480); }
    const marques=[[128,'128',BL,enR?r2:t128Q]]; if(enR){ marques.push([148,'148',J,t148R]); marques.push([147,'147',OK,t147R,70]); }
    const xv=droiteFc42PE(c,-50,460,260,125,150,marques,T,56);
    if(!enR){ if(T>=tCommandeQ){ cartonFc42PE(c,90,690,230,190); bagueFc42PE(c,90,600,40,'#1c7ed6'); }
      if(T>=t128Q) etiquetteME(c,'128 bagues',100,410,50,{z:zoom(T,t128Q,.45),coul:BLEU});
      if(T>=t19Q){ cartonFc42PE(c,370,690,130,110); bagueFc42PE(c,370,640,28,'#e64980'); etiquetteME(c,'+ 19',375,478,58,{z:zoom(T,t19Q,.45),coul:ORANGE}); }
      return; }
    bondFc42PE(c,xv,260,128,148,U(T,tPlusR2,t20R2+.3),'+ 20',70); bondFc42PE(c,xv,260,148,147,U(T,tMoinsR2,t1R2b+.3),'− 1',40);
    ligneFc42PE(c,T,210,560,[['128',tPlusR2,BL],['+',tPlusR2,B],['20',t20R2,OR],['−',tMoinsR2,B],['1',t1R2b,OR],['=',t147R,B],['147',t147R,OK]],70,470);
    if(T>=t149R) ligneFc42PE(c,T,210,648,[['149',t149R,RG,tAjouteR],['+ 1',tAjouteR,RG],['au lieu de',tLieuR,B],['− 1',tLenleverR,OK]],56,470);
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa('Trente-sept bagues'),qa('dans la vitrine,'),qa("et neuf sur l'établi."),qa('Combien de bagues'),qa(`en tout${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb('Une boutique commande'),qb('cent vingt-huit bagues,'),qb('puis dix-neuf de plus.'),qb(`Combien de bagues en tout${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['47',tqa('A'),tqa('quarante-sept')],['45',tqa('B'),tqa('quarante-cinq')],['46',tqa('C'),tqa('quarante-six')]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:[phraseE('37 + 10 − 1 = 46',[tPlusR,tPlusR,t10R,tMoinsR,t1R,t46R,t46R])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['148',tqb('A'),tqb('quarante-huit')],['147',tqb('B'),tqb('quarante-sept')],['149',tqb('C'),tqb('quarante-neuf')]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],reponse:[phraseE('128 + 20 − 1 = 147',[tPlusR2,tPlusR2,t20R2,tMoinsR2,t1R2b,t147R,t147R])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,t55_1+.8,'Ajouter<br>9, 19 ou 8');
  return { clips,FIN,titre:'Les bagues du bijoutier',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,p9,p19,p8,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      if(dansF) scene.x+=.32;
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
