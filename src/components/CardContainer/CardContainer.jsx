import { Card } from "../Card/Card"
import "./CardContainer.css"
import imgRetroPCs from '../../assets/images/image-retro-pcs.jpg'
import imgLaptops from '../../assets/images/image-top-laptops.jpg'
import imgGrowthGaming from '../../assets/images/image-gaming-growth.jpg'

const CardContainer = () =>{
    return (
        <div className="card_container">
            <Card 
                img={imgRetroPCs}
                number={"01"}
                title={"Reviving retro PCs"}   
                text={"What happens when olds PCs are given moderns upgrades"} 
            />
            <Card 
                img={imgLaptops}
                number={"02"}
                title={"Top 10 laptops of 2022"}
                text={"Our best picks for various needs and budgets."}     
            />
            <Card 
                img={imgGrowthGaming}
                number={"03"}
                title={"The Growth of Gaming"}    
                text={"How the pandemic has sparked fresh opportunities."}
            />
        </div>
    )
    
}

export {CardContainer}