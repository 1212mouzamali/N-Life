import React from 'react'

const Location = () => {
    return (
        <div>
            <div className="container">
                <div className="row">
                    <div className="col-lg-11 border rounded-10 p-16 ">
                        <p className='fs-24 Popins-600 color-bl '>Delivery Location</p>
                        <form>
                            <div className="row">
                                <div className="col-lg-6">
                                    <div class="mb-3">
                                        <label for="exampleInputEmail1" class="form-label label-star">Street Address</label>
                                        <input type="email" class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" placeholder='Marina Street' />

                                    </div>
                                    <div class="mb-3">
                                        <label for="exampleInputEmail1" class="form-label label-star">House or Apartment Name</label>
                                        <input type="email" class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" placeholder='Al Habtoor Tower' />

                                    </div>
                                </div>
                                <div className="col-lg-6">

                                    <div class="mb-3">
                                        <label for="exampleInputPassword1" class="form-label label-star">House or Flat No</label>
                                        <input type="password" class="form-control" id="exampleInputPassword1" placeholder='1201' />
                                    </div>

                                    <div class="mb-3">
                                        <label for="exampleInputPassword1" class="form-label label-star">Area Name</label>
                                        <input type="password" class="form-control" id="exampleInputPassword1" placeholder='Marina' />
                                    </div>
                                </div>
                                <div className="col-lg-6">

                                    <div class="mb-3">
                                        <label for="exampleInputPassword1" class="form-label label-star">Country</label>
                                        <input type="password" class="form-control" id="exampleInputPassword1" placeholder='United Arab Emirates' />
                                    </div>
                                </div>
                                <div className="col-lg-6">

                                    <div class="mb-3">
                                        <label for="exampleInputPassword1" class="form-label label-star">City</label>
                                        <input type="password" class="form-control" id="exampleInputPassword1" placeholder='Dubai' />
                                    </div>
                                </div>
                            </div>
                            <button type="submit" class="btn btn-primary">Save Changes</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Location;