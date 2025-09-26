import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Menu,
  X,
  Heart,
  MessageCircle,
  Calendar,
  BookOpen,
  Users,
  BarChart,
  Telescope,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScopeOpen, setIsScopeOpen] = useState(false); // For Our Scope dropdown

  const navItems = [
    { name: "AI Support", href: "/chat", icon: MessageCircle },
    { name: "Book Session", href: "/booking", icon: Calendar },
    { name: "Our Scope", href: "#", icon: Telescope, hasDropdown: true },
    { name: "Resources", href: "/resources", icon: BookOpen },
    { name: "Peer Support", href: "/community", icon: Users },
    { name: "Analytics", href: "/admin", icon: BarChart },
  ];

  const scopeItems = {
    Corporates: ["E.A.P.", "Employee Engagement", "Culture Compass"],
    Colleges: ["Student Wellness", "Career Counselling", "Suicide Prevention"],
    Schools: ["Assessments", "Faculty Development", "Shadow Teachers"],
  };

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50 bg-[#208b3a] backdrop-blur-md border-b border-border"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="relative">
              <Heart className="h-8 w-8 text-white" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-gray-800 rounded-full pulse-gentle"></div>
            </div>
            <span className="text-xl font-bold text-[#432818]">Saathi</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8 relative ">
            {navItems.map((item) =>
              item.hasDropdown ? (
                <div
                  key={item.name}
                  className="relative"
                  onMouseEnter={() => setIsScopeOpen(true)}
                  onMouseLeave={() => setIsScopeOpen(false)}
                >
                  <Button
                    variant="ghost"
                    size="sm"
                    className="flex items-center space-x-2 text-white hover:bg-gradient-to-r hover:from-[#7ae582] hover:via-[#00a5cf] hover:to-[#9fffcb] hover:bg-clip-text hover:text-transparent transition duration-300 hover:scale-105"
                  >
                    <item.icon className="h-4 w-4 text-white" />
                    <span>{item.name}</span>
                  </Button>

                  {/* Dropdown */}
                  <AnimatePresence>
                    {isScopeOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="absolute top-full left-0 mt-2 w-[600px] text-gray-300 rounded-lg shadow-lg p-6 grid grid-cols-3 gap-6 z-50 bg-[#1d7f35] "
                      >
                        {Object.entries(scopeItems).map(([category, items]) => (
                          <div key={category}>
                            <h4 className="font-semibold mb-2 text-[#ffffff] text-[18px]">{category}</h4>
                            <ul className="space-y-1">
                              {items.map((sub) => (
                                <li key={sub}>
                                  <Link
                                    to="#"
                                    className="hover:text-[#fff] hover:scale-x-110 transition-colors"
                                  >
                                    {sub}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  key={item.name}
                  to={item.href}
                  className="flex items-center space-x-2 text-white hover:bg-gradient-to-r hover:from-[#7ae582] hover:via-[#00a5cf] hover:to-[#9fffcb] 
                  hover:bg-clip-text hover:text-transparent transition duration-300 hover:scale-105 px-3 py-2 rounded-md"
                >
                  <item.icon className="h-4 w-4 text-white" />
                  <span>{item.name}</span>
                </Link>
              )
            )}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center space-x-4">
            <Button
              variant="outline"
              size="sm"
              className="bg-[#582f0e] border-sky-800 text-white hover:bg-[#7f4f24] transform hover:-translate-y-1 hover:scale-105 transition duration-300"
            >
              Sign In
            </Button>
            <Button variant="healing" size="sm">
              Get Started
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </Button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              className="md:hidden mt-4 pt-4 border-t border-border"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <nav className="flex flex-col space-y-4">
                {navItems.map((item) =>
                  item.hasDropdown ? (
                    <div key={item.name}>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="flex items-center justify-between w-full"
                        onClick={() => setIsScopeOpen(!isScopeOpen)}
                      >
                        <span>{item.name}</span>
                        <Telescope className="h-4 w-4" />
                      </Button>
                      {isScopeOpen && (
                        <div className="pl-4 mt-2">
                          {Object.entries(scopeItems).map(
                            ([category, items]) => (
                              <div key={category} className="mb-2">
                                <h4 className="font-semibold">{category}</h4>
                                <ul className="pl-2 space-y-1">
                                  {items.map((sub) => (
                                    <li key={sub}>
                                      <Link
                                        to="#"
                                        className="hover:text-[#208b3a] transition-colors"
                                        onClick={() => setIsMenuOpen(false)}
                                      >
                                        {sub}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )
                          )}
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link
                      key={item.name}
                      to={item.href}
                      className="flex items-center space-x-2 text-muted-foreground hover:text-healing-green transition-colors duration-300 py-2"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <item.icon className="h-4 w-4" />
                      <span>{item.name}</span>
                    </Link>
                  )
                )}
                <div className="flex flex-col space-y-2 pt-4">
                  <Button variant="outline" size="sm">
                    Sign In
                  </Button>
                  <Button variant="healing" size="sm">
                    Get Started
                  </Button>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
};

export default Header;
