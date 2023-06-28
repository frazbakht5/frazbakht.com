import react from 'react';
import selfPicture from '../../assets/hero_block/fraz-bw.png'
import "./hero_block.css";
import { Box, Button, Grid, Paper, Stack, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';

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
  padding-top: 12rem;
  padding-bottom: 10rem;
`;

const HeroBlock = () => {

	return (
		<react.Fragment>
			<HeroContainer>
				<Grid container spacing={2}>
					<Grid item sm={7}>
						<PaddedStack spacing={2}>
							<Typography variant="h5" color="text.light" fontWeight={'bold'}>Fraz Bakht</Typography>
							<Typography variant="h2" color="text.dark" fontWeight={'bold'}>Website and Web Application developer</Typography>
							<Typography variant="h5" color="text.main" medium={'bold'}>Over the past 4 years, as a Full-stack web developer, I’ve worked with big companies and up-and-coming startups to successfully help them reach their full potential and achieve their business goals.</Typography>

							<Stack direction="row" spacing={3}>
								<Button variant='outlined' color="secondary">View Portfolio</Button>
								<Typography variant="h6" color="text.dark" fontWeight={'bold'}>or</Typography>
								<Button variant='outlined' color="secondary">Get Resume</Button>
							</Stack>
						</PaddedStack>
					</Grid>
					<Grid item sm={5}>
						<Portrait>
							<PortraitImg src={selfPicture} alt="self-pic" />
						</Portrait>
					</Grid>
				</Grid>
			</HeroContainer>
		</react.Fragment>
	)
}

export default HeroBlock;