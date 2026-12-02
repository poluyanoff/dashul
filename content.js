/*
 * Тексты семейного квеста
 *
 * Меняйте только значения в кавычках и варианты ответов. Каждая глава ниже
 * описана в том же порядке, в котором она появляется в квесте:
 * приветствие → вопрос → экран успеха.
 */
window.QUEST_CONTENT = {
  chapters: [
    // Глава 1: Жупа
    {
      intro: {
        name: 'Жупа', icon: 'medium/family',
        image: 'assets/zhupa-intro.png',
        title: 'Мам, привет!',
        subtitle: 'Это я, Жуп. У нас с братвой есть несколько вопросов к тебе',
      },
      question: {
        kind: 'multi',
        title: 'Как долго я могу лежать на тебе без перерыва?',
        description: 'Выбери все подходящие варианты',
        options: ['40 часов', '3 года', 'Всегда'],
        correct: [0, 1, 2],
      },
      success: {
        name: 'Жупа', icon: 'medium/family',
        image: 'assets/zhupa-success.png',
        title: 'Именно столько любви и обнимашек я готова принять',
        subtitle: 'От меня тебя ждет подарочек. Загляни в свою дорожную сумку',
      },
    },

    // Глава 2: Ленни
    {
      intro: {
        name: 'Ленни', icon: 'medium/family',
        image: 'assets/lenni-intro.png',
        imageScale: 1.22,
        title: 'Мам, мам, это Лэнни!',
        subtitle: '(Часто дышит)',
      },
      question: {
        kind: 'text',
        title: 'Вспомни, откуда вы с папой взяли меня, кобанэса',
        description: 'Поближе то нельзя было?',
        label: 'Ответ',
        placeholder: 'Населенный пункт',
        correct: 'Курган',
      },
      success: {
        name: 'Ленни', icon: 'medium/family',
        image: 'assets/lenni-success.png',
        title: 'Отличная память!',
        subtitle: 'Одобрительно облизываюсь. Открой шкаф, там за Papito лежит мой пдарок',
      },
    },

    // Глава 3: Джуна
    {
      intro: {
        name: 'Джуна', icon: 'medium/family',
        image: 'assets/juna-intro.png',
        title: 'Мам, это Джуназес',
        subtitle: 'Твоя нелюбимая дочь. Теперь моя очередь',
      },
      question: {
        kind: 'single',
        title: 'Кто ты?',
        description: 'Ответь честно',
        options: ['Вонючка', 'Перди-учка', 'Жирнючка', 'Колючка'],
        correct: 0,
      },
      success: {
        name: 'Джуна', icon: 'medium/family',
        image: 'assets/juna-success.png',
        title: 'Спасибо за честность',
        subtitle: 'Твой подарочек в папиных журналах. Не благодари ;)',
      },
    },

    // Глава 4: Костян
    {
      intro: {
        name: 'Костян', icon: 'medium/family',
        image: 'assets/kostyan-intro.png',
        title: 'Привет, это Костян',
        subtitle: 'Финальный вопрос. Я в тебя верю',
      },
      question: {
        kind: 'single',
        title: 'Куда идем сегодня вечером?',
        description: 'Без Ленни, ВДВОЕМ',
        options: ['Лейзи кофе', 'Гады крабы и вино', 'Gavi', 'Супра', 'Custo', 'Forest'],
        correct: 2,
      },
      success: {
        name: 'Костян', icon: 'medium/family',
        image: 'assets/kostyan-success.png',
        title: 'План идеальный',
        subtitle: 'Увидимся вечером. С днём рождения, любимая!',
      },
    },
  ],

  ui: {
    start: 'Начать',
    continue: 'Продолжить',
    check: 'Проверить',
    nextChapter: 'Следующая глава',
    openFinal: 'Открыть финал',
    errorTitle: 'Почти получилось',
    errorText: 'Ничего страшного, попробуй снова.',
    retry: 'Попробовать снова',
    final: {
      name: 'Вся семья', icon: 'medium/family',
      image: 'assets/final-family.png',
      title: 'С днем рождения, Дашулик!',
      subtitle: 'Мы тебя очень любим. Пусть впереди будет больше дней, которые захочется запоминать вместе.',
    },
  },
};
