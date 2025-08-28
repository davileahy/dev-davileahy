import { Container, Heading, Text } from '@chakra-ui/react';
import { motion } from 'framer-motion';

const MotionContainer = motion(Container);

const Contato = () => (
  <MotionContainer maxW="container.sm" py={{ base: 10, md: 16 }} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
    <Heading size="lg" mb={6}>Contato</Heading>
    <Text>Em breve...</Text>
  </MotionContainer>
);

export default Contato;
