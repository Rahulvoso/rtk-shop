import { Link } from "react-router-dom";

const NotFound = () => {
    return (
        <div className="flex flex-col items-center justify-center px-4">

            <h1 className="text-7xl font-bold text-red-500">
                404
            </h1>

            <h2 className="text-3xl font-semibold mt-4">
                Page Not Found
            </h2>

            <p className="text-gray-500 mt-2 text-center">
                Sorry, the page you're looking for doesn't exist.
            </p>

            <Link
                to="/"
                className="
                mt-6
                bg-blue-600
                text-white
                px-6
                py-3
                rounded-lg
                hover:bg-blue-700
                transition
                cursor-pointer
               "
            >
                Go Back Home
            </Link>

        </div>
    );
};

export default NotFound;