"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

type Props = {
  /** vira true quando o loader termina: dispara a entrada das esferas */
  started: boolean
  /** chamado quando o primeiro frame foi renderizado (ou se o WebGL não estiver disponível) */
  onReady: () => void
}

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v)
const smoothstep = (a: number, b: number, x: number) => {
  const t = clamp01((x - a) / (b - a))
  return t * t * (3 - 2 * t)
}
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3)

// Paleta azul/ciano para o fundo escuro
const PALETTE = {
  pastel: "#DCE6FF",
  light: "#7CA3FF",
  medium: "#2F69FF",
  deep: "#0A33BF",
  glass: "#4D80FF",
  cyan: "#3FD0F5",
}

type Ball = {
  id: number
  radius: number
  mass: number
  position: THREE.Vector3
  velocity: THREE.Vector3
  group: THREE.Group
  sphere: THREE.Mesh
  material: THREE.MeshPhysicalMaterial
  /** parte das esferas atravessa o chão depois da queda, deixando só uma pilha enxuta no fundo */
  ghost: boolean
  gone: boolean
}

export default function GravityField({ started, onReady }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const startedRef = useRef(started)
  const onReadyRef = useRef(onReady)
  startedRef.current = started
  onReadyRef.current = onReady

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    // Quem prefere menos movimento, ou não tem WebGL, fica sem o campo 3D: o site segue completo.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onReadyRef.current()
      return
    }

    const isMobile = window.innerWidth < 768
    const canvas = document.createElement("canvas")
    container.appendChild(canvas)

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: !isMobile, alpha: true, powerPreference: "high-performance" })
    } catch {
      canvas.remove()
      onReadyRef.current()
      return
    }

    const W = () => container.clientWidth || window.innerWidth
    const H = () => container.clientHeight || window.innerHeight

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(38, W() / H(), 0.1, 100)
    camera.position.set(0, 0, 11)

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2))
    renderer.setSize(W(), H())
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.05
    renderer.shadowMap.enabled = !isMobile
    renderer.shadowMap.type = THREE.PCFSoftShadowMap

    // --- Luzes
    scene.add(new THREE.HemisphereLight(0xdfe8ff, new THREE.Color(PALETTE.deep), 1.5))
    const key = new THREE.DirectionalLight(0xffffff, 1.5)
    key.position.set(-6, 10, 8)
    key.castShadow = !isMobile
    key.shadow.mapSize.set(1024, 1024)
    Object.assign(key.shadow.camera, { near: 0.5, far: 30, left: -8, right: 8, top: 8, bottom: -8 })
    key.shadow.bias = -0.0003
    key.shadow.radius = 10
    scene.add(key)
    const rim = new THREE.DirectionalLight(0x8fb4ff, 1.4)
    rim.position.set(8, 7, -8)
    scene.add(rim)
    const front = new THREE.DirectionalLight(0xffffff, 0.35)
    front.position.set(0, 0, 11)
    scene.add(front)

    // --- Limites da viewport (em unidades do mundo)
    let vw = 10
    let vh = 6
    const updateBounds = () => {
      vh = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2) * camera.position.z
      vw = vh * (W() / H())
    }
    updateBounds()

    // --- Esferas
    const ballCount = isMobile ? 42 : 90
    const sizeMul = isMobile ? 0.78 : 1
    const geo = new THREE.SphereGeometry(1, isMobile ? 32 : 48, isMobile ? 32 : 48)
    const colors = Object.fromEntries(Object.entries(PALETTE).map(([k, v]) => [k, new THREE.Color(v)])) as Record<keyof typeof PALETTE, THREE.Color>
    const balls: Ball[] = []

    for (let i = 0; i < ballCount; i++) {
      const rand = Math.random()
      let radius: number
      if (rand < 0.3) radius = 0.27 + Math.random() * 0.12
      else if (rand < 0.8) radius = 0.42 + Math.random() * 0.18
      else radius = 0.66 + Math.random() * 0.21
      radius *= sizeMul

      const useGlass = !isMobile && Math.random() < 0.18
      let col: THREE.Color
      let mat: THREE.MeshPhysicalMaterial
      if (useGlass) {
        col = colors.glass
        mat = new THREE.MeshPhysicalMaterial({
          color: col, roughness: 0.08, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.03,
          transmission: 0.92, ior: 1.485, thickness: 2.2,
          attenuationColor: colors.pastel, attenuationDistance: 1,
          emissive: col, emissiveIntensity: 0.14, transparent: true,
        })
      } else {
        const r = Math.random()
        col = r < 0.1 ? colors.pastel : r < 0.4 ? colors.light : r < 0.75 ? colors.medium : r < 0.92 ? colors.deep : colors.cyan
        mat = new THREE.MeshPhysicalMaterial({
          color: col, roughness: 0.42, metalness: 0, clearcoat: 0.28, clearcoatRoughness: 0.35,
          emissive: col, emissiveIntensity: 0.1, transparent: true,
        })
      }

      const group = new THREE.Group()
      const sphere = new THREE.Mesh(geo, mat)
      sphere.scale.setScalar(radius)
      sphere.castShadow = !isMobile
      sphere.receiveShadow = !isMobile
      group.add(sphere)
      scene.add(group)

      balls.push({
        id: i, radius, mass: Math.pow(radius, 3),
        position: new THREE.Vector3(), velocity: new THREE.Vector3(),
        group, sphere, material: mat,
        ghost: i % 5 < 3, gone: false,
      })
    }

    const scatterFar = (inward: boolean) => {
      const R = Math.max(vw, vh) * 1.5
      for (const b of balls) {
        const a = Math.random() * Math.PI * 2
        b.position.set(Math.cos(a) * R * 1.25, Math.sin(a) * R * 0.85, (Math.random() - 0.5) * 4)
        b.group.position.copy(b.position)
        if (inward) b.velocity.copy(b.position).negate().normalize().multiplyScalar(0.08 + Math.random() * 0.05)
        else b.velocity.set(0, 0, 0)
      }
    }
    scatterFar(false)

    const respawn = (b: Ball) => {
      const R = Math.max(vw, vh) * 1.2
      const a = Math.random() * Math.PI * 2
      b.position.set(Math.cos(a) * R, Math.sin(a) * R * 0.8, (Math.random() - 0.5) * 3)
      b.velocity.copy(b.position).negate().normalize().multiplyScalar(0.1)
      b.group.position.copy(b.position)
      b.group.visible = true
      b.gone = false
    }

    // --- Mouse → mundo
    const mouse = { x: 99, y: 99, down: false, last: 0 }
    const onMove = (e: PointerEvent) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1
      mouse.y = -(e.clientY / window.innerHeight) * 2 + 1
      mouse.last = performance.now()
    }
    const onDown = () => (mouse.down = true)
    const onUp = () => (mouse.down = false)
    const onLeave = () => { mouse.x = 99; mouse.y = 99 }
    window.addEventListener("pointermove", onMove, { passive: true })
    window.addEventListener("pointerdown", onDown, { passive: true })
    window.addEventListener("pointerup", onUp, { passive: true })
    document.addEventListener("mouseleave", onLeave)

    const proj = new THREE.Vector3()
    const mouseWorld = new THREE.Vector3()
    const prevMouseWorld = new THREE.Vector3()
    const updateMouse3D = () => {
      proj.set(mouse.x, mouse.y, 0.5).unproject(camera)
      const dir = proj.sub(camera.position).normalize()
      const d = -camera.position.z / dir.z
      mouseWorld.copy(camera.position).add(dir.multiplyScalar(d))
    }

    // --- Simulação
    const P = { rebound: -0.3, repelForce: 0.05, repelRadius: 4.4, centerAttract: 0.0035, bounciness: 0.02 }
    const diff = new THREE.Vector3()
    const cdiff = new THREE.Vector3()
    const rel = new THREE.Vector3()
    const dpos = new THREE.Vector3()
    const axis = new THREE.Vector3()
    const clock = new THREE.Clock()

    let raf = 0
    let localStarted = false
    let entranceStart = 0
    let reported = false
    let lastProgress = -1
    let lastOpacity = -1
    let lastDrop = -1
    let quietFrames = 0

    // passo fixo de 60 Hz: a física não pode acelerar em monitores de 120/144 Hz
    const STEP = 1 / 60
    let acc = 0
    let lastNow = performance.now()

    // estado por frame, lido pelo passo de física
    let heroF = 1
    let dropF = 0
    let entranceT = 0
    let attractionBoost = 7.5
    let mouseInteracting = false
    let mouseIsActive = false
    let mouseSpeed = 0
    let time = 0

    const physicsStep = () => {
      const clusterActive = Math.max(heroF, entranceT < 1 ? 1 : 0)
      const damping = lerp(0.91, 0.992, dropF)
      const clusterY = vh * 0.14
      const ghostsFall = dropF > 0.55
      let maxSpeed2 = 0

      for (const b of balls) {
        if (b.gone) { if (dropF < 0.3) respawn(b); continue }

        if (heroF > 0.01) {
          b.velocity.x += Math.sin(time * 0.4 + b.id * 1.5) * 0.0004 * b.radius * heroF
          b.velocity.y += Math.cos(time * 0.5 + b.id * 1.2) * 0.0004 * b.radius * heroF
          b.velocity.z += Math.sin(time * 0.35 + b.id) * 0.0001 * heroF
        }

        const cs = P.centerAttract * attractionBoost * clusterActive
        if (cs > 0.00001) {
          b.velocity.x += (0 - b.position.x) * cs * 0.38
          b.velocity.y += (clusterY - b.position.y) * cs * 1.85
          b.velocity.z += (0 - b.position.z) * cs * 1.8
        }

        if (dropF > 0.001) b.velocity.y -= 0.011 * dropF

        if (mouseInteracting && mouseIsActive) {
          diff.subVectors(b.position, mouseWorld)
          const dist = diff.length()
          const radius = mouse.down ? P.repelRadius * 1.4 : P.repelRadius
          const force = mouse.down ? P.repelForce * 1.7 : P.repelForce
          if (dist < radius && dist > 0.0001) {
            const ratio = dist / radius
            const smooth = 1 - ratio * ratio * (3 - 2 * ratio)
            const push = smooth * force * (1 + mouseSpeed * 3.2)
            diff.normalize()
            diff.z *= 0.12
            diff.normalize()
            b.velocity.addScaledVector(diff, push)
          }
        }

        b.velocity.multiplyScalar(damping)
        b.position.add(b.velocity)
        if (!(ghostsFall && b.ghost)) maxSpeed2 = Math.max(maxSpeed2, b.velocity.lengthSq())
      }

      // colisões par a par (4 sub-passos)
      const collideScale = 0.28
      for (let step = 0; step < 4; step++) {
        for (let i = 0; i < balls.length; i++) {
          const b1 = balls[i]
          if (b1.gone || (ghostsFall && b1.ghost)) continue
          for (let j = i + 1; j < balls.length; j++) {
            const b2 = balls[j]
            if (b2.gone || (ghostsFall && b2.ghost)) continue
            cdiff.subVectors(b2.position, b1.position)
            const dist = cdiff.length()
            const minDist = b1.radius + b2.radius
            if (dist < minDist && dist > 0.001) {
              const overlap = minDist - dist
              cdiff.multiplyScalar(1 / dist)
              const total = b1.mass + b2.mass
              b1.position.addScaledVector(cdiff, -overlap * (b2.mass / total) * collideScale)
              b2.position.addScaledVector(cdiff, overlap * (b1.mass / total) * collideScale)
              rel.subVectors(b2.velocity, b1.velocity)
              const vn = rel.dot(cdiff)
              if (vn < -0.0001) {
                const impulse = (-(1 + P.bounciness) * vn) / (1 / b1.mass + 1 / b2.mass)
                b1.velocity.addScaledVector(cdiff, -impulse / b1.mass)
                b2.velocity.addScaledVector(cdiff, impulse / b2.mass)
              }
            }
          }
        }
      }

      // paredes da viewport + chão elástico (fantasmas atravessam o chão após a queda)
      const xBound = vw / 2 - 0.2
      const topY = vh / 2 - 0.85 // deixa a faixa do header livre
      const floorY = -vh / 2 + 0.05
      const restitution = 0.3 + 0.35 * dropF
      for (const b of balls) {
        if (b.gone) continue
        const r = b.radius
        const falling = ghostsFall && b.ghost
        if (b.position.x < -xBound - r) { b.position.x = -xBound - r; b.velocity.x *= P.rebound }
        else if (b.position.x > xBound + r) { b.position.x = xBound + r; b.velocity.x *= P.rebound }
        if (!falling) {
          if (b.position.y - r < floorY) {
            b.position.y = floorY + r
            if (b.velocity.y < 0) b.velocity.y = -b.velocity.y * restitution
            if (dropF > 0.3) { b.velocity.x *= 0.86; b.velocity.z *= 0.86 }
          }
          if (b.position.y + r > topY) {
            b.position.y = topY - r
            if (b.velocity.y > 0) b.velocity.y *= P.rebound
          }
        } else if (b.position.y < floorY - r - 2.5) {
          b.gone = true
          b.group.visible = false
          continue
        }
        if (b.position.z < -2) { b.position.z = -2; b.velocity.z *= P.rebound }
        else if (b.position.z > 2) { b.position.z = 2; b.velocity.z *= P.rebound }

        dpos.copy(b.position).sub(b.group.position)
        if (dpos.lengthSq() > 0.000001) {
          axis.set(dpos.y, -dpos.x, 0).normalize()
          b.group.rotateOnWorldAxis(axis, (dpos.length() / b.radius) * 0.95)
        }
        b.group.position.copy(b.position)
      }

      quietFrames = maxSpeed2 < 0.00002 && dropF > 0.9 ? quietFrames + 1 : 0
    }

    const frame = () => {
      raf = requestAnimationFrame(frame)
      const now = performance.now()
      const dt = Math.min(0.1, (now - lastNow) / 1000)
      lastNow = now
      time = clock.getElapsedTime()

      if (startedRef.current && !localStarted) {
        localStarted = true
        entranceStart = time
        scatterFar(true)
      }

      if (!localStarted) {
        renderer.render(scene, camera)
        if (!reported) { reported = true; onReadyRef.current() }
        return
      }

      const progress = window.scrollY / (window.innerHeight || 1)
      mouseIsActive = now - mouse.last < 700
      entranceT = easeOutCubic(clamp01((time - entranceStart) / 2.2))

      // Dorme quando tudo se acomodou: sem mouse, sem scroll, sem velocidade → não gasta GPU.
      if (Math.abs(progress - lastProgress) >= 0.002) quietFrames = 0
      if (quietFrames > 45 && !mouseIsActive && entranceT >= 1) { acc = 0; return }
      lastProgress = progress

      updateMouse3D()

      // fases controladas pelo scroll: aglomerado no hero → queda → pilha no chão
      heroF = 1 - smoothstep(0.25, 0.75, progress)
      dropF = smoothstep(0.35, 0.9, progress)
      attractionBoost = lerp(7.5, 1, entranceT)
      mouseInteracting = Math.abs(mouse.x) < 0.99 && Math.abs(mouse.y) < 0.99
      mouseSpeed = mouseInteracting ? Math.min(3, mouseWorld.distanceTo(prevMouseWorld)) : 0
      prevMouseWorld.copy(mouseWorld)

      // a camada recua e ganha um véu superior para o texto continuar legível
      const op = lerp(1, 0.62, smoothstep(0.9, 1.7, progress))
      if (Math.abs(op - lastOpacity) > 0.004) { container.style.opacity = op.toFixed(3); lastOpacity = op }
      if (Math.abs(dropF - lastDrop) > 0.01) { container.style.setProperty("--drop", dropF.toFixed(2)); lastDrop = dropF }

      acc += dt
      let steps = 0
      while (acc >= STEP && steps < 3) { physicsStep(); acc -= STEP; steps++ }
      if (steps === 3) acc = 0

      renderer.render(scene, camera)
      if (!reported) { reported = true; onReadyRef.current() }
    }
    frame()

    const onResize = () => {
      const w = W(), h = H()
      if (!w || !h) return
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
      updateBounds()
      quietFrames = 0 // acorda a simulação para reacomodar
    }
    const ro = new ResizeObserver(onResize)
    ro.observe(container)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("pointerdown", onDown)
      window.removeEventListener("pointerup", onUp)
      document.removeEventListener("mouseleave", onLeave)
      geo.dispose()
      for (const b of balls) b.material.dispose()
      renderer.dispose()
      renderer.forceContextLoss()
      canvas.remove()
    }
  }, [])

  return <div id="stage" ref={containerRef} aria-hidden="true" />
}
