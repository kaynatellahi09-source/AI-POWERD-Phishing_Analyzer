import Sidebar from "./Sidebar";
import "./Layout.css";

const Layout = ({ children }) => {
  return (
    <div className="app-layout">
      <Sidebar />

      <div className="page-content">
        {children}
      </div>
    </div>
  );
};

export default Layout;