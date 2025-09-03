import { Container, Heading, Text, Button, useColorModeValue, Stack, HStack, Tag } from '@chakra-ui/react';
import { motion } from 'framer-motion';
import Typewriter from './Typewriter';
import { useMemo } from 'react';

const MotionDiv = motion.div;

const reveal = { hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } };

const techStack = ['React', 'TypeScript', 'Node.js', 'Postgres', 'GraphQL', 'Docker'];

const Home = () => {
  const primary = useColorModeValue('brand.600', 'brand.500');
  const introPhrases = useMemo(
    () => ['Olá, eu sou Davi Leahy :)', 'Software Engineer • Frontend • Full‑stack'],
    []
  );

  return (
    <Container maxW="container.lg" centerContent py={{ base: 8, md: 20 }}>
      <Stack spacing={6} align="center">
        <MotionDiv variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.3 }} transition={{ duration: 0.9 }}>
          <Heading as="h1" size={{ base: 'xl', md: '2xl' }} mb={0} fontFamily="heading" color={primary} textAlign="center">
            <Typewriter text={introPhrases} speed={45} loop delay={120} />
          </Heading>
        </MotionDiv>

        <MotionDiv variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.25 }} transition={{ duration: 1.0 }}>
          <Text fontSize={{ base: 'md', md: 'xl' }} mb={4} color={useColorModeValue('brand.900', 'gray.300')} textAlign="center" maxW="3xl">
            Construo interfaces escaláveis e aplicações que priorizam performance e experiência do usuário. Foco em código limpo, testes e entregas rápidas.
          </Text>
        </MotionDiv>

        <MotionDiv variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.25 }} transition={{ duration: 1.05 }}>
          <HStack spacing={3} wrap="wrap" justify="center" mb={4}>
            {techStack.map((t) => (
              <Tag key={t} size="md" variant="subtle" colorScheme="gray" borderRadius="md" px={3} py={1}>
                {t}
              </Tag>
            ))}
          </HStack>
          <Button as="a" href="#projetos" size="lg" colorScheme="brand" bg="brand.600" _hover={{ transform: 'translateY(-3px)', boxShadow: 'lg' }} fontWeight="bold">
            Ver Projetos
          </Button>
        </MotionDiv>
      </Stack>
    </Container>
  );
};

export default Home;
