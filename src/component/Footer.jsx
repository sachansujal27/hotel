import React from "react";

const Footer = () => {
  return (
    <>
      <div>
        <footer className="px-6 pt-8 md:px-16 lg:px-36 w-full text-gray-300 bg-black">
          <div className="flex flex-col md:flex-row justify-between w-full gap-10 border-b border-gray-500 pb-10">
            <div className="md:max-w-96">
              <img alt="" class="h-11" src="" />
              <p className="mt-6 text-sm">
                This website is designed to provide high-quality services,
                user-friendly features, and reliable information to users. Our
                goal is to deliver a smooth and secure digital experience.
              </p>
              <div className="flex items-center gap-2 mt-4">
                {/* <img
                  // src="https://raw.githubusercontent.com/prebuiltui/prebuiltui/refs/heads/main/assets/appDownload/googlePlayBtnBlack.svg"
                  alt="google play"
                  className="h-10 w-auto border border-white rounded"
                /> */}
                <div className="h-10 w-auto border border-white rounded">
                  <h5>google play</h5>
                </div>

                <div className="h-10 w-auto border border-white rounded">
                  <h5>app store</h5>
                </div>
              </div>
            </div>
            <div className="flex-1 flex items-start md:justify-end gap-20 md:gap-40">
              <div>
                <h2 className="font-semibold mb-5">Company</h2>
                <ul className="text-sm space-y-2">
                  <li>
                    <a href="#">Home</a>
                  </li>
                  <li>
                    <a href="#">About us</a>
                  </li>
                  <li>
                    <a href="#">Contact us</a>
                  </li>
                  <li>
                    <a href="#">Privacy policy</a>
                  </li>
                </ul>
              </div>
              <div>
                <h2 className="font-semibold mb-5">Get in touch</h2>
                <div className="text-sm space-y-2">
                  <p>+931-234-567-890</p>
                  <p>contact@example.com</p>
                </div>
              </div>
            </div>
          </div>
          <p className="pt-4 text-center text-sm pb-5">
            Copyright {new Date().getFullYear()} ©{" "}
            <a href="https://prebuiltui.com">PrebuiltUI</a>. All Right Reserved.
          </p>
        </footer>
      </div>
    </>
  );
};

export default Footer;
