import { describe, expect, it } from 'vitest'
import { getErrorMessage, isAntdFormValidateError } from './form-errors'

describe('isAntdFormValidateError', () => {
  it('reconhece objeto com errorFields como erro de validação do AntD', () => {
    expect(isAntdFormValidateError({ errorFields: [] })).toBe(true)
    expect(isAntdFormValidateError({ errorFields: [{ name: ['x'], errors: ['y'] }] })).toBe(true)
  })
})

describe('getErrorMessage', () => {
  it('retorna a mensagem de uma Error', () => {
    expect(getErrorMessage(new Error('Falha específica'), 'fallback')).toBe('Falha específica')
  })
})
