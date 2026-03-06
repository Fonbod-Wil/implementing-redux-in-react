import { combineReducers } from 'redux'
import burgerReducer from './burger/BurgerReducers'
import pizzaReducer from './Pizza/PizzaReducer'
import productReducer from './products/ProductsReducers'

const rootReducer = combineReducers({
    burgerBase: burgerReducer,
    pizzaBase: pizzaReducer,
    product: productReducer
})

export default rootReducer