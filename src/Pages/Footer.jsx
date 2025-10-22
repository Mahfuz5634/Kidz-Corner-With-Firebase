import React from 'react';
import { AuthContext } from '../ContextApi/AuthContext';

const Footer = () => {
  return (
    <div>
      <footer className="footer p-10 bg-[#1F2937] text-white sm:footer-horizontal">
        {/* Branding Section */}
        <div>
          <h6 className="footer-title text-xl font-bold mb-4">KidzCorner</h6>
          <p className="max-w-xs">
            KidzCorner is your one-stop online marketplace for fun and educational toys for kids of all ages. We connect families with local toy sellers to bring joy and learning together.
          </p>
        </div>

        {/* Services */}
        <nav>
          <h6 className="footer-title text-lg font-semibold mb-4">Services</h6>
          <a className="link link-hover">Branding</a>
          <a className="link link-hover">Design</a>
          <a className="link link-hover">Marketing</a>
          <a className="link link-hover">Advertisement</a>
        </nav>

        {/* Company */}
        <nav>
          <h6 className="footer-title text-lg font-semibold mb-4">Company</h6>
          <a className="link link-hover">About us</a>
          <a className="link link-hover">Contact</a>
          <a className="link link-hover">Jobs</a>
          <a className="link link-hover">Press kit</a>
        </nav>

        {/* Legal */}
        <nav>
          <h6 className="footer-title text-lg font-semibold mb-4">Legal</h6>
          <a className="link link-hover">Terms of use</a>
          <a className="link link-hover">Privacy policy</a>
          <a className="link link-hover">Cookie policy</a>
        </nav>
      </footer>

      {/* Bottom Bar */}
      <div className="bg-[#111827] text-gray-400 text-sm text-center py-4">
        © 2025 KidzCorner. All rights reserved. Made with ❤️ for kids and families.
      </div>
    </div>
  );
};

export default Footer;
