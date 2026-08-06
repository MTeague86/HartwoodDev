export const WORLD = { width: 1280, height: 720, shrineX: 640, shrineY: 360 };
export const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
export const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

export function waveConfig(wave) {
  return { count: 4 + wave * 2, speed: 34 + wave * 3.5, health: 1 + Math.floor(wave / 4), interval: Math.max(.3, 1.05 - wave * .055) };
}

export function createState() {
  return { status:"ready", time:0, wave:1, score:0, shrineHealth:100, player:{x:640,y:455,radius:15,speed:235,cooldown:0}, enemies:[], bolts:[], particles:[], spawned:0, spawnTimer:.5, waveDelay:0, shake:0 };
}

export function movePlayer(player, direction, delta) {
  const length = Math.hypot(direction.x, direction.y) || 1;
  if (direction.x || direction.y) { player.x += direction.x / length * player.speed * delta; player.y += direction.y / length * player.speed * delta; }
  player.x = clamp(player.x, 55, WORLD.width - 55); player.y = clamp(player.y, 90, WORLD.height - 45);
}

export function nearestEnemy(player, enemies, range = 230) {
  return enemies.reduce((best, enemy) => distance(player, enemy) < distance(player, best || {x:Infinity,y:Infinity}) && distance(player, enemy) <= range ? enemy : best, null);
}

export function applyShrineHit(state, damage) {
  state.shrineHealth = clamp(state.shrineHealth - damage, 0, 100);
  if (state.shrineHealth === 0) state.status = "over";
}

export function completeWave(state) {
  state.wave += 1; state.spawned = 0; state.spawnTimer = 1.4; state.waveDelay = 2.7;
  state.shrineHealth = clamp(state.shrineHealth + 7, 0, 100);
}
