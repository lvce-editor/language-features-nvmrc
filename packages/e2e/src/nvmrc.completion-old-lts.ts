import type { Test } from '@lvce-editor/test-with-playwright'
import {
  expectCompletionItem,
  openNvmrcCompletion,
} from './_nvmrcCompletion.js'

export const name = 'nvmrc.completion-old-lts'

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
    [{ version: 'v18.20.5' }, { version: 'v16.20.2' }],
    'v16',
  )

  await expectCompletionItem({ expect, Locator }, 0, 'v16.20.2')
}
