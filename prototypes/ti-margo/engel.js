/* ============================================================
   ENGEL, le chat blanc « super doux » aux yeux bleus, NEUTRE (30/11/2026, idée de Frédéric).
   Même facture que Ti Margo : Three.js, matières toon en aplats, contour.
   Calme et lisible pour CP → 6e : grosse tête ronde, grands yeux, fourrure
   en touffes (joues, poitrail, tête, queue), contour bleu ardoise.

   Utilisation dans un film (après personnage.js, donc dans films/*.js) :
     - une série « engel-… » charge ce fichier toute seule (films/engel-commun.js) ;
     - une autre série ajoute en tête de son fichier : chargerEngel();  (voir en bas)
     const engel = creerEngel();     // ⭐ la variante V (vert nature), validée le 30/11
     dans jouer(P,T,c,A) :
       Object.assign(engel.pose, { x:2, ry:-.3, salut:1 });   // ce que l'on veut changer
       engel.maj(T);                                          // à appeler à CHAQUE image
   Tout dépend de T seulement : image(T) donne toujours la même image.
   Pose (remise à zéro à chaque maj) : x, y, z, ry, taille, salut (0→1, agite la patte droite),
   montre (0→1, tend la patte gauche), montreD (0→1, montre de la patte droite, vers le haut), parle (true : la bouche bouge), jaw (0→1, bouche forcée),
   regX, regY (le regard), saut (0→1, hauteur), content (0→1, yeux plissés de plaisir), queue (0→1, la queue s'agite).
   ============================================================ */
const ENGEL_VARIANTES = {
  A: { nom:'Yeux bleus', iris:0x2f8fe0, taches:false, foulard:false },
  B: { nom:'Taches bleues', iris:0x2f8fe0, taches:true, foulard:false },
  C: { nom:'Foulard bleu', iris:0x2f8fe0, taches:false, foulard:true },
  /* ⭐ 30/11 : Engel est NEUTRE (ni fille ni garçon) : plus de rose aux oreilles ni au nez. Frédéric a choisi V, le vert nature (c'est la variante par défaut). A, B, C, G : essais non retenus. */
  V: { nom:'Vert nature', iris:0x2f8fe0, taches:false, foulard:false, oreille:0xa9cf8c, nez:0x5f8f4e },
  G: { nom:'Gris bleuté', iris:0x2f8fe0, taches:false, foulard:false, oreille:0xc3cfdf, nez:0x6f7d94 }
};

function creerEngel({ variante='V', parent=scene3d }={}){
  const V3=(x,y,z)=>new THREE.Vector3(x,y,z);
  const VAR=ENGEL_VARIANTES[variante]||ENGEL_VARIANTES.V;
  const M={
    fourrure:toon(0xf1f4fa), ventre:toon(0xffffff), rose:toon(VAR.oreille??0xf6a3bd),
    nez:toon(VAR.nez??0xf28aa8), noir:toon(0x1b2333), blanc:toon(0xffffff), iris:toon(VAR.iris), irisFonce:toon(0x14508f),
    bouche:toon(0x5a1f2b), langue:toon(0xee7d8f), moustache:new THREE.MeshBasicMaterial({color:0xa6b2c4}),
    tache:toon(0x8fb2e3), foulard:toon(0x2f7fd8), foulardFonce:toon(0x1f5fae), or:toon(0xf6c544)
  };
  const TRAIT=contour(.016,0x34507e), TRAIT_FIN=contour(.009,0x34507e);
  const P=(par,geo,mat,pos,trait=TRAIT)=>piece(par,geo,mat,pos,trait);

  const racine=new THREE.Group(); parent.add(racine);

  /* ---------- Corps ---------- */
  const corps=new THREE.Group(); racine.add(corps);
  P(corps,ell(.47,.58,.4),M.fourrure,[0,1.05,0]);
  P(corps,ell(.33,.42,.18),M.ventre,[0,.98,.26],TRAIT_FIN);
  /* le poitrail en touffes, en V sous le menton */
  for(const [x,y,z,r] of [[0,1.42,.3,.17],[-.15,1.36,.29,.14],[.15,1.36,.29,.14],[-.08,1.24,.34,.12],[.08,1.24,.34,.12],[0,1.14,.36,.1]])
    P(corps,ell(r,r*.9,r*.7),M.ventre,[x,y,z],TRAIT_FIN);
  if(VAR.taches){ tacheSurEllipsoide(corps,[0,1.05,0],[.47,.58,.4],[.55,.45,-.7],.16,M.tache); tacheSurEllipsoide(corps,[0,1.05,0],[.47,.58,.4],[-.4,-.1,-.9],.11,M.tache); }

  /* ---------- Jambes et pieds ---------- */
  const jambes=[-1,1].map(s=>new Tube(racine,t=>.15-.03*t,M.fourrure,{seg:10,rad:14,trait:TRAIT}));
  const pieds=[-1,1].map(s=>{ const g=new THREE.Group(); racine.add(g);
    P(g,ell(.2,.11,.27),M.fourrure,[0,.1,.06]);
    for(const i of [-1,0,1]) P(g,ell(.068,.06,.07,14),M.fourrure,[i*.1,.09,.3],TRAIT_FIN);
    return g; });

  /* ---------- Bras et pattes ---------- */
  const bras=[-1,1].map(()=>new Tube(racine,t=>.11-.02*t,M.fourrure,{seg:14,rad:12,trait:TRAIT}));
  const pattes=[-1,1].map(()=>{ const g=new THREE.Group(); racine.add(g);
    P(g,ell(.14,.13,.13),M.fourrure);
    for(const i of [-1,0,1]) P(g,ell(.05,.045,.05,12),M.fourrure,[i*.07,.1,.07],TRAIT_FIN);
    return g; });

  /* ---------- Queue en panache ---------- */
  const queue=new Tube(racine,t=>(t>.995?.004:.1+.07*Math.sin(t*Math.PI*.85)),M.fourrure,{seg:40,rad:14,trait:TRAIT});
  const boutQueue=P(racine,ell(.13,.13,.13),VAR.taches?M.tache:M.fourrure);

  /* ---------- Tête ---------- */
  const tete=new THREE.Group(); racine.add(tete);
  const CT=[0,0,0], RT=[.66,.54,.56];
  P(tete,ell(...RT),M.fourrure,CT);
  /* les touffes des joues, douces, vers l'extérieur et le bas */
  for(const s of [-1,1]) for(const [y,a,l] of [[-.04,.1,.17],[-.19,.45,.15],[-.31,.8,.12]]){
    const m=P(tete,ell(l,.085,.1,20),M.fourrure,[s*(.6+l*.25),y,.08]); m.rotation.set(0,s*.2,-s*a); }
  /* trois mèches sur le haut de la tête */
  for(const [x,a,l] of [[-.09,.5,.09],[0,0,.12],[.09,-.5,.09]]){
    const m=P(tete,ell(.07,l,.07,18),M.fourrure,[x,.5+l*.3,.1]); m.rotation.set(.3,0,a); }
  /* les oreilles : arrondies, l'intérieur rose */
  const oreilles=[-1,1].map(s=>{ const o=new THREE.Group(); o.position.set(s*.37,.4,-.04); o.rotation.set(-.1,0,-s*.42); tete.add(o);
    const g=new THREE.ConeGeometry(.23,.46,20); g.translate(0,.23,0); g.scale(1,1,.5);
    P(o,g,(VAR.taches&&s>0)?M.tache:M.fourrure);
    const gi=new THREE.ConeGeometry(.14,.3,16); gi.translate(0,.15,0); gi.scale(1,1,.3);
    const inte=new THREE.Mesh(gi,M.rose); inte.position.set(0,.04,.07); o.add(inte);
    return o; });
  /* la tache autour de l'œil gauche (variante B) */
  if(VAR.taches) tacheSurEllipsoide(tete,CT,RT,[-.5,.2,.84],.25,M.tache);

  /* le museau : deux coussinets, le menton, le nez rose */
  for(const s of [-1,1]) P(tete,ell(.16,.12,.12),M.ventre,[s*.11,-.2,.47],TRAIT_FIN);
  P(tete,ell(.12,.07,.09),M.ventre,[0,-.31,.45],TRAIT_FIN);
  const nez=new THREE.Mesh(ell(.075,.05,.05),M.nez); nez.position.set(0,-.1,.59); tete.add(nez);
  /* la petite bouche en « w » */
  const trait=(pts)=>{ const t=new Tube(tete,()=>.011,M.noir,{seg:8,rad:6,trait:null}); t.maj(pts.map(p=>V3(...p))); return t; };
  trait([[0,-.14,.6],[0,-.19,.6],[0,-.22,.59]]);
  for(const s of [-1,1]) trait([[0,-.22,.59],[s*.05,-.26,.585],[s*.12,-.23,.565]]);
  /* la bouche ouverte, cachée tant qu'il ne parle pas */
  const bouche=new THREE.Group(); bouche.position.set(0,-.3,.55); tete.add(bouche);
  bouche.add(new THREE.Mesh(ell(.09,.075,.03),M.bouche));
  const lg=new THREE.Mesh(ell(.055,.03,.03),M.langue); lg.position.set(0,-.035,.02); bouche.add(lg);
  /* les moustaches */
  for(const s of [-1,1]) for(const a of [-.16,0,.16]){
    const g=new THREE.CylinderGeometry(.007,.004,.5,5); g.rotateZ(Math.PI/2); g.translate(s*.25,0,0);
    const m=new THREE.Mesh(g,M.moustache); m.position.set(s*.2,-.19,.53); m.rotation.set(0,-s*.25,s*a); tete.add(m); }

  /* les yeux : grands, iris bleu, pupille en amande, deux reflets */
  const yeux=[-1,1].map(s=>{
    const o=new THREE.Group(); o.position.set(s*.26,.05,.37); o.rotation.y=s*.28; tete.add(o);
    P(o,new THREE.SphereGeometry(.2,28,20),M.blanc,null,contour(.012,0x1b2b4a));
    const globe=new THREE.Group(); o.add(globe);
    const iris=new THREE.Mesh(new THREE.SphereGeometry(.15,24,16).scale(1,1.08,.34),M.iris); iris.position.z=.165; globe.add(iris);
    const bord=new THREE.Mesh(new THREE.TorusGeometry(.145,.012,8,30),M.irisFonce); bord.position.z=.19; globe.add(bord);
    const pup=new THREE.Mesh(new THREE.SphereGeometry(.1,20,14).scale(.55,1,.3),M.noir); pup.position.z=.192; globe.add(pup);
    const e1=new THREE.Mesh(new THREE.SphereGeometry(.038,12,8),new THREE.MeshBasicMaterial({color:0xffffff})); e1.position.set(-.05,.06,.205); globe.add(e1);
    const e2=new THREE.Mesh(new THREE.SphereGeometry(.018,10,8),new THREE.MeshBasicMaterial({color:0xffffff})); e2.position.set(.05,-.05,.205); globe.add(e2);
    const paup=new THREE.Mesh(new THREE.SphereGeometry(.212,24,14,0,Math.PI*2,0,Math.PI/2),toon((VAR.taches&&s<0)?0x8fb2e3:0xf1f4fa,{side:THREE.DoubleSide})); o.add(paup);
    const bas=new THREE.Mesh(new THREE.SphereGeometry(.21,24,14,0,Math.PI*2,0,Math.PI/2),toon((VAR.taches&&s<0)?0x8fb2e3:0xf1f4fa,{side:THREE.DoubleSide})); o.add(bas);
    return {globe,paup,bas}; });

  /* le foulard bleu noué (variante C) */
  let foulard=null;
  if(VAR.foulard){ foulard=new THREE.Group(); racine.add(foulard);
    const tore=P(foulard,new THREE.TorusGeometry(.33,.085,12,32),M.foulard,[0,0,0]); tore.rotation.x=Math.PI/2; tore.scale.set(1.08,1,1);
    P(foulard,ell(.1,.08,.07),M.foulardFonce,[.12,-.03,.33]);
    for(const [x,a] of [[.06,.3],[.2,-.2]]){ const m=P(foulard,ell(.07,.14,.035,16),M.foulard,[x,-.17,.36]); m.rotation.z=a; } }

  /* ombre au sol */
  const cv=document.createElement('canvas'); cv.width=cv.height=128; const cx=cv.getContext('2d');
  const gr=cx.createRadialGradient(64,64,4,64,64,64); gr.addColorStop(0,'rgba(30,50,90,.36)'); gr.addColorStop(1,'rgba(30,50,90,0)');
  cx.fillStyle=gr; cx.fillRect(0,0,128,128);
  const ombre=new THREE.Mesh(new THREE.PlaneGeometry(2.4,1.8),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(cv),transparent:true,depthWrite:false}));
  ombre.rotation.x=-Math.PI/2; parent.add(ombre);

  const base=()=>({x:0,y:0,z:0,ry:0,taille:1,salut:0,montre:0,montreD:0,parle:false,jaw:0,regX:0,regY:0,saut:0,content:0,queue:0,ySol:0});
  const E={ racine, variante, nom:VAR.nom, pose:base(),
    maj(T){
      const p=this.pose, s=Math.sin(T*2), graine=variante.charCodeAt(0)*.37;
      const haut=p.saut*.9;
      racine.position.set(p.x,p.y+haut,p.z); racine.rotation.y=p.ry; racine.scale.setScalar(p.taille);
      ombre.visible=racine.visible; ombre.position.set(p.x,(p.ySol||0)+.004,p.z); const om=p.taille*(1-p.saut*.3); ombre.scale.set(om,om,1);
      /* la respiration, douce */
      corps.scale.set(1+.012*s,1+.018*s,1+.012*s); corps.position.y=-.02*s;
      /* la tête : un léger balancement */
      tete.position.set(0,2.12+.015*s,.04);
      tete.rotation.set(Math.sin(T*.6+graine)*.03-p.regX*.3,Math.sin(T*.45+graine)*.08+p.regY*.4,Math.sin(T*.37+graine)*.05);
      for(const [i,o] of oreilles.entries()) o.rotation.x=-.1+Math.max(0,Math.sin(T*1.3+i*2+graine)-.96)*6;
      /* les yeux : regard, clignement (déterminé par T), yeux plissés de plaisir */
      const ph=(T*.29+graine)%1, cligne=ph<.025;
      const lid=cligne?1.55:-1.05+p.content*1.75, lidBas=Math.PI+1.2-p.content*.95;
      for(const o of yeux){ o.globe.rotation.set(p.regX,p.regY,0); o.paup.rotation.x=lid; o.bas.rotation.x=lidBas; }
      /* la bouche */
      const j=p.parle?.35+.65*Math.abs(Math.sin(T*9.3)*Math.sin(T*3.7+1)):p.jaw;
      bouche.scale.set(.6+.4*j,Math.max(.01,j),1); bouche.visible=j>.03;
      /* foulard */
      if(foulard){ foulard.position.set(0,1.6+.01*s,.02); }
      /* jambes et pieds */
      jambes.forEach((jb,i)=>{ const c=i?1:-1, h=V3(c*.2,.78,0), ch=V3(c*.21,.17,.04);
        jb.maj([h,h.clone().lerp(ch,.5).add(V3(0,0,.04)),ch]); pieds[i].position.set(c*.21,0,0); pieds[i].rotation.y=c*.18; });
      /* bras et pattes */
      const ag=Math.sin(T*8)*.18*p.salut;
      const cibles=[
        V3(-.6-.35*p.montre,.92+.55*p.montre,.18+.2*p.montre),
        V3(.6+.42*p.salut+.42*p.montreD,.92+1.5*p.salut+.75*p.montreD,.18+.14*p.salut+.25*p.montreD).add(V3(ag,0,0))
      ];
      bras.forEach((b,i)=>{ const c=i?1:-1, ep=V3(c*.36,1.42+.01*s,.02), m=cibles[i];
        const coude=ep.clone().lerp(m,.5).add(V3(c*(.1+.12*(i?Math.max(p.salut,p.montreD):p.montre)),-.05-.1*(i?p.salut:0),.02));
        b.maj([ep,coude,m]); pattes[i].position.copy(m); pattes[i].rotation.set(.2,0,c*(-.2)+(i?ag*1.5:0)); });
      /* la queue en S, qui ondule lentement (et s'agite si p.queue) */
      const q=Math.sin(T*1.4+graine)*(.12+.25*p.queue), q2=Math.sin(T*1.4+graine-1)*(.12+.25*p.queue);
      const pts=[V3(0,.72,-.3),V3(.12,.55,-.62),V3(.42+q2*.5,.75,-.78),V3(.58+q,1.2,-.74),V3(.5+q*1.3,1.62,-.62),V3(.34+q*1.5,1.9,-.55)];
      queue.maj(pts); boutQueue.position.copy(pts[pts.length-1]);
      this.pose=base();
    } };
  E.maj(0);
  return E;
}

/* Pour une série qui n'est pas « engel-… » : mettre en tête de films/<série>.js la même ligne que films/engel-commun.js */
