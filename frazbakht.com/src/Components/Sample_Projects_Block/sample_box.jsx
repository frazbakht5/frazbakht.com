import styled from '@emotion/styled';
import { Box, Stack, Typography } from '@mui/material';
import React from 'react'

const SampleBoxContainer = styled(Box)`


`;

const RectangularBox = styled(Box)`
  width: 30rem;
  height: 35rem;
  border: 2px solid #ccc;
  position: relative;
`;

const HoverDiv = styled(Box)`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 1);
  opacity: 0;
  transition: opacity 0.3s ease;

  &:hover {
    opacity: 0.8;
  }
`;

const StyledStack = styled(Stack)`
  padding: 5rem;
   align-items: center;
    justify-content: center;
`;

export default function SampleBox(props) {

	const livePreviewText = `Live Preview →`
	return (
		<SampleBoxContainer>

			<RectangularBox>

				<imageContainerASD>
					<img
						src={props.image}
						alt="service img"
						style={{ maxWidth: '100%', height: 'auto', objectFit: 'cover' }}
					/>
				</imageContainerASD>

				<HoverDiv>
					<StyledStack direction={'column'} spacing={3} alignContent={'center'}>
						<Typography variant="h4" color="text.white">{props.name}</Typography>
						<Typography variant="h6" color="text.white">{props.description}</Typography>
						<Typography variant="body1" color="text.white">Live Preview&nbsp;&nbsp; →</Typography>
					</StyledStack>
				</HoverDiv>

			</RectangularBox>

		</SampleBoxContainer>
	)
}
