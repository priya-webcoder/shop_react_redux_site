import { useDispatch, useSelector } from "react-redux";
import { bagActions } from "../store/bagSlice";

const HomeItem = ({ item }) => {
  const dispatch = useDispatch();
  const bagItems = useSelector((store) => store.bag);
  const elementFound = bagItems.indexOf(item.id) >= 0;

  const handleAddToBag = () => {
    dispatch(bagActions.addToBag(item.id));
  };

  const handleRemove = () => {
    dispatch(bagActions.removeFromBag(item.id));
  };

  return (
    <div className="max-w-sm rounded overflow-hidden shadow-lg m-4 transition-transform hover:scale-105">
      <div className="aspect-[3/4] relative">
        <img
          src={item.image}
          alt="item image"
          className="w-full h-full object-contain"
        />
      </div>
      <div className="px-6 py-4">
        <div className="flex items-center mb-2">
          <span className="bg-green-100 text-green-800 text-xs font-semibold px-2.5 py-0.5 rounded">
            {item.rating.stars} ★ ({item.rating.count})
          </span>
        </div>

        <div className="text-gray-600 text-sm mb-1">{item.company}</div>

        <div className="font-semibold text-lg mb-2 truncate">
          {item.item_name}
        </div>

        <div className="flex items-center gap-2 mb-4">
          <span className="text-lg font-bold">₹{item.current_price}</span>
          <span className="text-gray-500 line-through text-sm">
            ₹{item.original_price}
          </span>
          <span className="text-green-600 text-sm">
            ({item.discount_percentage}% OFF)
          </span>
        </div>

        <div className="flex flex-col gap-2">
          {elementFound ? (
            <button
              type="button"
              onClick={handleRemove}
              className="w-full bg-red-500 text-white py-2 px-4 rounded hover:bg-red-600 transition-colors"
            >
              Remove from Bag
            </button>
          ) : (
            <button
              type="button"
              onClick={handleAddToBag}
              className="w-full bg-black text-white py-2 px-4 rounded hover:bg-gray-800 transition-colors"
            >
              Add to Bag
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default HomeItem;
