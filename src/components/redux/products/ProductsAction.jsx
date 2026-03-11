import axios from "axios"
import { FETCH_REQUEST, FETCH_SUCCESS, ERROR } from "./ProductsTypes"


export const fetchRequest=()=>{

    return {
        type: FETCH_REQUEST
    }
}

export const fetchSuccess=(products)=>{

    return {
        type: FETCH_SUCCESS,
        payload: products
    }
}

export const fetchError=(error)=>{

    return {
        type: ERROR,
        payload: error
    }
}

 export const fetchProducts=()=>{
    return (dispatch)=>{
        dispatch(fetchRequest());
      axios.get('https://fakestoreapi.com/products')
      .then(res=> {
        const products = res.data;
        dispatch(fetchSuccess(products));
    }
         ).catch(err=>{
            const errorMsg=err.message;
            dispatch(fetchError(errorMsg));
        })
    }
 }
