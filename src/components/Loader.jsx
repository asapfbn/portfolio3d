import { Html, useProgress } from '@react-three/drei'
import catLoader from '../assets/cat_loader.webm'

const Loader = () => {
  const {progress} = useProgress()
  return (
    <Html center>
      <div className='flex flex-col items-center justify-center gap-4'>
        <video 
          autoPlay 
          loop 
          muted 
          playsInline
          className='w-32 h-32 object-contain'
        >
          <source src={catLoader} type="video/webm" />
        </video>
        <p className='font-normal text-center text-xl'>{progress}% CARGADO</p>
      </div>
    </Html>
  )
}

export default Loader