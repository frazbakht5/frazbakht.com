import styled from '@emotion/styled';
import { Box, Typography } from '@mui/material';
import React from 'react'

const TitleContainer = styled(Box)`
	 padding: 2rem;
`;

export default function SectionHeader({ title }) {
	let spacedTitle = title.split("");
	title = spacedTitle.reduce((a, b) => a + ' ' + b);
	title = title.split(".");

	if (title.length === 1) {
		return (
			<TitleContainer>
				<Typography variant="h5" color="text.light" sx={{ fontFamily: 'Lexend Peta, sans-serif' }}>{title[0]}</Typography>
			</TitleContainer>
		)
	}
	else if (title.length === 2) {
		return (
			<TitleContainer>
				<Typography variant="h5" color="text.light" sx={{ fontFamily: 'Lexend Peta, sans-serif' }}>{title[0]}&nbsp;&nbsp;&nbsp;&nbsp;{title[1]}</Typography>
			</TitleContainer>
		)
	}
	else if (title.length === 3) {
		return (
			<TitleContainer>
				<Typography variant="h5" color="text.light" sx={{ fontFamily: 'Lexend Peta, sans-serif' }}>{title[0]}&nbsp;&nbsp;&nbsp;&nbsp;{title[1]}&nbsp;&nbsp;&nbsp;&nbsp;{title[2]}</Typography>
			</TitleContainer>
		)
	}
	else if (title.length === 4) {
		return (
			<TitleContainer>
				<Typography variant="h5" color="text.light" sx={{ fontFamily: 'Lexend Peta, sans-serif' }}>{title[0]}&nbsp;&nbsp;&nbsp;&nbsp;{title[1]}&nbsp;&nbsp;&nbsp;&nbsp;{title[2]}&nbsp;&nbsp;&nbsp;&nbsp;{title[3]}</Typography>
			</TitleContainer>
		)
	}
	else if (title.length === 5) {
		return (
			<TitleContainer>
				<Typography variant="h5" color="text.light" sx={{ fontFamily: 'Lexend Peta, sans-serif' }}>{title[0]}&nbsp;&nbsp;&nbsp;&nbsp;{title[1]}&nbsp;&nbsp;&nbsp;&nbsp;{title[2]}&nbsp;&nbsp;&nbsp;&nbsp;{title[3]}&nbsp;&nbsp;&nbsp;&nbsp;{title[4]}</Typography>
			</TitleContainer>
		)
	}
	else {
		return (
			<TitleContainer>
				<Typography variant="h5" color="text.light" sx={{ fontFamily: 'Lexend Peta, sans-serif' }}>{title[0]}</Typography>
			</TitleContainer>
		)
	}
}
