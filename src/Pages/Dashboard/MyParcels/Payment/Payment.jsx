import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import useAxiosSecure from '../../../../hooks/useAxiosSecure';

const Payment = () => {
    const { parcelId } = useParams();
    const axiosSecure = useAxiosSecure();
    const [parcel, setParcel] = useState(null);

    useEffect(() => {
        axiosSecure.get(`/parcels/${parcelId}`).then(res => {
            setParcel(res.data);
        });
    }, [parcelId, axiosSecure]);

    const handlePay = async () => {
        const info = {
            cost: parcel.cost,
            parcelName: parcel.parcelName,
            senderEmail: parcel.senderEmail,
            parcelId
        };

        const res = await axiosSecure.post("/create-checkout-session", info);
        window.location.href = res.data.url;
    };

    if (!parcel) return <p>Loading...</p>;

    return (
        <div>
            <h1 className="text-2xl font-bold mb-4">Confirm Payment</h1>
            <p><b>Parcel:</b> {parcel.parcelName}</p>
            <p><b>Receiver:</b> {parcel.receiverName}</p>
            <p><b>Price:</b> {parcel.cost} ৳</p>

            <button onClick={handlePay} className="btn btn-success mt-4">Pay Now</button>
        </div>
    );
};

export default Payment;
