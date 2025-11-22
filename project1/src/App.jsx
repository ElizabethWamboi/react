
import './App.css'
import Navbar from './components/Navbar'

function App() {


  return (
    
    <main>
    
     <Navbar/>
     <section className='blog_section'>
      <div className='card'>
        <img src="/stone.jpg" alt="" />
        <h1>blog1</h1>
        <p>This is a beach.</p>
      </div>
      <div className='card'>
        <img src="/stone.jpg" alt="" />
        <h1>blog2</h1>
        <p>This is an ocean.</p>
      </div>
      <div className='card'>
        <img src="/stone.jpg" alt="" />
        <h1>blog3</h1>
        <p>This is beach seen.</p>
      </div>
     </section>
    </main>
  )
}

export default App
