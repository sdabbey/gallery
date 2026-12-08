import vertexShader from "./shaders/room.vert.glsl?raw";
import fragmentShader from "./shaders/room.frag.glsl?raw";
import * as THREE from "three";



type V3 = [number, number, number]
const W = 10, H = 5, D = 18

const walls: { pos: V3; rot: V3; size: [number, number] }[] = [
  { pos: [0, 0, 0],          rot: [-Math.PI / 2, 0, 0],    size: [W, D] }, // floor
  { pos: [0, H, 0],          rot: [Math.PI / 2, 0, 0],     size: [W, D] }, // ceiling
  { pos: [0, H / 2, -D / 2], rot: [0, 0, 0],               size: [W, H] }, // back
  { pos: [0, H / 2, D / 2],  rot: [0, Math.PI, 0],         size: [W, H] }, // front
  { pos: [-W / 2, H / 2, 0], rot: [0, Math.PI / 2, 0],     size: [D, H] }, // left
  { pos: [W / 2, H / 2, 0],  rot: [0, -Math.PI / 2, 0],    size: [D, H] }, // right
]


const uniforms = {
    //uLightPos: {value: new THREE.Vector3(0, 3, 0)},
    uLightPos: {value: new THREE.Vector3(3, 2, -4)},
    uBaseColor: {value: new THREE.Color('#cccccc')},
    uAmbient: {value: 0.02},
    uAttenuation: { value: 0.1 },
    uLightIntensity: { value: 1.0 },
    uShininess: {value: 32},
    uSpecStrength: {value: 0.5},
}


export function Room() {
  return (
    <>
      {walls.map((w, i) => (
        <mesh key={i} position={w.pos} rotation={w.rot}>
          <planeGeometry args={w.size} />
          <shaderMaterial vertexShader={vertexShader} fragmentShader={fragmentShader} uniforms={uniforms} />
        </mesh>
      ))}
    </>
  )
}