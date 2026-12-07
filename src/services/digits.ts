/** Оставляет только цифры, без нулей в начале. */
export const onlyDigits = (text: string) => text.replace(/\D/g, '').replace(/^0+/, '').slice(0, 4)
