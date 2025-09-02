import React, { useState, useEffect } from 'react';
import './dashboard.css';
import axios from 'axios';

const DashboardMain = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const response = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/api/checkout`);
                setOrders(response.data);
                setLoading(false);
            } catch (err) {
                setError('Failed to fetch orders');
                setLoading(false);
            }
        };

        fetchOrders();
    }, []);

    // Calculate metrics
    const totalProductsSold = orders.reduce((total, order) => {
        return total + order.cart.reduce((sum, item) => sum + item.quantity, 0);
    }, 0);

    const totalSales = orders.reduce((sum, order) => sum + order.total, 0);
    const totalOrders = orders.length;

    // Group orders by country and city
    const countryCityGroups = orders.reduce((acc, order) => {
        const key = `${order.country}-${order.city}`;
        if (!acc[key]) {
            acc[key] = {
                country: order.country,
                city: order.city,
                totalSales: 0,
                products: {}
            };
        }

        acc[key].totalSales += order.total;
        order.cart.forEach(item => {
            if (!acc[key].products[item.id]) {
                acc[key].products[item.id] = {
                    name: item.name,
                    quantity: 0
                };
            }
            acc[key].products[item.id].quantity += item.quantity;
        });

        return acc;
    }, {});

    // Find top product per location
    const countryCityData = Object.values(countryCityGroups).map(group => {
        const topProduct = Object.values(group.products).reduce((top, product) => {
            return (!top || product.quantity > top.quantity) ? product : top;
        }, null);

        return {
            country: group.country,
            city: group.city,
            topProduct: topProduct ? topProduct.name : 'N/A',
            topQuantity: topProduct ? topProduct.quantity : 0,
            totalSales: group.totalSales
        };
    });

    // Monthly sales
    const monthlySales = orders.reduce((acc, order) => {
        const date = new Date(order.createdAt);
        const month = date.toLocaleString('default', { month: 'long' });
        if (!acc[month]) acc[month] = 0;
        acc[month] += order.total;
        return acc;
    }, {});

    // Top selling products
    const productSales = orders.reduce((acc, order) => {
        order.cart.forEach(item => {
            if (!acc[item.id]) {
                acc[item.id] = {
                    id: item.id,
                    name: item.name,
                    price: item.price,
                    quantity: 0,
                    totalSale: 0
                };
            }
            acc[item.id].quantity += item.quantity;
            acc[item.id].totalSale += item.price * item.quantity;
        });
        return acc;
    }, {});

    const topProducts = Object.values(productSales)
        .sort((a, b) => b.quantity - a.quantity)
        .slice(0, 5);

    // Top selling brands
    const brandSales = orders.reduce((acc, order) => {
        order.cart.forEach(item => {
            const brandName = item.brand || 'Unknown Brand';
            if (!acc[brandName]) {
                acc[brandName] = {
                    name: brandName,
                    totalQuantity: 0,
                    totalRevenue: 0
                };
            }
            acc[brandName].totalQuantity += item.quantity;
            acc[brandName].totalRevenue += item.price * item.quantity;
        });
        return acc;
    }, {});

    const topBrands = Object.values(brandSales)
        .sort((a, b) => b.totalRevenue - a.totalRevenue)
        .slice(0, 5);

    if (loading) return <div className="text-center py-5">Loading dashboard data...</div>;
    if (error) return <div className="text-center py-5 text-danger">{error}</div>;

    return (
        <div>
            {/* Dashboard metrics section */}
            <div className="container-fluid ">
                <div className="row border bg-white mb-32 py-8">
                    <div className='dash-circle  col-2'></div>
                    <div className='col-8'>
                        <p className='faizan'>Faizan Ahmed</p>
                        <p className='admin'>Admin</p>
                    </div>
                </div>

                <div className="row justify-content-around">
                    {/* Total Products Sold */}
                    <div className="col-2 rrrr bg-white py-13 align-items-center custom-col-2 rounded-14  d-flex">
                        <div className='dash-icon-manager'>
                            <i className="bi bi-hexagon-fill hexagon-icon"></i>
                            <i className="ph ph-dropbox-logo icon-position fs-4"></i>
                        </div>
                        <div>
                            <p className='fs-14'>Total Products Sold</p>
                            <p className='amount lh-1'>{totalProductsSold}</p>
                        </div>
                    </div>

                    {/* Total Sales */}
                    <div className="col-2 rrrr bg-white py-13 align-items-center rounded-14  d-flex custom-col-2 ">
                        <div className='dash-icon-manager'>
                            <i className="bi bi-hexagon-fill hexagon-icon"></i>
                            <i className="ph ph-currency-dollar icon-position fs-4"></i>
                        </div>
                        <div>
                            <p className='fs-14'>Total Sales</p>
                            <p className='amount lh-1'>AED {totalSales.toFixed(2)}</p>
                        </div>
                    </div>

                    {/* Total Orders */}
                    <div className="col-2 rrrr bg-white py-13 align-items-center rounded-14  d-flex custom-col-2 ">
                        <div className='dash-icon-manager'>
                            <i className="bi bi-hexagon-fill hexagon-icon"></i>
                            <i className="ph ph-file icon-position fs-4"></i>
                        </div>
                        <div>
                            <p className='fs-14'>Total Orders</p>
                            <p className='amount lh-1'>{totalOrders}</p>
                        </div>
                    </div>

                    {/* Total Registration */}
                    <div className="col-2 rrrr bg-white py-13 align-items-center rounded-14  d-flex custom-col-2 ">
                        <div className='dash-icon-manager'>
                            <i className="bi bi-hexagon-fill hexagon-icon"></i>
                            <i className="ph ph-users icon-position fs-4"></i>
                        </div>
                        <div>
                            <p className='fs-14'>Total Registration</p>
                            <p className='amount lh-1'>37,802</p>
                        </div>
                    </div>

                    {/* Total Membership */}
                    <div className="col-2 rrrr bg-white py-13 align-items-center rounded-14  d-flex custom-col-2 ">
                        <div className='dash-icon-manager'>
                            <i className="bi bi-hexagon-fill hexagon-icon"></i>
                            <i className="ph ph-users icon-position fs-4"></i>
                        </div>
                        <div>
                            <p className='fs-14'>Total Membership</p>
                            <p className='amount lh-1'>37,802</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Order by country/city and sales stats */}
            <div className="container-fluid mt-32">
                <div className="row justify-content-center custom-column-gap">
                    {/* Order by Country/City */}
                    <div className="col-9 bg-white rounded-10  py-32 custom-col-9">
                        <div className="row">
                            <div className="col-12">
                                <p className='amount'>Order by country/City</p>
                            </div>

                        </div>
                        <table className="table order-by-city-table-style">
                            <thead>
                                <tr className='border-bottom'>
                                    <th scope="col">Country</th>
                                    <th scope="col">City</th>
                                    <th scope="col">Top Product</th>
                                    <th scope="col">Quantity Sold</th>
                                    <th scope="col">Total Sales</th>
                                </tr>
                            </thead>
                            <tbody className='table-body'>
                                {countryCityData.map((location, index) => (
                                    <tr key={index}>
                                        <td>{location.country || 'N/A'}</td>
                                        <td>{location.city || 'N/A'}</td>
                                        <td>{location.topProduct}</td>
                                        <td>{location.topQuantity}</td>
                                        <td>AED {location.totalSales.toFixed(2)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Sales Stats */}
                    <div className="col-3 bg-white rounded-10  py-32 custom-col-3">
                        <div className="row">
                            <div className="col-10">
                                <p className='amount'>Sales Stat</p>
                            </div>

                        </div>
                        <table className="table order-by-city-table-style">
                            <thead>
                                <tr className='border-bottom'>
                                    <th scope="col">Month</th>
                                    <th scope="col">Total Sales</th>
                                </tr>
                            </thead>
                            <tbody>
                                {Object.entries(monthlySales).map(([month, total], index) => (
                                    <tr key={index}>
                                        <td>{month}</td>
                                        <td>AED {total.toFixed(2)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Top Selling Products */}
            <div className="container-fluid mt-32 bg-white rounded  py-32 px-32 product-col">
                <table className="table order-by-city-table-style">
                    <thead>
                        <p className='amount'>Top Selling Product</p>
                        <tr className='border-bottom'>
                            <th scope="col">Products</th>
                            <th scope="col">Product ID</th>
                            <th scope="col">Price</th>
                            <th scope="col">Total Quantity sold</th>
                            <th scope="col">Total Sale</th>
                        </tr>
                    </thead>
                    <tbody className='table-body'>
                        {topProducts.map((product, index) => (
                            <tr key={index}>
                                <td>{product.name}</td>
                                <td>#{product.id.slice(-5)}</td>
                                <td>AED {product.price.toFixed(2)}</td>
                                <td>{product.quantity}</td>
                                <td>AED {product.totalSale.toFixed(2)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>


            </div>

            {/* Top Selling Brands */}
            <div className="container-fluid mt-32">
                <div className="row">
                    <div className="col-12 mx-auto bg-white rounded  py-32 px-32 product-col">
                        <div className="row">
                            <div className="col-11">
                                <p className='amount'>Top Selling Brand</p>
                            </div>

                        </div>
                        <table className="table order-by-city-table-style">
                            <thead>
                                <tr className='border-bottom'>
                                    <th scope="col">Brand</th>
                                    <th scope="col">Total Products Sold</th>
                                    <th scope="col">Total Revenue</th>
                                </tr>
                            </thead>
                            <tbody className='table-body'>
                                {topBrands.map((brand, index) => (
                                    <tr key={index}>
                                        <td>{brand.name}</td>
                                        <td>{brand.totalQuantity}</td>
                                        <td>AED {brand.totalRevenue.toFixed(2)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
                <div className="row mt-32 border py-13 bg-white">
                    <p className='order-footer text-center'>Copyright © 2025 NutritionLife.com. All rights reserved.</p>
                </div>
            </div>
        </div>
    );
};

export default DashboardMain;