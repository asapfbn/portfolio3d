import HeroText from "../components/HeroText"
import { Cat } from "../components/Cat"
import { Canvas, useFrame } from "@react-three/fiber"
import { OrbitControls, Float } from "@react-three/drei"
import { useMediaQuery } from "react-responsive"
import { easing } from "maath"

const Hero = () => {
  const isMobile = useMediaQuery({ query: '(max-width: 853px)' });
  
  return (
    <section className="relative flex items-center justify-center md:items-start md:justify-start min-h-screen overflow-hidden c-space">
        <HeroText />
        <figure
          className="absolute inset-0"
          style={{width:"100vw", height:"100vh"}}
        >
          <Canvas 
            camera={{ position: [0.47, 9.64, 8.58] }}
            onError={(error) => console.error('Canvas error:', error)}
            gl={{ 
              preserveDrawingBuffer: true,
              failIfMajorPerformanceCaveat: false 
            }}
          >
            <Float
              speed={1}              // Velocidad de la animación (default: 1)
              rotationIntensity={0}  // Sin rotación
              floatIntensity={1}    // Intensidad reducida
              floatingRange={[-0.09, 0.09]} // Rango muy pequeño para que no salga
            >
              <Cat 
                scale={isMobile ? 0.23 : 0.82}
                position={isMobile ? [0, -1.5, 0] : [2.29, -8.7, 0]}
                rotation={isMobile ? [-0.3, -0.21, -0.1] : [-0.3, -0.3, 0]}
              />
            </Float>

            
            <OrbitControls enabled={false} />
            <Rig />
          </Canvas>
        </figure>
    </section>
    );
};

function Rig() {
  useFrame((state, delta) => {
    easing.damp3(
      state.camera.position,
      [state.mouse.x / 10, 1 + state.mouse.y / 10, 3],
      0.4,
      delta
    )
  })
  return null
}

export default Hero