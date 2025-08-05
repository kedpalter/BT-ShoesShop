import React from 'react'
import ProductItem from './ProductItem'

const ProductList = (props) => {
    const products = props.productsData;
    const setProductDetail = props.setProductDetail;

    return (
        <div className='container'>
            <div className="row">
                {products.map((product, index)=>{
                    return <div className="col-4" key={product.id}>
                    <ProductItem item={product} setProductDetail={setProductDetail}></ProductItem>
                </div>
                })}
            </div>


        </div>
    )
}

export default ProductList