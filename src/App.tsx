import './App.css';
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { Room } from './Room'

export default function App() {
  return (
    <Canvas camera={{ position: [0, 1.6, 4], fov: 60 }}>
      <Room />
      {/* <OrbitControls target={[0, 1.6, 0]} maxDistance={4} minPolarAngle={Math.PI / 5} maxPolarAngle={Math.PI / 2} /> */}
      <OrbitControls target={[0, 1.6, 0]} maxDistance={4} minPolarAngle={Math.PI / 5} />
    </Canvas>
  )
}