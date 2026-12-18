import { useState } from 'react';
function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <nav className=" bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400  h-24 flex items-center justify-between px-8 fixed top-0 left-0 z-50 w-full ">
     <div className="">
      
      <img className="w-24 h-auto" src={`${import.meta.env.BASE_URL}logo.avif`} alt="/Appli logo" />
   
     </div>     
     <button
  onClick={() => setMenuOpen(!menuOpen)}
  className="md:hidden text-white text-3xl"
>
  ☰
</button>
     <ul className={`${menuOpen ? "flex" : "hidden"} absolute top-24 left-0 w-full flex-col gap-6 bg-purple-600 p-6 text-center font-bold text-lg text-white md:static md:flex md:flex-row md:w-auto md:bg-transparent md:p-0 md:gap-8`}>
  <li><a href="#home" onClick={() => setMenuOpen(false)}>Home</a></li>
  <li><a href="#feature" onClick={() => setMenuOpen(false)}>Feature</a></li>
  <li><a href="#feedback" onClick={() => setMenuOpen(false)}>Feedback</a></li>
  <li><a href="#about" onClick={() => setMenuOpen(false)}>About</a></li>
  <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>

</ul>
<button className="bg-blue-950 font-bold text-amber-50 px-3 rounded-3xl py-2 whitespace-nowrap hover:bg-blue-700 transition">Log in</button>
    </nav>
  );
}
export default Navbar;