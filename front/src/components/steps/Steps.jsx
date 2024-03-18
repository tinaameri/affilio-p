import { Container, SimpleGrid, Box } from '@mantine/core';
import React from 'react';
import { useMediaQuery } from '@mantine/hooks';
import classes from './steps.module.scss';
import ButtonComponent from '../button/Button';
export default function Steps({ step, button }) {
  const midScreen = useMediaQuery('(max-width: 64em) and (min-width: 37.5em)');

  return (
    <>
      <Container size={midScreen ? 'md' : 'xl'} pb="50px">
        <SimpleGrid
          cols={7}
          mb="200px"
          mt="70px"
          breakpoints={[
            // { maxWidth: '62rem', cols: 4, spacing: 'md' },
            { maxWidth: '48rem', cols: 1, spacing: 'sm' },
            // { maxWidth: '36rem', cols: 1, spacing: 'sm' },
          ]}
        >
          {step?.map((item, index) => (
            <Box className={classes.wrapper} key={index}>
              <div className={classes.number}>{item?.step_number}</div>
              <div className={classes.cloud}>{item?.title}</div>
              <span className={classes.dashed}></span>
            </Box>
          ))}
        </SimpleGrid>
        <Box ta="center">
          <ButtonComponent
            type={button?.type}
            href={button?.link}
            title={button?.title}
            targetBlank={button?.newPage}
          />
        </Box>
      </Container>
    </>
  );
}
