export default function Marketplace() {
  const products = [
    {
      id: 1,
      name: "GBK Utility Package",
      price: "1,250 GBK",
      status: "ACTIVE",
      image: "https://via.placeholder.com/300x200",
    },
    {
      id: 2,
      name: "GBK Booster Plan",
      price: "2,500 GBK",
      status: "ACTIVE",
      image: "https://via.placeholder.com/300x200",
    },
    {
      id: 3,
      name: "GBK Premium Utility",
      price: "5,000 GBK",
      status: "COMING SOON",
      image: "https://via.placeholder.com/300x200",
    },
  ];

  return (
    <div className="w-full bg-[#f4f8fd] p-4 sm:p-6 lg:p-8">
      {/* ===== PAGE HEADER ===== */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#044794]">Market Place</h1>
        <p className="text-sm text-[#6b7a90] mt-1">
          Explore available GBK utility products & services
        </p>
      </div>

      {/* ===== PRODUCTS GRID ===== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden"
          >
            {/* Image */}
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-44 object-cover"
            />

            {/* Content */}
            <div className="p-4">
              <h2 className="text-lg font-semibold text-[#022752]">
                {item.name}
              </h2>

              <p className="text-sm text-[#6b7a90] mt-1">Price</p>
              <p className="text-xl font-bold text-[#044794]">
                {item.price}
              </p>

              <div className="mt-3 flex items-center justify-between">
                <span
                  className={`px-3 py-1 text-xs font-semibold rounded-full ${
                    item.status === "ACTIVE"
                      ? "bg-green-100 text-green-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {item.status}
                </span>

                <button
                  disabled={item.status !== "ACTIVE"}
                  className={`px-4 py-2 rounded text-sm font-semibold ${
                    item.status === "ACTIVE"
                      ? "bg-[#1e64c8] text-white"
                      : "bg-gray-300 text-gray-500 cursor-not-allowed"
                  }`}
                >
                  Buy Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
