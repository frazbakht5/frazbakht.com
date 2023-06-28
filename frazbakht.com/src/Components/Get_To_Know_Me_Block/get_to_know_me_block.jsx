import React from 'react'
import ExperienceBox from './experience_box'
import styled from '@emotion/styled';
import { Box, Grid, Stack, Typography } from "@mui/material";


const GetToKnowMeBlockContainer = styled(Box)`
	 background-color: ${({ theme }) => theme.palette.secondary.light};

`;

const TitleContainer = styled(Box)`
	 padding: 2rem;
  	 
`;


export default function GetToKnowMeBlock() {

	let experienceArr = [
		{
			date: 'Aug 2020 - May 2021',
			title: 'í2c Inc.',
			details: 'Software Engineer, Mobile team.\nWorked as a backend server developer for all mobile applications of the company.'
		},
		{
			date: 'May 2021 - Mar 2022',
			title: 'Leed Software Developement',
			details: 'Software Engineer, Mobile team. Worked as a backend server developer for all mobile applications of the company.'
		},
		{
			date: 'Mar 2022 - Oct 2022',
			title: 'Genus Tech LLC',
			details: 'Software Engineer, Mobile team. Worked as a backend server developer for all mobile applications of the company.'
		},
		{
			date: 'Oct 2022 - Present',
			title: 'Afiniti',
			details: 'Software Engineer, Mobile team. Worked as a backend server developer for all mobile applications of the company.'
		},
	]

	return (
		<GetToKnowMeBlockContainer>
			<TitleContainer>
				<Typography variant="h5" color="text.light" sx={{ fontFamily: 'Lexend Peta, sans-serif' }}>P r o f e s s i o n a l&nbsp;&nbsp;&nbsp;&nbsp; E x p e r i e n c e</Typography>
			</TitleContainer>
			<Grid container spacing={2}>
				{experienceArr.map((el) => {
					return <Grid item xs={12} sm={6}>
						<Box sx={{ height: '100%' }}>
							<ExperienceBox date={el.date} title={el.title} details={el.details} />
						</Box>
					</Grid>
				})}
			</Grid>
			<Bar value={percentage} variant="determinate" />
		</GetToKnowMeBlockContainer>
	)
}
