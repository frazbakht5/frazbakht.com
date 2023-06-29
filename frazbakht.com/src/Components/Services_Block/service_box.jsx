import * as React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import { Box, CardActionArea, Paper, Stack } from '@mui/material';
import styled from '@emotion/styled';


const imageContainer = styled(Box)`
  height: 90%;
  width: 100%;
`;

const image = styled('img')({
	maxWidth: '100%',
	height: 'auto',
});

const PaddedStack = styled(Stack)`
  padding-top: 3rem;
  padding-bottom: 3rem;
  padding-left: 3rem;
  padding-right: 3rem;
  align-items: center;

  position: relative;

 
  &:hover::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(to right, transparent 0%, rgba(255, 255, 255, 0.5) 50%, transparent 100%);
    animation: shine 2s infinite;
  }

  @keyframes shine {
    0% {
      transform: translateX(-50%);
    }
    50% {
      transform: translateX(0%);
    }
	100% {
      transform: translateX(-50%);
    }
  }
`;

const ShiningPaper = styled(Paper)`
  transition: transform 0.3s ease-in-out;
  &:hover {
    transform: translateY(-10px);
  }
  
`;

export default function ServicesBox({ image, title, description }) {
	return (
		<ShiningPaper elevation={3}>
			<PaddedStack direction="column" spacing={3} >
				<img
					src={image}
					alt="service img"
					style={{ width: '70px', height: 'auto' }}
				/>
				<Typography variant="h6" color="text.dark">{title}</Typography>
				<Typography variant="body1" color="text.dark">{description}</Typography>
			</PaddedStack>
		</ShiningPaper>
	);
}