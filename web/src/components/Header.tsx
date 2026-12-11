import { CloseIcon, HamburgerIcon, MoonIcon, SunIcon } from '@chakra-ui/icons'
import {
  Box,
  Button,
  Divider,
  Drawer,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerHeader,
  DrawerOverlay,
  Flex,
  IconButton,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  Text,
  useColorMode,
  useDisclosure,
  VStack,
} from '@chakra-ui/react'
import de from 'flag-icons/flags/4x3/de.svg'
import gb from 'flag-icons/flags/4x3/gb.svg'
import hu from 'flag-icons/flags/4x3/hu.svg'
import ro from 'flag-icons/flags/4x3/ro.svg'
import sk from 'flag-icons/flags/4x3/sk.svg'
import type { User } from '../api'
import { HEADER_H } from '../styles/layout'
import { languages, type Language, type Texts } from '../texts'
import { Logo } from './primitives'

// The Cemetery Registry's header: a dark bar with a brass line under it, and a drawer on a phone.

/** Each language's flag, and the order of the menu. The same as the Cemetery Registry's. */
const flags: [Language, string][] = [
  ['hu', hu],
  ['ro', ro],
  ['en', gb],
  ['de', de],
  ['sk', sk],
]

/** Only these five flags, not the whole flag-icons style sheet. */
function Flag({ src }: { src: string }) {
  return <Box as="img" src={src} alt="" w="1.4rem" h="1.05rem" borderRadius="2px" flexShrink={0} />
}

interface Props {
  t: Texts
  language: Language
  onLanguage: (language: Language) => void
  user: User | null
  onLogOut: () => void
}

export function Header({ t, language, onLanguage, user, onLogOut }: Props) {
  const drawer = useDisclosure()

  return (
    <>
      <Flex
        as="header"
        position="relative"
        align="center"
        justify="space-between"
        bg="heroBg"
        color="heroText"
        w="100%"
        h={HEADER_H}
        flexShrink={0}
        px={{ base: 3, md: 6 }}
        gap={2}
        boxShadow="sm"
      >
        <Flex as="a" href="#" align="center" gap={2.5} minW={0} borderRadius="md" _focusVisible={{ boxShadow: 'outline' }}>
          <Logo boxSize={{ base: '34px', md: '48px' }} />
          <Text
            fontFamily="heading"
            fontSize={{ base: 'lg', md: '2xl', lg: '3xl' }}
            fontWeight={600}
            letterSpacing="tight"
            lineHeight={1.3}
            noOfLines={2}
          >
            {t.appName}
          </Text>
        </Flex>

        <IconButton
          display={{ base: 'inline-flex', md: 'none' }}
          icon={drawer.isOpen ? <CloseIcon /> : <HamburgerIcon />}
          onClick={drawer.isOpen ? drawer.onClose : drawer.onOpen}
          aria-label={t.menu}
          aria-expanded={drawer.isOpen}
          variant="ghostOnDark"
          minW="44px"
          minH="44px"
          flexShrink={0}
        />

        <Flex display={{ base: 'none', md: 'flex' }} align="center" gap={2} flexShrink={0}>
          <Account t={t} user={user} onLogOut={onLogOut} />
          <ColorModeToggle t={t} />
          <LanguageMenu t={t} language={language} onLanguage={onLanguage} />
        </Flex>

        <Box position="absolute" left={0} right={0} bottom={0} h="2px" bg="warm" opacity={0.9} aria-hidden="true" />
      </Flex>

      <Drawer isOpen={drawer.isOpen} placement="right" onClose={drawer.onClose} size="xs">
        <DrawerOverlay />
        <DrawerContent bg="heroBg" color="heroText">
          <DrawerCloseButton size="lg" color="whiteAlpha.800" aria-label={t.close} />
          <DrawerHeader fontFamily="heading" color="heroText" borderBottomWidth="1px" borderColor="whiteAlpha.300">
            {t.menu}
          </DrawerHeader>
          <DrawerBody>
            <VStack align="stretch" spacing={1} mt={2}>
              <Account
                t={t}
                user={user}
                onLogOut={() => {
                  drawer.onClose()
                  onLogOut()
                }}
              />
            </VStack>
            {user && <Divider my={4} borderColor="whiteAlpha.300" />}
            <Flex gap={3} justify="space-between">
              <ColorModeToggle t={t} />
              <LanguageMenu t={t} language={language} onLanguage={onLanguage} />
            </Flex>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </>
  )
}

/** Who is logged in, and the button that logs them out. Nothing before the login. */
function Account({ t, user, onLogOut }: { t: Texts; user: User | null; onLogOut: () => void }) {
  if (!user) return null
  return (
    <>
      <Box px={{ base: 4, md: 2 }} py={{ base: 2, md: 0 }} lineHeight={1.25} textAlign={{ base: 'left', md: 'right' }}>
        {/* A guest's name, such as "guest-1a2b3c4d", means nothing to the reader. */}
        <Text fontWeight={600} fontSize="sm">{user.name.startsWith('guest-') ? t.guestName : user.name}</Text>
        <Text fontSize="xs" color="whiteAlpha.700">{t.roles[user.role]}</Text>
      </Box>
      <Button
        variant="ghostOnDark"
        h="44px"
        px={4}
        justifyContent={{ base: 'flex-start', md: 'center' }}
        onClick={onLogOut}
        leftIcon={<LogOutIcon />}
      >
        {t.logOut}
      </Button>
    </>
  )
}

function LogOutIcon() {
  return (
    <Box as="svg" viewBox="0 0 24 24" boxSize="18px" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3" />
      <path d="M10 17l-5-5 5-5" />
      <path d="M5 12h11" />
    </Box>
  )
}

function ColorModeToggle({ t }: { t: Texts }) {
  const { colorMode, toggleColorMode } = useColorMode()
  const isDark = colorMode === 'dark'
  return (
    <IconButton
      icon={isDark ? <SunIcon /> : <MoonIcon />}
      onClick={toggleColorMode}
      aria-label={isDark ? t.toLightMode : t.toDarkMode}
      variant="ghostOnDark"
      minW="44px"
      minH="44px"
      flexShrink={0}
    />
  )
}

function LanguageMenu({ t, language, onLanguage }: { t: Texts; language: Language; onLanguage: (language: Language) => void }) {
  const flag = flags.find(([code]) => code === language)![1]
  return (
    <Menu>
      <MenuButton as={Button} variant="ghostOnDark" px={2} minW="44px" minH="44px" aria-label={`${t.language}: ${t.languageName}`}>
        <Flag src={flag} />
      </MenuButton>
      <MenuList minW="160px">
        {flags
          .filter(([code]) => code !== language)
          .map(([code, src]) => (
            <MenuItem key={code} onClick={() => onLanguage(code)} gap={2} lang={code}>
              <Flag src={src} />
              {languages[code].languageName}
            </MenuItem>
          ))}
      </MenuList>
    </Menu>
  )
}
