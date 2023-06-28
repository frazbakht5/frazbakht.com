import styled from '@emotion/styled';
import { Box, Stack, Typography } from "@mui/material";
import React from 'react'
import circle from '../../assets/get-to-know-me/white-circle.svg'

const ExperienceBoxContainer = styled(Box)`
  display: flex;
  justify-content: space-between;
  padding-right: 5rem;
  padding-left: 5rem;
  padding-top: 1.5rem;
  padding-bottom: 1.5rem;
  position: relative;
`;

const DivideLine = styled.div`
  height: 100%;
  width: 0.4em;
  background-color:${({ theme }) => theme.palette.primary.light};
`;

const CircleContainer = styled.div`
  position: absolute;
  top: 1.2rem;
  left: 4.1rem;
  height: 5%;
  width: 4%;
  margin-left: 
`;

const CircleImg = styled('img')({
	maxWidth: '100%',
	height: 'auto',
});

export default function ExperienceBox() {
	return (
		<React.Fragment>
			<ExperienceBoxContainer>
				
				<Stack direction="row" spacing={5}>

					<DivideLine>
						<CircleContainer>
							<CircleImg src={circle} />
						</CircleContainer>
					</DivideLine>

					<Stack direction="column" spacing={0}>

						<Typography variant="subtitle2" color="text.white">2017-2019</Typography>
						<Typography variant="h6" color="text.white">Leed Software Development</Typography>
						<Typography variant="subtitle1" color="text.white">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Consequatur deserunt eaque vero non dicta saepe nesciunt, cumque, soluta iusto unde eligendi eveniet. Quas!</Typography>

					</Stack>

				</Stack>

			</ExperienceBoxContainer>
		</React.Fragment>
	)
}
