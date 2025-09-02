import React from 'react';

const BottomFooter = () => {
    return (
        <div className="bottom-footer  py-8">
            <div className="container-fluid w-fluid">
                <div className="bg-color-blue line-mbl  rounded">
                </div>
                <div className="bottom-footer__inner flex-between flex-wrap gap-16 py-16">
                    <p className="Popins-400 fs-14 color-bl text-center text-md-start">
                       NutritionLife.com © 2025. All Rights Reserved  |  Revolutionized by NEXUP DIGITAL LLC
                    </p>
                    <div className="flex-align gap-8 flex-wrap">

                        <img src="assets/images/thumbs/payment-method.png" alt="" />
                    </div>
                </div>
            </div>
        </div>

    )
}

export default BottomFooter;