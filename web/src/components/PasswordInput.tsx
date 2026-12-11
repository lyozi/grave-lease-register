import { ViewIcon, ViewOffIcon } from '@chakra-ui/icons'
import { IconButton, Input, InputGroup, InputRightElement, type InputProps } from '@chakra-ui/react'
import { useState } from 'react'
import type { Texts } from '../texts'

/** A password box with a button that shows what was typed. From the Cemetery Registry. */
export function PasswordInput({ t, ...input }: { t: Texts } & InputProps) {
  const [show, setShow] = useState(false)

  return (
    <InputGroup size="lg">
      <Input type={show ? 'text' : 'password'} pr="3rem" {...input} />
      <InputRightElement h="100%" w="3rem">
        <IconButton
          variant="ghost"
          h="100%"
          w="100%"
          minW={0}
          color="textMuted"
          aria-label={show ? t.hidePassword : t.showPassword}
          aria-pressed={show}
          icon={show ? <ViewOffIcon /> : <ViewIcon />}
          onClick={() => setShow((shown) => !shown)}
        />
      </InputRightElement>
    </InputGroup>
  )
}
