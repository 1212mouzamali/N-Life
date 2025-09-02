import React from 'react'

const ShippingOne = () => {
    return (
        <section className="shipping mb-24" id="shipping">
            <div className="container-fluid w-fluid">
                <div className="row gy-4">
                    <div className="col-xxl-3 col-sm-6">
                        <div className="shipping-item flex-align gap-16 rounded-16 bg-color-blue transition-2">
                            <span className="w-56 h-56 flex-center rounded-circle bg-yellow text-dark text-32 flex-shrink-0">
                                <i className="ph-fill ph-car-profile" />
                            </span>
                            <div className="">
                                <h6 className="mb-0  text-white Popins-600 fs-20">Free Shipping</h6>
                                <span className="fs-14  Popins-400 text-white ">
                                    On order above AED 300
                                </span>
                            </div>
                        </div>
                    </div>
                    <div className="col-xxl-3 col-sm-6">
                        <div className="shipping-item flex-align gap-16 rounded-16 bg-color-blue transition-2">
                            <span className="w-56 h-56 flex-center rounded-circle bg-yellow text-dark text-32 flex-shrink-0">
                                <i className="ph-fill ph-handshake" />
                            </span>
                            <div className="">
                                <h6 className="mb-0  text-white Popins-600 fs-20"> 100% Satisfy</h6>
                                <span className="fs-14  Popins-400 text-white">
                                    We value our customers
                                </span>
                            </div>
                        </div>
                    </div>
                    <div className="col-xxl-3 col-sm-6">
                        <div className="shipping-item flex-align gap-16 rounded-16 bg-color-blue transition-2">
                            <span className="w-56 h-56 flex-center rounded-circle bg-yellow text-dark text-32 flex-shrink-0">
                                <i className="ph-fill ph-cardholder" />
                            </span>
                            <div className="">
                                <h6 className="mb-0 text-white Popins-600 fs-20"> Safe Payments</h6>
                                <span className="fs-14  Popins-400 text-white">
                                    A secure payment system
                                </span>
                            </div>
                        </div>
                    </div>
                    <div className="col-xxl-3 col-sm-6">
                        <div className="shipping-item flex-align gap-16 rounded-16 bg-color-blue transition-2">
                            <span className="w-56 h-56 flex-center rounded-circle bg-yellow text-dark text-30 flex-shrink-0">
                                <i className="ph-fill ph-chats" />
                            </span>
                            <div className="">
                                <h6 className="mb-0  text-white Popins-600 fs-20"> Chat Support</h6>
                                <span className="fs-14  Popins-400 text-white">
                                    Any question? We answer
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

    )
}

export default ShippingOne