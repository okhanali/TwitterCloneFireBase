import { FaSpinner } from "react-icons/fa";

const Loader = ({ designs }) => {
  return (
    <div className={`flex justify-center items-center ${designs}`}>
      <FaSpinner className="animate-spin text-blue-500 text-lg" />
    </div>
  );
};

export default Loader;
