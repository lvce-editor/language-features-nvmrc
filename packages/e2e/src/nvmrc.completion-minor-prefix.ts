import type { Test } from '@lvce-editor/test-with-playwright'
import {
  expectCompletionItem,
  openNvmrcCompletion,
  releases,
} from './_nvmrcCompletion.js'

export const name = 'nvmrc.completion-minor-prefix'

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
    [{ version: 'v22.10.0' }, ...releases],
    'v22.10',
  )

  await expectCompletionItem({ expect, Locator }, 0, 'v22.10.0')
}
