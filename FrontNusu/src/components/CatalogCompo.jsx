


import React, { useState, useEffect } from 'react';
import { Document, Page } from 'react-pdf';
import 'react-pdf/dist/esm/Page/AnnotationLayer.css';
import axios from 'axios';

const CatalogCompo = () => {
    const [pdfUrl, setPdfUrl] = useState('');

    useEffect(() => {
        const fetchPDF = async () => {
            try {
                const response = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/api/pdf`, {
                    responseType: 'blob'
                });
                const blob = new Blob([response.data], { type: 'application/pdf' });
                const url = URL.createObjectURL(blob);
                setPdfUrl(url);
            } catch (error) {
                console.error('Error loading PDF:', error);
            }
        };

        fetchPDF();

        // Clean up
        return () => {
            if (pdfUrl) URL.revokeObjectURL(pdfUrl);
        };
    }, []);

    return (
        <div className="container">
            <div className="row my-32 ">
                
                <div className="col-md-7 mx-auto ">
                    
                    {pdfUrl ? (
                        <iframe
                            src={pdfUrl}
                            title="Catalog PDF"
                            width="100%"
                            height='600px'
                        />
                    ) : (
                        <p>No PDF available</p>
                    )}
                </div>
            </div>
        </div>
    )
}

export default CatalogCompo;


