import { useSelector } from "react-redux";
import HomeItem from "../components/HomeItem";

const Home = () => {
  const items = useSelector((store) => store.items);

  return (
    <div className="min-h-screen bg-gray-50 my-8 mt-16">
      {/* Changed mt-16 for more top margin */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {items.map((item) => (
            <div
              key={item.id}
              className="transform transition duration-300 hover:scale-105"
            >
              <HomeItem item={item} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
