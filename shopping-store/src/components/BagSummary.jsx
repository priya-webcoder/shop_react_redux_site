import { useSelector } from "react-redux";

const BagSummary = () => {
  const bagItemIds = useSelector((state) => state.bag);
  const items = useSelector((state) => state.items);
  const finalItems = items.filter((item) => {
    const itemIndex = bagItemIds.indexOf(item.id);
    return itemIndex >= 0;
  });

  const CONVIENCE_FEES = 99;
  let totalItem = bagItemIds.length;
  let totalMRP = 0;
  let totalDiscount = 0;

  finalItems.forEach((bagItem) => {
    totalMRP += bagItem.original_price;
    totalDiscount += bagItem.original_price - bagItem.current_price;
  });

  let finalPayment = totalMRP - totalDiscount + CONVIENCE_FEES;

  return (
    <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-6 my-4">
      <div className="border-b pb-4 mb-4">
        <h2 className="text-lg font-semibold text-gray-800">
          PRICE DETAILS ({totalItem} Items)
        </h2>
      </div>

      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <span className="text-gray-600">Total MRP</span>
          <span className="font-medium">₹{totalMRP}</span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-gray-600">Discount on MRP</span>
          <span className="font-medium text-green-600">-₹{totalDiscount}</span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-gray-600">Convenience Fee</span>
          <span className="font-medium">₹99</span>
        </div>

        <div className="border-t pt-4 mt-4">
          <div className="flex justify-between items-center">
            <span className="text-lg font-semibold">Total Amount</span>
            <span className="text-lg font-bold">₹{finalPayment}</span>
          </div>
        </div>
      </div>

      <button className="w-full bg-pink-500 text-white py-4 rounded-lg mt-6 font-semibold hover:bg-pink-600 transition-colors duration-200">
        PLACE ORDER
      </button>
    </div>
  );
};

export default BagSummary;
