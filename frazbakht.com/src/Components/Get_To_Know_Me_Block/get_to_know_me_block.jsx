import React from 'react'
import ExperienceBox from './experience_box'
import styled from '@emotion/styled';
import SkillBox from './skills_box';
import { Box, Grid, Stack, Typography } from "@mui/material";

import htmlLogo from "../../assets/get-to-know-me/html.svg"
import cssLogo from "../../assets/get-to-know-me/css.svg"
import goLogo from "../../assets/get-to-know-me/go.svg"
import mongoLogo from "../../assets/get-to-know-me/mongo.svg"
import nodeLogo from "../../assets/get-to-know-me/node.svg"
import postgresqlLogo from "../../assets/get-to-know-me/postgresql.svg"
import reactLogo from "../../assets/get-to-know-me/react.svg"
import tsLogo from "../../assets/get-to-know-me/ts.svg"
import awsLogo from "../../assets/get-to-know-me/aws.svg"
import SectionHeader from '../Common/section_header';

const GetToKnowMeBlockContainer = styled(Box)`
	 background-color: ${({ theme }) => theme.palette.secondary.light};

`;

const ExperienceContainer = styled(Box)`
	 padding: 2rem;
`;

const SkillsContainer = styled(Box)`
	 padding: 2rem;
	margin-right:2rem;
`;


export default function GetToKnowMeBlock() {

	const experienceTitle = 'P r o f e s s i o n a l.E x p e r i e n c e'
	const skillsTitle = `P r o f e s s i o n a l&nbsp;&nbsp;&nbsp;&nbsp; E x p e r i e n c e`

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

	let skillsArr = [
		{
			name: "HTML",
			logo: htmlLogo
		},
		{
			name: "CSS",
			logo: cssLogo
		},
		{
			name: "React",
			logo: reactLogo
		},
		{
			name: "NodeJS",
			logo: nodeLogo
		},
		{
			name: "Typescript",
			logo: tsLogo
		},
		{
			name: "Go lang",
			logo: goLogo
		},
		{
			name: "MongoDB",
			logo: mongoLogo
		},
		{
			name: "PostgreSQL",
			logo: postgresqlLogo
		},
		{
			name: "AWS Services",
			logo: awsLogo
		}
	]

	return (
		<GetToKnowMeBlockContainer>
			<SectionHeader title={experienceTitle} />

			<ExperienceContainer>
				<Grid container spacing={2} alignContent={'center'}>

					{experienceArr.map((el) => {
						return <Grid item xs={12} sm={6}>
							<Box sx={{ height: '100%' }}>
								<ExperienceBox date={el.date} title={el.title} details={el.details} />
							</Box>
						</Grid>
					})}

				</Grid>
			</ExperienceContainer>

			<SkillsContainer>
				<Grid container spacing={2} alignContent={'center'}>

					{skillsArr.map((el) => {
						return <Grid item xs={12} sm={5} md={3} >
							<Box>
								<SkillBox name={el.name} logo={el.logo} />
							</Box>
						</Grid>
					})}

				</Grid>
			</SkillsContainer>

		</GetToKnowMeBlockContainer>
	)
}
