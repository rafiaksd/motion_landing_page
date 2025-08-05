import { ChevronDown } from 'lucide-react'; // or whichever icon library you're using
// You can install lucide-react with: npm install lucide-react

export default function HeaderSection() {
  return (
    <header className="flex items-center justify-between p-4 md:px-12 lg:px-20 shadow">
      <div className="flex items-center space-x-6">
        <img src="/logo.svg" alt="Logo" className="h-8 w-8" />
        <nav className="hidden md:flex items-center space-x-10 font-semibold">
          <div className="flex items-center space-x-1 cursor-pointer">
            <span>Air</span>
            <ChevronDown className="w-4 h-4" />
          </div>
          <a href="#" className="hover:text-gray-700 transition">Filters</a>
          <a href="#" className="hover:text-gray-700 transition">Performance</a>
          <a href="#" className="hover:text-gray-700 transition">App</a>
          <a href="#" className="hover:text-gray-700 transition">Our Story</a>
        </nav>
      </div>
      <button className="bg-black text-white px-6 py-2 rounded-full shadow-md hover:shadow-lg transition font-semibold">
        Buy
      </button>
    </header>
  );
}
