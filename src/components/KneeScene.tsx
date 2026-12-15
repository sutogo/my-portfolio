import { useRef, useEffect } from 'react'
import type { Mesh, ShaderMaterial } from 'three'
import { Canvas, useThree } from '@react-three/fiber'
import { useGLTF, OrbitControls } from '@react-three/drei'
import gsap from 'gsap'
import MorphingMaterial from './MorphingMaterial'

// 動きを減らす設定の人には，回転や寄りを見せずに最後の状態を出す
const speed = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 1

function Model() {
  const { nodes } = useGLTF('/born_knee.glb')
  const geometry = (nodes['tripo_node_19239756-3b32-4ebf-b5a8-a8ef441171cd'] as Mesh).geometry
  // GLB に法線が入っていないので、陰影のために読み込み時に計算する
  if (!geometry.attributes.normal) geometry.computeVertexNormals()
  const materialRef = useRef<ShaderMaterial>(null)
  const meshRef = useRef<Mesh>(null)

  useEffect(() => {
    if (materialRef.current) {
      gsap.to(materialRef.current.uniforms.uProgress, {
        value: 1,
        duration: 2.5 * speed,
        ease: 'power2.inOut',
      })
    }
    if (meshRef.current) {
      gsap.to(meshRef.current.rotation, {
        y: Math.PI * 2, // ★ Z軸からY軸に変更
        duration: 2.5 * speed,
        ease: 'power2.inOut',
      })
    }
  }, [])

  return (
    <mesh
      ref={meshRef}
      geometry={geometry}
    >
      <MorphingMaterial ref={materialRef} />
    </mesh>
  )
}

function CameraAnimation() {
  const { camera } = useThree()

  useEffect(() => {
    // A案をベースに調整
    camera.position.set(0, 0, 12)
    camera.rotation.set(0, 0, 0)

    // カメラの寄り（Z軸）はそのまま
    gsap.to(camera.position, {
      z: 0.8, // Zoom in closer
      duration: 2.2 * speed,
      ease: 'power3.inOut',
    })

    // カメラの回転をY軸に変更
    gsap.to(camera.rotation, {
      y: -0.4, // ★ Z軸からY軸に変更（モデルの回転と逆方向で少し動きを出す）
      duration: 2.2 * speed,
      ease: 'power3.inOut',
    })
  }, [camera])

  return null
}

function KneeScene() {
  return (
    <Canvas style={{ width: '100%', height: '100%' }} camera={{ fov: 45 }}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <Model />
      {/* ホイールはページのスクロールに使うのでズームは無効 */}
      <OrbitControls enableZoom={false} />
      <CameraAnimation />
    </Canvas>
  )
}

export default KneeScene
