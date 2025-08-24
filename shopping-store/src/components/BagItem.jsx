import { useDispatch } from "react-redux";
import { bagActions } from "../store/bagSlice";
import { MdDelete } from "react-icons/md";

const BagItem = ({ item }) => {
  const dispatch = useDispatch();

  const handleRemoveItem = () => {
    dispatch(bagActions.removeFromBag(item.id));
  };

  return (
    <div className="relative flex flex-col md:flex-row gap-4 bg-white p-4 rounded-lg shadow-sm border border-gray-100 mb-4 mt-4">
      {/* Image Section */}
      <div className="w-full md:w-1/4">
        <img
          src={item.image}
          alt={item.item_name}
          className="w-full h-auto object-contain rounded-md"
        />
      </div>

      {/* Details Section */}
      <div className="flex-1 space-y-2">
        <div className="text-gray-600 text-sm">{item.company}</div>
        <div className="font-semibold text-lg text-gray-800">
          {item.item_name}
        </div>

        <div className="flex items-center gap-2">
          <span className="text-lg font-bold">₹{item.current_price}</span>
          <span className="text-gray-500 line-through text-sm">
            ₹{item.original_price}
          </span>
          <span className="text-green-600 text-sm">
            ({item.discount_percentage}% OFF)
          </span>
        </div>

        <div className="text-sm text-gray-600">
          <span className="font-medium text-green-600">
            {item.return_period} days
          </span>{" "}
          return available
        </div>

        <div className="text-sm text-gray-600">
          Delivery by <span className="font-medium">{item.delivery_date}</span>
        </div>
      </div>

      {/* Remove Button */}
      <div
        onClick={handleRemoveItem}
        className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 text-gray-500 hover:text-gray-700 transition-colors"
      >
        <span className="text-xl">
          <MdDelete />
        </span>
      </div>
    </div>
  );
};

export default BagItem;
