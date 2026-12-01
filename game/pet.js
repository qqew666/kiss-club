import * as THREE from './vendor/three.module.min.js';

const color = (value, roughness = .68) => new THREE.MeshStandardMaterial({ color: value, roughness });
const flat = (value) => new THREE.MeshBasicMaterial({ color: value });
const ink = flat(0x39263e);
const white = flat(0xfff9ff);
const pink = color(0xff90bc);
const earPink = color(0xf1d3e2);
const deepPink = color(0xf16ca7, .45);
const berry = color(0xb72d77);
const blush = color(0xffa8cd);
const cheekRed = flat(0xe6435c);
const purple = color(0xb484e8);
const palePurple = color(0xe4c6ff);
const gold = color(0xffc653, .42);
const mint = color(0x86d9bd);
const darkMint = color(0x58ab99);
const scarf = color(0xc35b8d);
const scarfTrim = color(0xffb0ce);
const knit = color(0x50313c);
const darkKnit = color(0x38252e);
const silver = color(0xe1d7d2, .28);
const sphere = new THREE.SphereGeometry(1, 28, 20);
const sides = [-1, 1];
const point = (coordinates) => new THREE.Vector3(...coordinates);

function mesh(group, geometry, material, x = 0, y = 0, z = 0) {
  const part = new THREE.Mesh(geometry, material);
  part.position.set(x, y, z);
  group.add(part);
  return part;
}

function pivot(parent, ...position) {
  const group = new THREE.Group();
  group.position.set(...position);
  parent.add(group);
  return group;
}

function oval(group, material, x, y, z, width, height, depth, tilt = 0) {
  const part = mesh(group, sphere, material, x, y, z);
  part.scale.set(width, height, depth);
  part.rotation.z = tilt;
  return part;
}

function tube(group, material, coordinates, radii, segments = 24, radialSegments = 12) {
  const curve = new THREE.CatmullRomCurve3(coordinates.map(point));
  const geometry = new THREE.TubeGeometry(curve, segments, 1, radialSegments, false);
  const position = geometry.attributes.position;
  const center = new THREE.Vector3();
  for (let i = 0; i <= segments; i += 1) {
    const t = i / segments;
    const sample = t * (radii.length - 1);
    const before = Math.min(Math.floor(sample), radii.length - 2);
    const radius = THREE.MathUtils.lerp(radii[before], radii[before + 1], sample - before);
    curve.getPointAt(t, center);
    for (let j = 0; j <= radialSegments; j += 1) {
      const index = i * (radialSegments + 1) + j;
      position.setXYZ(index,
        center.x + (position.getX(index) - center.x) * radius,
        center.y + (position.getY(index) - center.y) * radius,
        center.z + (position.getZ(index) - center.z) * radius);
    }
  }
  geometry.computeVertexNormals();
  // TubeGeometry splits each ring to store its UVs. Smooth the normals across that seam.
  const normals = geometry.attributes.normal;
  const seam = new THREE.Vector3();
  const other = new THREE.Vector3();
  for (let i = 0; i <= segments; i += 1) {
    const start = i * (radialSegments + 1);
    const end = start + radialSegments;
    seam.fromBufferAttribute(normals, start).add(other.fromBufferAttribute(normals, end)).normalize();
    normals.setXYZ(start, seam.x, seam.y, seam.z);
    normals.setXYZ(end, seam.x, seam.y, seam.z);
  }
  return mesh(group, geometry, material);
}

function tuft(group, material, coordinates, radius) {
  tube(group, material, coordinates, [radius, radius * .9, radius * .48, .001], 12, 10);
}

function stroke(group, material, coordinates, radius) {
  const curve = new THREE.CatmullRomCurve3(coordinates.map(point));
  mesh(group, new THREE.TubeGeometry(curve, 14, radius, 8, false), material);
  for (const end of [coordinates[0], coordinates.at(-1)]) {
    oval(group, material, ...end, radius, radius, radius);
  }
}

function relief(group, shape, material, x, y, z, depth, bevel) {
  return mesh(group, new THREE.ExtrudeGeometry(shape, {
    depth, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 4, curveSegments: 12
  }), material, x, y, z);
}

function ear(group, side, palette, isMimi) {
  const base = isMimi ? pivot(group, -.59 * side, .71, .47) : pivot(group, -.65 * side, .49, -.08);
  const shape = new THREE.Shape();
  if (isMimi) {
    shape.moveTo(.25, .156);
    shape.bezierCurveTo(.06, .29, -.39, .24, -.41, .079);
    shape.bezierCurveTo(-.412, -.067, -.24, -.35, -.106, -.394);
    shape.bezierCurveTo(.043, -.459, .107, -.145, .244, -.033);
    shape.quadraticCurveTo(.327, .071, .25, .156);
  } else {
    shape.moveTo(-.37, 0);
    shape.quadraticCurveTo(-.43, .43, -.31, .87);
    shape.quadraticCurveTo(-.26, 1.02, -.14, .91);
    shape.quadraticCurveTo(.12, .68, .43, .22);
    shape.quadraticCurveTo(.48, .11, .38, .02);
    shape.quadraticCurveTo(.02, -.17, -.37, 0);
  }
  base.scale.x = side;
  if (isMimi) {
    relief(base, shape, palette.ear, 0, 0, 0, .145, .054);
    if (side === -1) {
      for (const x of [-.162, -.079]) {
        const piercing = mesh(base, new THREE.TorusGeometry(.052, .017, 10, 24), silver, x, -.345, .204);
        piercing.rotation.y = .88;
      }
    }
  } else {
    relief(base, shape, palette.fur, 0, 0, 0, .21, .078);
    const inner = relief(base, shape, palette.ear, -.046, .13, .274, .015, .031);
    inner.scale.set(.69, .70, .68);
    tuft(base, palette.soft, [[-.24, .12, .31], [-.17, .27, .33], [-.15, .41, .32]], .084);
    tuft(base, palette.fur, [[-.18, .07, .33], [-.08, .20, .34], [-.04, .32, .33]], .069);
  }
  return base;
}

function heart(group, material, x, y, z, size, angle = 0) {
  const shape = new THREE.Shape();
  shape.moveTo(0, -.77);
  shape.bezierCurveTo(-.36, -.55, -1.02, -.17, -.98, .36);
  shape.bezierCurveTo(-.97, .87, -.36, 1.05, 0, .54);
  shape.bezierCurveTo(.36, 1.05, .97, .87, .98, .36);
  shape.bezierCurveTo(1.02, -.17, .36, -.55, 0, -.77);
  const part = relief(group, shape, material, x, y, z, .18, .065);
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
  const part = relief(group, shape, gold, x, y, z, .18, .12);
  part.scale.setScalar(size);
  part.rotation.z = angle;
}

function band(group, material, x, y, z, radius, thickness, width = 1, depth = 1) {
  const part = mesh(group, new THREE.TorusGeometry(radius, thickness, 12, 36), material, x, y, z);
  part.rotation.x = Math.PI / 2;
  part.scale.set(width, depth, 1);
  return part;
}

function makeEye(head, side, palette, isMimi) {
  const eye = pivot(head, side * .439, .095, .681);
  eye.rotation.y = side * .26;
  eye.rotation.z = isMimi ? side * .17 : 0;
  const open = pivot(eye, 0, 0, 0);
  let squint;
  if (isMimi) {
    const shape = new THREE.Shape();
    shape.moveTo(-.218, .014);
    shape.quadraticCurveTo(-.132, .201, .038, .179);
    shape.quadraticCurveTo(.189, .168, .218, -.013);
    shape.quadraticCurveTo(.155, -.133, -.017, -.141);
    shape.quadraticCurveTo(-.158, -.131, -.218, .014);
    relief(open, shape, ink, 0, 0, .075, .019, .025);
    const sclera = relief(open, shape, white, 0, -.014, .111, .005, .006);
    sclera.scale.set(.935, .84, 1);
    oval(open, palette.iris, side * -.041, -.002, .124, .122, .136, .043);
    oval(open, ink, side * -.043, .016, .151, .082, .097, .026);
    oval(open, white, -.049 + side * -.041, .058, .178, .037, .045, .011);
    stroke(open, ink, [[side * .095, .17, .124], [side * .166, .13, .117], [side * .245, .135, .090]], .023);
  } else {
    oval(open, ink, 0, .006, .047, .166, .225, .090);
    oval(open, white, -.031, .069, .132, .030, .041, .011);

    squint = pivot(eye, 0, .007, 0);
    const pupil = new THREE.Shape();
    pupil.moveTo(-.105, .135);
    pupil.lineTo(.099, .135);
    pupil.bezierCurveTo(.131, .010, .077, -.156, -.007, -.155);
    pupil.bezierCurveTo(-.092, -.149, -.120, -.013, -.105, .135);
    relief(squint, pupil, ink, side * -.063, 0, .091, .019, .009);
    stroke(squint, ink, [[-.224, .123, .073], [0, .143, .119], [.225, .136, .075]], .021);
    stroke(squint, ink, [[side * .156, .133, .093], [side * .188, .019, .092],
      [side * .176, -.095, .077]], .017);
  }

  const closed = pivot(eye, 0, 0, 0);
  stroke(closed, ink, [[-.144, .012, .086], [-.066, -.048, .108], [.032, -.061, .11], [.137, -.012, .086]], .021);
  const happy = pivot(eye, 0, 0, 0);
  stroke(happy, ink, [[-.153, -.04, .085], [-.081, .046, .105], [.013, .066, .111], [.108, .018, .095], [.159, -.057, .071]], .024);

  const brow = pivot(head, side * .45, .408, .644);
  brow.rotation.y = side * .29;
  stroke(brow, palette.brow, [[-.101, -.013, 0], [0, .025, .016], [.108, -.004, 0]], isMimi ? .031 : .018);

  return { open, closed, happy, brow, squint };
}

function makeHead(root, palette, isMimi) {
  const head = pivot(root, 0, 3.28, .03);
  head.scale.setScalar(isMimi ? .81 : .84);
  const ears = sides.map((side) => ear(head, side, palette, isMimi));
  oval(head, palette.fur, 0, 0, 0, 1.15, .96, .77);
  for (const side of sides) {
    const cheek = pivot(head, side * .652, -.198, .609);
    cheek.rotation.y = side * .40;
    if (isMimi) {
      oval(cheek, palette.blush, 0, -.021, .014, .158, .069, .024, side * .12);
      oval(head, palette.muzzle, side * .112, -.331, .694, .244, .177, .105, side * -.10);
    } else {
      stroke(cheek, cheekRed, [[-.141, -.016, .045], [-.043, .035, .066], [-.026, -.036, .067],
        [.095, .008, .053]], .021);
      tuft(head, palette.fur, [[side * .88, -.21, .12], [side * 1.10, -.25, .14],
        [side * 1.40, -.13, .13]], .268);
      tuft(head, palette.fur, [[side * .89, -.40, .12], [side * 1.10, -.46, .14],
        [side * 1.32, -.53, .10]], .243);
    }
  }

  const eyes = sides.map((side) => makeEye(head, side, palette, isMimi));
  const restingMouth = pivot(head, 0, 0, 0);
  if (isMimi) {
    stroke(restingMouth, ink, [[-.157, -.379, .794], [-.08, -.397, .803], [0, -.359, .816],
      [.077, -.354, .801]], .019);
    oval(restingMouth, ink, .040, -.417, .806, .091, .070, .026, .40);
    oval(restingMouth, palette.tongue, .064, -.427, .824, .060, .051, .022, .40);
  } else {
    stroke(restingMouth, ink, [[-.251, -.372, .702], [-.161, -.410, .707], [-.069, -.393, .720],
      [0, -.355, .723], [.107, -.390, .714], [.198, -.378, .709], [.276, -.335, .703]], .024);
  }

  const smile = pivot(head, 0, -.375, isMimi ? .768 : .695);
  oval(smile, ink, 0, 0, .018, .236, .133, .060);
  oval(smile, white, 0, .062, .069, .132, .030, .018);
  oval(smile, palette.tongue, 0, -.055, .068, .089, .042, .016);
  const surprise = pivot(head, 0, -.433, isMimi ? .783 : .695);
  oval(surprise, ink, 0, 0, .022, .100, .116, .042);
  oval(surprise, deepPink, 0, -.039, .057, .048, .031, .012);

  if (isMimi) {
    oval(head, ink, 0, -.223, .800, .055, .033, .031, -.11);
    oval(head, palette.accent, 0, .257, -.206, 1.172, .844, .716, -.08);
    oval(head, palette.accent, .017, .781, .260, .944, .352, .411, -.07);
    const hair = [
      { path: [[-.29, .89, .20], [-.54, 1.01, .28], [-.56, 1.27, .16]], size: .236 },
      { path: [[.01, .86, .32], [.41, 1.00, .25], [.76, 1.14, .15]], size: .255 },
      { path: [[-.59, .66, .37], [-.81, .59, .40], [-1.29, .73, .24]], size: .255 },
      { path: [[.62, .60, .41], [.95, .53, .40], [1.38, .71, .14]], size: .285 },
      { path: [[-.19, .87, .46], [-.48, .79, .68], [-.55, .62, .77], [-.33, .54, .77]], size: .234 },
      { path: [[.30, .77, .49], [.09, .65, .71], [-.18, .40, .735]], size: .266 },
      { path: [[.48, .81, .43], [.49, .72, .62], [.70, .49, .62]], size: .254 },
      { path: [[.78, .54, .43], [.91, .27, .56], [.87, -.04, .572], [.66, -.25, .574]], size: .260 },
      { path: [[-.75, .53, .40], [-.89, .26, .53], [-.90, -.13, .492], [-.69, -.43, .44]], size: .261 },
      { path: [[.84, .03, .12], [1.064, -.152, .18], [1.41, -.139, .04]], size: .305 },
      { path: [[.72, -.27, .10], [.94, -.44, .16], [1.33, -.44, -.02]], size: .275 },
      { path: [[-.85, .05, .06], [-1.06, -.06, .10], [-1.41, .09, -.07]], size: .291 },
      { path: [[-.75, -.25, .04], [-1.09, -.38, .13], [-1.32, -.56, .01]], size: .250 },
      { path: [[-.58, -.39, -.02], [-.82, -.57, .11], [-.97, -.69, -.02]], size: .213 },
    ];
    hair.forEach(({ path, size }, index) => tuft(head, index === 4 || index === 7 ? palette.hairLight : palette.accent, path, size));
  } else {
    oval(head, ink, -.014, -.222, .748, .069, .025, .023);
    tuft(head, palette.fur, [[.16, .80, .36], [-.08, 1.018, .39], [-.29, 1.16, .325]], .235);
    tuft(head, palette.fur, [[.073, .86, .35], [-.21, .89, .401], [-.476, .75, .379]], .180);
  }

  return { head, ears, eyes, restingMouth, smile, surprise };
}

function makeBody(root, palette, isMimi) {
  const tail = pivot(root, isMimi ? .42 : .46, 1.43, -.385);
  if (isMimi) {
    tube(tail, palette.accent, [[0, 0, -.10], [.30, .11, -.16], [.53, .28, -.16],
      [.70, .56, -.09], [.70, .73, .01]], [.19, .23, .21, .14, .005]);
  } else {
    tube(tail, palette.fur, [[0, 0, -.10], [.39, -.015, -.16], [.80, .11, -.18],
      [1.12, .39, -.16], [1.30, .79, -.09], [1.26, 1.13, -.03]],
    [.17, .235, .252, .272, .256, .218, .153, .005], 40, 16);
  }

  oval(root, palette.fur, 0, 1.96, -.055, .542, .825, .414);
  const belly = oval(root, palette.muzzle, 0, 2.13, .236, .325, .526, .188);
  const arms = sides.map((side) => {
    tube(root, palette.fur, [[side * .23, 1.56, -.006], [side * .29, 1.17, -.014],
      [side * .36, .70, .047], [side * .38, .22, .114]], [.221, .253, .224, .182]);
    oval(root, palette.fur, side * .38, .16, .225, .274, .158, .327, side * -.06);
    for (const toe of [-1, 0, 1]) {
      oval(root, palette.pads, side * .38 + toe * .075, .164, .539 - Math.abs(toe) * .007, .023, .033, .014);
    }

    const arm = pivot(root, side * .447, 2.60, .017);
    tube(arm, palette.fur, [[0, -.02, 0], [side * .13, -.37, .01],
      [side * .241, -.69, .061], [side * .269, -.93, .125]], [.145, .183, .161, .145]);
    oval(arm, palette.fur, side * .269, -.943, .128, .175, .197, .167, side * .11);
    oval(arm, palette.pads, side * .270, -.946, .276, .088, .073, .027, side * .12);
    for (const toe of [-1, 0, 1]) {
      oval(arm, palette.pads, side * .269 + toe * .061, -1.044 + Math.abs(toe) * .016, .252, .021, .023, .015);
    }
    return arm;
  });

  if (!isMimi) {
    tuft(root, palette.fur, [[-.22, 2.53, .231], [-.36, 2.44, .298], [-.55, 2.46, .245]], .164);
    tuft(root, palette.fur, [[-.21, 2.44, .220], [-.33, 2.34, .289], [-.52, 2.27, .244]], .134);
  }
  return { tail, arms, belly };
}

function sweaterSleeves(arms, fabric, trim, droppedShoulder = false) {
  arms.forEach((arm, index) => {
    const side = sides[index];
    tube(arm, fabric, [[0, droppedShoulder ? -.17 : -.011, 0], [side * .143, -.373, .009],
      [side * .228, -.639, .051], [side * .247, -.779, .079]],
    droppedShoulder ? [.19, .233, .204, .172] : [.156, .207, .185, .172]);
    band(arm, trim, side * .247, -.765, .074, .161, .032);
  });
}

function mimiSweater(group, arms) {
  const body = tube(group, knit, [[0, 2.49, -.035], [0, 2.26, -.05], [0, 1.84, -.045], [0, 1.38, -.035]],
    [.486, .564, .521, .495], 30, 24);
  body.scale.z = .86;
  band(group, darkKnit, 0, 2.46, -.029, .481, .071, 1.16, .86);
  band(group, darkKnit, 0, 1.401, -.029, .478, .056, 1.07, .89);
  oval(group, knit, 0, 2.55, -.245, .457, .199, .309);
  for (const side of sides) {
    stroke(group, darkKnit, [[side * .080, 2.469, .423], [side * .131, 2.231, .457],
      [side * .155, 2.093 - side * .045, .437]], .017);
    stroke(group, darkKnit, [[side * .134, 1.817, .405], [side * .230, 1.737, .396],
      [side * .269, 1.643, .365]], .016);
  }
  stroke(group, darkKnit, [[-.136, 1.817, .405], [0, 1.825, .419], [.136, 1.817, .405]], .014);
  sweaterSleeves(arms, knit, darkKnit, true);
}

function makeWardrobe(root, head, { arms, belly }, isMimi) {
  const outfits = {};
  for (const id of ['socks', 'bow', 'hoodie', 'star', 'glasses', 'scarf', 'flower']) {
    outfits[id] = pivot(['star', 'glasses', 'flower'].includes(id) ? head : root, 0, 0, 0);
  }
  const sleeves = arms.map((arm) => pivot(arm, 0, 0, 0));
  const collar = isMimi ? band(root, darkKnit, 0, 2.702, .035, .310, .048, 1.14, 1.11) : null;
  const charm = isMimi ? pivot(root, 0, 2.611, .416) : null;
  if (isMimi) {
    oval(charm, white, 0, 0, 0, .094, .029, .028);
    for (const side of sides) {
      oval(charm, white, side * .078, .025, 0, .045, .040, .028);
      oval(charm, white, side * .078, -.025, 0, .045, .040, .028);
    }
  }
  const baseClothes = isMimi ? pivot(root, 0, 0, 0) : null;
  const baseSleeves = isMimi ? arms.map((arm) => pivot(arm, 0, 0, 0)) : [];
  const baseSocks = isMimi ? pivot(root, 0, 0, 0) : null;
  if (isMimi) {
    oval(root, darkKnit, 0, 1.515, -.05, .520, .315, .398);
    mimiSweater(baseClothes, baseSleeves);
  }

  for (const side of sides) {
    if (isMimi) {
      tube(baseSocks, knit, [[side * .302, 1.17, -.014], [side * .36, .70, .047],
        [side * .38, .18, .115]], [.263, .242, .197]);
      oval(baseSocks, knit, side * .38, .158, .249, .289, .171, .331, side * -.06);
      band(baseSocks, darkKnit, side * .305, 1.157, -.012, .244, .038);
      band(baseSocks, white, side * .312, 1.073, -.011, .260, .016);
    }
    tube(outfits.socks, purple, [[side * .27, 1.37, -.014], [side * .316, 1.04, -.005],
      [side * .36, .70, .047], [side * .38, .16, .115]], [.263, .271, .243, .193]);
    oval(outfits.socks, purple, side * .38, .16, .254, .290, .172, .324, side * -.06);
    band(outfits.socks, palePurple, side * .273, 1.359, -.014, .252, .033);
    band(outfits.socks, palePurple, side * .285, 1.249, -.015, .255, .026);
    heart(outfits.socks, palePurple, side * .38, .27, .533, .067);
    oval(outfits.bow, deepPink, side * .145, 2.615, .399, .16, .104, .061, side * .32);
    oval(outfits.bow, berry, side * .061, 2.614, .443, .059, .027, .018, side * .21);
    stroke(outfits.hoodie, white, [[side * .14, 2.61, .330], [side * .164, 2.43, .414], [side * .172, 2.34, .432]], .017);
    const rim = mesh(outfits.glasses, new THREE.TorusGeometry(.235, .024, 12, 36), gold, side * .439, .103, .85);
    rim.scale.set(1.05, 1.17, 1);
    rim.rotation.y = side * .26;
    stroke(outfits.glasses, gold, [[side * .656, .11, .793], [side * .838, .14, .682], [side * 1.046, .14, .29]], .015);
  }
  oval(outfits.bow, pink, 0, 2.615, .466, .075, .085, .062);
  oval(outfits.hoodie, mint, 0, 2.087, -.045, .595, .672, .497);
  band(outfits.hoodie, darkMint, 0, 1.601, -.05, .450, .048, 1.02, .83);
  sweaterSleeves(sleeves, mint, darkMint);
  oval(outfits.hoodie, mint, 0, 2.659, -.158, .388, .268, .356);
  oval(outfits.hoodie, darkMint, 0, 1.865, .409, .235, .116, .074);
  stroke(outfits.glasses, gold, [[-.225, .109, .893], [0, .17, .930], [.225, .109, .893]], .019);
  star(outfits.star, .73, .66, isMimi ? .78 : .58, .174, -.31);
  star(outfits.star, .91, .50, isMimi ? .75 : .52, .093, .25);

  band(outfits.scarf, scarf, 0, 2.661, .033, .327, .075, 1.25, 1.24);
  band(outfits.scarf, scarfTrim, 0, 2.704, .033, .338, .020, 1.25, 1.25);
  oval(outfits.scarf, scarf, .194, 2.528, .435, .142, .16, .071, .31);
  oval(outfits.scarf, scarf, .247, 2.34, .442, .124, .264, .061, .27);
  heart(outfits.scarf, scarfTrim, .279, 2.233, .499, .065, .27);

  const flower = pivot(outfits.flower, -.77, .60, isMimi ? .79 : .58);
  flower.rotation.y = -.22;
  for (let i = 0; i < 5; i += 1) {
    const angle = i * 2 * Math.PI / 5;
    oval(flower, pink, Math.sin(angle) * .123, Math.cos(angle) * .123, 0, .079, .117, .045, -angle);
  }
  oval(flower, gold, 0, 0, .048, .073, .070, .035);
  oval(flower, white, -.021, .027, .075, .017, .014, .009);

  return (equipped) => {
    for (const [id, group] of Object.entries(outfits)) group.visible = equipped.includes(id);
    for (const sleeve of sleeves) sleeve.visible = outfits.hoodie.visible;
    belly.visible = !isMimi && !outfits.hoodie.visible;
    if (isMimi) {
      collar.visible = !outfits.hoodie.visible && !outfits.scarf.visible;
      charm.visible = collar.visible && !outfits.bow.visible;
      baseClothes.visible = !outfits.hoodie.visible;
      for (const sleeve of baseSleeves) sleeve.visible = baseClothes.visible;
      baseSocks.visible = !outfits.socks.visible;
    }
  };
}

function makeCharacter(scene, isMimi) {
  const palette = isMimi ? {
    fur: color(0xeeae7d, .84), muzzle: color(0xf1b383),
    ear: color(0x3e2729), accent: color(0x694331), hairLight: color(0x78513a),
    pads: color(0xb97166), blush: color(0xdd926e), tongue: flat(0xf79d72),
    iris: flat(0x795044), brow: ink
  } : {
    fur: color(0xfffaff, .84), soft: color(0xf4e8f1), muzzle: color(0xfff9ff),
    ear: earPink, pads: blush, tongue: deepPink, brow: ink
  };
  const root = pivot(scene, 0, 0, 0);
  const body = makeBody(root, palette, isMimi);
  const face = makeHead(root, palette, isMimi);
  const dress = makeWardrobe(root, face.head, body, isMimi);
  dress([]);
  return { root, ...body, ...face, dress, isMimi };
}

export function createPet(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  const scene = new THREE.Scene();
  scene.add(new THREE.HemisphereLight(0xfff6fa, 0xb191c3, 1.75));
  const key = new THREE.DirectionalLight(0xfff3ed, 2.26);
  key.position.set(-4, 6, 6);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xe7d9ff, 1.32);
  rim.position.set(4, 3, -5);
  scene.add(rim);

  const camera = new THREE.OrthographicCamera(-2, 2, 2, -2, .1, 30);
  camera.position.set(0, 3.18, 8);
  camera.lookAt(0, 2.31, 0);

  const characters = { boykisser: makeCharacter(scene, false) };
  let character = characters.boykisser;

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
  let reactionAt = -1000;
  let reactionFor = 0;
  let reaction = 'rest';
  let tapsInARow = 0;
  let angle = -.13;
  let targetAngle = -.13;

  function react(type, duration) {
    reaction = type;
    reactionAt = performance.now();
    reactionFor = duration;
  }

  renderer.setAnimationLoop((now) => {
    const { root, head, tail, arms, ears, eyes, restingMouth, smile, surprise, isMimi } = character;
    const quiet = motion.matches;
    const elapsed = Math.max(0, (now - tappedAt) / 1000);
    const reacting = now - reactionAt < reactionFor;
    const expression = reacting ? reaction : 'rest';
    const spring = elapsed < .48 && !quiet ? Math.sin(elapsed * 17) * Math.exp(-elapsed * 5) : 0;
    const greeting = expression === 'wave';
    const happy = expression === 'happy';
    const surprised = expression === 'surprised';
    const waveAge = (now - reactionAt) / reactionFor;
    const wave = greeting && !quiet ? Math.sin(Math.PI * THREE.MathUtils.clamp(waveAge, 0, 1)) : 0;

    angle = quiet ? targetAngle : angle + (targetAngle - angle) * .14;
    root.rotation.y = angle + (quiet ? 0 : .055 * Math.sin(now / 1700));
    root.scale.set(1 + spring * .095, 1 - spring * .15, 1 + spring * .06);
    root.position.y = quiet ? 0 : .025 + .025 * Math.sin(now / 570);
    head.rotation.z = (isMimi ? -.065 : .033) + (quiet ? 0 : .028 * Math.sin(now / 920) - spring * .09 + wave * .115);
    tail.rotation.z = quiet ? 0 : (happy || greeting ? .22 : .105) * Math.sin(now / (happy || greeting ? 110 : 685));
    arms[0].rotation.z = quiet ? 0 : spring * .26;
    arms[1].rotation.z = quiet ? 0 : spring * -.26 + wave * (2.12 + .25 * Math.sin(now / 68));

    const blinkPhase = now % 4320;
    const blink = !quiet && blinkPhase > 4130
      ? 1 - Math.sin(Math.PI * (blinkPhase - 4130) / 190)
      : 1;
    eyes.forEach((eye, index) => {
      const wink = greeting && index === 1;
      const squinting = eye.squint && !surprised && !greeting;
      const scale = surprised ? 1.11 : blink;
      const isOpen = !happy && !wink && scale > .18;
      eye.open.visible = isOpen && !squinting;
      eye.open.scale.y = scale;
      if (eye.squint) {
        eye.squint.visible = isOpen && squinting;
        eye.squint.scale.y = scale;
      }
      eye.closed.visible = !happy && (wink || scale <= .18);
      eye.happy.visible = happy;
      eye.brow.visible = isMimi || surprised || happy || greeting;
      eye.brow.position.y = .408 + (surprised ? .14 : happy ? .058 : wink ? -.035 : 0);
      eye.brow.rotation.z = surprised ? sides[index] * .12 : wink ? -.21 : sides[index] * -.09;
      ears[index].rotation.z = sides[index] * ((isMimi ? -.12 : 0) +
        (quiet ? 0 : .026 * Math.sin(now / 530) + spring * .17));
    });
    restingMouth.visible = !happy && !greeting && !surprised;
    smile.visible = happy || greeting;
    surprise.visible = surprised;
    renderer.render(scene, camera);
  });

  return {
    tap(levelUp) {
      const now = performance.now();
      tapsInARow = now - tappedAt < 500 ? tapsInARow + 1 : 1;
      tappedAt = now;
      if (levelUp) react('surprised', 850);
      else if (reaction !== 'surprised' || now - reactionAt >= reactionFor) react('happy', tapsInARow >= 4 ? 730 : 430);
    },
    react(type) { react(type, type === 'wave' ? 1250 : 1050); },
    rotate(distance) { targetAngle += distance * .014; },
    select(id) {
      character.root.visible = false;
      characters[id] ??= makeCharacter(scene, id === 'mimi');
      character = characters[id];
      character.root.visible = true;
      character.root.rotation.y = angle = targetAngle = -.13;
      reactionFor = 0;
      tappedAt = -1000;
      tapsInARow = 0;
    },
    dress(equipped) { character.dress(equipped); }
  };
}
