import { StoryTemplate } from './types';

export const STORY_TEMPLATES: StoryTemplate[] = [
  {
    id: 'romeo-juliet',
    title: '罗密欧与朱丽叶',
    description: '莎士比亚笔下的永恒经典，演绎一场跨越家族仇恨的唯美爱情。',
    coverEmoji: '🌹',
    themeColor: 'from-red-500 to-rose-600',
    roleA: '罗密欧',
    roleB: '朱丽叶',
    panels: [
      {
        id: 1,
        description: '舞会邂逅',
        promptSuffix: 'A lavish Renaissance masquerade ball. Character A (young man, Romeo) is gently holding the hand of Character B (young woman, Juliet). They are gazing lovingly into each other\'s eyes. Warm candlelight, romantic atmosphere. Classical western oil painting style.',
      },
      {
        id: 2,
        description: '阳台倾诉',
        promptSuffix: 'Night time scene. Character B (Juliet) is leaning on a stone balcony railing looking down. Character A (Romeo) is climbing the vines to reach her. Moonlight illuminating their faces. Dreamy and romantic. Classical illustration style.',
      },
      {
        id: 3,
        description: '秘密婚礼',
        promptSuffix: 'Inside an old stone chapel. Character A and Character B are kneeling side by side holding hands, exchanging vows. A friar is in the background. Shafts of light coming through stained glass. Sacred and emotional. Western comic style.',
      },
      {
        id: 4,
        description: '永恒的爱',
        promptSuffix: 'A dramatic and beautiful ending scene. Character A and Character B are embracing closely, surrounded by red roses. The background is a mix of light and shadow representing their eternal bond. Artistic masterpiece style.',
      },
    ],
  },
  {
    id: 'snow-white',
    title: '白雪公主',
    description: '走进格林童话的魔法世界，体验经典的王子与公主的奇幻故事。',
    coverEmoji: '🍎',
    themeColor: 'from-blue-400 to-yellow-400',
    roleA: '王子',
    roleB: '白雪公主',
    panels: [
      {
        id: 1,
        description: '森林奇遇',
        promptSuffix: 'A magical forest clearing with cute woodland animals (deer, rabbits). Character B (dressed as Snow White with red bow) is singing happily. Sunlight filtering through trees. Vibrant colors. Classic fairy tale storybook illustration style.',
      },
      {
        id: 2,
        description: '毒苹果',
        promptSuffix: 'Character B (Snow White) is looking with curiosity at a shiny bright red apple held by a mysterious hooded old woman (hand only visible). Suspenseful atmosphere. Detailed fairy tale art.',
      },
      {
        id: 3,
        description: '沉睡魔咒',
        promptSuffix: 'Character B (Snow White) is sleeping peacefully inside a glass coffin surrounded by flowers. Seven small dwarfs are looking sad in the background. Magical glowing atmosphere. Fairy tale illustration.',
      },
      {
        id: 4,
        description: '真爱之吻',
        promptSuffix: 'Character A (dressed as a Prince with cape) is leaning down to gently kiss Character B (Snow White) to wake her up. Magical sparkles in the air. Happily ever after. Disney-like animation style.',
      },
    ],
  },
  {
    id: 'butterfly-lovers',
    title: '梁山伯与祝英台',
    description: '东方的罗密欧与朱丽叶，化蝶双飞的凄美千古绝唱。',
    coverEmoji: '🦋',
    themeColor: 'from-cyan-500 to-blue-500',
    roleA: '梁山伯',
    roleB: '祝英台',
    panels: [
      {
        id: 1,
        description: '草桥结拜',
        promptSuffix: 'Ancient China setting. Character A (Liang Shanbo) and Character B (Zhu Yingtai dressed as a male scholar) are bowing to each other on a stone bridge. Willow trees and a lake in the background. Traditional Chinese ink wash painting style.',
      },
      {
        id: 2,
        description: '同窗共读',
        promptSuffix: 'Inside a classical Chinese study with wooden lattice windows. Character A and Character B are sitting at a desk reading a scroll together. Peaceful scholar atmosphere. Chinese Manhua style.',
      },
      {
        id: 3,
        description: '十八相送',
        promptSuffix: 'A winding path in the mountains. Character A and Character B are walking side by side, looking at each other with reluctance to part. Autumn leaves falling. Melancholic and poetic. Ancient Chinese art style.',
      },
      {
        id: 4,
        description: '化蝶双飞',
        promptSuffix: 'Fantasy scene. Character A and Character B are represented as spirits transforming into two beautiful large colorful butterflies flying together towards a rainbow. Romantic and mythical. Chinese illustration style.',
      },
    ],
  },
  {
    id: 'sherlock-holmes',
    title: '福尔摩斯与华生',
    description: '雾都伦敦的悬疑案件，这一对最佳搭档能否解开谜题？',
    coverEmoji: '🔍',
    themeColor: 'from-gray-700 to-slate-800',
    roleA: '福尔摩斯',
    roleB: '华生医生',
    panels: [
      {
        id: 1,
        description: '贝克街推演',
        promptSuffix: 'Interior of 221B Baker Street, cluttered with books and chemistry equipment. Character A (Holmes, wearing deerstalker hat, smoking pipe) is pacing deeply in thought. Character B (Watson, in suit) is sitting in an armchair reading a newspaper. Victorian vintage graphic novel style.',
      },
      {
        id: 2,
        description: '迷雾追踪',
        promptSuffix: 'A cobblestone street in London at night, thick fog. Character A is holding a lantern and a magnifying glass examining footprints. Character B is standing guard looking nervous. Mystery atmosphere. Noir comic style.',
      },
      {
        id: 3,
        description: '发现线索',
        promptSuffix: 'Close up dramatic shot. Character A is holding up a torn piece of evidence with a sharp look in his eyes. Character B looks shocked over his shoulder. High contrast lighting. Detective comic style.',
      },
      {
        id: 4,
        description: '真相大白',
        promptSuffix: 'Character A is pointing a finger confidently at a shadowed villain (back turned). Character B is ready to make the arrest with handcuffs. "Case Closed" feeling. Classic mystery comic book style.',
      },
    ],
  },
];