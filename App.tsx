import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import { EnergySphere } from './components/EnergySphere';
import { WarningOverlay } from './components/WarningOverlay';

const App: React.FC = () => {
  return (
    <div className="relative w-full h-screen bg-black">
      {/* 3D Scene Layer */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 2.5], fov: 60 }}>
          <color attach="background" args={['#000000']} />
          
          <ambientLight intensity={0.2} />
          <pointLight position={[10, 10, 10]} intensity={1} color="#ff3300" />
          <pointLight position={[-10, -10, -10]} intensity={0.5} color="#00ff00" />
          
          <Suspense fallback={null}>
            <EnergySphere />
            <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
          </Suspense>
          
          <OrbitControls 
            enablePan={false} 
            enableZoom={true} 
            autoRotate={true}
            autoRotateSpeed={0.5}
            minDistance={1.5}
            maxDistance={5}
          />
        </Canvas>
      </div>

      {/* UI Overlay Layer */}
      <WarningOverlay />
    </div>
  );
};

export default App;