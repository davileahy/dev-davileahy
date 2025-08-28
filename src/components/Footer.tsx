import { Box, useColorModeValue } from '@chakra-ui/react';

const Footer = () => (
  <Box as="footer" py={6} textAlign="center" color={useColorModeValue('gray.600', 'gray.400')} fontSize="sm" w="100%">
    © {new Date().getFullYear()} Davi Leahy. Todos os direitos reservados.
  </Box>
);

export default Footer;
