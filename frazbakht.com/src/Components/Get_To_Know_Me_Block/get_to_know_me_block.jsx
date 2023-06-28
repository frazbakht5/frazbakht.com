import React from 'react'
import ExperienceBox from './experience_box'
import styled from '@emotion/styled';
import { Box, Grid, Stack, Typography } from "@mui/material";


const GetToKnowMeBlockContainer = styled(Box)`
	 background-color: ${({ theme }) => theme.palette.secondary.light};
`;


export default function GetToKnowMeBlock() {
	return (
		<GetToKnowMeBlockContainer>
			<Grid container spacing={2}>
				<Grid item xs={12} sm={6}>
					<Box sx={{ height: '100%' }}>
						<ExperienceBox />
					</Box>
				</Grid>
				<Grid item xs={12} sm={6}>
					<Box sx={{ height: '100%' }}>
						<ExperienceBox />
					</Box>
				</Grid>
				<Grid item xs={12} sm={6}>
					<Box sx={{ height: '100%' }}>
						<ExperienceBox />
					</Box>
				</Grid>
				<Grid item xs={12} sm={6}>
					<Box sx={{ height: '100%' }}>
						<ExperienceBox />
					</Box>
				</Grid>
			</Grid>
		</GetToKnowMeBlockContainer>
	)
}
