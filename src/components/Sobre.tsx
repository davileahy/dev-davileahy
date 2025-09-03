import { Container, Heading, Text } from "@chakra-ui/react";
import { motion } from "framer-motion";
import Typewriter from './Typewriter';

const MotionDiv = motion.div;
const reveal = { hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } };

const Sobre = () => (
  <Container maxW="container.md" py={{ base: 12, md: 16 }}>
  <MotionDiv variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.25 }} transition={{ duration: 0.9 }}>
      <Heading size="lg" mb={6}><Typewriter text={'Sobre'} speed={60} /></Heading>
    </MotionDiv>

  <MotionDiv variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.25 }} transition={{ duration: 1.0 }}>
      <Text fontSize={{ base: "md", md: "lg" }}>
        Em breve...
      </Text>
    </MotionDiv>
  </Container>
);

export default Sobre;
