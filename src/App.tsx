
import { ChakraProvider, extendTheme, Box, Flex } from '@chakra-ui/react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './components/Home';
import Projetos from './components/Projetos';
import Sobre from './components/Sobre';
import Contato from './components/Contato';

const theme = extendTheme({
  config: {
  initialColorMode: 'dark',
  useSystemColorMode: false,
  },
  fonts: {
    heading: 'Fira Mono, Menlo, Monaco, Consolas, monospace',
    body: 'Inter, Fira Mono, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial',
  },
  radii: {
    sm: '6px',
    md: '12px',
    lg: '16px',
  },
  colors: {
    brand: {
      50: '#f5f7ff',
      100: '#e6eefc',
      200: '#c9def9',
      300: '#9fbdf2',
      400: '#6b9bef',
      500: '#3f7be6',
      600: '#2f5ac1',
      700: '#223e8a',
      800: '#15264f',
      900: '#0b1326',
    },
    accent: {
      50: '#fff8f4',
      100: '#fff1e6',
      200: '#ffd9b8',
      300: '#ffb884',
      400: '#ff9a4f',
      500: '#ff7a00',
    },
  },
  styles: {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    global: (props: Record<string, any>) => ({
      body: {
        bg: props.colorMode === 'dark' ? 'gray.900' : 'gray.50',
        color: props.colorMode === 'dark' ? 'gray.100' : 'gray.800',
        minHeight: '100vh',
        WebkitFontSmoothing: 'antialiased',
        MozOsxFontSmoothing: 'grayscale',
      },
      '*, *::before, *::after': {
        transitionProperty: 'background-color, color, border-color, transform, box-shadow',
        transitionDuration: '150ms',
        transitionTimingFunction: 'cubic-bezier(0.2,0.8,0.2,1)'
      }
    }),
  },
  components: {
    Link: {
      baseStyle: {
        _hover: { textDecoration: 'none' },
      },
    },
    Button: {
      baseStyle: {
        rounded: 'md',
      },
      defaultProps: {
        colorScheme: 'brand',
      },
    },
  },
});

function App() {
  return (
    <ChakraProvider theme={theme}>
      <Flex direction="column" minH="100vh" w="100%" m={0} p={0}>
        <Header />
        <Box as="main" flex="1" w="100%">
          {/* Single page sections rendered in order; header will smooth-scroll to ids */}
          <Box as="section" id="home">
            <Home />
          </Box>
          <Box as="section" id="sobre">
            <Sobre />
          </Box>
          <Box as="section" id="projetos">
            <Projetos />
          </Box>
          <Box as="section" id="contato">
            <Contato />
          </Box>
        </Box>
        <Footer />
      </Flex>
    </ChakraProvider>
  );
}

export default App;
