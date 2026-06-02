import Navbar from './components/Navbar';
import './globals.css'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {/* <div className='bg-blue-200 mb-5 flex justify-center'>
          <img src='/logo.png' width={80} height={70} className='p-3 rounded-full'></img>
          <p className="font-bold text-blue-800 text-3xl p-5 text-center">A2Z Food Services</p> 
        </div> */}
        <Navbar />
        {children}
      </body>
    </html>
  );
}