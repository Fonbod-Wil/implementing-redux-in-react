import { combineReducers } from 'redux'
import burgerReducer from './burger/BurgerReducers'
import pizzaReducer from './Pizza/PizzaReducer'

const rootReducer = combineReducers({
    burgerBase: burgerReducer,
    pizzaBase: pizzaReducer
})

export default rootReducer