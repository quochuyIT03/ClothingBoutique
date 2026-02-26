import React from 'react'
import { IoLogoInstagram } from 'react-icons/io'
import { Link } from 'react-router-dom'
import { FaMeta } from "react-icons/fa6";
import { RiTwitterXLine } from "react-icons/ri";
import { FiPhone } from "react-icons/fi";


const Footer = () => {
  return (
    <footer className="border-t py-12" >
        <div  className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 px-4 lg:px-0" >
            <div>
                <h3 className="text-lg text-gray-800 mb-4">  QuocHuy  </h3>
                <p className="mb-4 text-gray-500">
                    Đây là nơi để bạn tìm kiếm trang phục hợp lí, sản phẩm độc quyền cũng như về sự kiện khuyến mãi!
                </p>
                <p className="font-medium text-sm  mb-6">
                    Đăng kí thành viên ngay để được giảm giá 20% trên hóa đơn đầu tiên!
                </p>
                {/* Newsletter form  */}
                <form className="flex">
                    <input type="email"
                           placeholder="Nhập email của bạn"
                           className="p-3 w-full text-sm border-t border-l border-b 
                           border-gray-300 rounded-l-md focus:outline-none focus:ring-2
                            focus:ring-gray-500 transition-all" required                    
                    ></input>
                    <button type="submit" className="bg-black text-white px-6 py-3 rounded-r-md transition-all hover:bg-gray-800 text-sm">Enter</button>
                </form>
        
            </div>
            
            {/* Shop link  */}
            <div>
                <h3 className="text-lg text-gray-800 mb-5">
                   Cửa hàng 
                </h3>
                <ul className="space-y-1 text-gray-600">
                    <li>
                        <Link to="#" className="hover:text-red-600 transition-colors">
                            Áo thun
                        </Link>
                    </li>

                    <li>
                        <Link to="#" className="hover:text-red-600 transition-colors">
                            Áo khoác
                        </Link>
                    </li>

                    <li>
                        <Link to="#" className="hover:text-red-600 transition-colors">
                            Quần ngắn
                        </Link>
                    </li>

                    <li>
                        <Link to="#" className="hover:text-red-600 transition-colors">
                            Quần Jean
                        </Link>
                    </li>

                    <li>
                        <Link to="#" className="hover:text-red-600 transition-colors">
                            Quần đùi
                        </Link>
                    </li>

                    <li>
                        <Link to="#" className="hover:text-red-600 transition-colors">
                            Áo unisex
                        </Link>
                    </li>
                    
                    <li>
                        <Link to="#" className="hover:text-red-600 transition-colors">
                            Phụ kiện
                        </Link>
                    </li>

                </ul>
            </div>

        {/* Support  */}
        <div>
                <h3 className="text-lg text-gray-800 mb-5">
                   Hỗ trợ 
                </h3>
                <ul className="space-y-4 text-gray-600">
                    <li>
                        <Link to="#" className="hover:text-red-600 transition-colors">
                            Liên hệ với chúng tôi
                        </Link>
                    </li>

                    <li>
                        <Link to="#" className="hover:text-red-600 transition-colors">
                            Câu chuyện về chúng tôi
                        </Link>
                    </li>

                    <li>
                        <Link to="#" className="hover:text-red-600 transition-colors">
                            FAQs
                        </Link>
                    </li>

                    <li>
                        <Link to="#" className="hover:text-red-600 transition-colors">
                            Khác
                        </Link>
                    </li>

                    
                </ul>
            </div>


        {/* Follow us  */}

            <div>
                <h3 className="text-lg text-gray-800 mb-4">
                   Theo dõi chúng tôi 
                </h3>
                <div className="flex items-center space-x-4 mb-6">
                    <a className="w-5 h-5 hover:text-red-700 transition-colors" href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer">
                    <IoLogoInstagram />
                </a>

                <a className="w-5 h-5 hover:text-red-700 transition-colors" href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer">
                    <FaMeta />
                </a>

                <a className="w-5 h-5 hover:text-red-700 transition-colors" href="https://x.com/" target="_blank" rel="noopener noreferrer">
                    <RiTwitterXLine />
                </a>
                </div>
                <p className="text-gray-600">Liên hệ với chúng tôi:</p>
                <p> <FiPhone className="inline-block mr-2" /> 0797-744-819</p>
            </div>

        </div>
        {/* Footer Bottom  */}
        <div className="container mx-auto mt-12 px-4 lg:px-0 border-t border-gray-300 pt-6 ">
            <p className="text-gray-500 text-sm tracking-tighter text-center "> Copyright © 2025 - Bản quyền thuộc về QuocHuy 3/1/2002 </p>
        </div>
        
        
    </footer>


  )
}

export default Footer