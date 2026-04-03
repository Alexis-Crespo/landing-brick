import { useRef, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { useGLTF, Bounds } from '@react-three/drei'
import * as THREE from 'three'

interface TowerModelProps {
  rotationProxy: React.MutableRefObject<{ y: number }>
  scaleProxy: React.MutableRefObject<{ s: number }>
}

function TowerModel({ rotationProxy, scaleProxy }: TowerModelProps) {
  const groupRef = useRef<THREE.Group>(null)
  const { scene } = useGLTF('/tower-glb.glb')

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y = rotationProxy.current.y
      groupRef.current.scale.setScalar(scaleProxy.current.s)
    }
  })

  return (
    <Bounds fit clip margin={0.65}>
      <primitive ref={groupRef} object={scene} />
    </Bounds>
  )
}

interface TowerCanvasProps {
  rotationProxy: React.MutableRefObject<{ y: number }>
  scaleProxy: React.MutableRefObject<{ s: number }>
  className?: string
  style?: React.CSSProperties
}

export default function TowerCanvas({ rotationProxy, scaleProxy, className, style }: TowerCanvasProps) {
  return (
    <Canvas
      className={className}
      style={style}
      camera={{ position: [0, -1, 10], fov: 42 }}
      gl={{ alpha: true, antialias: true }}
      dpr={[1, 2]}
    >
      {/* Ambient fill */}
      <ambientLight intensity={0.35} />

      {/* Key light — warm top-right */}
      <directionalLight position={[4, 12, 6]} intensity={1.4} castShadow />

      {/* Fill light — accent blue */}
      <pointLight position={[-5, 3, 4]} intensity={1.2} color="#1534C0" />

      {/* Rim light — subtle back edge */}
      <pointLight position={[0, 8, -6]} intensity={0.5} color="#7090ff" />

      <Suspense fallback={null}>
        <TowerModel rotationProxy={rotationProxy} scaleProxy={scaleProxy} />
      </Suspense>
    </Canvas>
  )
}

useGLTF.preload('/tower-glb.glb')
