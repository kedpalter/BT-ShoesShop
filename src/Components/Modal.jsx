import React from 'react'

const Modal = (props) => {
    const prodDetail = props.content;

    return (
        <div>
            {/* Modal trigger button */}
            {/* <button type="button" className="btn btn-primary btn-lg" data-bs-toggle="modal" data-bs-target="#modalId">
                Launch
            </button> */}
            {/* Modal Body */}
            {/* if you want to close by clicking outside the modal, delete the last endpoint:data-bs-backdrop and data-bs-keyboard */}
            <div className="modal fade" id="modalId" tabIndex={-1} data-bs-backdrop="static" data-bs-keyboard="false" role="dialog" aria-labelledby="modalTitleId" aria-hidden="true">
                <div className="modal-dialog modal-dialog-scrollable modal-dialog-centered modal-xl" role="document">
                    <div className="modal-content">
                        <div className="modal-header">

                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" />
                        </div>
                        <div className="modal-body row">
                            <img src={prodDetail.image} alt="..." className='col-6' />
                            <div className="col-6 mt-4">
                                <h3>{prodDetail.name}</h3>
                                <p style={{fontSize: '24px', fontWeight: 'bold', color: 'red'}}>{prodDetail.price}$</p>
                                <p>{prodDetail.description}</p>
                                <p>Còn lại: {prodDetail.quantity}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* Optional: Place to the bottom of scripts */}
        </div>

    )
}

export default Modal