import { useSelector } from "react-redux";
import BagItem from "../components/BagItem";
import BagSummary from "../components/BagSummary";

const Bag = () => {
  const bagItems = useSelector((state) => state.bag);
  const items = useSelector((state) => state.items);
  const finalItems = items.filter((item) => {
    const itemIndex = bagItems.indexOf(item.id);
    return itemIndex >= 0;
  });

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-2xl font-bold mb-6">Shopping Bag</h1>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left side - Bag Items */}
          <div className="lg:w-2/3">
            <div className="bg-white rounded-lg shadow-md p-6">
              {finalItems.map((item) => (
                <BagItem item={item} />
              ))}
            </div>
          </div>

          {/* Right side - Bag Summary */}
          <div className="lg:w-1/3">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-4">
              <BagSummary />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Bag;
