import type { Test } from '@lvce-editor/test-with-playwright'
import {
  expectCompletionItem,
  openNvmrcCompletion,
} from './_nvmrcCompletion.js'

export const name = 'nvmrc.completion-keeps-node-api-order'

export const test: Test = async ({
  Command,
  Editor,
  expect,
  FileSystem,
  Locator,
  Main,
  Workspace,
}) => {
  await openNvmrcCompletion({ Command, Editor, FileSystem, Main, Workspace }, [
    { version: 'v18.20.5' },
    { version: 'v22.11.0' },
    { version: 'v20.18.1' },
  ])

  await expectCompletionItem({ expect, Locator }, 0, 'v18.20.5')
  await expectCompletionItem({ expect, Locator }, 1, 'v22.11.0')
  await expectCompletionItem({ expect, Locator }, 2, 'v20.18.1')
}
