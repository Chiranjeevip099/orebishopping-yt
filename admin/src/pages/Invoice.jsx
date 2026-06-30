const Invoice = () => {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        Invoice Management
      </h1>

      <div className="bg-white rounded-lg shadow p-6">
        <table className="w-full border">
          <thead className="bg-gray-100">
            <tr>
              <th className="border p-3">Invoice No</th>
              <th className="border p-3">Customer</th>
              <th className="border p-3">Amount</th>
              <th className="border p-3">Status</th>
              <th className="border p-3">Action</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td className="border p-3">INV001</td>
              <td className="border p-3">Chiranjeevi</td>
              <td className="border p-3">₹2,499</td>
              <td className="border p-3">
                <span className="bg-green-100 text-green-700 px-2 py-1 rounded">
                  Paid
                </span>
              </td>
              <td className="border p-3">
                <button className="bg-blue-600 text-white px-4 py-2 rounded">
                  View
                </button>
              </td>
            </tr>

            <tr>
              <td className="border p-3">INV002</td>
              <td className="border p-3">Rahul</td>
              <td className="border p-3">₹1,250</td>
              <td className="border p-3">
                <span className="bg-yellow-100 text-yellow-700 px-2 py-1 rounded">
                  Pending
                </span>
              </td>
              <td className="border p-3">
                <button className="bg-blue-600 text-white px-4 py-2 rounded">
                  View
                </button>
              </td>
            </tr>

            <tr>
              <td className="border p-3">INV003</td>
              <td className="border p-3">Suresh</td>
              <td className="border p-3">₹5,800</td>
              <td className="border p-3">
                <span className="bg-green-100 text-green-700 px-2 py-1 rounded">
                  Paid
                </span>
              </td>
              <td className="border p-3">
                <button className="bg-blue-600 text-white px-4 py-2 rounded">
                  View
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Invoice;