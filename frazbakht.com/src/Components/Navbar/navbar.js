import react, { useState } from "react";
import { NavLink } from "react-router-dom";
import logo from '../../assets/common/logo.svg'
import "./navbar.css";
import { Box, Stack, Typography } from "@mui/material";
import styled from "@emotion/styled";

const NavbarContainer = styled(Box)`
	padding-left: 3rem;
	padding-right: 3rem;
	padding-top: 1rem;
	 height: auto;
`;


const LogoContainer = styled(Box)`
  height: 60%;
  width: 10%;
`;

const LogoImage = styled('img')({
	maxWidth: '100%',
	maxHeight: '100%',
});

function NavBar() {
	const [click, setClick] = useState(false);

	const handleClick = () => setClick(!click);
	return (
		<react.Fragment>
			<NavbarContainer>
				<Stack direction="row" justifyContent="space-between">
					<Stack direction="row" spacing={2}>
						<LogoContainer>
							<LogoImage src={logo} alt="logo" />
						</LogoContainer>
					</Stack>

					<Typography variant="body1" fontWeight={'bold'} color="text.dark" sx={{ fontFamily: 'Lexend Peta, sans-serif' }}>Menu</Typography>

				</Stack>
			</NavbarContainer>
		</react.Fragment>
	);
}

export default NavBar;