import { Container, Heading, SimpleGrid, Box } from '@chakra-ui/react';
import { motion } from 'framer-motion';

const MotionContainer = motion(Container);

const Projetos = () => (
  <MotionContainer maxW="container.lg" py={{ base: 12, md: 16 }} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
    <Heading size="lg" mb={6}>Projetos</Heading>
    <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6}>
      <Box p={6} bg="whiteAlpha.50" rounded="md" boxShadow="sm">Em breve...</Box>
      <Box p={6} bg="whiteAlpha.50" rounded="md" boxShadow="sm">Em breve...</Box>
    </SimpleGrid>
  </MotionContainer>
);

export default Projetos;
