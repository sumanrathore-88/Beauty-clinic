import "./globals.scss";

import Providers from "@/providers/Providers";

import { ToastContainer } from "react-toastify";

import "react-toastify/dist/ReactToastify.css";

export const metadata = {
  title: "Byutie - Beauty Clinic Dashboard",
  description: "Beauty Clinic Management Dashboard",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          {children}

          <ToastContainer
            position="top-right"
            autoClose={3000}
            hideProgressBar={false}
            newestOnTop
            closeOnClick
            pauseOnHover
            draggable
            theme="light"
          />
        </Providers>
      </body>
    </html>
  );
}