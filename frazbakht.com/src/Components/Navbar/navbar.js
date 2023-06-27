import react, { useState } from "react";
import { NavLink } from "react-router-dom";
import logo from '../../assets/common/logo.svg'


import "./navbar.css";

function NavBar() {
	const [click, setClick] = useState(false);

	const handleClick = () => setClick(!click);
	return (
		<react.Fragment>
			<div className="navbar-container">
				<h1>Navbar</h1>
			</div>
		</react.Fragment>
	);
}

export default NavBar;