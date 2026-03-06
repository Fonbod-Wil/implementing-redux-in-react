import { connect } from "react-redux"
import { orderBurger } from "./redux/burger/BurgerActions"
import React from "react"

function BurgerBox(props) {
  return (
    <div className='container'>
      <h2 className="text">Number of Burger Buns available - {props.burgerBuns}</h2>
      <button className="btn" onClick={props.orderBurger}>Order Burger</button>
    </div>
  )
}

const mapStateToProps = (state) => ({
  burgerBuns: state.burgerBase.burgerBuns
})

const mapDispatchToProps = (dispatch) => ({
  orderBurger: () => dispatch(orderBurger())
})

export default connect(mapStateToProps, mapDispatchToProps)(BurgerBox)