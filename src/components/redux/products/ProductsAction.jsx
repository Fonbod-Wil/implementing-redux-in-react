import PRODUCTS_TYPES from "./ProductsTypes"


export const fetchRequest=()=>{

    return {
        type: PRODUCTS_TYPES.FETCH_REQUEST
    }
}

export const fetchSuccess=(products)=>{

    return {
        type: PRODUCTS_TYPES.FETCH_SUCCESS,
        payload: products
    }
}

export const fetchError=(error)=>{

    return {
        type: PRODUCTS_TYPES.ERROR,
        payload: error
    }
}