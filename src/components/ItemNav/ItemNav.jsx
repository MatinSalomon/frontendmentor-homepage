import './ItemNav.css'
const ItemNav = ({children, redirect}) => {
    return (
        <li className='item-nav'>
            <a href={redirect}>{children}</a>
            
        </li>
    )
}

export {ItemNav};