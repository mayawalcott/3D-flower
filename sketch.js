// create the world variable
var world;

function makeFlower(sx, sy, sz, scale, petalR, petalG, petalB) {

  // flower center
  var center = new AFrameP5.Sphere({
    x: sx, y: sy, z: sz,
    radius: 0.38 * scale,
    red: 255, green: 215, blue: 0 // yellow center
  });
  world.add(center);

  // simple stem
  var stemH = 6 * scale;
  var stem = new AFrameP5.Cylinder({
    x: sx,
    y: sy - stemH / 2 + 0.3 * scale,
    z: sz,
    radius: 0.14 * scale,
    height: stemH,
    red: 0, green: 100, blue: 0 // dark green stem
  });
  world.add(stem);

  // petals
  for (var i = 0; i < 5; i++) {
    var angle = i * 72 + 90; // so one petal points straight up

    var armHolder = new AFrameP5.Container3D({
      x: sx, y: sy, z: sz,
      rotationZ: angle
    });

    var arm = new AFrameP5.Cone({
      x: 0.95 * scale,
      y: 0,
      z: 0,
      radius: 0.22 * scale,
      height: 1.5 * scale,
      rotationZ: 90,
      red: petalR, green: petalG, blue: petalB
    });

    var tip = new AFrameP5.Sphere({
      x: 1.68 * scale,
      y: 0,
      z: 0,
      radius: 0.13 * scale,
      red: petalR, green: petalG, blue: petalB
    });

    armHolder.addChild(arm);
    armHolder.addChild(tip);
    world.add(armHolder);
  }
}

function setup() {
  // initialize the 3D world
  noCanvas();
  world = new AFrameP5.World('VRScene');

  // set background to light green
  world.setBackground(190, 240, 190);

  // pink flower
  makeFlower(0, 1.4, -2.2, 1, 255, 105, 180);

  // smaller, purple flower to the right
  makeFlower(2.5, 1.0, -2.2, 0.6, 200, 150, 240);
}
