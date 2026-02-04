import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

// Animated torus knot with lime material
function AnimatedTorusKnot() {
    const meshRef = useRef();

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.x += 0.002;
            meshRef.current.rotation.y += 0.003;
            meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.3;
        }
    });

    return (
        <mesh ref={meshRef} position={[0, 0, 0]}>
            <torusKnotGeometry args={[1, 0.3, 128, 16]} />
            <meshStandardMaterial
                color="#ccff00"
                emissive="#ccff00"
                emissiveIntensity={0.3}
                metalness={0.8}
                roughness={0.2}
            />
        </mesh>
    );
}

// Particle system with lime glow
function Particles() {
    const particlesRef = useRef();
    const particleCount = 100;

    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 10;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }

    useFrame((state) => {
        if (particlesRef.current) {
            particlesRef.current.rotation.y += 0.0005;
        }
    });

    return (
        <points ref={particlesRef}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={particleCount}
                    array={positions}
                    itemSize={3}
                />
            </bufferGeometry>
            <pointsMaterial
                size={0.05}
                color="#ccff00"
                transparent
                opacity={0.6}
                sizeAttenuation
            />
        </points>
    );
}

// Distorted sphere for background
function BackgroundSphere() {
    return (
        <Sphere args={[2, 64, 64]} position={[3, 1, -2]}>
            <MeshDistortMaterial
                color="#10b981"
                emissive="#10b981"
                emissiveIntensity={0.2}
                distort={0.3}
                speed={2}
                opacity={0.3}
                transparent
            />
        </Sphere>
    );
}

// Main Scene3D component
const Scene3D = () => {
    return (
        <div style={{ width: '100%', height: '100%', position: 'absolute', top: 0, left: 0 }}>
            <Canvas
                camera={{ position: [0, 0, 5], fov: 50 }}
                gl={{ alpha: true, antialias: true }}
            >
                {/* Lighting */}
                <ambientLight intensity={0.3} />
                <pointLight position={[10, 10, 10]} intensity={1} color="#ccff00" />
                <pointLight position={[-10, -10, -10]} intensity={0.5} color="#10b981" />

                {/* 3D Objects */}
                <AnimatedTorusKnot />
                <BackgroundSphere />
                <Particles />

                {/* Controls - disabled for auto-rotation */}
            </Canvas>
        </div>
    );
};

export default Scene3D;
