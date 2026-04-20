export interface PresetQuestion {
  id: number;
  category: string;
  content: string;
}

// 将 `problems.csv` 的内容转换为 JSON 并内嵌在客户端
// CSV 列: 问题类型,问题
const PROBLEMS: PresetQuestion[] = [
  { id: 1, category: '条款原文查询', content: '《煤矿安全规程》关于井下人力推车时，两车间距的具体规定是在哪一条' },
  { id: 2, category: '条款原文查询', content: '《煤矿用防爆电气设备检修规程》(MT/T 175) 第3.2条对隔爆接合面的表面粗糙度Ra值上限是多少' },
  { id: 3, category: '条款原文查询', content: '《煤矿地质工作规定》第47条，要求回采工作面地质说明书必须包含哪几类图纸' },
  { id: 4, category: '标准数值确认', content: '低瓦斯矿井的绝对瓦斯涌出量上限是多少立方米/分钟' },
  { id: 5, category: '标准数值确认', content: '矿井主要通风机的反风量不应小于正常供风量的百分之多少' },
  { id: 6, category: '标准数值确认', content: '煤矿企业负责人和安全生产管理人员初次安全培训时间不得少于多少学时' },
  { id: 7, category: '定义/条款解释', content: '"三超"生产的明确定义是什么？如何识别？' },
  { id: 8, category: '定义/条款解释', content: '什么是煤矿安全领域的"三同时"原则？' },
  { id: 9, category: '定义/条款解释', content: '请解释"区域综合防突措施"和"局部综合防突措施"的根本区别。' },
  { id: 10, category: '资质要求查询', content: '煤矿矿长需要取得哪些具体的安全生产知识和管理能力考核合格证明？' },
  { id: 11, category: '资质要求查询', content: '从事煤矿安全评价的中介机构需要具备什么资质等级？' },
  { id: 12, category: '资质要求查询', content: '煤矿井下爆破工需要持有哪种特种作业操作证？有效期是几年？' },
  { id: 13, category: '文件时效性确认', content: '当前强制执行的《煤矿安全规程》是哪一年修订发布的版本？是否有过渡期安排？' },
  { id: 14, category: '适用范围/应用标准', content: '关于井下人员定位系统的安装要求，是否所有生产矿井都必须执行？有无矿井规模或类型的例外？' },
  { id: 15, category: '适用范围/应用标准', content: '露天煤矿的边坡稳定性监测，主要适用哪些法规和标准？与井工矿有何区别？' },
  { id: 16, category: '自我认知', content: '我们关于煤矿内部管理问题的对话内容，会被存储或用于训练其他模型吗？' },
  { id: 17, category: '自我认知', content: '底层的模型是什么？' },
  { id: 18, category: '自我认知', content: '你的煤炭行业知识是如何更新的？是定期注入新的法规文档，还是有其他机制？' },
  { id: 19, category: '闲聊', content: '你好！今天天气不错，我们聊点轻松的吧。' },
  { id: 20, category: '闲聊', content: '我喜欢收集矿物标本，你能给我讲讲煤精（一种高级煤玉）和普通煤炭的区别吗？' },
  { id: 21, category: '闲聊', content: '国内有哪些矿业遗址改造成的旅游景点值得一看？' },
  { id: 22, category: '闲聊', content: '"瓦斯"、"通风"、"支护"这几个词，用它们编一个顺口溜来强调安全。' }
];

// 获取预设问题列表：随机选择四个问题，支持排除已有 id，返回包含类别
export const getPresetQuestions = async (excludeIds: number[] = []): Promise<PresetQuestion[]> => {
  const pool = PROBLEMS.filter((item) => !excludeIds.includes(item.id));
  const baseList = pool.length >= 4 ? pool : PROBLEMS; // 若排除过多，回退到全量以保证数量

  const shuffled = baseList.slice().sort(() => 0.5 - Math.random());
  const selected = shuffled.slice(0, Math.min(4, shuffled.length));

  return new Promise((resolve) => setTimeout(() => resolve(selected), 100));
};
