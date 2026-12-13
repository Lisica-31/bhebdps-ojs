module.exports = {
  transform: {},
  collectCoverage: true,
  collectCoverageFrom: [
    "src/js/Weapon.js",
    "src/js/Arm.js",
    "src/js/Bow.js",
    "src/js/Sword.js",
    "src/js/Knife.js",
    "src/js/Staff.js",
    "src/js/LongBow.js",
    "src/js/Axe.js",
    "src/js/StormStaff.js"
  ],
  coverageThreshold: {
    global: {
      lines: 70
    }
  }
};
