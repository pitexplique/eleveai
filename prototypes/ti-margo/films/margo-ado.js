/* ============================================================
   ESSAI 29/11/2026 : « un Ti Margo qui a grandi » (idée de Frédéric après l'arrêt du pilote manga),
   pour les vidéos à partir de la 5e. Croquis seulement : T < 1 = Ti Margo actuel ; T ≥ 1 = Ti Margo ado.
   Rien n'est changé dans personnage.js : le film allonge les jambes (hanche plus haute), réduit un peu
   la tête et ajoute un sweat ouvert (le ventre jaune reste visible), un casque audio au cou, des baskets.
   ============================================================ */
FILMS.croquis=function(){
  const ado=[];
  const mat=c=>toon(c), add=(g,m)=>{ g.add(m); ado.push(m); return m; };
  /* la doudoune sans manches (bordeaux), ouverte devant : le ventre jaune reste visible ; des coutures en anneaux */
  const VESTE=0xa61e4d, VESTE_O=0x7a1236;
  const coque=new THREE.SphereGeometry(1,40,30,Math.PI/2+.6,Math.PI*2-1.2,.35,Math.PI-.75).scale(.43,.7,.33);
  const veste=add(tronc,new THREE.Mesh(coque,new THREE.MeshToonMaterial({color:VESTE,gradientMap:degrade,side:THREE.DoubleSide}))); veste.position.set(0,.55,0);
  for(const y of [-.36,-.1,.16,.42]){ const r=Math.sqrt(Math.max(0,1-(y/.7)**2));
    const q=add(tronc,new THREE.Mesh(new THREE.TorusGeometry(1,.012,6,40,Math.PI*2-1.3),mat(VESTE_O))); q.rotation.set(Math.PI/2,0,Math.PI/2+.65); q.scale.set(.435*r,.335*r,1); q.position.set(0,.55+y,0); }
  /* le col montant */
  const col=add(tronc,new THREE.Mesh(new THREE.CylinderGeometry(.24,.29,.16,28,1,true,Math.PI/2+.5,Math.PI*2-1),new THREE.MeshToonMaterial({color:VESTE,gradientMap:degrade,side:THREE.DoubleSide}))); col.position.set(0,1.12,0);
  /* le casque audio, SUR la tête : arceau noir, écouteurs rouges */
  const arceau=add(tete,new THREE.Mesh(new THREE.TorusGeometry(.63,.045,10,40,Math.PI),mat(0x111418))); arceau.position.set(0,.08,-.08);
  for(const s of [-1,1]){ const e=add(tete,new THREE.Mesh(new THREE.CylinderGeometry(.17,.17,.12,24),mat(0xf03e3e))); e.rotation.z=Math.PI/2; e.position.set(s*.62,.06,-.08);
    const ec=add(tete,new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,.13,20),mat(0x111418))); ec.rotation.z=Math.PI/2; ec.position.set(s*.67,.06,-.08); }
  /* les baskets : blanches, semelle grise, bande rouge ; elles cachent les doigts des pieds */
  const doigts=[];
  for(const p of [piedG,piedD]){ p.children.forEach((ch,i)=>{ if(i>0) doigts.push(ch); });
    const sh=new THREE.Group(); p.add(sh); ado.push(sh);
    piece(sh,ell(.25,.13,.38),mat(0xf8f9fa),[0,.12,.16],CONTOUR_FIN);
    piece(sh,ell(.265,.05,.4),mat(0xadb5bd),[0,.03,.16],CONTOUR_FIN);
    piece(sh,ell(.2,.035,.26),mat(0xf03e3e),[0,.2,.2],null); }
  for(const m of ado) m.traverse(o=>{ if(o.isMesh) o.renderOrder=1; });

  return { clips:[['z',999]], FIN:5, titre:'', ceinture:1, finTitre:0, groupes:[], finClip:'z',
    question:{ qc:'z', rc:'z', phrase:[], choix:[['',0,0],['',0,0],['',0,0]], bonne:0, tBon:0, cpt:999, pause:[], tete:[], reponse:[], suite:[], finR:999 },
    jouer(P,T,c){
      const grand=T>=1, pose=T>=3;
      for(const m of ado) m.visible=grand; for(const d of doigts) d.visible=!grand;
      tete.scale.setScalar(grand?.86:1);
      scene.taille=.9; scene.ry=pose?-.55:-.12; scene.x=0;
      if(grand){ const dh=.42; P.hanche+=dh; P.kneeZ=.06; P.paupiere=-.82;
        for(const k of ['mg','md','cg','cd']) P[k].y+=dh;
        if(pose){ P.gesteD='index'; P.md.set(1.02,2.72+dh+.1,.42); P.cd.set(.86,1.95+dh,.1); P.tetX=-.1; P.regX=-.2; P.regY=.25; P.tetZ=-.1; } }
      c.y=grand?2.1:1.8; c.d=grand?11:10; c.e=.1;
    } };
};
