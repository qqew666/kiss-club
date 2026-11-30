import * as THREE from './vendor/three.module.min.js';

const color = (value, roughness = .68) => new THREE.MeshStandardMaterial({ color: value, roughness });
const fur = color(0xfff9ff);
const softFur = color(0xf1dfef);
const pink = color(0xff90bc);
const deepPink = color(0xf16ca7, .45);
const berry = color(0xb72d77);
const blush = color(0xffa8cd);
const ink = new THREE.MeshBasicMaterial({ color: 0x412b49 });
const white = new THREE.MeshBasicMaterial({ color: 0xffffff });
const purple = color(0xb484e8);
const palePurple = color(0xe4c6ff);
const gold = color(0xffc653, .42);
const mint = color(0x86d9bd);
const sphere = new THREE.SphereGeometry(1, 32, 24);
const point = (coordinates) => new THREE.Vector3(...coordinates);

function mesh(group, geometry, material, x = 0, y = 0, z = 0) {
  const part = new THREE.Mesh(geometry, material);
  part.position.set(x, y, z);
  group.add(part);
  return part;
}

function oval(group, material, x, y, z, width, height, depth, tilt = 0) {
  const part = mesh(group, sphere, material, x, y, z);
  part.scale.set(width, height, depth);
  part.rotation.z = tilt;
  return part;
}

function stroke(group, material, coordinates, radius) {
  const curve = new THREE.CatmullRomCurve3(coordinates.map(point));
  mesh(group, new THREE.TubeGeometry(curve, 22, radius, 9, false), material);
  for (const end of [coordinates[0], coordinates.at(-1)]) {
    oval(group, material, ...end, radius, radius, radius);
  }
}

function ear(group, side) {
  const shape = new THREE.Shape();
  shape.moveTo(-.37, 0);
  shape.quadraticCurveTo(-.43, .43, -.31, .87);
  shape.quadraticCurveTo(-.26, 1.02, -.14, .91);
  shape.quadraticCurveTo(.12, .68, .43, .22);
  shape.quadraticCurveTo(.48, .11, .38, .02);
  shape.quadraticCurveTo(.02, -.17, -.37, 0);
  const base = mesh(group, new THREE.ExtrudeGeometry(shape, {
    depth: .23, bevelEnabled: true, bevelSize: .09, bevelThickness: .10, bevelSegments: 5, curveSegments: 16
  }), fur, .65 * -side, .48, -.10);
  base.scale.x = side;
  const inner = mesh(base, new THREE.ExtrudeGeometry(shape, {
    depth: .012, bevelEnabled: true, bevelSize: .04, bevelThickness: .035, bevelSegments: 4, curveSegments: 14
  }), pink, -.025, .13, .311);
  inner.scale.set(.67, .69, .65);
}

function heart(group, material, x, y, z, size, angle = 0) {
  const shape = new THREE.Shape();
  shape.moveTo(0, -.77);
  shape.bezierCurveTo(-.36, -.55, -1.02, -.17, -.98, .36);
  shape.bezierCurveTo(-.97, .87, -.36, 1.05, 0, .54);
  shape.bezierCurveTo(.36, 1.05, .97, .87, .98, .36);
  shape.bezierCurveTo(1.02, -.17, .36, -.55, 0, -.77);
  const part = mesh(group, new THREE.ExtrudeGeometry(shape, {
    depth: .18, bevelEnabled: true, bevelThickness: .08, bevelSize: .065, bevelSegments: 4, curveSegments: 12
  }), material, x, y, z);
  part.scale.setScalar(size);
  part.rotation.z = angle;
  return part;
}

function star(group, x, y, z, size, angle) {
  const shape = new THREE.Shape();
  for (let i = 0; i < 10; i += 1) {
    const radius = i % 2 ? .46 : .95;
    const theta = Math.PI / 2 + i * Math.PI / 5;
    const coordinate = [radius * Math.cos(theta), radius * Math.sin(theta)];
    if (i === 0) shape.moveTo(...coordinate);
    else shape.lineTo(...coordinate);
  }
  shape.closePath();
  const part = mesh(group, new THREE.ExtrudeGeometry(shape, {
    depth: .18, bevelEnabled: true, bevelThickness: .12, bevelSize: .13, bevelSegments: 4
  }), gold, x, y, z);
  part.scale.setScalar(size);
  part.rotation.z = angle;
}

export function createPet(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.NoToneMapping;

  const scene = new THREE.Scene();
  scene.add(new THREE.HemisphereLight(0xfff5ff, 0xc49acf, 2.0));
  const key = new THREE.DirectionalLight(0xfff0f8, 2.2);
  key.position.set(-4, 6, 6);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xf1dfff, 1.3);
  rim.position.set(4, 3, -5);
  scene.add(rim);

  const camera = new THREE.OrthographicCamera(-2, 2, 2, -2, .1, 30);
  camera.position.set(0, 3.18, 8);
  camera.lookAt(0, 2.31, 0);

  const root = new THREE.Group();
  scene.add(root);
  const tail = new THREE.Group();
  tail.position.set(.49, 1.41, -.43);
  tail.scale.setScalar(1.09);
  root.add(tail);
  oval(tail, softFur, .28, -.02, -.06, .48, .23, .23, .12);
  oval(tail, fur, .66, .16, -.09, .50, .26, .26, .53);
  oval(tail, fur, .94, .46, -.09, .28, .52, .26, -.43);
  oval(tail, fur, 1.03, .82, -.07, .22, .37, .22, -.22);

  oval(root, fur, 0, 1.67, -.055, .52, .47, .44);
  oval(root, fur, 0, 2.12, -.065, .53, .72, .40);
  oval(root, color(0xffedfa), 0, 2.18, .253, .31, .49, .177);
  oval(root, softFur, 0, 2.73, .00, .29, .31, .29);
  for (const side of [-1, 1]) {
    oval(root, fur, side * .28, 1.15, -.015, .253, .57, .278, side * .13);
    oval(root, fur, side * .36, .55, .055, .215, .47, .215, side * -.045);
    oval(root, fur, side * .38, .16, .225, .274, .158, .327, side * -.06);
    oval(root, fur, side * .55, 2.28, .003, .191, .45, .192, side * .30);
    oval(root, fur, side * .698, 1.89, .088, .159, .31, .186, side * .13);
    oval(root, fur, side * .72, 1.66, .142, .181, .205, .166, side * .12);
    oval(root, blush, side * .733, 1.66, .29, .078, .080, .026, side * .17);
    for (let toe = -1; toe <= 1; toe += 1) {
      oval(root, blush, side * .38 + toe * .078, .164, .541, .029, .039, .017);
    }
    oval(root, fur, side * .12, 2.63, .30, .143, .223, .134, side * -.32);
  }

  const head = new THREE.Group();
  head.position.set(0, 3.28, .03);
  head.scale.setScalar(.79);
  root.add(head);
  ear(head, 1);
  ear(head, -1);
  oval(head, fur, 0, 0, 0, 1.15, .96, .77);
  for (const side of [-1, 1]) {
    oval(head, fur, side * .91, -.32, .18, .39, .245, .33, side * .41);
    oval(head, fur, side * .93, -.46, .14, .32, .19, .25, side * .58);
    oval(head, fur, side * .20, -.36, .708, .32, .22, .145, side * -.13);
    const eye = new THREE.Group();
    eye.position.set(side * .435, .105, .687);
    eye.rotation.y = side * .26;
    eye.rotation.z = side * .19;
    head.add(eye);
    oval(eye, ink, 0, 0, .055, .155, .245, .074);
    oval(eye, white, -.047, .073, .119, .051, .067, .016);
    oval(eye, white, .053, -.052, .123, .024, .027, .012);
    const cheek = new THREE.Group();
    cheek.position.set(side * .648, -.208, .605);
    cheek.rotation.y = side * .35;
    head.add(cheek);
    oval(cheek, blush, 0, 0, .036, .211, .107, .052, side * .17);
    for (let stripe = -1; stripe <= 1; stripe += 1) {
      oval(cheek, deepPink, stripe * .073, 0, .083, .013, .040, .009, -.44);
    }
    stroke(head, ink, [[side * .055, -.292, .846], [side * .119, -.365, .870], [side * .209, -.372, .86], [side * .278, -.317, .847]], .025);
  }
  heart(head, ink, 0, -.232, .876, .087);
  oval(head, fur, -.04, .81, .335, .18, .35, .18, -.56);
  oval(head, fur, .19, .83, .278, .15, .275, .15, -.68);

  const collar = mesh(root, new THREE.TorusGeometry(.298, .043, 16, 52), pink, 0, 2.695, .035);
  collar.rotation.x = Math.PI / 2;
  collar.scale.set(1.14, 1.11, 1);
  const charm = heart(root, deepPink, 0, 2.601, .379, .091);

  const outfits = {};
  for (const id of ['socks', 'bow', 'hoodie', 'star', 'glasses']) {
    outfits[id] = new THREE.Group();
    (id === 'star' || id === 'glasses' ? head : root).add(outfits[id]);
    outfits[id].visible = false;
  }
  for (const side of [-1, 1]) {
    oval(outfits.socks, purple, side * .30, 1.02, .014, .265, .43, .29, side * .12);
    oval(outfits.socks, purple, side * .36, .54, .086, .227, .48, .224, side * -.045);
    oval(outfits.socks, purple, side * .38, .16, .254, .290, .172, .324, side * -.06);
    for (const height of [1.32, 1.22]) {
      const stripe = mesh(outfits.socks, new THREE.TorusGeometry(.233, .028, 13, 36), palePurple, side * .277, height, .027);
      stripe.rotation.x = Math.PI / 2;
      stripe.scale.set(1.04, 1.18, 1);
    }
    heart(outfits.socks, palePurple, side * .38, .27, .533, .067);
    oval(outfits.bow, deepPink, side * .145, 2.615, .399, .16, .104, .061, side * .32);
    oval(outfits.bow, berry, side * .061, 2.614, .443, .059, .027, .018, side * .21);
    oval(outfits.hoodie, mint, side * .564, 2.26, .002, .202, .446, .216, side * .30);
    oval(outfits.hoodie, mint, side * .687, 1.921, .07, .170, .29, .204, side * .13);
    const cuff = mesh(outfits.hoodie, new THREE.TorusGeometry(.15, .034, 12, 30), color(0x68baaa), side * .702, 1.737, .09);
    cuff.rotation.x = Math.PI / 2;
    stroke(outfits.hoodie, white, [[side * .14, 2.61, .325], [side * .164, 2.43, .407], [side * .172, 2.34, .418]], .017);
    const rim = mesh(outfits.glasses, new THREE.TorusGeometry(.215, .035, 15, 44), gold, side * .435, .1, .835);
    rim.scale.set(1.10, 1.18, 1);
    rim.rotation.y = side * .25;
  }
  oval(outfits.bow, pink, 0, 2.615, .466, .075, .085, .062);
  oval(outfits.hoodie, mint, 0, 2.079, -.043, .565, .622, .449);
  oval(outfits.hoodie, mint, 0, 2.659, -.158, .388, .268, .356);
  oval(outfits.hoodie, color(0x68baaa), 0, 1.865, .366, .235, .116, .068);
  stroke(outfits.glasses, gold, [[-.235,.105,.848],[0,.16,.889],[.235,.105,.848]], .029);
  star(outfits.star, .73, .66, .58, .174, -.31);
  star(outfits.star, .91, .50, .52, .093, .25);

  function resize() {
    const { width, height } = canvas.getBoundingClientRect();
    if (!width || !height) return;
    const halfHeight = Math.max(2.44, 2.07 * height / width);
    camera.top = halfHeight;
    camera.bottom = -halfHeight;
    camera.left = -halfHeight * width / height;
    camera.right = -camera.left;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
  }
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();

  let tappedAt = -1000;
  let angle = -.13;
  let targetAngle = -.13;
  renderer.setAnimationLoop((now) => {
    const elapsed = (now - tappedAt) / 1000;
    const spring = elapsed < .48 && !motion.matches ? Math.sin(elapsed * 17) * Math.exp(-elapsed * 5) : 0;
    angle += (targetAngle - angle) * .14;
    root.rotation.y = angle + (motion.matches ? 0 : .055 * Math.sin(now / 1700));
    root.scale.set(1 + spring * .095, 1 - spring * .15, 1 + spring * .06);
    root.position.y = motion.matches ? 0 : .025 + .025 * Math.sin(now / 570);
    head.rotation.z = motion.matches ? 0 : .033 * Math.sin(now / 920) - spring * .09;
    tail.rotation.z = motion.matches ? 0 : .13 * Math.sin(now / 760);
    renderer.render(scene, camera);
  });

  return {
    tap() { tappedAt = performance.now(); },
    rotate(distance) { targetAngle += distance * .014; },
    dress(equipped) {
      for (const [id, group] of Object.entries(outfits)) group.visible = equipped.includes(id);
      collar.visible = !outfits.hoodie.visible;
      charm.visible = collar.visible && !outfits.bow.visible;
    }
  };
}
