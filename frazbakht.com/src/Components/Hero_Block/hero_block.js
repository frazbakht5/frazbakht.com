import react from 'react';
import selfPicture from '../../assets/hero_block/fraz-bw.png'
import "./hero_block.css";
import { Box, Button, Grid, Paper, Stack, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';
import { ExpandMore as ExpandMoreIcon } from '@mui/icons-material';

const Item = styled(Paper)(({ theme }) => ({
	backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
	...theme.typography.body2,
	padding: theme.spacing(1),
	textAlign: 'center',
	color: theme.palette.text.secondary,
}));

const Portrait = styled(Box)`
  height: 90%;
  width: 100%;
`;

const HeroContainer = styled(Box)`
  padding-top: 2rem;
  padding-bottom: 2rem;
`;

const PortraitImg = styled('img')({
	maxWidth: '100%',
	maxHeight: '100%',
});

const PaddedStack = styled(Stack)`
  padding-top: 13rem;
  padding-bottom: 10rem;
  padding-left: 2rem;
`;

const ScrollIcon = styled(ExpandMoreIcon)`
  font-size: 3rem;
  margin-left: 10rem;
  animation: scrollAnimation 1s infinite;
  
  @keyframes scrollAnimation {
    0% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(15px);
    }
    100% {
      transform: translateY(0);
    }
  }
`;

const HeroBlock = () => {
	const name = `F r a z \t B a k h t`

	return (
		<react.Fragment>
			<HeroContainer>
				<Grid container spacing={2}>
					<Grid item sm={7}>
						<PaddedStack spacing={3}>
							<Typography variant="body1" color="text.light" sx={{ fontFamily: 'Lexend Peta, sans-serif' }}>F R A Z&nbsp;&nbsp;&nbsp;&nbsp;B A K H T</Typography>
							<Typography variant="h2" color="text.dark" fontWeight={'bold'}>Website and Web Application developer</Typography>
							<Typography variant="h5" color="text.main" medium={'bold'} >Over the past 4 years, as a Full-stack web developer, I’ve worked with big companies and up-and-coming startups to successfully help them reach their full potential and achieve their business goals.</Typography>

							<Stack direction="row" spacing={3}>
								<Button variant='outlined' color="secondary">View Portfolio</Button>
								<Typography variant="h6" color="text.dark" fontWeight={'bold'}>or</Typography>
								<Button variant='outlined' color="secondary">Get Resume</Button>
							</Stack>
							<ScrollIcon />

						</PaddedStack>
					</Grid>
					<Grid item sm={5}>
						<Portrait>
							<PortraitImg src={selfPicture} alt="self-pic" />
						</Portrait>
					</Grid>
					<Grid item >
						<ScrollIcon />
					</Grid>
				</Grid>
			</HeroContainer>
		</react.Fragment>
	)
}

export default HeroBlock;