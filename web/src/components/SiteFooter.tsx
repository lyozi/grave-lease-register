import { Box, Flex, Text } from '@chakra-ui/react'
import { PAGE_MAX_W } from '../styles/layout'
import type { Texts } from '../texts'
import { EngravedRule, Logo } from './primitives'

/** The Cemetery Registry's footer, without its contact details and links. */
export function SiteFooter({ t }: { t: Texts }) {
  return (
    <Box as="footer" position="relative" w="100%" layerStyle="hero" px={{ base: 4, md: 6 }} pt={{ base: 7, md: 9 }} pb={{ base: 5, md: 6 }}>
      <Box position="absolute" top={0} left={0} right={0} h="2px" bg="warm" opacity={0.7} aria-hidden="true" />
      <Box maxW={PAGE_MAX_W} mx="auto" w="100%">
        <Flex align="center" gap={2.5}>
          <Logo boxSize="32px" />
          <Text textStyle="serifDisplay" fontSize={{ base: 'xl', md: '2xl' }}>{t.appName}</Text>
        </Flex>
        <Text fontSize="sm" color="whiteAlpha.700" mt={3} maxW="40ch">{t.tagline}</Text>
        <EngravedRule brass opacity={0.45} my={{ base: 5, md: 6 }} />
        <Text fontSize="xs" color="whiteAlpha.700">© {new Date().getFullYear()} {t.appName}</Text>
      </Box>
    </Box>
  )
}
