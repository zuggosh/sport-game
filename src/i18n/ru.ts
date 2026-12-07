export const ru = {
  appName: 'В клетку',
  tagline: (minutes: number) => `${minutes} минут, чтобы закрасить всё поле`,
  startWorkout: 'Начать тренировку',
  history: 'История',
  language: 'Язык',
  close: 'Закрыть',
  back: 'Назад',

  sizeTitle: 'Размер поля',
  sizeQuestion: 'Сколько клеточек будет в поле?',
  customSize: 'Своё число',
  sizeLimits: (min: number, max: number) => `От ${min} до ${max}`,
  start: 'Начать',

  timeLeft: 'Осталось времени',
  cellsPainted: 'Закрашено клеточек',
  attack: 'Атаковать',
  exit: 'Выйти',
  fieldLabel: (painted: number, total: number) => `Поле: закрашено ${painted} из ${total}`,

  attackTitle: 'Атака',
  attackQuestion: 'Сколько клеточек закрасить?',
  notPainted: (count: number) => `Не закрашено: ${count}`,
  confirm: 'Подтвердить',

  exitTitle: 'Выйти?',
  exitText: 'Тренировка закончится\nи не попадёт в историю',
  continue: 'Продолжить',

  victory: 'Победа',
  defeat: 'Поражение',
  victoryText: (time: string) => `Поле закрашено за ${time}`,
  defeatText: (painted: number, total: number) => `Время вышло.\nЗакрашено ${painted} из ${total}`,
  toMenu: 'В меню',

  time: 'время',
  emptyTitle: 'Пока пусто',
  emptyText: 'Закончи первую тренировку, и она появится здесь.',
}

export type Dictionary = typeof ru
