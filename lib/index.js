import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "阳台菜品种";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "veggie_pick",
    description: "阳台菜品种：按参数返回阳台种菜方案。",
    parameters: {"condition":{"type":"string","description":"阳台条件（朝南全日照/朝东半日照/朝西半日照/朝北弱光/封闭阳台），默认朝南全日照"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const condition = a.condition || "朝南全日照";
  const rows = {
    "朝南全日照": { veggies: ["番茄", "辣椒", "黄瓜", "茄子", "香草"], sun: "6小时+", tip: "全日照是阳台种菜理想条件，果菜都能种" },
    "朝东半日照": { veggies: ["生菜", "菠菜", "香菜", "小葱", "芹菜"], sun: "3-4小时（上午）", tip: "半日照适合叶菜，果菜难坐果" },
    "朝西半日照": { veggies: ["薄荷", "韭菜", "辣椒（耐晒）"], sun: "3-4小时（下午，强光）", tip: "下午强光注意遮阳，选耐热菜" },
    "朝北弱光": { veggies: ["蘑菇", "豆芽", "芽苗菜", "耐阴香草（薄荷）"], sun: "<2小时散射光", tip: "弱光只能种菌菇和芽苗菜" },
    "封闭阳台": { veggies: ["叶菜全年", "小番茄", "辣椒"], sun: "视朝向", tip: "封闭阳台注意通风防病虫害" },
  };
  const r = rows[condition] || rows["朝南全日照"];
  return { output: { condition, veggies: r.veggies, sun: r.sun, tip: r.tip, note: "阳台种菜原则：日照决定品种，新手从叶菜（生菜/小葱）入门最有成就感。" } };
})(args),
  }));
}

export { apply, inject, name };
