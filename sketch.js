// create the world variable
var world;

function setup() {

  // initialize the 3D world
  noCanvas();
  world = new AFrameP5.World('VRScene');

  // set background to light green
  world.setBackground(190, 240, 190);

  // flower position
  var sx = 0, sy = 1.4, sz = -2.2;

  // flower center
  var starfishCenter = new AFrameP5.Sphere({
    x: sx, y: sy, z: sz,
    radius: 0.38, // for separation of petals
    red: 255, green: 215, blue: 0 // yellow center
  });

  world.add(starfishCenter);

  // simple stem
  var stemH = 6; 
  var stem = new AFrameP5.Cylinder({
    x: sx,
    y: sy - stemH / 2 + 0.3, 
    z: sz,
    radius: 0.14, 
    height: stemH,
    red: 0, green: 100, blue: 0 // dark green stem!!
  });

  world.add(stem);

  // flower arms
  for (var i = 0; i < 5; i++) {

    var angle = i * 72 + 90; // so petal points straight up

    // Container for each arm
    var armHolder = new AFrameP5.Container3D({
      x: sx,
      y: sy,
      z: sz,
      rotationZ: angle
    });

    // create cone petal
    var arm = new AFrameP5.Cone({
      x: 0.95, //base not touching center
      y: 0,
      z: 0,
      radius: 0.22, 
      height: 1.5,
      rotationZ: 90, //inverting cone
      red: 255, green: 105, blue: 180 // pink arms
    });

    // rounded tip so it looks like a petal
    var tip = new AFrameP5.Sphere({
      x: 1.68,
      y: 0,
      z: 0,
      radius: 0.13, 
      red: 255, green: 105, blue: 180 
    });

    armHolder.addChild(arm);
    armHolder.addChild(tip);
    world.add(armHolder);
  }
}