import { Flex, Heading, Spacer, Link, useColorModeValue, IconButton, HStack, Box } from '@chakra-ui/react';
import { motion } from 'framer-motion';
import { FaBars } from 'react-icons/fa';
import { useState } from 'react';

import ColorModeSwitcher from './ColorModeSwitcher';

const Header = () => {
  const [open, setOpen] = useState(false);
  const menuBg = useColorModeValue('white', 'gray.800');
  const headingColor = useColorModeValue('brand.600', 'brand.300');
  const linkColor = useColorModeValue('gray.800', 'gray.100');

  return (
    <motion.div initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.4 }}>
      <Flex
        as="header"
        align="center"
        px={{ base: 4, md: 8 }}
        py={4}
        bg={useColorModeValue('whiteAlpha.800', 'blackAlpha.300')}
        backdropFilter="blur(8px)"
        boxShadow="sm"
        w="100%"
      >
        <Heading as="a" href="#home" size="md" color={headingColor} letterSpacing="tight" aria-label="Voltar ao topo">
          Davi Leahy
        </Heading>
        <Spacer />
        <HStack as="nav" spacing={{ base: 2, md: 6 }} display={{ base: 'none', md: 'flex' }} align="center" aria-label="Navegação principal">
          <Link href="#home" px={2} color={linkColor} fontWeight="600" _hover={{ transform: 'translateY(-2px)' }}>Início</Link>
          <Link href="#sobre" px={2} color={linkColor} fontWeight="600" _hover={{ transform: 'translateY(-2px)' }}>Sobre</Link>
          <Link href="#projetos" px={2} color={linkColor} fontWeight="600" _hover={{ transform: 'translateY(-2px)' }}>Projetos</Link>
          <Link href="#contato" px={2} color={linkColor} fontWeight="600" _hover={{ transform: 'translateY(-2px)' }}>Contato</Link>
          <ColorModeSwitcher />
        </HStack>

        <Box display={{ base: 'flex', md: 'none' }}>
          <IconButton aria-label="menu" icon={<FaBars />} variant="ghost" onClick={() => setOpen(o => !o)} />
        </Box>
        {open && (
          <Box position="absolute" top="64px" right="16px" bg={menuBg} boxShadow="lg" rounded="md" p={3} display={{ base: 'block', md: 'none' }} role="menu" aria-label="Menu mobile">
            <Link href="#home" display="block" py={2}>Início</Link>
            <Link href="#projetos" display="block" py={2}>Projetos</Link>
            <Link href="#sobre" display="block" py={2}>Sobre</Link>
            <Link href="#contato" display="block" py={2}>Contato</Link>
          </Box>
        )}
      </Flex>
    </motion.div>
  );
};

export default Header;
