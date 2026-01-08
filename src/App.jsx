import { Attribution } from './components/Attribution/Attribution'
import { Hero } from './components/Hero/Hero'
import { Nav } from './components/Nav/Nav'
import { CardContainer } from './components/CardContainer/CardContainer'
import './App.css'

function App() {

  return (
    <div className='app'>
            <Nav />
            <Hero />
            <CardContainer />
            <Attribution />
        </div>
    )
}

export default App;
