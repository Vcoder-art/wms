import Header from "../navbar/header";
import Sidebar from "../navbar/sidebar";
import ExecutiveNavbar from "../navbar/sidebar-executive";
import RmSidebar from "../navbar/sidebar-rm";
import Footer from "../navbar/footer";
import { useAuth } from "../revise-auth/AuthContent";

export default function AppLayout({ children }) {
  const { user } = useAuth();

  return (
    <>
      <Header />
      {user?.role === "admin" && <Sidebar />}
      {user?.role === "executive" && <ExecutiveNavbar />}
      {user?.role === "rm" && <RmSidebar />}

      {children}

      <Footer />
    </>
  );
}
