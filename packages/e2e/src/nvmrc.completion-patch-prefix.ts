import type { Test } from '@lvce-editor/test-with-playwright'
import {
  expectCompletionItem,
  openNvmrcCompletion,
} from './_nvmrcCompletion.js'

export const name = 'nvmrc.completion-patch-prefix'

export const test: Test = async ({
  Command,
  Editor,
  expect,
  FileSystem,
  Locator,
  Main,
  Workspace,
}) => {
  await openNvmrcCompletion(
    { Command, Editor, FileSystem, Main, Workspace },
    [{ version: 'v22.11.1' }, { version: 'v22.11.0' }],
    'v22.11.',
  )

  await expectCompletionItem({ expect, Locator }, 0, 'v22.11.1')
  await expectCompletionItem({ expect, Locator }, 1, 'v22.11.0')
}
