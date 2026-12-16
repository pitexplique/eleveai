/* MOYENNE SECTION 02 « Le goûter des doudous » (ms_comparer_autant) : un verre pour chaque assiette, aucun nombre dit.
   Trois doudous, trois verres ; puis quatre doudous et trois plateaux : rouge 6 verres, bleu 4, jaune 3 → le bleu, au milieu. */
FILMS['autant']=function(outils){
  const K=kitMA(outils,{'00-accroche':11.37,'01-un-pour-un':8.337,'02-autant':8.124,'03-question':17.302,'03b-reponse':16.878,'04-jeu':11.316}), {tab,q,r,j,A}=K;
  const m0=K.m('00-accroche'), tAss0=m0('assiette'), tVerre0=m0('verre'), m1=K.m('01-un-pour-un'), tV=[1,2,3].map(k=>m1('verre',k)), m2=K.m('02-autant'), tReste=m2('reste'), tAutant=m2('autant');
  const mq=K.m('03-question'), tDou=mq('doudou'), tAssQ=mq('assiette'), tEnl=mq('jenlève'), tPlat=mq('plateau');
  const mr=K.m('03b-reponse'), tBleu=mr('bleu'), tUn=mr('Un'), tRouge=mr('rouge'), tTrop=mr('trop'), tJaune=mr('jaune'), tAssez=mr('assez');
  const mj=K.m('04-jeu'), tTable=mj('table'), tVJ=mj('verre');
  const DD=['ours','lapin','elephant','chat'], X3=[215,528,841], X4=[130,395,660,925];
  const place3=k=>[X3[k]+74,512], place4=k=>[X4[k]+62,380];

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=j){ /* mettre la table : un verre pour chaque personne */
      chambreMA(c,{sol:560}); [[200,0],[528,1],[856,3]].forEach(([x,k],i)=>personneMA(c,x,560,2.9,['#e64980','#37b24d','#f08c00'][i],k));
      c.fillStyle='#c98d4f'; c.strokeStyle='#7a4a1e'; c.lineWidth=6; for(const x of [80,940]){ c.beginPath(); c.roundRect(x,470,40,210,6); c.fill(); c.stroke(); } c.beginPath(); c.roundRect(20,430,1016,64,16); c.fill(); c.stroke();
      [165,493,821].forEach((x,k)=>{ if(T>=tTable) assietteMA(c,x,450,1.05); const u=(T-tVJ-k*.6)/.7; if(u>0){ const p=volMA([-80,300],[x+98,462],u,60); verreMA(c,p[0],p[1],1.1); } }); tab.maj(); return; }
    if(T>=q){ const R=T>=r, glisse=douxE(entreE(T,tDou-.3,tDou+.7)); chambreMA(c,{sol:250}); nappeMA(c,528,352,620,86);
      DD.forEach((d,k)=>{ const x=k<3?X3[k]+(X4[k]-X3[k])*glisse:1260+(X4[3]-1260)*glisse; doudouMA(c,x,318,1.02,d);
        if(k<3||T>=tAssQ-.2) assietteMA(c,x-28,374,.92); if(k<3&&T<tEnl+.9){ c.globalAlpha=1-entreE(T,tEnl,tEnl+.8); verreMA(c,x+62,380,.9); c.globalAlpha=1; } });
      if(T>=tPlat-.6){ const P=[['#e8574b',6],['#3f8fe0',4],['#ffc933',3]], vols=[];
        P.forEach(([co,n],i)=>{ const x=182+i*346, y=580, l=!R?0:i===1?lueurMA(T,tBleu,tRouge-.4):i===0?lueurMA(T,tRouge,tTrop+1.2):lueurMA(T,tJaune,tAssez+1.2);
          haloMA(c,x,y,215,155,l); plateauMA(c,x,y,300,232,co);
          const cols=n===4?2:3, deux=n>3;
          for(let v=0;v<n;v++){ const vx=x+(v%cols-(cols-1)/2)*84, vy=y+33+(deux?(v<cols?-48:50):0);
            /* les verres de CE plateau vont devant les assiettes, puis reviennent : il en reste, ou il en manque */
            if(R&&v<4){ const a=i===1?tUn+v*.55:(i?tJaune:tRouge)+.05+v*.12, b=i===1?tRouge-.75:i===0?tJaune-.8:1e9;
              const u=Math.min(entreE(T,a,a+.7),1-entreE(T,b,b+.6)); if(u>0){ vols.push([volMA([vx,vy],place4(v),u,40),.98-.08*u]); continue; } }
            verreMA(c,vx,vy,.98,{lueur:R&&i===0&&v>=4?lueurMA(T,tTrop-.2,tTrop+1.8):0}); } });
        vols.forEach(([p,s])=>verreMA(c,p[0],p[1],s));
        /* le plateau jaune : la quatrième assiette attend un verre */
        if(R&&T>=tAssez-1.1){ haloMA(c,X4[3]+14,368,120,62,.9); assietteMA(c,X4[3]-28,374,.92); verreMA(c,X4[3]+62,380,.9,{vide:true}); } }
      tab.maj(); return; }
    /* la dînette : trois doudous, trois assiettes, le plateau de verres */
    chambreMA(c,{sol:380}); nappeMA(c,528,490,620,130); const en1=T>=A['01-un-pour-un'], en2=T>=A['02-autant'];
    X3.forEach((x,k)=>{ doudouMA(c,x,440,1.55,DD[k]); haloMA(c,x+18,490,150,78,en2?lueurMA(T,tAutant,tAutant+2.6):en1?lueurMA(T,tV[k]+.3,tV[k]+1.4):0); if(T>=tAss0-.2) assietteMA(c,x-32,508,1.2); });
    const uP=douxE(entreE(T,tVerre0-.8,tVerre0+.2)), px=-330+858*uP; haloMA(c,px,648,250,80,en2?lueurMA(T,tReste-.3,tReste+1):0); plateauMA(c,px,648,400,100,'#e7c9a0');
    for(let k=0;k<3;k++){ const u=(T-tV[k]+.35)/.95, p=volMA([px+(k-1)*108,670],place3(k),u,110); verreMA(c,p[0],p[1],1.2); }
    tab.maj(); }
  miniMA(K.silence+.1,'Un verre pour chaque doudou');
  return filmMA(K,{dessiner,tFier:tBleu}); };
