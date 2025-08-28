import { Flex, Heading, Spacer, Link, useColorModeValue, IconButton, HStack, Box } from '@chakra-ui/react';
import { Link as RouterLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaBars } from 'react-icons/fa';
import { useState } from 'react';

import ColorModeSwitcher from './ColorModeSwitcher';

const MotionFlex = motion(Flex);

const Header = () => {
  const [open, setOpen] = useState(false);
  const menuBg = useColorModeValue('white', 'gray.800');
  const headingColor = useColorModeValue('brand.600', 'brand.300');
  const linkColor = useColorModeValue('gray.800', 'gray.100');

  return (
    <MotionFlex
      as="header"
      align="center"
      px={{ base: 4, md: 8 }}
      py={4}
      bg={useColorModeValue('whiteAlpha.800', 'blackAlpha.300')}
      backdropFilter="blur(8px)"
      boxShadow="sm"
      w="100%"
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
  <Heading size="md" color={headingColor} letterSpacing="tight">
        Davi Leahy
      </Heading>
      <Spacer />
      <HStack spacing={{ base: 2, md: 6 }} display={{ base: 'none', md: 'flex' }} align="center">
        <Link as={RouterLink} to="/" px={2} color={linkColor} fontWeight="600" _hover={{ transform: 'translateY(-2px)' }}>Início</Link>
        <Link as={RouterLink} to="/projetos" px={2} color={linkColor} fontWeight="600" _hover={{ transform: 'translateY(-2px)' }}>Projetos</Link>
        <Link as={RouterLink} to="/sobre" px={2} color={linkColor} fontWeight="600" _hover={{ transform: 'translateY(-2px)' }}>Sobre</Link>
        <Link as={RouterLink} to="/contato" px={2} color={linkColor} fontWeight="600" _hover={{ transform: 'translateY(-2px)' }}>Contato</Link>
        <ColorModeSwitcher />
      </HStack>

      <Box display={{ base: 'flex', md: 'none' }}>
        <IconButton aria-label="menu" icon={<FaBars />} variant="ghost" onClick={() => setOpen(o => !o)} />
      </Box>
      {open && (
        <Box position="absolute" top="64px" right="16px" bg={menuBg} boxShadow="lg" rounded="md" p={3} display={{ base: 'block', md: 'none' }}>
          <Link as={RouterLink} to="/" display="block" py={2}>Início</Link>
          <Link as={RouterLink} to="/projetos" display="block" py={2}>Projetos</Link>
          <Link as={RouterLink} to="/sobre" display="block" py={2}>Sobre</Link>
          <Link as={RouterLink} to="/contato" display="block" py={2}>Contato</Link>
        </Box>
      )}
    </MotionFlex>
  );
};

export default Header;
