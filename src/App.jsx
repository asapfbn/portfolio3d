import Navbar from './sections/Navbar'
import Hero from './sections/Hero'

export const App = () => {
  return (
    <div className="min-h-screen w-full relative">
      {/* Crimson Depth */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background: "radial-gradient(125% 125% at 50% 100%, #000000 40%, #2b0707 100%)",
        }}
      />
      {/* Your Content/Components */}
      <div className='container mx-auto max-w-7xl relative z-10'>
        <Navbar />
        <Hero />
        {/* about */}
        {/* projects */}
        {/* experience */}
        {/* contact */}
        {/* footer */}
      </div>
    </div>
  )
}

export default App
