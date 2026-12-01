export const createKeyboardMotion = () => ({
  x: 0,
  y: 0,
  lift: 0,
  vx: 0,
  vy: 0,
  vlift: 0,
  targetX: 0,
  targetY: 0,
  targetLift: 0,
  lastTime: 0,
})

type KeyboardMotion = ReturnType<typeof createKeyboardMotion>

export function aimKeyboardMotion(
  motion: KeyboardMotion,
  x: number,
  y: number,
) {
  motion.targetX = -y * 14
  motion.targetY = x * 18
  motion.targetLift = -9
}

export function releaseKeyboardMotion(motion: KeyboardMotion) {
  motion.targetX = motion.targetY = motion.targetLift = 0
}

export function stepKeyboardMotion(motion: KeyboardMotion, now: number) {
  const dt = (motion.lastTime ? Math.min(now - motion.lastTime, 32) : 16) / 1000
  motion.lastTime = now
  motion.vx += ((motion.targetX - motion.x) * 180 - motion.vx * 23) * dt
  motion.vy += ((motion.targetY - motion.y) * 180 - motion.vy * 23) * dt
  motion.vlift += ((motion.targetLift - motion.lift) * 160 - motion.vlift * 21) * dt
  motion.x += motion.vx * dt
  motion.y += motion.vy * dt
  motion.lift += motion.vlift * dt

  const settled =
    Math.abs(motion.targetX - motion.x) +
      Math.abs(motion.targetY - motion.y) +
      Math.abs(motion.targetLift - motion.lift) <
      0.015 && Math.abs(motion.vx) + Math.abs(motion.vy) + Math.abs(motion.vlift) < 0.04
  if (settled) {
    motion.x = motion.targetX
    motion.y = motion.targetY
    motion.lift = motion.targetLift
    motion.vx = motion.vy = motion.vlift = 0
  }
  return settled
}
