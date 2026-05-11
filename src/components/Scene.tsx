import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, Sparkles, OrbitControls, Trail } from '@react-three/drei';
import * as THREE from 'three';
import { useStore } from '../store';

function InteractiveBackground() {
  const themeColor = useStore(state => state.themeColor);
  const hoveredItem = useStore(state => state.hoveredItem);
  const meshRefs = useRef<THREE.Mesh[]>([]);

  useFrame((state) => {
    const isHovering = hoveredItem !== null;
    const speedMultiplier = isHovering ? 3 : 1;

    meshRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      mesh.rotation.x += 0.002 * speedMultiplier * (i % 2 === 0 ? 1 : -1);
      mesh.rotation.y += 0.003 * speedMultiplier * (i % 3 === 0 ? 1 : -1);
      
      const targetScale = isHovering ? 1.2 : 1;
      mesh.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
      
      const mat = mesh.material as THREE.MeshStandardMaterial;
      mat.color.lerp(new THREE.Color(themeColor), 0.05);
      // Give them a slight emissive glow when hovering
      mat.emissive.lerp(new THREE.Color(isHovering ? themeColor : '#000000'), 0.05);
    });
  });

  return (
    <group position={[0, 0, -15]}>
      {[
        { pos: [-12, 6, 0], geom: <icosahedronGeometry args={[1.5, 0]} /> },
        { pos: [12, -8, -5], geom: <torusKnotGeometry args={[1.2, 0.3, 64, 16]} /> },
        { pos: [10, 8, -8], geom: <octahedronGeometry args={[1.8, 0]} /> },
        { pos: [-10, -10, 2], geom: <dodecahedronGeometry args={[1.4, 0]} /> },
        { pos: [0, 12, -10], geom: <tetrahedronGeometry args={[2, 0]} /> },
      ].map((item, i) => (
        <Float key={i} speed={1.5} rotationIntensity={1.5} floatIntensity={2}>
          <mesh 
            ref={(el) => { if (el) meshRefs.current[i] = el; }} 
            position={item.pos as [number, number, number]}
          >
            {item.geom}
            <meshStandardMaterial 
              color={themeColor} 
              wireframe 
              transparent 
              opacity={0.15} 
              emissiveIntensity={0.5}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

function CometCursor() {
  const headRef = useRef<THREE.Mesh>(null);
  const themeColor = useStore(state => state.themeColor);

  useFrame((state) => {
    if (!headRef.current) return;
    
    // Follow the pointer, placed slightly in front of the Mascot
    const x = (state.pointer.x * state.viewport.width) / 2;
    const y = (state.pointer.y * state.viewport.height) / 2;
    
    // Lerp for a smooth flying effect
    headRef.current.position.lerp(new THREE.Vector3(x, y, 4), 0.15);
  });

  return (
    <Trail
      width={0.4}
      length={12}
      color={new THREE.Color(themeColor)}
      attenuation={(t) => t * t}
    >
      <mesh ref={headRef}>
        <sphereGeometry args={[0.06, 16, 16]} />
        <meshBasicMaterial color={themeColor} transparent opacity={0.8} />
      </mesh>
    </Trail>
  );
}

function Mascot() {
  const group = useRef<THREE.Group>(null);
  const eye = useRef<THREE.Mesh>(null);
  const ring1 = useRef<THREE.Mesh>(null);
  const ring2 = useRef<THREE.Mesh>(null);
  
  const hoveredItem = useStore(state => state.hoveredItem);
  const themeColor = useStore(state => state.themeColor);
  const wireframe = useStore(state => state.wireframe);

  useFrame((state) => {
    if (!group.current) return;
    
    // Smoothly track mouse globally
    // We adjust multiplier depending on screen size, 10 is arbitrary but works generally
    const targetX = (state.pointer.x * state.viewport.width) / 2;
    const targetY = (state.pointer.y * state.viewport.height) / 2;
    // Set a focal depth
    const focalDepth = 5;
    
    const target = new THREE.Vector3(targetX, targetY, focalDepth);

    // Look at calculation
    const desiredLookAt = target.clone().sub(group.current.position).normalize();
    const up = new THREE.Vector3(0, 1, 0);
    const m = new THREE.Matrix4().lookAt(group.current.position, group.current.position.clone().add(desiredLookAt), up);
    const targetQuat = new THREE.Quaternion().setFromRotationMatrix(m);
    
    // Smooth slerp
    group.current.quaternion.slerp(targetQuat, 0.08);
    
    // Animate eye scale/color based on interaction
    if (eye.current) {
      const isHovering = hoveredItem !== null;
      let targetScale = 1.0;
      let targetEyeZ = 0.9;
      
      if (isHovering) {
        if (hoveredItem === 'project') targetScale = 1.5;
        if (hoveredItem === 'settings') { targetScale = 0.5; targetEyeZ = 1.1; }
        if (hoveredItem === 'contact') targetScale = 1.2;
      }

      eye.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
      eye.current.position.lerp(new THREE.Vector3(0, 0, targetEyeZ), 0.1);
      
      const mat = eye.current.material as THREE.MeshStandardMaterial;
      const tColor = new THREE.Color(isHovering && hoveredItem === 'project' ? '#ff0055' : themeColor);
      mat.color.lerp(tColor, 0.1);
      mat.emissive.lerp(tColor, 0.1);
    }
    
    if (ring1.current) ring1.current.rotation.z += 0.005;
    if (ring2.current) ring2.current.rotation.y += 0.01;
  });

  return (
    <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
      <group ref={group} position={[3, 0, 0]}>
        {/* Head */}
        <mesh geometry={new THREE.SphereGeometry(1, 64, 64)}>
          <meshStandardMaterial color="#0b0b0b" roughness={0.1} metalness={0.9} wireframe={wireframe} />
        </mesh>
        
        {/* Inner glow/mechanism */}
        <mesh>
          <sphereGeometry args={[0.98, 32, 32]} />
          <meshBasicMaterial color={themeColor} wireframe opacity={0.1} transparent />
        </mesh>

        {/* Eye Base */}
        <mesh position={[0, 0, 0.8]}>
          <cylinderGeometry args={[0.4, 0.4, 0.1, 32]} />
          <meshStandardMaterial color="#000" />
        </mesh>

        {/* Glowing Eye */}
        <mesh ref={eye} position={[0, 0, 0.9]} rotation={[Math.PI / 2, 0, 0]}>
          <sphereGeometry args={[0.2, 32, 32]} />
          <meshStandardMaterial 
            color={themeColor} 
            emissive={themeColor} 
            emissiveIntensity={2} 
            toneMapped={false} />
        </mesh>

        {/* Ears/Rings */}
        <mesh ref={ring1} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.6, 0.02, 16, 100]} />
          <meshStandardMaterial color={themeColor} wireframe={wireframe} emissive={themeColor} emissiveIntensity={0.5} toneMapped={false} />
        </mesh>
        <mesh ref={ring2} rotation={[Math.PI / 2, Math.PI / 4, 0]}>
          <torusGeometry args={[1.8, 0.01, 16, 100]} />
          <meshStandardMaterial color="#ffffff" transparent opacity={0.2} wireframe={wireframe} />
        </mesh>
      </group>
    </Float>
  );
}

function Particles() {
  const particleDensity = useStore(state => state.particleDensity);
  const themeColor = useStore(state => state.themeColor);
  
  return (
    <Sparkles count={particleDensity} scale={15} size={2} speed={0.4} color={themeColor} opacity={0.4} />
  );
}

export function Scene() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas 
        camera={{ position: [0, 0, 10], fov: 40 }}
        dpr={[1, 2]}
        eventSource={document.getElementById('root') || undefined}
        eventPrefix="client"
      >
        <color attach="background" args={['#050505']} />
        
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 10]} intensity={1} />
        <spotLight position={[-10, 10, -10]} intensity={2} color="#00ffc8" />
        
        <CometCursor />
        <Mascot />
        <InteractiveBackground />
        <Particles />
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}
