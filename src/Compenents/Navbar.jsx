import { Menu } from "lucide-react";
import Links from "./Links";
import { useState } from "react";


const Navbar = () => {
    const navLinks = [
  {
    id: 1,
    name: "Home",
    path: "/",
  },
  {
    id: 2,
    name: "About",
    path: "/about",
  },
  {
    id: 3,
    name: "Services",
    path: "/services",
  },
  {
    id: 4,
    name: "Blog",
    path: "/blog",
  },
  {
    id: 5,
    name: "Contact",
    path: "/contact",
  },
];
const [isActive , setIsActive] = useState(false)
const handleActive =()=>{
    if(isActive === true){
        setIsActive(false)
    }
    else{
        setIsActive(true)
    }
}


    return (
        <nav className="flex justify-between py-2 px-5">
           <div className=" flex  justify-center">
              <div className="flex visible md:invisible flex-col">
                <Menu className="btn bg-white " onClick={handleActive} />
              <ul className={`flex flex-col    absolute top-14   ${isActive? 'visible' : 'invisible'}`}>
             {navLinks.map(navs => <Links navs={navs} key={navs.id}></Links>)}
           </ul>
             </div>
             <h1 className="text-2xl  font-bold">My Navbar</h1>
           </div>
            
           <ul className="flex  invisible md:visible  gap-2">
             {navLinks.map(navs => <Links navs={navs} key={navs.id}></Links>)}
           </ul>
           <button className="btn  h-8">SignIn</button>
          
        </nav>
    );
};

export default Navbar;
