import * as THREE from 'three'
import { shaderMaterial } from '@react-three/drei'
import { extend } from '@react-three/fiber'

// シェーダーコード（GLSL）
const vertexShader = `
  varying vec2 vUv;
  varying vec3 vNormal;
  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const fragmentShader = `
  uniform float uProgress;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying vec2 vUv;
  varying vec3 vNormal;

  void main() {
    // ワイヤーフレームのパターンを生成
    float grid = max(step(0.9, fract(vUv.x * 10.0)), step(0.9, fract(vUv.y * 10.0)));
    
    // uProgressに応じて色を混ぜる
    vec3 color = mix(uColorA, uColorB, uProgress);

    // 陰影（拡散光）と，サイトのアクセント色の輪郭光．これがないと単色の平板なシルエットになる
    vec3 n = normalize(vNormal);
    float diffuse = 0.35 + 0.65 * max(dot(n, normalize(vec3(0.5, 0.8, 0.6))), 0.0);
    float rim = pow(1.0 - abs(n.z), 2.5);
    color = color * diffuse + vec3(1.0, 0.54, 0.24) * rim * 0.7;
    
    // uProgressに応じてワイヤーフレームからソリッドに変化させる
    float alpha = mix(grid, 1.0, uProgress);

    gl_FragColor = vec4(color, alpha);
  }
`

const MorphingMaterial = extend(shaderMaterial(
  {
    uProgress: 0,
    uColorA: new THREE.Color('#8C4A20'), // ワイヤーフレームの色
    uColorB: new THREE.Color('#d8d0c8'), // 骨の色
  },
  vertexShader,
  fragmentShader
))

export default MorphingMaterial
