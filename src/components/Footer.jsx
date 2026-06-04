import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setCategory } from "../features/products/productSlice";
import {
    FaFacebookF,
    FaInstagram,
    FaTwitter,
    FaLinkedinIn,
    FaGithub,
} from "react-icons/fa";


const Footer = () => {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleCategoryClick = (category) => {
        dispatch(setCategory(category));
        navigate("/");
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };


    return (
        <footer className="bg-black text-white mt-10">
            <div className="max-w-7xl mx-auto px-4 py-10">

                {/* Footer Top */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

                    {/* Brand Section */}
                    <div>
                        <h2 className="text-2xl font-bold mb-4">
                            🛒 RTK Shop
                        </h2>

                        <p className="text-gray-400 leading-6">
                            RTK Shop is a modern e-commerce application built
                            with React, Redux Toolkit, Tailwind CSS, and Fake Store API.
                        </p>

                        {/* Social Icons */}
                        <div className="flex gap-4 mt-5">

                            <a
                                href="#"
                                className="bg-gray-800 p-2 rounded-full hover:bg-blue-600 transition"
                            >
                                <FaFacebookF />
                            </a>

                            <a
                                href="#"
                                className="bg-gray-800 p-2 rounded-full hover:bg-pink-600 transition"
                            >
                                <FaInstagram />
                            </a>

                            <a
                                href="#"
                                className="bg-gray-800 p-2 rounded-full hover:bg-sky-500 transition"
                            >
                                <FaTwitter />
                            </a>

                            <a
                                href="#"
                                className="bg-gray-800 p-2 rounded-full hover:bg-blue-500 transition"
                            >
                                <FaLinkedinIn />
                            </a>

                            <a
                                href="#"
                                className="bg-gray-800 p-2 rounded-full hover:bg-gray-600 transition"
                            >
                                <FaGithub />
                            </a>

                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4">
                            Quick Links
                        </h3>

                        <ul className="space-y-3 text-gray-400">

                            <li>
                                <Link
                                    to="/"
                                    className="hover:text-white transition"
                                >
                                    Home
                                </Link>
                            </li>

                            <li>
                                <Link
                                    to="/cart"
                                    className="hover:text-white transition"
                                >
                                    Cart
                                </Link>
                            </li>

                        </ul>
                    </div>

                    {/* Categories */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4">
                            Categories
                        </h3>

                        <ul className="space-y-3 text-gray-400">

                            <li
                                className="cursor-pointer hover:text-white"
                                onClick={() =>
                                    handleCategoryClick("electronics")
                                }
                            >
                                Electronics
                            </li>

                            <li
                                className="cursor-pointer hover:text-white"
                                onClick={() =>
                                    handleCategoryClick("jewelery")
                                }
                            >
                                Jewelery
                            </li>

                            <li
                                className="cursor-pointer hover:text-white"
                                onClick={() =>
                                    handleCategoryClick("men's clothing")
                                }
                            >
                                Men's Clothing
                            </li>

                            <li
                                className="cursor-pointer hover:text-white"
                                onClick={() =>
                                    handleCategoryClick("women's clothing")
                                }
                            >
                                Women's Clothing
                            </li>

                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4">
                            Contact Us
                        </h3>

                        <ul className="space-y-3 text-gray-400">
                            <li>📧 support@rtkshop.com</li>
                            <li>📞 +91 9876543210</li>
                            <li>📍 Ratlam, Madhya Pradesh, India</li>
                        </ul>
                    </div>

                </div>

                {/* Bottom Section */}
                <div className="border-t border-gray-800 mt-10 pt-6 text-center">

                    <p className="text-gray-400 text-sm">
                        © {new Date().getFullYear()} RTK Shop. All Rights Reserved.
                    </p>

                    <p className="text-gray-500 text-sm mt-2">
                        Design & Developed with ❤️ by{" "}
                        <span className="font-semibold text-yellow-400">
                            Rahul Gothi
                        </span>
                    </p>

                </div>

            </div>
        </footer>
    );
};

export default Footer;