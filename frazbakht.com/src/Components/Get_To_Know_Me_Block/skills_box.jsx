import styled from '@emotion/styled';
import { Box, Paper, Stack, Typography } from '@mui/material';
import React from 'react'


const DivideLine = styled.div`
  height: 100%;
  width: 0.4em;
  background-color:${({ theme }) => theme.palette.primary.light};
`;

const StyledBox = styled(Box)`
  border-bottom: 2px solid;
  padding-bottom: 0.7rem;
  border-color: ${({ theme }) => theme.palette.primary.dark};
  background-color:${({ theme }) => theme.palette.secondary.light};
  color: ${({ theme }) => theme.palette.text.white};
  margin: 0.5rem 3rem;
  width:80%;
  transition: transform 0.3s ease-in-out;

  &:hover {
    transform: translateY(-10px);
  }
  
`;

const LogoContainer = styled(Box)`
  height: 50%;
  width: 50%;
`;

const logoImage = styled('img')`
  max-width: 100%;
  height: auto;
`;

export default function SkillBox(props) {

	return (
		
		<StyledBox>
			<Stack direction="row" alignItems="center" justifyContent={'center'} spacing={3}>
				<img
					src={props.logo}
					alt="logo"
					style={{ width: '70px', height: 'auto' }}
				/>
				<Typography variant="body1" color="primary.main">{props.name}</Typography>
			</Stack>

		</StyledBox>
	)
}