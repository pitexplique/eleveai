/* ============================================================
   « 6e, 16 micros sans vidéo propre » — PAYSAGE 06 : « Défis de longueurs » (aire_longueur_defi), ceinture BLEUE, 23/12/2026.
   Voix : manim/voix/6e-longueur-defi.json (Julie −6). Socle : films/6e-sm-paysage.js (filmAlgebreP du lot 6).
   Éléonore, organisatrice de trail (t-shirt fluo, casquette, dossard) : elle balise un parcours en montagne, gare aux marmottes !
   Convertir : 12,5 km = 12 500 m ; 3 km 400 m = 3 400 m. Ordre de grandeur. Aller-retour : 2 × 2,3 = 4,6 km.
   Q1 → A (12 500 + 8 700 + 3 400 = 24 600 m = 24,6 km) ; piège : 1 000 ÷ 200 = 5 intervalles, 6 balises ;
   Q2 → B (3 000 ÷ 200 = 15 intervalles, 16 balises) ; défi : 24 600 − 18 750 = 5 850 m = 5,85 km.
   ⛔ Longueurs JUSTES (alVerifier) : 200 px/km à l'aller-retour, 20 px/km en Q1, 0,9 px/m au piège, 1/6 px/m en Q2, 36 px/km au défi.
   Pendant une question, AUCUN dessin qui donnerait la réponse. x < 512 pendant les questions. Dessins propres à ce film : préfixe smA.
   ============================================================ */
/* la question 1 est longue : carte un peu plus serrée (sinon « et choisis ! » déborde) */
{ const st=document.createElement('style'); st.textContent='body #carte .q{font-size:37px!important;line-height:1.12!important;} body #carte .choix{min-height:72px!important;}'; document.head.append(st); }
/* Éléonore, organisatrice de trail : t-shirt jaune fluo, queue de cheval, casquette, dossard ; une balise à la main */
function smAEleonore(c,x,yBas,s,T,bras='bas'){ alPerso(c,x,yBas,s,{peau:'#8d5524',cheveux:'#212529',coiffure:'queue',haut:'#c0eb75',bas:'#1c7ed6',chaussures:'#e8590c',bras,T,
  tete:c=>{ c.fillStyle='#e8590c'; c.beginPath(); c.ellipse(0,-334,46,20,0,Math.PI,0); c.fill(); c.fillRect(-46,-336,46+58,10);
    /* organisatrice (pas coureuse) : un sifflet au cou, sur son cordon rouge, et un brassard orange « ORGA » au bras gauche */
    c.strokeStyle='#e03131'; c.lineWidth=4; c.beginPath(); c.moveTo(-14,-250); c.quadraticCurveTo(-6,-205,4,-192); c.moveTo(14,-250); c.quadraticCurveTo(10,-210,4,-192); c.stroke();
    c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=2; c.beginPath(); c.roundRect(-8,-194,26,14,5); c.fill(); c.stroke(); c.beginPath(); c.arc(-6,-180,7,0,7); c.fill(); c.stroke();
    c.save(); c.translate(-50,-207); c.rotate(-1.15); c.fillStyle='#fd7e14'; c.fillRect(-16,-11,32,22); c.fillStyle='#fff'; c.font='bold 11px sans-serif'; c.textAlign='center'; c.textBaseline='middle'; c.fillText('ORGA',0,1); c.restore(); },
  outil:(c,x,y)=>{ c.strokeStyle='#868e96'; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(x,y+40); c.lineTo(x,y-50); c.stroke();
    c.fillStyle='#e03131'; c.beginPath(); c.moveTo(x,y-50); c.lineTo(x+40,y-38); c.lineTo(x,y-24); c.closePath(); c.fill(); }}); }
/* Une balise de trail : piquet planté en (x, yBas), fanion rouge et blanc, hauteur h */
function smABalise(c,x,yBas,h=80,{coul='#e03131',alpha=1,brille=false,gauche=false}={}){ if(alpha<=0) return; c.save(); c.globalAlpha=alpha;
  if(gauche){ c.translate(2*x,0); c.scale(-1,1); }
  if(brille){ c.fillStyle='rgba(255,212,59,.35)'; c.beginPath(); c.arc(x,yBas-h*.55,h*.6,0,7); c.fill(); }
  c.strokeStyle='#ced4da'; c.lineWidth=Math.max(3,h/16); c.lineCap='round'; c.beginPath(); c.moveTo(x,yBas); c.lineTo(x,yBas-h); c.stroke();
  c.fillStyle=coul; c.beginPath(); c.moveTo(x,yBas-h); c.lineTo(x+h*.45,yBas-h*.86); c.lineTo(x,yBas-h*.72); c.closePath(); c.fill();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.moveTo(x,yBas-h*.86); c.lineTo(x+h*.22,yBas-h*.82); c.lineTo(x,yBas-h*.78); c.closePath(); c.fill(); c.restore(); }
/* Une marmotte dressée sur ses pattes arrière : pattes en (x, yBas), taille s (1 → ≈ 110 px) */
function smAMarmotte(c,x,yBas,s=1,T=0){ c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#a47148'; c.strokeStyle='#5c3d1e'; c.lineWidth=3;
  c.beginPath(); c.ellipse(0,-45,30,45,0,0,7); c.fill(); c.stroke(); c.fillStyle='#d9b38c'; c.beginPath(); c.ellipse(0,-38,17,30,0,0,7); c.fill();
  c.fillStyle='#a47148'; c.beginPath(); c.ellipse(0,-98,24,20,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.arc(-16,-114,6,0,7); c.arc(16,-114,6,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-9,-102,3.5,0,7); c.arc(9,-102,3.5,0,7); c.fill(); c.beginPath(); c.ellipse(0,-92,5,3.5,0,0,7); c.fill();
  c.fillStyle='#f8f9fa'; c.fillRect(-4,-87,3.5,6); c.fillRect(.5,-87,3.5,6);
  const b=Math.sin(T*4)*3; c.strokeStyle='#5c3d1e'; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(-14,-70); c.lineTo(-6,-60+b); c.moveTo(14,-70); c.lineTo(6,-60+b); c.stroke();
  c.fillStyle='#5c3d1e'; c.beginPath(); c.ellipse(-14,-2,11,5,0,0,7); c.ellipse(14,-2,11,5,0,0,7); c.fill(); c.restore(); }
/* Des montagnes au fond : de x1 à x2, sol à yBas */
function smAMontagnes(c,x1,x2,yBas,hm=300){ const w=x2-x1; c.fillStyle='#495057'; c.beginPath(); c.moveTo(x1,yBas); c.lineTo(x1+w*.25,yBas-hm); c.lineTo(x1+w*.45,yBas-hm*.55); c.lineTo(x1+w*.7,yBas-hm*1.1); c.lineTo(x2,yBas); c.closePath(); c.fill();
  c.fillStyle='#f8f9fa'; for(const [px,ph] of [[.25,1],[.7,1.1]]){ const cx=x1+w*px, cy=yBas-hm*ph; c.beginPath(); c.moveTo(cx,cy); c.lineTo(cx+34,cy+44); c.lineTo(cx+12,cy+36); c.lineTo(cx-8,cy+48); c.lineTo(cx-30,cy+40); c.closePath(); c.fill(); }
  c.fillStyle='#2b8a3e'; c.fillRect(x1,yBas,w,20); }
/* Une flèche horizontale de x1 vers x2 */
function smAFlecheH(c,x1,x2,y,u=1,coul=AL_TOTAL,lw=7){ if(u<=0) return; u=Math.min(1,u); const x=x1+(x2-x1)*u, s=Math.sign(x2-x1);
  c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.beginPath(); c.moveTo(x1,y); c.lineTo(x-s*lw*2,y); c.stroke();
  c.beginPath(); c.moveTo(x,y); c.lineTo(x-s*lw*3.2,y-lw*2.2); c.lineTo(x-s*lw*3.2,y+lw*2.2); c.closePath(); c.fill(); }

/* rsLigne avec un peu plus d'air entre les morceaux, et un « pop » plus doux : le « = » ne touche jamais le résultat qui grossit */
function smALigne(c,T,items,x,y,taille,coul=AL_BLANC){
  c.font=`800 ${taille}px "Segoe UI"`; const g=taille*.42;
  const ws=items.map(it=>(c.font=`800 ${taille}px "Segoe UI"`,c.measureText(it.s).width));
  const W=ws.reduce((a,b)=>a+b,0)+g*(items.length-1); let xx=x-W/2;
  items.forEach((it,i)=>{ const w=ws[i], cx=xx+w/2; xx+=w+g; if(it.t!=null&&T<it.t) return;
    const z=it.t!=null?Math.min(1.06,alZ(T,it.t)):1; ecrire(c,it.s,cx,y,taille*z,it.coul||coul); });
  return W; }

FILMS['longueur-defi']=function(outils){
  const DUR={'00-garde':11.035,'01-situation':12.86,'02-convertir':17.79,'03-ordre':8.435,'04-aller-retour':12.34,'05-question':25.81,'05b-reponse':24.535,
    '06-piege':19.1,'07-question':22.135,'07b-reponse':14.75,'08-defi':17,'08b-correction':16.14,'09-finale':17.03,'10-abonne':6.1};
  const V=rsVoix(); let S0=null; const K=(cl,i)=>V.K(S0.A)(cl,i);
  const zz=alZ, ap=alAp, JA=AL_TOTAL, OK=AL_OK, RO=AL_FAUX, BL=AL_BAR_T;
  const N='\u00a0';
  const ph=(txt,...ts)=>[ts[0],ts[ts.length-1],txt,ts];
  const KA=200, K1=20, KP=.9, K2=1/6, KD=36;
  alVerifier(KA,[[460,2.3,'aller'],[920,4.6,'aller-retour']],'trail aller-retour');
  alVerifier(K1,[[250,12.5,'étape 1'],[174,8.7,'étape 2'],[68,3.4,'étape 3'],[492,24.6,'total']],'trail Q1');
  alVerifier(KP,[[900,1000,'1 km'],[180,200,'200 m']],'trail piège'); alVerifier(K2,[[500,3000,'montée'],[200/6,200,'200 m']],'trail Q2');
  alVerifier(KD,[[885.6,24.6,'trail'],[675,18.75,'parcouru'],[210.6,5.85,'reste']],'trail défi');
  const E=['#ffd43b','#69db7c','#74c0fc'];
  /* le trail du défi : une barre de 24,6 km, la partie parcourue, le coureur */
  const trail=(c,T,x,y,{tP=0,tR=null}={})=>{ alBarre(c,x,y,24.6*KD,50,{coul:'#868e96'});
    if(T>=tP) alBarre(c,x,y,18.75*KD*Math.min(1,ap(T,tP,1)),50,{coul:'#ff922b'});
    if(tR!=null&&T>=tR){ c.save(); c.globalAlpha=ap(T,tR,.4); c.strokeStyle=OK; c.lineWidth=7; c.strokeRect(x+18.75*KD,y,5.85*KD,50); c.restore(); }
    smABalise(c,x+24.6*KD,y+50,90,{coul:OK}); };

  const film=filmAlgebreP(outils,{ DUR, titre:'Défis de longueurs', ceinture:4,
    mini:`12,5${N}km + 8${N}700${N}m<br>=${N}combien${N}?`, tMini:S=>S.e1+15.5,
    questions:[
      { choix:['24,6 km',`8${N}715,9 km`,'23,6 km'], bonne:0, lettres:[1,1,1],
        phrase:S=>{ S0=S; const d=S.d('05-question'); d('Question !'); return [d('Le parcours a trois étapes :'),d('12,5 kilomètres, 8 700 mètres,'),d('et 3 kilomètres 400 mètres.'),d('Quelle est la longueur totale ?')]; },
        reponse:S=>{ S0=S; const r=i=>K('05b-reponse',i); return [ph(`12${N}500 + 8${N}700 + 3${N}400`,r(4),r(6),r(7),r(9),r(10)),ph(`= 24${N}600 m = 24,6 km.`,r(12),r(12),r(15),r(16))]; } },
      { choix:['15 balises','16 balises','150 balises'], bonne:1, lettres:[1,1,1],
        phrase:S=>{ S0=S; const d=S.d('07-question'); d('Question !'); return [d('Sur la montée finale,'),d('3 kilomètres, Éléonore'),d('plante une balise au départ,'),d('puis une tous les 200 mètres,'),d('jusqu’à l’arrivée.'),d('Combien de balises ?')]; },
        reponse:S=>{ S0=S; const r=i=>K('07b-reponse',i); return [ph(`3${N}000 ÷ 200 = 15 intervalles.`,r(2),r(5),r(7),r(8),r(8),r(8)),ph('Avec la balise du départ : 16 balises.',r(10),r(11),r(12),r(13),r(14),r(14),r(15),r(15))]; } } ],
    dessiner(c,T,S){ S0=S;
      if(T>=S.ap){ /* ce que tu as appris */
        const kf=i=>K('09-finale',i);
        alProg(c,[[kf(5),'1. tout dans la même unité']],T,528,170,56,JA);
        alProg(c,[[kf(13),'2. étape par étape']],T,528,290,56,BL);
        alProg(c,[[kf(17),'3. des piquets :'],[kf(22),'3. des piquets : les intervalles + 1']],T,528,410,56,OK);
        alProg(c,[[kf(29),'4. je vérifie :'],[kf(34),'4. je vérifie : c’est raisonnable ?']],T,528,530,56,AL_ECART);
        if(T>=kf(17)){ const x0=700, y0=640; for(let i=0;i<4;i++) smABalise(c,x0+i*90,y0,56,{alpha:ap(T,kf(19)+i*.1,.3),coul:i?'#e03131':OK}); }
        return; }
      if(T>=S.co){ /* correction : 24 600 − 18 750 = 5 850 m = 5,85 km */
        alBandeauDefi(c,T,S.co,'Correction');
        const kc=i=>K('08b-correction',i);
        if(T>=kc(1)) etiqCraie(c,'tout en mètres',528,180,56*zz(T,kc(1)),JA);
        smALigne(c,T,[{s:`24${N}600`,t:kc(4)},{s:'−',t:kc(6)},{s:`18${N}750`,t:kc(7)},{s:'=',t:kc(9)},{s:`5${N}850 m`,t:kc(9),coul:OK}],528,300,80);
        smALigne(c,T,[{s:`5${N}850 m`,t:kc(12)},{s:'=',t:kc(13)},{s:'5,85 km',t:kc(13),coul:OK}],528,410,76);
        trail(c,T,60,500,{tP:-1,tR:kc(9)});
        if(T>=kc(13)) ecrire(c,'5,85 km',60+18.75*KD+5.85*KD/2,600,40,OK);
        if(T>=kc(17)) smAMarmotte(c,1065,700,1.2,T);
        return; }
      if(T>=S.de){ /* le défi : un coureur a parcouru 18 km 750 m sur 24,6 km */
        alBandeauDefi(c,T,S.de);
        const kd=i=>K('08-defi',i);
        if(T>=kd(4)) trail(c,T,60,320,{tP:kd(9)});
        if(T>=kd(9)) smALigne(c,T,[{s:'déjà :',t:kd(9)},{s:'18 km',t:kd(9)},{s:'750 m',t:kd(11)}],60+18.75*KD/2,260,50,'#ff922b');
        if(T>=kd(15)) rsCote(c,60,60+24.6*KD,410,'24,6 km',{dir:1,ecart:40,taille:46,coul:AL_BLANC,u:ap(T,kd(15),.4)});
        if(T>=kd(19)) etiqCraie(c,'il reste ? m',528,530,56*zz(T,kd(19)),OK);
        if(T>=kd(24)) etiqCraie(c,'puis ? km',860,530,56*zz(T,kd(24)),OK);
        if(T>=kd(4)){ /* la marmotte sur son rocher herbeux, au bout du trail */ c.fillStyle='#868e96'; c.beginPath(); c.ellipse(1050,312,70,22,0,0,7); c.fill(); c.fillStyle='#2b8a3e'; c.beginPath(); c.ellipse(1050,300,72,12,0,0,7); c.fill(); smAMarmotte(c,1050,302,1.2,T); }
        smAEleonore(c,-40,705,.75,T,'bas');
        return; }
      if(T>=S.q2){ /* question 2 : la montée finale de 3 km, une balise au départ puis tous les 200 m ; réponse : 15 intervalles, 16 balises */
        const kq=i=>K('07-question',i), kr=i=>K('07b-reponse',i);
        if(T<S.r2){ smAEleonore(c,-20,705,.9,T,'bas');
          c.strokeStyle='#8c6239'; c.lineWidth=10; c.lineCap='round'; c.beginPath(); c.moveTo(130,520); c.lineTo(470,250); c.stroke();
          if(T>=kq(5)) etiqCraie(c,'montée : 3 km',240,105,52*zz(T,kq(5)),JA);
          if(T>=kq(10)){ smABalise(c,130,520,80,{alpha:ap(T,kq(10),.3)}); etiqCraie(c,'départ',150,580,40,AL_BLANC); }
          if(T>=kq(17)) etiqCraie(c,'puis tous les 200 m',300,640,46*zz(T,kq(17)),AL_BLANC);
          if(T>=kq(20)){ smABalise(c,470,250,80,{coul:OK}); etiqCraie(c,'arrivée',392,212,40,AL_BLANC); }
          if(T>=kq(23)) etiqCraie(c,'? balises',385,445,52*zz(T,kq(23)),OK);
          return; }
        smALigne(c,T,[{s:`3${N}000`,t:kr(2)},{s:'÷',t:kr(5)},{s:'200',t:kr(7)},{s:'=',t:kr(8)},{s:'15',t:kr(8),coul:JA}],206,80,62);
        if(T>=kr(8)) etiqCraie(c,'intervalles',206,150,40,JA);
        const x=-60, y=320; c.strokeStyle='#8c6239'; c.lineWidth=8; c.beginPath(); c.moveTo(x,y); c.lineTo(x+3000*K2,y); c.stroke();
        for(let i=1;i<=15;i++) if(T>=kr(8)) smABalise(c,x+i*200*K2,y,50,{alpha:ap(T,kr(8)+i*.05,.2),coul:i===15?OK:'#e03131',gauche:i===15});
        if(T>=kr(12)) smABalise(c,x,y,50,{coul:'#ffd43b',alpha:ap(T,kr(12),.3)});
        if(T>=kr(4)) rsCote(c,x,x+3000*K2,y+30,`3${N}000 m`,{dir:1,ecart:40,taille:40,coul:AL_BLANC});
        smALigne(c,T,[{s:'15 + 1',t:kr(10)},{s:'=',t:kr(15)},{s:'16 balises',t:kr(15),coul:OK}],206,460,60);
        if(T>=kr(17)) etiqCraie(c,'A : oublie la 1ʳᵉ ✗',206,560,44*zz(T,kr(17)),RO);
        if(T>=kr(21)) etiqCraie(c,'C : ÷ 20 au lieu de ÷ 200 ✗',206,645,40*zz(T,kr(21)),RO);
        return; }
      if(T>=S.pi){ /* le piège : des balises tous les 200 m sur 1 km : 5 intervalles, mais 6 balises */
        alBandeauPiege(c,T,S.pi);
        const kp=i=>K('06-piege',i), x=80, y=300;
        if(T>=kp(3)){ c.strokeStyle='#8c6239'; c.lineWidth=10; c.lineCap='round'; c.beginPath(); c.moveTo(x,y); c.lineTo(x+1000*KP*Math.min(1,ap(T,kp(3),.8)),y); c.stroke(); }
        for(let i=1;i<=5;i++) if(T>=kp(4)) smABalise(c,x+i*200*KP,y,80,{alpha:ap(T,kp(4)+i*.1,.3)});
        if(T>=kp(7)&&T<kp(23)) rsCote(c,x,x+200*KP,y-110,'200 m',{dir:-1,ecart:30,taille:42,coul:AL_BLANC,u:ap(T,kp(7),.4)});
        if(T>=kp(10)) rsCote(c,x,x+1000*KP,y+30,'1 km',{dir:1,ecart:40,taille:46,coul:JA,u:ap(T,kp(10),.4)});
        if(T>=kp(16)) for(let i=0;i<5;i++){ const t=kp(16)+i*.15; if(T>=t){ c.fillStyle='rgba(116,192,252,.3)'; c.fillRect(x+i*200*KP+8,y-26,200*KP-16,22); ecrire(c,String(i+1),x+i*200*KP+100*KP,y-50,36,'#74c0fc'); } }
        smALigne(c,T,[{s:`1${N}000 ÷ 200`,t:kp(12)},{s:'=',t:kp(16)},{s:'5 intervalles',t:kp(16),coul:'#74c0fc'}],528,470,66);
        if(T>=kp(23)) smABalise(c,x,y,80,{coul:OK,alpha:ap(T,kp(23),.3)});
        if(T>=kp(23)) etiqCraie(c,'+ la balise du départ',300,170,42*zz(T,kp(23)),OK);
        smALigne(c,T,[{s:'5 + 1',t:kp(26)},{s:'=',t:kp(26)},{s:'6 balises',t:kp(26),coul:OK}],528,570,66);
        if(T>=kp(32)) etiqCraie(c,'balises = piquets',300,660,44*zz(T,kp(32)),'#e03131');
        if(T>=kp(34)) etiqCraie(c,'intervalles = espaces',780,660,44*zz(T,kp(34)),'#74c0fc');
        return; }
      if(T>=S.q1){ /* question 1 : trois étapes 12,5 km, 8 700 m, 3 km 400 m ; réponse : tout en mètres, 24 600 m = 24,6 km */
        const kq=i=>K('05-question',i), kr=i=>K('05b-reponse',i);
        if(T<S.r1){ smAEleonore(c,-20,705,.9,T,'montre');
          /* chaque bandeau s'écrit mot par mot, au fil de la voix */
          const etapes=[[[kq(6),'12,5'],[kq(7),'km']],[[kq(8),`8${N}700 m`]],[[kq(12),'3 km'],[kq(14),'400 m']]];
          etapes.forEach((mots,i)=>{ if(T<mots[0][0]) return; const y=130+i*120; c.fillStyle=E[i]; c.beginPath(); c.roundRect(80,y-42,410,84,14); c.fill();
            ecrire(c,'étape '+(i+1),150,y,26,'#212529');
            /* les morceaux, séparés d'une seule espace normale : la place de chacun est celle du texte fini */
            c.font='800 36px "Segoe UI"'; const tout=mots.map(m=>m[1]).join(' '); let xx=365-c.measureText(tout).width/2;
            mots.forEach(([t,m],k)=>{ c.font='800 36px "Segoe UI"'; const w=c.measureText(m+(k<mots.length-1?' ':'')).width; if(T>=t) ecrire(c,m,xx,y,36,'#212529','left'); xx+=w; }); });
          if(T>=kq(16)) etiqCraie(c,'en tout : ?',300,520,54*zz(T,kq(16)),OK);
          return; }
        if(T>=kr(2)) etiqCraie(c,'en mètres',206,70,48*zz(T,kr(2)),JA);
        smALigne(c,T,[{s:`12${N}500`,t:kr(4),coul:E[0]},{s:'+',t:kr(6)},{s:`8${N}700`,t:kr(7),coul:E[1]},{s:'+',t:kr(9)},{s:`3${N}400`,t:kr(10),coul:E[2]}],206,160,50);
        smALigne(c,T,[{s:'=',t:kr(12)},{s:`24${N}600 m`,t:kr(12)},{s:'=',t:kr(16)},{s:'24,6 km',t:kr(16),coul:OK}],206,245,52);
        const x=-40, y=300; let xx=x; [[12.5,kr(4)],[8.7,kr(7)],[3.4,kr(10)]].forEach(([l,t],i)=>{ if(T>=t) alBarre(c,xx,y,l*K1,44,{coul:E[i]}); xx+=l*K1; });
        if(T>=kr(16)) rsCote(c,x,x+24.6*K1,y+66,'24,6 km',{dir:1,ecart:38,taille:40,coul:OK,u:ap(T,kr(16),.4)});
        if(T>=kr(18)) smALigne(c,T,[{s:'B :',t:kr(18),coul:RO},{s:`8${N}715 km ✗`,t:kr(27),coul:RO}],206,478,46);
        if(T>=kr(33)) etiqCraie(c,'plus que l’Atlantique !',206,545,40*zz(T,kr(33)),RO);
        if(T>=kr(37)) etiqCraie(c,'C : oublie une retenue ✗',206,635,42*zz(T,kr(37)),RO);
        return; }
      if(T>=S.e3){ /* l'aller-retour au lac : 2 × 2,3 = 4,6 km, à l'échelle 200 px/km */
        const ka=i=>K('04-aller-retour',i), x=100;
        smAMontagnes(c,560,1130,300,200);
        c.fillStyle='#339af0'; c.beginPath(); c.ellipse(880,110,90,26,0,0,7); c.fill(); if(T>=ka(4)) etiqCraie(c,'le lac',880,60,40*zz(T,ka(4)),AL_BLANC);
        if(T>=ka(1)){ c.strokeStyle='#8c6239'; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(600,300); c.quadraticCurveTo(720,200,860,140); c.stroke(); }
        if(T>=ka(6)){ alBarre(c,x,400,2.3*KA,56,{coul:'#ff922b',txt:'aller : 2,3 km',taille:36,u:ap(T,ka(6),.8)}); smAFlecheH(c,x,x+2.3*KA,480,ap(T,ka(6),.8),'#ff922b'); }
        if(T>=ka(9)){ alBarre(c,x+2.3*KA,400,2.3*KA,56,{coul:'#4dabf7',txt:'retour : 2,3 km',taille:36,u:ap(T,ka(9),.8)}); smAFlecheH(c,x+2.3*KA+2.3*KA,x+2.3*KA,480,ap(T,ka(9),.8),'#4dabf7'); }
        if(T>=ka(14)) rsCote(c,x,x+4.6*KA,400,'',{dir:-1,ecart:30,coul:JA,u:ap(T,ka(14),.4)});
        smALigne(c,T,[{s:'2 × 2,3',t:ka(15)},{s:'=',t:ka(18)},{s:'4,6 km',t:ka(18),coul:OK}],528,600,80);
        return; }
      if(T>=S.e2){ /* l'ordre de grandeur : quelques dizaines de km, pas des milliers */
        const ko=i=>K('03-ordre',i);
        if(T>=ko(6)) etiqCraie(c,'ordre de grandeur',528,90,62*zz(T,ko(6)),JA);
        smAMontagnes(c,220,1120,690,280);
        if(T>=ko(9)) smAEleonore(c,50,705,.9,T,'bas');
        if(T>=ko(12)) etiqCraie(c,'quelques dizaines de km ✓',600,200,48*zz(T,ko(12)),OK);
        if(T>=ko(16)){ etiqCraie(c,'des milliers de km ✗',600,300,48*zz(T,ko(16)),RO); }
        return; }
      if(T>=S.e1){ /* convertir : tout dans la même unité ; 1 km = 1 000 m ; 12,5 km = 12 500 m ; 3 km 400 m = 3 400 m */
        const kc=i=>K('02-convertir',i);
        if(T>=kc(9)) etiqCraie(c,'la même unité',528,80,62*zz(T,kc(9)),JA);
        smALigne(c,T,[{s:'1 km',t:kc(11)},{s:'=',t:kc(13)},{s:`1${N}000 m`,t:kc(14),coul:JA}],528,190,80);
        smALigne(c,T,[{s:'12,5 km',t:kc(17),coul:E[0]},{s:'=',t:kc(19)},{s:`12${N}500 m`,t:kc(20),coul:OK}],528,320,80);
        smALigne(c,T,[{s:'3 km',t:kc(23),coul:E[2]},{s:'400 m',t:kc(26),coul:E[2]},{s:'=',t:kc(28)},{s:`3${N}400 m`,t:kc(29),coul:OK}],528,560,80);
        if(T>=kc(20)){ /* une flèche courbe de « 12,5 km » vers « 12 500 m », avec « × 1 000 » dessous : les km deviennent des m */
          c.font='800 80px "Segoe UI"'; const w1=c.measureText('12,5 km').width, w2=c.measureText('=').width, w3=c.measureText(`12${N}500 m`).width, g=80*.42;
          const W=w1+w2+w3+2*g, x1=528-W/2+w1/2, x3=528+W/2-w3/2, u=ap(T,kc(20),.5);
          c.save(); c.globalAlpha=u; c.strokeStyle=JA; c.fillStyle=JA; c.lineWidth=6; c.lineCap='round';
          c.beginPath(); c.moveTo(x1,368); c.quadraticCurveTo((x1+x3)/2,430,x3-4,374); c.stroke();
          c.beginPath(); c.moveTo(x3,366); c.lineTo(x3-24,376); c.lineTo(x3-6,392); c.closePath(); c.fill();
          etiqCraie(c,`× 1${N}000`,(x1+x3)/2,452,50,JA); c.restore(); }
        return; }
      if(T>=S.sit-.35){ /* Éléonore balise un trail en montagne ; gare aux marmottes */
        const ks=i=>K('01-situation',i);
        smAMontagnes(c,300,1130,560,320);
        c.fillStyle='#2f6b3a'; c.beginPath(); c.moveTo(300,580); c.lineTo(1150,580); c.lineTo(1150,720); c.lineTo(300,720); c.closePath(); c.fill();
        c.strokeStyle='#8c6239'; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(330,700); c.quadraticCurveTo(620,620,720,520); c.quadraticCurveTo(820,420,960,330); c.stroke();
        smAEleonore(c,90,705,1.25,T,T>=ks(14)&&T<ks(22)?'montre':'bas');
        if(T>=ks(4)) etiqCraie(c,'organisatrice de trail',320,90,50*zz(T,ks(4)),JA);
        if(T>=ks(9)) etiqCraie(c,'une course en montagne',320,150,42*zz(T,ks(9)),AL_BLANC);
        if(T>=ks(15)) for(const [i,[bx,by]] of [[430,676],[600,625],[720,520],[850,410],[960,330]].entries()) smABalise(c,bx,by,70,{alpha:ap(T,ks(15)+i*.15,.3)});
        if(T>=ks(24)){ smAMarmotte(c,1065,700,1.4,T); etiqCraie(c,'attention !',868,655,40*zz(T,ks(24)),RO); }
        return; }
    } });
  /* 23/12 (défaut de socle réglé EN LOCAL) : dans la fin (« Entraîne-toi… »), la main gauche, levée au repos, sortait par le bord gauche de l'écran ;
     ici elle redescend près du corps, à la hanche (la main droite garde son geste, loin du cadre blanc) */
  { const j0=film.jouer, tF=film.cuts[film.cuts.length-1];
    film.jouer=function(P,T,cam){ const r=j0.apply(this,arguments); if(T>=tF&&!window.MINI){ P.mg.set(-.55,1.86,.36); P.cg.set(-.7,1.6,.12); } return r; }; }
  V.rendre();
  return film;
};
