import { Suspense, useCallback, useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls, useTexture } from '@react-three/drei'
import {
  AdditiveBlending,
  Color,
  Euler,
  Quaternion,
  SRGBColorSpace,
  Vector3,
} from 'three'
import type { Group, Mesh, ShaderMaterial, Texture } from 'three'
import { destinations } from '../../data/destinations'
import type { Destination } from '../../types'
import './globe-input.css'

interface GlobeCanvasProps {
  selected: Destination
  focusRequest: number
  onSelect: (destination: Destination) => void
  active: boolean
  reducedMotion: boolean
  compact: boolean
  onReady: () => void
}

const RADIUS = 1.5
const TO_RADIANS = Math.PI / 180
const EARTH_TEXTURE = '/textures/earth-day.jpg'

function geographicPosition([latitude, longitude]: [number, number], radius = RADIUS) {
  const lat = latitude * TO_RADIANS
  const lon = longitude * TO_RADIANS
  return new Vector3(
    radius * Math.cos(lat) * Math.cos(lon),
    radius * Math.sin(lat),
    -radius * Math.cos(lat) * Math.sin(lon),
  )
}

function facingRotation(destination: Destination) {
  const [lat, lon] = destination.coordinates
  return new Quaternion().setFromEuler(new Euler(
    lat * TO_RADIANS,
    (-90 - lon) * TO_RADIANS,
    0,
    'XYZ',
  ))
}

function DestinationMarker({
  destination,
  selected,
  onSelect,
  reducedMotion,
}: {
  destination: Destination
  selected: boolean
  onSelect: (destination: Destination) => void
  reducedMotion: boolean
}) {
  const halo = useRef<Mesh>(null)
  const position = useMemo(() => geographicPosition(destination.coordinates, RADIUS + 0.012), [destination])
  const rotation = useMemo(() => new Quaternion().setFromUnitVectors(
    new Vector3(0, 0, 1),
    position.clone().normalize(),
  ), [position])

  useFrame(({ clock }) => {
    if (halo.current && selected && !reducedMotion) {
      halo.current.scale.setScalar(1 + Math.sin(clock.elapsedTime * 1.7) * 0.13)
    }
  })

  return <group position={position} quaternion={rotation}>
    <mesh
      onClick={(event) => {
        event.stopPropagation()
        onSelect(destination)
      }}
      onPointerOver={(event) => {
        event.stopPropagation()
        document.body.style.cursor = 'pointer'
      }}
      onPointerOut={() => { document.body.style.cursor = '' }}
    >
      <sphereGeometry args={[selected ? 0.047 : 0.029, 12, 8]} />
      <meshBasicMaterial color={selected ? '#fff4d5' : '#d8ba82'} />
    </mesh>
    <mesh ref={halo} position={[0, 0, 0.008]}>
      <ringGeometry args={[selected ? 0.075 : 0.048, selected ? 0.081 : 0.051, 32]} />
      <meshBasicMaterial color="#e1c99d" transparent opacity={selected ? 0.85 : 0.45} depthWrite={false} />
    </mesh>
    <mesh
      onClick={(event) => {
        event.stopPropagation()
        onSelect(destination)
      }}
      onPointerOver={(event) => {
        event.stopPropagation()
        document.body.style.cursor = 'pointer'
      }}
      onPointerOut={() => { document.body.style.cursor = '' }}
    >
      <sphereGeometry args={[0.075, 8, 6]} />
      <meshBasicMaterial transparent opacity={0} depthWrite={false} />
    </mesh>
  </group>
}

function Atmosphere({ compact }: { compact: boolean }) {
  const material = useRef<ShaderMaterial>(null)
  const uniforms = useMemo(() => ({ glowColor: { value: new Color('#7bbaad') } }), [])
  return <mesh>
    <sphereGeometry args={[RADIUS * 1.024, compact ? 40 : 64, compact ? 24 : 40]} />
    <shaderMaterial
      ref={material}
      uniforms={uniforms}
      vertexShader={`
        varying vec3 vNormal;
        varying vec3 vViewDirection;
        void main() {
          vec4 viewPosition = modelViewMatrix * vec4(position, 1.0);
          vNormal = normalize(normalMatrix * normal);
          vViewDirection = normalize(-viewPosition.xyz);
          gl_Position = projectionMatrix * viewPosition;
        }
      `}
      fragmentShader={`
        uniform vec3 glowColor;
        varying vec3 vNormal;
        varying vec3 vViewDirection;
        void main() {
          float fresnel = pow(1.0 - max(0.0, dot(normalize(vNormal), normalize(vViewDirection))), 4.0);
          gl_FragColor = vec4(glowColor, fresnel * 0.32);
        }
      `}
      transparent
      blending={AdditiveBlending}
      depthWrite={false}
    />
  </mesh>
}

function Earth({
  selected, focusRequest, onSelect, reducedMotion, compact, onReady,
}: Omit<GlobeCanvasProps, 'active'>) {
  const globe = useRef<Group>(null)
  const configureTexture = useCallback((loaded: Texture) => {
    loaded.colorSpace = SRGBColorSpace
    loaded.anisotropy = compact ? 1 : 4
    loaded.needsUpdate = true
  }, [compact])
  const texture = useTexture(EARTH_TEXTURE, configureTexture)
  const { camera, invalidate } = useThree()
  const desiredRotation = useRef(facingRotation(selected))
  const focusing = useRef(false)
  const desiredCamera = useMemo(() => new Vector3(0, 0.06, 4.8), [])
  const initialRotation = useMemo(() => facingRotation(destinations[0]), [])

  useEffect(() => {
    invalidate()
    onReady()
  }, [texture, invalidate, onReady])

  useEffect(() => {
    desiredRotation.current.copy(facingRotation(selected))
    focusing.current = true
    if (reducedMotion) {
      globe.current?.quaternion.copy(desiredRotation.current)
      camera.position.copy(desiredCamera)
      camera.lookAt(0, 0, 0)
      focusing.current = false
    }
    invalidate()
  }, [selected, focusRequest, reducedMotion, camera, desiredCamera, invalidate])

  useEffect(() => () => { document.body.style.cursor = '' }, [])

  useFrame((_, delta) => {
    if (!globe.current || !focusing.current) return
    const smoothing = 1 - Math.exp(-delta * 3.3)
    globe.current.quaternion.slerp(desiredRotation.current, smoothing)
    camera.position.lerp(desiredCamera, smoothing)
    camera.lookAt(0, 0, 0)
    if (
      globe.current.quaternion.angleTo(desiredRotation.current) < 0.001 &&
      camera.position.distanceTo(desiredCamera) < 0.001
    ) {
      focusing.current = false
    } else {
      invalidate()
    }
  })

  return <>
    <ambientLight intensity={1.25} color="#e7eedc" />
    <directionalLight position={[-3, 4, 5]} intensity={2.1} color="#fff4d4" />
    <directionalLight position={[4, -2, -2]} intensity={0.7} color="#8bb7c0" />
    <group ref={globe} quaternion={initialRotation}>
      <mesh
        onPointerOver={(event) => event.stopPropagation()}
        onClick={(event) => event.stopPropagation()}
      >
        <sphereGeometry args={[RADIUS, compact ? 48 : 80, compact ? 32 : 56]} />
        <meshStandardMaterial map={texture} color="#9db2a2" roughness={0.92} metalness={0.06} />
      </mesh>
      {destinations.map((destination) => <DestinationMarker
        key={destination.id}
        destination={destination}
        selected={destination.id === selected.id}
        onSelect={onSelect}
        reducedMotion={reducedMotion}
      />)}
    </group>
    <Atmosphere compact={compact} />
    <OrbitControls
      makeDefault
      enableZoom={false}
      enablePan={false}
      enableDamping={!reducedMotion}
      dampingFactor={0.08}
      rotateSpeed={compact ? 0.55 : 0.4}
      minPolarAngle={0.2}
      maxPolarAngle={Math.PI - 0.2}
      onStart={() => { focusing.current = false }}
    />
  </>
}

export default function GlobeCanvas(props: GlobeCanvasProps) {
  return <Canvas
    className="atlas-globe-input"
    camera={{ position: [0, 0.06, 5.15], fov: 43, near: 0.1, far: 30 }}
    dpr={[1, props.compact ? 1.25 : 1.5]}
    frameloop={props.active ? (props.reducedMotion ? 'demand' : 'always') : 'never'}
    gl={{ antialias: !props.compact, alpha: true, powerPreference: 'low-power' }}
    style={{ touchAction: 'pan-y' }}
    fallback={null}
  >
    <Suspense fallback={null}>
      <Earth {...props} />
    </Suspense>
  </Canvas>
}
