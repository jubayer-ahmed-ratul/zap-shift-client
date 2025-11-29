import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import useAxiosSecure from '../../../../hooks/useAxiosSecure';

const PaymentSuccess = () => {
    const [params] = useSearchParams();
    const axiosSecure = useAxiosSecure();

    const [trackingId, setTrackingId] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const sessionId = params.get("session_id");

        if (sessionId) {
            axiosSecure.post("/payment-success", { session_id: sessionId })
                .then(res => {
                    console.log("Payment update:", res.data);
                    setTrackingId(res.data.trackingId);
                })
                .catch(err => console.error("Payment error:", err))
                .finally(() => setLoading(false));
        }
    }, [params, axiosSecure]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-100">
                <div className="text-xl font-semibold">Processing payment...</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="bg-white p-8 rounded-lg shadow-md text-center max-w-md">
                <div className="text-green-500 text-6xl mb-4">✓</div>
                <h2 className="text-2xl font-bold mb-2">Payment Successful!</h2>

                {trackingId && (
                    <p className="text-lg font-semibold text-gray-700 mb-4">
                        🎉 Your Tracking ID:  
                        <span className="text-green-600 font-bold"> {trackingId} </span>
                    </p>
                )}

                <Link
                    to="/dashboard/my-parcels"
                    className="bg-green-500 text-white px-6 py-2 rounded hover:bg-green-600 inline-block"
                >
                    Go to My Parcels
                </Link>
            </div>
        </div>
    );
};

export default PaymentSuccess;
