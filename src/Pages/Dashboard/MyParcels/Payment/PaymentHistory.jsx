import React, { useEffect, useState } from "react";
import useAxiosSecure from "../../../../hooks/useAxiosSecure";
import useAuth from "../../../../hooks/useAuth";

const PaymentHistory = () => {
  const axiosSecure = useAxiosSecure();
  const { user, loading: authLoading } = useAuth();

  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading) {
      if (user) {
        // Explicitly send user's email as query param
        axiosSecure
          .get(`/payments?email=${user.email}`)
          .then((res) => {
            // Backend ensures only your payments are returned
            const sortedPayments = res.data.sort(
              (a, b) => new Date(b.date) - new Date(a.date)
            );
            setPayments(sortedPayments);
          })
          .catch((err) => console.error("Error fetching payments:", err))
          .finally(() => setLoading(false));
      } else {
        // No user logged in → show empty
        setPayments([]);
        setLoading(false);
      }
    }
  }, [axiosSecure, user, authLoading]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl font-semibold">Loading payment history...</p>
      </div>
    );
  }

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Payment History</h1>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-300">
          <thead className="bg-gray-100">
            <tr>
              <th className="py-2 px-4 border-b">#</th>
              <th className="py-2 px-4 border-b">Parcel ID</th>
              <th className="py-2 px-4 border-b">Tracking ID</th>
              <th className="py-2 px-4 border-b">Amount (USD)</th>
              <th className="py-2 px-4 border-b">Email</th>
              <th className="py-2 px-4 border-b">Payment Status</th>
              <th className="py-2 px-4 border-b">Date</th>
            </tr>
          </thead>
          <tbody>
            {payments.length === 0 ? (
              <tr>
                <td colSpan="7" className="text-center py-4">
                  No payments found
                </td>
              </tr>
            ) : (
              payments.map((payment, index) => (
                <tr key={payment._id} className="text-center">
                  <td className="py-2 px-4 border-b">{index + 1}</td>
                  <td className="py-2 px-4 border-b">{payment.parcelId}</td>
                  <td className="py-2 px-4 border-b">{payment.trackingId}</td>
                  <td className="py-2 px-4 border-b">{payment.amount}</td>
                  <td className="py-2 px-4 border-b">{payment.email}</td>
                  <td className="py-2 px-4 border-b">{payment.paymentStatus}</td>
                  <td className="py-2 px-4 border-b">
                    {new Date(payment.date).toLocaleString()}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PaymentHistory;
