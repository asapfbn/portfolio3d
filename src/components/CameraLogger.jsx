import { useThree } from '@react-three/fiber'

export function CameraLogger() {
  const { camera } = useThree()
  
  const logCameraPosition = () => {
    console.log('=== POSICIÓN DE CÁMARA ===')
    console.log('camera={{ position: [' + 
      camera.position.x.toFixed(2) + ', ' + 
      camera.position.y.toFixed(2) + ', ' + 
      camera.position.z.toFixed(2) + '] }}')
    console.log('=========================')
  }
  
  // Mostrar valores al presionar C
  window.addEventListener('keydown', (e) => {
    if (e.key === 'c' || e.key === 'C') {
      logCameraPosition()
    }
  })
  
  return null
}
