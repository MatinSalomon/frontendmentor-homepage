import { Section } from '../Section/Section';
import { Article } from '../Article/Article';
import { ImagenResponsive } from '../ImagenResponsive/ImagenResponsive';
import './Hero.css';
const Hero = () => {
    return (
        <div className='hero'>
            <ImagenResponsive />
            <Section />
            <Article />
        </div>
    )
}

export {Hero};