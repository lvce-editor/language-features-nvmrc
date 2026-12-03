import type { Test } from '@lvce-editor/test-with-playwright'
import {
  expectCompletionItem,
  openNvmrcCompletion,
} from './_nvmrcCompletion.js'

export const name = 'nvmrc.completion-cache-can-be-replaced'

export const test: Test = async ({
  Command,
  Editor,
  expect,
  FileSystem,
  Locator,
  Main,
  Workspace,
}) => {
  await Command.executeExtensionCommand('nvmrc.test.setNodeReleases', [
    { version: 'v16.20.2' },
  ])
  await openNvmrcCompletion({ Command, Editor, FileSystem, Main, Workspace }, [
    { version: 'v22.11.0' },
  ])
  await expectCompletionItem({ expect, Locator }, 0, 'v22.11.0')
}
