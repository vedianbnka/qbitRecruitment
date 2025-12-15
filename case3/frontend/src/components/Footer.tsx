const Footer = () => {
  return (
    <footer className="bg-white border-t mt-16">
      <div className="max-w-[90%] mx-auto px-6 py-10">
        {/* Top Section */}
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
          {/* Logo */}
          <img
            src="/logo.jpeg"
            alt="Company Logo"
            className="w-16 h-16 object-contain"
          />

          {/* Company Info */}
          <div>
            <p className="text-lg font-semibold">
              MYKONOS
            </p>
            <p className="text-sm text-gray-600 mt-1 max-w-md">
              Jl. Sudirman No. 123, Jakarta Selatan, DKI Jakarta, Indonesia
            </p>
          </div>
        </div>

        {/* Divider */}
        <hr className="my-8 border-gray-200" />

        {/* Bottom Section */}
        <div className=" text-sm text-gray-500">
          © {new Date().getFullYear()} MYKONOS. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;