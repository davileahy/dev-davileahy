import {
  Container,
  Heading,
  FormControl,
  FormLabel,
  Input,
  Textarea,
  Button,
  FormErrorMessage,
  useToast,
  VStack,
  Box,
  Text,
  useColorModeValue
} from '@chakra-ui/react';
import { motion } from 'framer-motion';
import Typewriter from './Typewriter';
import { useState } from 'react';

const MotionDiv = motion.div;
const reveal = { hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } };

const validateEmail = (s: string) => /\S+@\S+\.\S+/.test(s);

const Contato = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const toast = useToast();
  const bg = useColorModeValue('whiteAlpha.50', 'whiteAlpha.50');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // client-side validation
    if (!name.trim() || !email.trim() || !message.trim()) {
      toast({ title: 'Preencha todos os campos.', status: 'error', duration: 2500, isClosable: true });
      return;
    }
    if (!validateEmail(email)) {
      toast({ title: 'E-mail inválido.', status: 'error', duration: 2500, isClosable: true });
      return;
    }

    // simulate send
    setLoading(true);
    await new Promise(r => setTimeout(r, 900));
    setLoading(false);

    // success
    toast({ title: 'Mensagem enviada!', description: 'Obrigado, eu retornarei em breve.', status: 'success', duration: 3500, isClosable: true });
    setName(''); setEmail(''); setMessage('');
  };

  return (
    <Container maxW="container.sm" py={{ base: 10, md: 16 }}>
      <MotionDiv variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.25 }} transition={{ duration: 0.8 }}>
        <Heading size="lg" mb={6}><Typewriter text={'Contato'} speed={60} /></Heading>
      </MotionDiv>

      <MotionDiv variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.25 }} transition={{ duration: 1.0 }}>
        <Box bg={bg} p={6} rounded="md" boxShadow="sm">
          <form onSubmit={handleSubmit}>
            <VStack spacing={4} align="stretch">
              <FormControl isInvalid={!name.trim() && false}>
                <FormLabel>Nome</FormLabel>
                <Input value={name} onChange={e => setName(e.target.value)} placeholder="Seu nome" />
                <FormErrorMessage>Nome é obrigatório.</FormErrorMessage>
              </FormControl>

              <FormControl isInvalid={email.length > 0 && !validateEmail(email)}>
                <FormLabel>Email</FormLabel>
                <Input value={email} onChange={e => setEmail(e.target.value)} placeholder="seu@exemplo.com" />
                <FormErrorMessage>E-mail inválido.</FormErrorMessage>
              </FormControl>

              <FormControl isInvalid={!message.trim() && false}>
                <FormLabel>Mensagem</FormLabel>
                <Textarea value={message} onChange={e => setMessage(e.target.value)} placeholder="Como posso ajudar?" minH="140px" />
                <FormErrorMessage>Mensagem é obrigatória.</FormErrorMessage>
              </FormControl>

              <Button type="submit" colorScheme="brand" isLoading={loading} loadingText="Enviando...">Enviar</Button>
              <Text fontSize="sm" color={useColorModeValue('gray.600', 'gray.400')}>Ou envie um e-mail direto para <Box as="span" fontWeight="semibold">contato@seudominio.com</Box></Text>
            </VStack>
          </form>
        </Box>
      </MotionDiv>
    </Container>
  );
};

export default Contato;
  