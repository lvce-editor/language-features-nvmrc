import type { Test } from '@lvce-editor/test-with-playwright'
import {
  expectCompletionItem,
  openNvmrcCompletion,
  releases,
} from './_nvmrcCompletion.js'

export const name = 'nvmrc.completion-v-prefix'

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
    releases,
    'v',
  )

  await expectCompletionItem({ expect, Locator }, 0, 'v22.11.0')
}
