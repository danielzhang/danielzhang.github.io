const scenes = {
  harness: {
    title: "多个团队如何共用 Agent？",
    link: "ai-native",
    evidence: "联动 Multica 开展人机协同交付。根据端到端交付耗时统计，估算团队研发交付效率提升近 20%。",
    wire: "M300 64 V118 M300 158 V210 H102 V250 M300 210 V250 M300 210 H498 V250",
    nodes: [
      ["通用 Skill", 50, 13, "统一基础，按业务增强", "以通用 Skill 提供基础能力，允许各业务域扩展资源和规则。MUST 级规约统一遵守，满足约定条件的规则可按业务调整。"],
      ["专家 Agent", 50, 43, "角色分工，协同交付", "定义不同专家角色，接入知识、工程规范和交付工具，通过 Multica 协同完成需求评审、开发、测试与部署。"],
      ["商品", 17, 83, "公共能力连接项目知识", "商品团队基于通用 Harness 增强，接入本领域资源、工程规约和架构决策记录。"],
      ["营销与订单", 50, 83, "统一规约与业务扩展", "各业务域遵守 MUST 级约束，并在满足约定条件时调整可扩展规则，兼顾跨团队一致性与业务差异。"],
      ["秒送前台", 83, 83, "从使用反馈持续改进", "覆盖秒送前台等全部本地生活研测团队。按业务域跟踪设计和代码审查门禁，结合知识与规范覆盖情况持续改进。"]
    ]
  },
  agent: {
    title: "什么交给 Agent 判断？",
    link: "store-agent",
    evidence: "参与 AI 开店与商品拓供 Agent 研发与架构设计，支持建店、建品及竞对比价。相比 BD 人工拓供，耗时缩短约 40%。",
    wire: "M138 64 V118 M138 158 V250 H438 V158 M438 118 V64",
    nodes: [
      ["图片输入", 23, 13, "从业务输入开始", "商家或 BD 上传门头照、商品详情页，识别并提取门店和商品的结构化信息。"],
      ["Agent 判断", 23, 43, "让模型理解操作意图", "由 Agent 判断上传者想建店还是建品，将相应信息作为后续工具调用的输入。"],
      ["同品规则", 23, 83, "确定业务对象", "对照已有数据库判断信息一致性与记录是否存在，同品识别使用业务规则。"],
      ["平台 API", 73, 43, "复用已有业务能力", "调用门店与商品平台 API 创建业务记录。建店成功、建品失败时，保留门店，丢弃建品失败的数据。"],
      ["业务结果", 73, 13, "让业务人员作出判断", "支持建店、建品，以及竞对促销、优惠券识别和到手价对比，帮助 BD 理解价差来源。"]
    ]
  },
  platform: {
    title: "平台应该统一到哪里？",
    link: "commerce",
    evidence: "结合商品模型统一、发品服务统一和业务规则对齐，商品发品成功率从 76% 提升至 98% 以上。",
    wire: "M300 64 V118 M300 158 V210 H102 V250 M300 210 V250 M300 210 H498 V250",
    nodes: [
      ["中台基础模型", 50, 13, "把共性能力沉淀下来", "主导商品模型统一，将基础模型沉淀至商品中台，尽可能复用已有中台能力。"],
      ["本地生活扩展", 50, 43, "保留业务演进空间", "扩展模型保留在本地生活领域，明确共性能力与差异化需求的边界。"],
      ["外卖与团购", 17, 83, "适配餐饮场景", "在统一商品模型基础上，支持餐饮套餐等差异化场景所需的扩展。"],
      ["即时零售", 50, 83, "统一服务，支持差异", "通过统一模型和场景服务 API 支撑即时零售，减少应用重复对接商品能力。"],
      ["酒店", 83, 83, "为服务商品保留扩展", "统一模型同时覆盖实物与服务商品，为酒店商品等业务需求保留扩展边界。"]
    ]
  }
};

const selectors = [...document.querySelectorAll("[data-scene]")];
const nodes = [...document.querySelectorAll(".node")];
const graph = document.getElementById("graph");
const wire = document.getElementById("wire");
const activeWire = document.getElementById("active-wire");
const decisionTitle = document.getElementById("decision-title");
const decisionText = document.getElementById("decision-text");
let currentScene = scenes.harness;

function selectNode(index) {
  nodes.forEach((node, i) => node.setAttribute("aria-pressed", String(i === index)));
  decisionTitle.textContent = currentScene.nodes[index][3];
  decisionText.textContent = currentScene.nodes[index][4];
  const paths = currentScene === scenes.agent
    ? ["M138 64 V118", "M138 64 V118 M138 158 V250", "M138 158 V250 H438 V158", "M138 250 H438 V158 M438 118 V64", "M438 118 V64"]
    : ["M300 64 V118", currentScene.wire, "M300 158 V210 H102 V250", "M300 158 V250", "M300 158 V210 H498 V250"];
  activeWire.setAttribute("d", paths[index]);
}

function selectScene(name) {
  currentScene = scenes[name];
  selectors.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.scene === name)));
  document.getElementById("scene-title").textContent = currentScene.title;
  document.getElementById("evidence-text").textContent = currentScene.evidence;
  document.getElementById("project-link").href = "../resume/#" + currentScene.link;
  wire.setAttribute("d", currentScene.wire);
  graph.setAttribute("aria-label", currentScene.title + "，点击节点了解架构决策");
  nodes.forEach((node, index) => {
    const [label, x, y] = currentScene.nodes[index];
    node.textContent = label;
    node.style.setProperty("--x", x + "%");
    node.style.setProperty("--y", y + "%");
  });
  selectNode(0);
}

selectors.forEach(button => button.addEventListener("click", () => selectScene(button.dataset.scene)));
nodes.forEach((node, index) => node.addEventListener("click", () => selectNode(index)));
selectScene("harness");
document.querySelector(".canvas").classList.add("enter");
