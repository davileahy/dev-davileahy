import { Container, Heading, SimpleGrid, Box, Text, Tag, HStack, Link, useColorModeValue } from '@chakra-ui/react';
import { motion } from 'framer-motion';
import Typewriter from './Typewriter';

const MotionDiv = motion.div;
const reveal = { hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } };

const sampleProjects = [
  {
    title: 'Dashboard Analytics',
    desc: 'Painel interativo com gráficos em tempo real e autenticação JWT.',
    tech: ['React', 'TypeScript', 'Chart.js', 'Node'] ,
    href: '#'
  },
  {
    title: 'E-commerce Headless',
    desc: 'PWA com checkout otimizado e CMS headless.',
    tech: ['Next.js', 'GraphQL', 'Stripe'],
    href: '#'
  }
];

const Projetos = () => {
  const bg = useColorModeValue('whiteAlpha.50', 'whiteAlpha.50');
  const textColor = useColorModeValue('gray.700', 'gray.300');
  return (
    <Container maxW="container.lg" py={{ base: 12, md: 16 }}>
      <MotionDiv variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.25 }} transition={{ duration: 0.9 }}>
        <Heading size="lg" mb={6}><Typewriter text={'Projetos'} speed={60} /></Heading>
      </MotionDiv>

      <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6}>
        {sampleProjects.map(p => (
          <MotionDiv key={p.title} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.2 }} transition={{ duration: 1.0 }}>
            <Box as={Link} href={p.href} p={6} bg={bg} rounded="md" boxShadow="md" _hover={{ transform: 'translateY(-6px)', boxShadow: 'xl' }} transitionProperty="transform, box-shadow" display="block">
              <Heading size="md" mb={2}>{p.title}</Heading>
              <Text mb={3} color={textColor}>{p.desc}</Text>
              <HStack spacing={3}>
                {p.tech.map(t => <Tag key={t} size="sm" variant="subtle">{t}</Tag>)}
              </HStack>
            </Box>
          </MotionDiv>
        ))}
      </SimpleGrid>
    </Container>
  );
};

export default Projetos;
