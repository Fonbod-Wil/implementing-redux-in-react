import { useSelector, useDispatch } from 'react-redux'
import { orderPizza } from './redux/Pizza'

function HooksContainer() {
  const pizzaBase = useSelector(state => state.pizzaBase.pizzaBase)
  const dispatch = useDispatch()

  return (
    <div className='container'>
      <h2 className="text">Number of pizza base available - {pizzaBase}</h2>
      <button className="btn" onClick={() => dispatch(orderPizza())}>Order Pizza</button>
    </div>
  )
}

export default HooksContainer
