import { IconButton, useColorMode, useColorModeValue, Tooltip } from '@chakra-ui/react';
import { FaMoon, FaSun } from 'react-icons/fa';

const ColorModeSwitcher = () => {
  const { colorMode, toggleColorMode } = useColorMode();
  const iconColor = useColorModeValue('brand.600', 'brand.500');
  return (
    <Tooltip label={colorMode === 'light' ? 'Ativar escuro' : 'Ativar claro'}>
      <IconButton
        aria-label="Alternar modo de cor"
        icon={colorMode === 'light' ? <FaMoon /> : <FaSun />}
        onClick={toggleColorMode}
        variant="ghost"
        color={iconColor}
        _hover={{ bg: 'brand.50' }}
        ml={2}
      />
    </Tooltip>
  );
};

export default ColorModeSwitcher;
