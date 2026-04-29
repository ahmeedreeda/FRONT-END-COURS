import { useSelector } from "react-redux";
import "../node_modules/bootstrap/dist/css/bootstrap.css";
export default function Navbar() {
  console.log(
    useSelector((store) => {
      console.log(store);
    })
  );

  return (
    <nav className="bg-info">
      <div>
        <h3>Compteur Redux</h3>
        <div nav-container></div>
      </div>
    </nav>
  );
}
