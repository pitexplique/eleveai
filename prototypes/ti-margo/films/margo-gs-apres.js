/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 10 : « Le cache-cache de la forêt » (notion « La comptine des nombres »,
   micro gs_comptine_apres), 16/12/2026. Voix (« Go, lance » du 16/12) : manim/voix/margo-gs-apres-short.json.
   Ti Margo compte les yeux fermés et s'arrête à quatorze. Q : quel nombre après ? A 15, B 13, C 16 → A. Parents : onze.
   GRANDS DESSINS (16/12 au soir) : lapins, buissons et bulles agrandis.
   Ceinture blanche. Compte à rebours 10 s. Rien à lire sauf les chiffres.
   ============================================================ */
FILMS['apres']=function(outils){
  const NBSP='\u00A0';
  const DUR={'00-accroche':8.32,'01-question':16.815,'01b-reponse':19.55,'02-commentaire':10.37,'03-abonne':6.1};
  const K=kitCT(outils,DUR,{'00-accroche':1.2,'01-question':10.4,'01b-reponse':1.4,'02-commentaire':1.6},false);
  const {clips,FIN,tab,m,question}=K, [acc,q,r,com,f]=K.t;
  const m0=m('00-accroche'), tForet=m0('forêt'), tLapins=m0('lapins'), tFerme=m0('ferme'), tCompte=m0('compte');
  const mq=m('01-question'), t14q=mq('quatorze');
  const mr=m('01b-reponse'), t14=mr('quatorze'), t15=mr('quinze'), tCest=mr('quinze',2), t13=mr('treize'), t16=mr('seize'), tSaute=mr('sauté'), t16b=mr('seize',2), t17=mr('dix-sept'), t18=mr('dix-huit'), t19=mr('dix-neuf'), t20=mr('vingt'), tJarrive=mr("j'arrive");
  const mc=m('02-commentaire'), t11=mc('onze'), tCont=mc('continuer'), tEcrivez=mc('Écrivez');
  const finTitre=tForet-.3;

  /* ---------- dessins locaux (suffixe AS) ---------- */
  function arbreAS(c,x,yBas,s,k=0){ c.fillStyle='#8a5a2b'; c.strokeStyle='#5c3d0a'; c.lineWidth=4; c.beginPath(); c.roundRect(x-18*s,yBas-190*s,36*s,190*s,8); c.fill(); c.stroke();
    c.fillStyle=['#2f9e44','#37b24d','#40c057'][k%3]; for(const [dx,dy,rr] of [[-62,-200,66],[62,-200,66],[0,-268,78],[0,-186,66]]){ c.beginPath(); c.arc(x+dx*s,yBas+dy*s,rr*s,0,7); c.fill(); } }
  function buissonAS(c,x,yBas,s){ c.fillStyle='#2b8a3e'; for(const [dx,dy,rr] of [[-70,-34,44],[70,-34,44],[-24,-58,52],[30,-56,52],[0,-28,48]]){ c.beginPath(); c.arc(x+dx*s,yBas+dy*s,rr*s,0,7); c.fill(); } c.fillRect(x-100*s,yBas-30*s,200*s,30*s); }
  function lapinAS(c,x,yBas,s,coul,{dir=1}={}){ c.save(); c.translate(x,yBas); c.scale(s*dir,s); c.fillStyle=coul; c.strokeStyle='#5c4a3a'; c.lineWidth=4;
    for(const dx of [-16,12]){ c.beginPath(); c.ellipse(dx,-178,12,44,dx<0?-.15:.12,0,7); c.fill(); c.stroke(); c.fillStyle='#ffc9c9'; c.beginPath(); c.ellipse(dx,-174,5,30,dx<0?-.15:.12,0,7); c.fill(); c.fillStyle=coul; }
    c.beginPath(); c.ellipse(0,-44,46,46,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.arc(0,-110,38,0,7); c.fill(); c.stroke();
    for(const dx of [-22,22]){ c.beginPath(); c.ellipse(dx,-6,20,10,0,0,7); c.fill(); c.stroke(); }
    c.fillStyle='#212529'; for(const dx of [-13,13]){ c.beginPath(); c.arc(dx,-116,5,0,7); c.fill(); } c.fillStyle='#f06595'; c.beginPath(); c.arc(0,-104,6,0,7); c.fill();
    c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=2; c.fillRect(-6,-96,12,11); c.strokeRect(-6,-96,12,11); c.restore(); }
  function foretAS(c){ c.fillStyle='#d3f9d8'; c.fillRect(-200,-200,1456,1120); c.fillStyle='#b2f2bb'; c.beginPath(); c.arc(200,560,340,0,7); c.arc(820,580,380,0,7); c.fill();
    [[60,.9],[240,.75],[520,.85],[800,.75],[990,.95]].forEach(([x,s],i)=>arbreAS(c,x,500,s,i)); c.fillStyle='#8ce99a'; c.fillRect(-200,490,1456,600); c.fillStyle='#69db7c'; c.fillRect(-200,600,1456,500); }
  /* trois buissons, trois lapins : cache = 0 (visible) → 1 (derrière le buisson, les oreilles dépassent) */
  const B=[[190,660],[540,690],[880,660]], LC=['#e9ecef','#d4a373','#adb5bd'];
  function lapinsAS(c,T,haut){ B.forEach(([x,y],i)=>{ const h=haut(i); lapinAS(c,x,y+110-h*118+(h>.95?-8*Math.abs(Math.sin(T*6+i)):0),1.2,LC[i]); buissonAS(c,x,y+10,1.42); c.fillStyle='#69db7c'; c.fillRect(x-162,y+9,324,200); }); c.fillStyle='#69db7c'; c.fillRect(-200,700,1456,300); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ tableCT(c,620); personneGS(c,170,712,1.5,{haut:'#1c7ed6',tablier:false,cheveux:'#5c3b1e'}); enfantE(c,860,712,1.7,{k:3,bras:.3});
      if(T>=t11) penseeCT(c,500,185,170,11,300,330,{z:zoom(T,t11,.4)}); if(T>=tCont) demandeCT(c,860,150,110,zoom(T,tCont,.4));
      tab.maj(); return; }
    foretAS(c);
    if(T<q){ /* les lapins courent se cacher */
      B.forEach(([x,y],i)=>{ const t0=tForet+.2+i*.15, u=douxE(entreE(T,tLapins-.2+i*.25,tLapins+1.4+i*.25)), x0=[345,528,711][i], d=x<x0?-1:1;
        if(u<.98) lapinAS(c,x0+(x-x0)*u,y+20-40*(1-u)-Math.abs(Math.sin(u*Math.PI*4))*46+90*Math.max(0,u-.75)*4*.6,1.2*zoom(T,t0,.4),LC[i],{dir:d}); else lapinAS(c,x,y+110,1.2,LC[i]); });
      B.forEach(([x,y])=>{ buissonAS(c,x,y+10,1.42); c.fillStyle='#69db7c'; c.fillRect(x-162,y+9,324,200); });
      c.fillStyle='#69db7c'; c.fillRect(-200,700,1456,300); tab.maj(); return; }
    if(T<r){ lapinsAS(c,T,()=>0); if(T>=t14q-.5) penseeCT(c,528,225,200,T>=t14q?14:'',150,470,{z:zoom(T,t14q-.5,.4)}); tab.maj(); return; }
    lapinsAS(c,T,i=>douxE(entreE(T,tJarrive-.2+i*.12,tJarrive+.4+i*.12)));
    /* quatre grandes cases, puis les quatre suivantes */
    const w=256,x0=19-1024*douxE(entreE(T,t17-.6,t17-.05)),v={14:t14,15:t15,13:t13,16:t16,17:t17,18:t18,19:t19,20:t20};
    bandeCT(c,T,x0,240,13,20,w,v,k=>{ if(T<t13) return k===15&&T>=t15?1:k===14&&T>=t14?.4:0; if(T<t16) return k===13?.6:k===15?.3:0; if(T<t16b-.8) return k===16?.6:k===15?.3:0;
      const der=T>=t20?20:T>=t19?19:T>=t18?18:T>=t17?17:T>=t16b?16:15; return k===der?1:k>=14&&k<der?.4:0; });
    flecheCT(c,caseCT(x0,13,w,14),caseCT(x0,13,w,15),106,T<t16||T>=t16b-.8?entreE(T,t15-.4,t15):0,{h:34});
    if(T>=tSaute-.4&&T<t16b-.8) flecheCT(c,caseCT(x0,13,w,14),caseCT(x0,13,w,16),106,entreE(T,tSaute-.4,tSaute+.2),{coul:'#868e96',h:46});
    tab.maj(); }

  const laQuestion=question({qc:'01-question',rc:'01b-reponse',bonne:0,finR:com,phrase:phraseCT(`14 …${NBSP}?`,[t14q,mq('après')]),pause:phraseCT('📣',[mq('Dis-le')]),
    choix:[[feuilleSvgCT(15,'#ffe066'),mq('quinze')],[feuilleSvgCT(13,'#b2f2bb'),mq('treize')],[feuilleSvgCT(16,'#ffc078'),mq('seize')]],reponse:phraseCT('14 → 15',[t14,t15,t15])});
  const miniD=`<svg width="330" height="300" viewBox="0 0 330 300"><rect width="330" height="300" rx="24" fill="#b2f2bb"/><path d="M80 110 a60 60 0 0 1 40 -60 a70 70 0 0 1 110 10 a50 50 0 0 1 20 90 a60 60 0 0 1 -90 20 a50 50 0 0 1 -80 -60 Z" fill="#fff" stroke="#495057" stroke-width="6"/><text x="165" y="142" font-family="Segoe UI" font-weight="900" font-size="90" fill="#1c7ed6" text-anchor="middle">14</text><circle cx="70" cy="215" r="14" fill="#fff" stroke="#495057" stroke-width="5"/><circle cx="46" cy="250" r="9" fill="#fff" stroke="#495057" stroke-width="5"/><ellipse cx="240" cy="262" rx="70" ry="40" fill="#2b8a3e"/><ellipse cx="226" cy="214" rx="9" ry="30" fill="#e9ecef" stroke="#5c4a3a" stroke-width="3"/><ellipse cx="254" cy="214" rx="9" ry="30" fill="#e9ecef" stroke="#5c4a3a" stroke-width="3"/></svg>`;
  poserMiniature(outils,q-.3,`Et après 14${NBSP}?`,miniD);
  return { clips,FIN,titre:'Le cache-cache de la forêt',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',cuts:[finTitre,q,r,com,f],question:laQuestion,
    jouer:jouerShortCT(tab,dessiner,{acc,finTitre,q,r,com,f,tFier:tJarrive-.1,tEcrivez,
      special:(P,T)=>{ /* les mains sur les yeux, pendant qu'elle compte */ if((T>=tFerme&&T<q-.1)||(T>=t14&&T<t14+.1)){ P.gesteD='ouverte'; P.paupiere=1.45; P.md.set(.42,2.78,.95); P.mg.set(-.42,2.78,.95); P.cd.set(.95,1.95,.4); P.cg.set(-.95,1.95,.4); return true; } return false; }}) };
};
