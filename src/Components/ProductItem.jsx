import React, { useState } from 'react'


const ProductItem = (props) => {
    const product = props.item;
    const setProductDetail = props.setProductDetail;

    return (
        <div>
            <div className="card mt-4" style={{ height: '' }}>
                <img className="card-img-top container" src={product.image} style={{ width: '270px' }} alt="Title" />
                <div className="p-3" style={{ height: '100px' }}>
                    <h4 className="card-title">{product.name}</h4>
                    <p className="card-price">{product.price} $</p>
                </div>
                <button className="btn btn-dark m-3" onClick={() => {
                    setProductDetail(product)
                }} data-bs-toggle="modal" data-bs-target="#modalId">add to carts <i class="fa fa-cart-plus" aria-hidden="true"></i></button>
            </div>
        </div>

    )
}

export default ProductItem