import type { Test } from '@lvce-editor/test-with-playwright'
import {
  expectCompletionItem,
  openNvmrcCompletion,
  releases,
} from './_nvmrcCompletion.js'

export const name = 'nvmrc.completion-empty-file'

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
  )

  await expectCompletionItem({ expect, Locator }, 0, 'v22.11.0')
  await expectCompletionItem({ expect, Locator }, 1, 'v22.10.0')
}
