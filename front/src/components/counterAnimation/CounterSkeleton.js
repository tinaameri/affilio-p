// components/CounterSkeleton.js
import { Box, Flex, Grid, Skeleton } from '@mantine/core';
import classes from '@/components/counterAnimation/CounterAnimation.module.scss';

const CounterSkeleton = ({ itemCount = 4 }) => {
  return (
    <>
      {Array.from({ length: itemCount }).map((_, index) => (
        <Grid.Col
          xs={12}
          md={6}
          lg={3}
          key={index}
          mb="xl"
          className={classes.counterItem}
        >
          <Box className={classes.counterBox}>
            <Flex
              w="200px"
              h="50px"
              align="center"
              justify="flex-start"
              className={classes.counterValue}
            >
              <Skeleton height={36} width={150} />
            </Flex>
            <Skeleton height={20} width={120} mt="sm" />
          </Box>
        </Grid.Col>
      ))}
    </>
  );
};

export default CounterSkeleton;
