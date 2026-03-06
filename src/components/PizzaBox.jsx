import React from "react";
import { ORDER_PIZZA } from "./redux/Pizza/PizzaTypes";
import { connect } from "react-redux";


function PizzaBox(props) {
  console.log(props)

  return (
    <div className='container'>
     <h2 className="text">Number of pizza base availaible - {props.pizzaBase} </h2>
      <button className="btn" onClick={props.orderPizza} >Order Pizza</button>
    </div>
  )
}

const mapStateToProps = (state) => ({
  pizzaBase: state.pizzaBase.pizzaBase
})

const mapDispatchToProps = (dispatch) => ({
  orderPizza: () => dispatch({type:ORDER_PIZZA})
})

export default connect(mapStateToProps, mapDispatchToProps)(PizzaBox);

