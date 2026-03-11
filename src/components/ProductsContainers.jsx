//import { connect } from 'react-redux'
import { fetchProducts } from './redux/products/ProductsAction'
import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'


const ProductsContainers = () => {
    //const { productData } = props
   const productData = useSelector(state=>state.product);

   const dispatch = useDispatch();

    useEffect(() => {
        dispatch(fetchProducts())
    }, [])

    return (
        <div>
            {productData.loading && <p>Loading...</p>}
            {productData.error && <p>{productData.error}</p>}
            {productData.products && productData.products.map((product) => (
                <div key={product.id}>
                    <p>{product.title}</p>
                    <p>{product.price}</p>
                </div>
            ))}
        </div>
    )
}

// const mapStateToProps = state => {
//     return {
//        productData: state.product
//     }
// }

// const mapDispatchToProps = dispatch => {
//     return {
//         fetchProducts: () => dispatch(fetchProducts())
//     }
// }

//export default connect(mapStateToProps, mapDispatchToProps)(ProductsContainers)
export default ProductsContainers;
