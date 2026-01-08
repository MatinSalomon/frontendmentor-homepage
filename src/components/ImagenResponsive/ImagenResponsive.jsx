import './ImagenResponsive.css'
import imgageDesktop from '../../assets/images/image-web-3-desktop.jpg'
import imgageMobile from '../../assets/images/image-web-3-mobile.jpg'

const ImagenResponsive = () => {
    return (
      <picture>
      {/* 1. Muestra esta imagen si el ancho es de 768px o menos (móvil/tablet) */}
      <source 
        media="(max-width: 768px)" 
        srcSet={imgageMobile}
      />
      
      {/* 2. Muestra esta imagen por defecto para anchos mayores (escritorio) */}
      <img 
        src={imgageDesktop} 
        className='imagen-responsive'
        alt="Descripción de la imagen" 
      />
    </picture>
    );
  }
  
  export {ImagenResponsive};