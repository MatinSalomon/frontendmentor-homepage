import './Article.css';

const Article = () => {
    return(
        <div className='article'>
            <h2>New</h2>
            <ul>
                <li>
                    <a>Hydrogen VS Electric Cars</a>
                    <p>Will hydrogen-fueled cars ever catch up to EVs?</p>
                </li>
                <hr />
                <li>
                    <a>The Downsides of AI Artistry</a>
                    <p>What are the possible adverse effects of on-demand AI image generation?</p>
                </li>
                <hr />
                <li>
                    <a>Is VC Funding Drying Up?</a>
                    <p>Private funding by VC firms is down 50% YOY. We take a look at what that means.</p>
                </li>
            </ul>
        </div>
    )
}

export {Article};