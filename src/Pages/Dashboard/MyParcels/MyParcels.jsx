import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuth from '../../../hooks/useAuth';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import { useQuery, useQueryClient } from '@tanstack/react-query';

const MyParcels = () => {
    const { user } = useAuth();
    const axiosSecure = useAxiosSecure();
    const queryClient = useQueryClient();
    const navigate = useNavigate();

    const { data: parcels = [] } = useQuery({
        queryKey: ['myParcels', user?.email],
        enabled: !!user?.email,
        queryFn: async () => {
            const res = await axiosSecure.get(`/parcels?email=${user.email}`);
            return res.data;
        }
    });

    const handleDelete = async (id) => {
        if (!window.confirm("Delete parcel?")) return;

        await axiosSecure.delete(`/parcels/${id}`);
        queryClient.invalidateQueries(['myParcels', user.email]);
    };

    const handlePay = (id) => {
        navigate(`/dashboard/payment/${id}`);
    };

    return (
        <div>
            <h2 className="text-xl font-bold mb-4">My Parcels: {parcels.length}</h2>

            <table className="table">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Parcel</th>
                        <th>Receiver</th>
                        <th>Cost</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {parcels.map((p, i) => (
                        <tr key={p._id}>
                            <td>{i + 1}</td>
                            <td>{p.parcelName}</td>
                            <td>{p.receiverName}</td>
                            <td>{p.cost} ৳</td>

                            <td>
                                {p.paid ? (
                                    <span className="text-green-600 font-semibold">Paid</span>
                                ) : (
                                    <span className="text-red-600 font-semibold">Unpaid</span>
                                )}
                            </td>

                            <td className="flex gap-2">
                                <button onClick={() => handleDelete(p._id)} className="btn btn-error btn-sm">
                                    Delete
                                </button>

                                {!p.paid ? (
                                    <button onClick={() => handlePay(p._id)} className="btn btn-success btn-sm">
                                        Pay
                                    </button>
                                ) : (
                                    <button className="btn btn-sm" disabled>Paid</button>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default MyParcels;
