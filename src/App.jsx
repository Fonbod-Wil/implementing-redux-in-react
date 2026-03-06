import { Provider } from 'react-redux'
import store from './components/redux/store'
import './App.css'
import BurgerBox from './components/BurgerBox'
import PizzaBox from './components/PizzaBox'
import CustomerChoice from './components/Customerchoice'

function App() {
  return (
    <div>
      <Provider store={store}>
        <BurgerBox />
         <PizzaBox />

         <CustomerChoice />

      </Provider>
    </div>
  )
}

export default App