
import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-white border-t mt-12">
      <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="text-center text-gray-500">
          &copy; {new Date().getFullYear()} React Commerce Pro. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
