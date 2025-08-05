import React, { useState } from 'react'
import ProductList from './ProductList'
import Modal from './Modal'
import data from '../data/data.json'

const ShoesStore = () => {
    const [productDetail, setProductDetail] = useState({})

    return (
        <div>
            <h1 className='text-center mt-3'>Shoes Store</h1>

            <ProductList productsData={data} setProductDetail={setProductDetail}></ProductList>
            <Modal content={productDetail}></Modal>
        </div>
    )
}

export default ShoesStore