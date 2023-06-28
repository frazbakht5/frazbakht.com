import React from 'react'
import ExperienceBox from './experience_box'
import styled from '@emotion/styled';
import SkillBox from './skills_box';
import { Box, Grid, Stack, Typography, useMediaQuery, useTheme } from "@mui/material";
import SectionHeader from '../Common/section_header';

import htmlLogo from "../../assets/get-to-know-me/html.svg"
import cssLogo from "../../assets/get-to-know-me/css.svg"
import goLogo from "../../assets/get-to-know-me/go.svg"
import mongoLogo from "../../assets/get-to-know-me/mongo.svg"
import nodeLogo from "../../assets/get-to-know-me/node.svg"
import postgresqlLogo from "../../assets/get-to-know-me/postgresql.svg"
import reactLogo from "../../assets/get-to-know-me/react.svg"
import tsLogo from "../../assets/get-to-know-me/ts.svg"
import awsLogo from "../../assets/get-to-know-me/aws.svg"
import jsLogo from "../../assets/get-to-know-me/js.svg"
import wordpressLogo from "../../assets/get-to-know-me/wordpress.svg"
import pythonLogo from "../../assets/get-to-know-me/python.svg"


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

	const experienceTitle = 'Professional.Experience'
	const skillsTitle = `Developement.Skills`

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
			name: "Javascript",
			logo: jsLogo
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
			name: "Python",
			logo: pythonLogo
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
		},
		{
			name: "Wordpress",
			logo: wordpressLogo
		},
	]
	let impSkills = ["HTML", "CSS", "Python", "Typescript"]
	const theme = useTheme();
	const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));

	if (isSmallScreen) {
		skillsArr = skillsArr.filter(skill => !impSkills.includes(skill.name));
	}
	return (
		<GetToKnowMeBlockContainer>

			<SectionHeader title={experienceTitle} color='text.light' />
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

			{/* <SectionHeader title={skillsTitle} /> */}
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
