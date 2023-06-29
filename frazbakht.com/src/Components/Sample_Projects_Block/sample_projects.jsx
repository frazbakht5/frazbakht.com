import styled from '@emotion/styled';
import { Box, Grid } from '@mui/material';
import React from 'react'
import SectionHeader from '../Common/section_header';
import SampleBox from './sample_box';

import app1 from "../../assets/Samples_Block/app1.png"
import app2 from "../../assets/Samples_Block/app2.png"
import portfolio1 from "../../assets/Samples_Block/portfolio1.png"
import portfolio2 from "../../assets/Samples_Block/portfolio2.png"
import random1 from "../../assets/Samples_Block/random1.png"


const SampleProjectsBlockContainer = styled(Box)`
  padding-right: 5rem;
  padding-top: 1.5rem;
  padding-bottom: 1.5rem;
  position: relative;
`;





export default function SampleProjectsBlock() {

  let samplesArr = [
    {
      name: "Sample 1",
      image: app1,
      description: "WebsiteName was created as a sample for any new mobile app about to be launched to entice new users.",
      link: "http://sample-project-app-1.s3-website-us-east-1.amazonaws.com"
    },
    {
      name: "Sample 2",
      image: app2,
      description: "WebsiteName was created as a sample for any new mobile app about to be launched to entice new users.",
      link: "http://sample-project-app-2.s3-website-us-east-1.amazonaws.com"
    },
    {
      name: "Sample 3",
      image: portfolio2,
      description: "WebsiteName was created as a sample for any new mobile app about to be launched to entice new users.",
      link: "http://sample-project-portfolio-1.s3-website-us-east-1.amazonaws.com/"
    },
    {
      name: "Sample 4",
      image: portfolio1,
      description: "WebsiteName was created as a sample for any new mobile app about to be launched to entice new users.",
      link: "http://fraz-bakht-portfolio.s3-website-us-east-1.amazonaws.com/"
    },
    {
      name: "Sample 5",
      image: random1,
      description: "WebsiteName was created as a sample for any new mobile app about to be launched to entice new users.",
      link: "http://sample-project-flameone.s3-website-us-east-1.amazonaws.com"
    },

  ]


  return (
    <SampleProjectsBlockContainer>
      <SectionHeader title="Sample.Projects" color='text.dark' />
      <br />

      <Grid container spacing={2} >

        {samplesArr.map((el) => {

          return <Grid item xs={12} sm={6} justifyContent={'space-around'} alignContent={'center'} spacing={2}>

            <SampleBox image={el.image} description={el.description} link={el.link} name={el.name} />

          </Grid>

        })}

        {/* <SampleBox image={samplesArr[0].image} description={samplesArr[0].description} link={samplesArr[0].link} /> */}


      </Grid>

    </SampleProjectsBlockContainer >
  )
}
