
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Home, Building, User, LogIn, Menu, X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/components/ui/use-toast";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  
  const navigate = useNavigate();
  const { toast } = useToast();
  
  useEffect(() => {
    const checkAuth = async () => {
      const { data } = await supabase.auth.getSession();
      
      if (data && data.session) {
        setIsLoggedIn(true);
        setUserEmail(data.session.user.email);
        localStorage.setItem("isLoggedIn", "true");
        
        // Check if user is admin
        const { data: adminData } = await supabase.rpc('is_admin');
        setIsAdmin(!!adminData);
      } else {
        setIsLoggedIn(false);
        setUserEmail(null);
        setIsAdmin(false);
        localStorage.removeItem("isLoggedIn");
      }
    };
    
    checkAuth();
    
    const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_IN' && session) {
        setIsLoggedIn(true);
        setUserEmail(session.user.email);
        localStorage.setItem("isLoggedIn", "true");
        
        // Check if user is admin
        const checkAdminStatus = async () => {
          const { data: adminData } = await supabase.rpc('is_admin');
          setIsAdmin(!!adminData);
        };
        
        checkAdminStatus();
      } else if (event === 'SIGNED_OUT') {
        setIsLoggedIn(false);
        setUserEmail(null);
        setIsAdmin(false);
        localStorage.removeItem("isLoggedIn");
      }
    });
    
    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);
  
  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
      localStorage.removeItem("isLoggedIn");
      localStorage.removeItem("userRole");
      
      toast({
        title: "Logged out",
        description: "You have been successfully logged out",
      });
      
      navigate("/");
    } catch (error) {
      console.error("Logout error:", error);
      toast({
        title: "Error",
        description: "Failed to log out. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <nav className="sticky top-0 z-50 w-full bg-white border-b border-gray-200 shadow-sm">
      <div className="container flex items-center justify-between h-16 mx-auto px-4 md:px-6">
        <Link to="/" className="flex items-center space-x-2">
          <Building className="h-6 w-6 text-primary" />
          <span className="text-xl font-bold text-primary">PropertyVerse</span>
        </Link>

        <div className="hidden md:flex items-center space-x-6">
          <Link to="/" className="text-foreground hover:text-primary transition-colors">
            Home
          </Link>
          <Link to="/buy" className="text-foreground hover:text-primary transition-colors">
            Buy
          </Link>
          <Link to="/rent" className="text-foreground hover:text-primary transition-colors">
            Rent
          </Link>
          <Link to="/contact" className="text-foreground hover:text-primary transition-colors">
            Contact
          </Link>
          
          {isLoggedIn ? (
            <div className="flex items-center space-x-4">
              <Link to={isAdmin ? '/admin/dashboard' : '/dashboard'}>
                <Button variant="outline" size="sm" className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  {userEmail ? userEmail.split('@')[0] : 'Dashboard'}
                </Button>
              </Link>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={handleLogout}
              >
                Logout
              </Button>
            </div>
          ) : (
            <div className="flex items-center space-x-4">
              <Link to="/login">
                <Button variant="outline" size="sm" className="flex items-center gap-2">
                  <LogIn className="h-4 w-4" />
                  Login
                </Button>
              </Link>
              <Link to="/signup">
                <Button size="sm">Sign Up</Button>
              </Link>
            </div>
          )}
        </div>

        <div className="md:hidden">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-200 py-4">
          <div className="container flex flex-col space-y-4 px-4">
            <Link 
              to="/" 
              className="px-4 py-2 text-foreground hover:bg-secondary rounded-md"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            <Link 
              to="/buy" 
              className="px-4 py-2 text-foreground hover:bg-secondary rounded-md"
              onClick={() => setIsOpen(false)}
            >
              Buy
            </Link>
            <Link 
              to="/rent" 
              className="px-4 py-2 text-foreground hover:bg-secondary rounded-md"
              onClick={() => setIsOpen(false)}
            >
              Rent
            </Link>
            <Link 
              to="/contact" 
              className="px-4 py-2 text-foreground hover:bg-secondary rounded-md"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </Link>
            
            {isLoggedIn ? (
              <>
                <Link 
                  to={isAdmin ? '/admin/dashboard' : '/dashboard'} 
                  className="px-4 py-2 text-foreground hover:bg-secondary rounded-md"
                  onClick={() => setIsOpen(false)}
                >
                  Dashboard
                </Link>
                <Button 
                  variant="ghost" 
                  className="justify-start px-4"
                  onClick={() => {
                    handleLogout();
                    setIsOpen(false);
                  }}
                >
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Link 
                  to="/login" 
                  className="px-4 py-2 text-foreground hover:bg-secondary rounded-md"
                  onClick={() => setIsOpen(false)}
                >
                  Login
                </Link>
                <Link 
                  to="/signup" 
                  className="px-4 py-2 text-foreground hover:bg-secondary rounded-md"
                  onClick={() => setIsOpen(false)}
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
