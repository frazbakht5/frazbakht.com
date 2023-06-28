import React from 'react'

import mobile from '../../assets/Services_Block/mobile.svg'
import laptop from '../../assets/Services_Block/laptop.svg'
import uxui from '../../assets/Services_Block/uxui.svg'
import ServicesBox from './service_box'
import SectionHeader from '../Common/section_header'
import { Box, Stack } from '@mui/material'
import styled from '@emotion/styled'

const ServicesContainer = styled(Box)`
	margin: 2rem;
`;

export default function ServicesBlock() {

	let servicesArr = [
		{
			title: "Web Development",
			description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime mollitia,molestiae quas vel sint commodi repudiandae consequuntur voluptatum laborumnumquam blanditiis harum quisquam eius sed odit fugiat iusto fuga praesentium",
			image: laptop
		},
		{
			title: "Mobile Development",
			description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime mollitia,molestiae quas vel sint commodi repudiandae consequuntur voluptatum laborumnumquam blanditiis harum quisquam eius sed odit fugiat iusto fuga praesentium",
			image: mobile
		},
		{
			title: "UX / UI designing",
			description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime mollitia,molestiae quas vel sint commodi repudiandae consequuntur voluptatum laborumnumquam blanditiis harum quisquam eius sed odit fugiat iusto fuga praesentium",
			image: uxui
		},
	]




	return (
		<React.Fragment>
			<SectionHeader title="Expert.Services" color='text.dark' />
			<ServicesContainer>
				<Stack direction={{ xs: 'column', md: 'row' }} spacing={{ xs: 3, md: 2 }} sx={{ justifyContent: 'space-evenly' }}>
					{servicesArr.map(el => <ServicesBox title={el.title} description={el.description} image={el.image} />)}
				</Stack>

			</ServicesContainer >
		</React.Fragment>
	)
}
