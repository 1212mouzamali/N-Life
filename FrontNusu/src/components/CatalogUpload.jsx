import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { blueToast,errorToast } from './Toastify';

const CatalogUpload = () => {
    const [selectedFile, setSelectedFile] = useState(null);
    const [currentPdf, setCurrentPdf] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    const fetchCurrentPdf = async () => {
        try {
            const response = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/api/pdf`);
            if (response.data) {
                const contentDisposition = response.headers['content-disposition'];
                const filename = contentDisposition 
                    ? contentDisposition.split('filename=')[1].replace(/"/g, '')
                    : 'catalog.pdf';
                
                setCurrentPdf({
                    filename: filename,
                    url: URL.createObjectURL(new Blob([response.data], { type: response.headers['content-type'] }))
                });
            }
        } catch (error) {
            if (error.response?.status !== 404) {
                console.error('Error fetching current PDF:', error);
            }
        }
    };

    useEffect(() => {
        fetchCurrentPdf();
    }, []);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file && file.type === 'application/pdf') {
            setSelectedFile(file);
        } else {
            errorToast('Please select a PDF file');
            e.target.value = ''; // Clear the file input
        }
    };

    const handleUpload = async () => {
        if (!selectedFile) return;

        setIsLoading(true);
        const formData = new FormData();
        formData.append('pdf', selectedFile);

        try {
            await axios.post(`${process.env.REACT_APP_API_BASE_URL}/api/pdf/upload`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });
            
            await fetchCurrentPdf();
            setSelectedFile(null);
            document.getElementById('pdf-upload-input').value = ''; // Clear the file input
           blueToast('PDF updated successfully!');
        } catch (error) {
            console.error('Upload failed:', error);
            errorToast('PDF upload failed');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div>
            <div className="container-fluid">
                <div className="row border bg-white mb-32">
                    <div className='dash-circle rounded-pill col-2'></div>
                    <div className='col'>
                        <p className='faizan'>Faizan Ahmed</p>
                        <p className='admin'>Admin</p>
                    </div>
                </div>
                <div className="row">
                    <p className='fs-24 Inter-700 color-bl mb-18'>Catalog</p>
                </div>          
                <div className="row">
                    <p>Catalog PDF</p>
                    {currentPdf ? (
                        <div className="mb-3">
                            <p>Current PDF: 
                                <a href={currentPdf.url} target="_blank" rel="noopener noreferrer">
                                    {currentPdf.filename}
                                </a>
                            </p>
                        </div>
                    ) : (
                        <p className="mb-3">No PDF uploaded yet</p>
                    )}
                    
                    <div className="mb-3">
                        <input 
                            id="pdf-upload-input"
                            type="file" 
                            accept="application/pdf" 
                            onChange={handleFileChange}
                            disabled={isLoading}
                        />
                        {selectedFile && (
                            <p className="mt-2">Selected: {selectedFile.name}</p>
                        )}
                    </div>
                    <div>
                        <button 
                            className="btn btn-primary"
                            onClick={handleUpload}
                            disabled={!selectedFile || isLoading}
                        >
                            {isLoading ? 'Uploading...' : 'Upload PDF'}
                        </button>
                    </div>
                </div>
                
                <div className="row mt-32 border py-13 bg-white">
                    <p className='order-footer text-center'>Copyright © 2025 NutritionLife.com. All rights reserved.</p>
                </div>
            </div>
        </div>
    )
}

export default CatalogUpload;