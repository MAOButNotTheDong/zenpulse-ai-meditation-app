export type Mood = 'happy' | 'neutral' | 'sad';

interface Affirmation {
  text: string;
  meditation: string;
}

const affirmations: Record<string, Record<Mood, Affirmation[]>> = {
  ru: {
    happy: [
      {
        text: 'Твоя радость — это дар миру. Позволь ей течь свободно и освещать всё вокруг.',
        meditation: 'Закрой глаза. Вдохни глубоко. Почувствуй тепло в груди — это твоя радость. С каждым выдохом она расширяется, наполняя пространство вокруг тебя золотым светом. Ты — источник света.',
      },
      {
        text: 'Сегодня вселенная улыбается тебе в ответ. Каждый момент наполнен возможностями.',
        meditation: 'Представь, что ты стоишь на вершине горы. Ветер несёт аромат цветов. Солнце греет лицо. Всё, что ты видишь — это твой мир, полный красоты. Дыши и впитывай эту энергию.',
      },
      {
        text: 'Счастье живёт внутри тебя. Оно не зависит от обстоятельств — оно и есть ты.',
        meditation: 'Положи руку на сердце. Почувствуй его ритм. Каждый удар — это благодарность за этот момент. Повторяй: «Я выбираю радость. Я выбираю свет. Я выбираю любовь».',
      },
      {
        text: 'Ты притягиваешь прекрасное, потому что сам излучаешь прекрасное.',
        meditation: 'Визуализируй поток золотистой энергии, входящий через макушку и наполняющий каждую клетку тела. Ты сияешь. Люди чувствуют твоё тепло. Оставайся в этом потоке 3 минуты.',
      },
      {
        text: 'Твоя улыбка меняет мир. Не переставай делиться светом с теми, кто рядом.',
        meditation: 'Вспомни три момента за последнюю неделю, которые вызвали искреннюю улыбку. Задержись на каждом. Почувствуй благодарность. Пошли мысленно тепло тем, кто был рядом в эти моменты.',
      },
    ],
    neutral: [
      {
        text: 'Спокойствие — это сила. В тишине рождаются самые мудрые решения.',
        meditation: 'Сядь удобно. Сосредоточься на дыхании: вдох на 4 счёта, задержка на 4, выдох на 6. Мысли приходят и уходят как облака. Ты — небо, а не облака. Практикуй 5 минут.',
      },
      {
        text: 'Сейчас ты именно там, где должен быть. Доверься процессу жизни.',
        meditation: 'Почувствуй точки соприкосновения тела с поверхностью. Ноги на полу. Спина опирается. Руки расслаблены. Ты заземлён. Ты в безопасности. Ты здесь и сейчас.',
      },
      {
        text: 'Каждый день — чистый лист. Ты волен наполнить его чем захочешь.',
        meditation: 'Представь перед собой чистый белый холст. Мысленно нарисуй на нём то, каким хочешь видеть этот день. Краски, формы, люди. Это твоя интенция. Отпусти её во вселенную.',
      },
      {
        text: 'Баланс — не точка, а танец. Позволь себе мягко покачиваться между полюсами.',
        meditation: 'Закрой глаза и покачайся мягко из стороны в сторону. Найди центр. Это твоя точка равновесия. Вдохни спокойствие, выдохни напряжение. Повтори 10 раз.',
      },
      {
        text: 'Нейтральность — это пространство для роста. Здесь ты можешь выбрать любое направление.',
        meditation: 'Визуализируй себя в центре компаса. Четыре стороны — четыре возможности. Не торопись выбирать. Просто побудь в центре, ощущая свободу выбора. Дыши ровно и глубоко.',
      },
    ],
    sad: [
      {
        text: 'Даже в самой тёмной ночи звёзды продолжают светить. Ты сильнее, чем думаешь.',
        meditation: 'Обними себя. Буквально обхвати руками плечи. Почувствуй тепло. Скажи себе: «Я принимаю то, что чувствую. Это пройдёт. Я достоин любви и заботы». Дыши медленно.',
      },
      {
        text: 'Грусть — это не слабость. Это знак того, что ты умеешь глубоко чувствовать.',
        meditation: 'Представь, что твоя грусть — это дождь. Он очищает, питает землю. После дождя всегда приходит солнце. Позволь дождю пройти. Не сопротивляйся. Просто наблюдай.',
      },
      {
        text: 'Ты не один в этом мире. Прямо сейчас кто-то думает о тебе с теплотой.',
        meditation: 'Положи обе руки на грудь. Вдохни на 4 счёта. Задержи дыхание на 7. Выдохни на 8. Это техника успокоения нервной системы. Повтори 4 цикла. Ты в безопасности.',
      },
      {
        text: 'Каждый закат обещает новый рассвет. Твоё завтра может быть совершенно другим.',
        meditation: 'Закрой глаза. Представь закат — оранжевый, розовый, фиолетовый. Солнце уходит, забирая с собой тяжесть дня. Теперь представь рассвет. Новый день. Новые силы. Новые возможности.',
      },
      {
        text: 'Будь нежен к себе сегодня. Ты заслуживаешь столько же заботы, сколько даришь другим.',
        meditation: 'Сканируй тело от макушки до пальцев ног. Где ты чувствуешь напряжение? Направь туда дыхание. Представь, как тёплый свет растворяет зажимы. Ты отпускаешь. Ты расслабляешься.',
      },
    ],
  },
  en: {
    happy: [
      {
        text: 'Your joy is a gift to the world. Let it flow freely and illuminate everything around you.',
        meditation: 'Close your eyes. Breathe deeply. Feel the warmth in your chest — that is your joy. With each exhale, it expands, filling the space around you with golden light. You are a source of light.',
      },
      {
        text: 'Today the universe smiles back at you. Every moment is filled with possibilities.',
        meditation: 'Imagine standing on a mountaintop. The wind carries the scent of flowers. The sun warms your face. Everything you see is your world, full of beauty. Breathe and absorb this energy.',
      },
      {
        text: 'Happiness lives within you. It doesn\'t depend on circumstances — it is you.',
        meditation: 'Place your hand on your heart. Feel its rhythm. Every beat is gratitude for this moment. Repeat: "I choose joy. I choose light. I choose love."',
      },
      {
        text: 'You attract beauty because you radiate beauty.',
        meditation: 'Visualize a stream of golden energy entering through the crown of your head, filling every cell. You glow. People feel your warmth. Stay in this flow for 3 minutes.',
      },
      {
        text: 'Your smile changes the world. Keep sharing your light with those around you.',
        meditation: 'Recall three moments from the past week that brought a genuine smile. Linger on each one. Feel gratitude. Mentally send warmth to those who were with you in those moments.',
      },
    ],
    neutral: [
      {
        text: 'Stillness is strength. The wisest decisions are born in silence.',
        meditation: 'Sit comfortably. Focus on breathing: inhale for 4 counts, hold for 4, exhale for 6. Thoughts come and go like clouds. You are the sky, not the clouds. Practice for 5 minutes.',
      },
      {
        text: 'You are exactly where you need to be. Trust the process of life.',
        meditation: 'Feel the points where your body touches the surface. Feet on the floor. Back supported. Hands relaxed. You are grounded. You are safe. You are here and now.',
      },
      {
        text: 'Every day is a blank page. You are free to fill it however you wish.',
        meditation: 'Imagine a clean white canvas before you. Mentally paint what you want this day to look like. Colors, shapes, people. This is your intention. Release it into the universe.',
      },
      {
        text: 'Balance is not a point but a dance. Allow yourself to gently sway between poles.',
        meditation: 'Close your eyes and gently sway side to side. Find the center. This is your balance point. Inhale calm, exhale tension. Repeat 10 times.',
      },
      {
        text: 'Neutrality is space for growth. Here you can choose any direction.',
        meditation: 'Visualize yourself at the center of a compass. Four directions — four possibilities. Don\'t rush to choose. Just stay centered, feeling the freedom of choice. Breathe evenly and deeply.',
      },
    ],
    sad: [
      {
        text: 'Even in the darkest night, stars keep shining. You are stronger than you think.',
        meditation: 'Hug yourself. Literally wrap your arms around your shoulders. Feel the warmth. Say: "I accept what I feel. This will pass. I deserve love and care." Breathe slowly.',
      },
      {
        text: 'Sadness is not weakness. It\'s a sign that you feel deeply.',
        meditation: 'Imagine your sadness as rain. It cleanses, nourishes the earth. After rain, the sun always comes. Let the rain pass. Don\'t resist. Just observe.',
      },
      {
        text: 'You are not alone in this world. Right now, someone is thinking of you with warmth.',
        meditation: 'Place both hands on your chest. Inhale for 4 counts. Hold for 7. Exhale for 8. This calms the nervous system. Repeat 4 cycles. You are safe.',
      },
      {
        text: 'Every sunset promises a new dawn. Your tomorrow can be completely different.',
        meditation: 'Close your eyes. Imagine a sunset — orange, pink, purple. The sun departs, taking the weight of the day. Now imagine sunrise. A new day. New strength. New possibilities.',
      },
      {
        text: 'Be gentle with yourself today. You deserve as much care as you give to others.',
        meditation: 'Scan your body from crown to toes. Where do you feel tension? Direct your breath there. Imagine warm light dissolving the tightness. You release. You relax.',
      },
    ],
  },
};

export default affirmations;
