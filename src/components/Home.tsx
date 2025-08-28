import { Container, Heading, Text, Button, useColorModeValue, Stack } from '@chakra-ui/react';
import { Link as RouterLink } from 'react-router-dom';
import { motion } from 'framer-motion';

const MotionContainer = motion(Container);

const Home = () => (
  <MotionContainer
    maxW="container.lg"
    centerContent
    py={{ base: 8, md: 20 }}
    initial={{ opacity: 0, y: 8 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
  >
    <Stack spacing={6} align="center">
      <Heading size={{ base: 'xl', md: '2xl' }} mb={0} fontFamily="heading" color={useColorModeValue('brand.600', 'brand.500')} textAlign="center">
        Olá, eu sou Davi Leahy :)
      </Heading>
      <Text fontSize={{ base: 'md', md: 'xl' }} mb={4} color={useColorModeValue('brand.900', 'gray.300')} textAlign="center" maxW="3xl">
        . . .
      </Text>
      <Button size="lg" colorScheme="brand" bg="brand.600" _hover={{ transform: 'translateY(-3px)', boxShadow: 'lg' }} fontWeight="bold" as={RouterLink} to="/projetos">
        Ver Projetos
      </Button>
    </Stack>
  </MotionContainer>
);

export default Home;
