import Image from 'next/image';
import Link from 'next/link';

export default function Header() {
  return (
    <header className="flex justify-between items-center p-4 bg-white shadow-md">
      {/* Logo */}
      <div className="flex items-center">
      <Image src="/images/GDG_Logo.jpg" alt="GDG Logo" width={300} height={80} />
      </div>

      {/* Navigation */}
      <nav>
        <ul className="flex space-x-10 text-black font-sans-bold">
          <li>
            <Link href="/about" className="px-4 py-2 rounded-md text-black 
                           hover:bg-blue-500 hover:text-white 
                           hover:text-xl hover:font-bold
                           transform hover:scale-125
                           transition-all duration-300 ease-in-out">ABOUT US</Link>
          </li>
          <li>
            <Link href="/domain" className="px-4 py-2 rounded-md text-black 
                           hover:bg-red-500 hover:text-white 
                           hover:text-xl hover:font-bold
                           transform hover:scale-125
                           transition-all duration-300 ease-in-out">DOMAIN</Link>
          </li>
          <li>
            <Link href="/event" className="px-4 py-2 rounded-md text-black 
                           hover:bg-green-500 hover:text-white 
                           hover:text-xl hover:font-bold
                           transform hover:scale-125
                           transition-all duration-300 ease-in-out">EVENT</Link>
          </li>
          <li>
            <Link href="/projects" className="px-4 py-2 rounded-md text-black 
                           hover:bg-yellow-500 hover:text-white 
                           hover:text-xl hover:font-bold
                           transform hover:scale-125
                           transition-all duration-300 ease-in-out">PROJECTS</Link>
          </li>
          <li>
            <Link href="/team" className="px-4 py-2 rounded-md text-black 
                           hover:bg-blue-500 hover:text-white 
                           hover:text-xl hover:font-bold
                           transform hover:scale-125
                           transition-all duration-300 ease-in-out">TEAM</Link>
          </li>
          <li>
            <Link href="/contact" className="px-4 py-2 rounded-md text-black 
                           hover:bg-green-400 hover:text-white 
                           hover:text-xl hover:font-bold
                           transform hover:scale-125
                           transition-all duration-300 ease-in-out">CONTACT US</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
