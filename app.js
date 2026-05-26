const header = document.querySelector("[data-elevate]");
const navToggle = document.querySelector(".nav-toggle");
const cursorLight = document.querySelector(".cursor-light");

const roleData = {
  bp: {
    eyebrow: "Finance BP",
    title: "站在业务现场理解利润形成过程",
    body: "把预算、预测、业务模型、内部交易和费用治理变成经营可控系统，帮助业务从“看结果”走向“调动作”。",
    bullets: ["预算管理与经营预测", "业财融合与跨部门协同", "新业务实体孵化及业绩闭环"],
  },
  analyst: {
    eyebrow: "Business Analyst",
    title: "把数据波动翻译成经营判断",
    body: "围绕收入、毛利、费用、业务达成和资源投入拆解关键驱动因素，让管理层看到问题、优先级和下一步动作。",
    bullets: ["月度/季度经营分析", "毛利与费用拆解", "管理层经营洞察输出"],
  },
  builder: {
    eyebrow: "Digital Builder",
    title: "把报表升级为组织数据基础设施",
    body: "梳理指标口径、数据链路和展示逻辑，联动财务、数据和业务团队，降低人工依赖并提升经营响应速度。",
    bullets: ["FineBI / FineReport", "SAP FICO / BW", "Power BI / Power Query"],
  },
  creator: {
    eyebrow: "Content Influence",
    title: "让专业能力形成可被看见的影响力",
    body: "用结构化表达把财务分析、AI工具和职业方法论沉淀为内容资产，构建AI时代财务人的长期势能。",
    bullets: ["个人品牌叙事", "AI财务方法论", "经营分析知识沉淀"],
  },
};

const caseData = {
  report: {
    eyebrow: "2024.09 - 2025.02",
    title: "管理报表体系自动化与数字化升级项目",
    body: "主导财报自动化项目，打通业务系统与财务系统，整合多源数据并通过 ETL 工具清洗，使用 FineReport 实现 PC 端与移动端可视化展示。",
    impacts: [
      ["3人日", "原月度编制"],
      ["0.5人日", "升级后编制"],
      ["100%", "数据准确性"],
      ["70%", "响应速度提升"],
    ],
  },
  mobile: {
    eyebrow: "2026.03 - 2026.04",
    title: "MOA移动端经营报表优化项目",
    body: "优化移动端指标展示逻辑与页面布局40项，协助 FineBI 报表开发及可视化呈现，推动核心经营指标移动化展示。",
    impacts: [
      ["40项", "展示逻辑优化"],
      ["移动端", "经营指标触达"],
      ["FineBI", "可视化协同"],
      ["更快", "管理层响应"],
    ],
  },
  margin: {
    eyebrow: "2025.12 - 2026.04",
    title: "扣费毛利报表重构项目",
    body: "针对数据口径不统一、人工校验成本高、分析维度不足等问题，重梳毛利、期间费用及扣费毛利指标逻辑。",
    impacts: [
      ["统一", "指标口径"],
      ["多维", "毛利拆解"],
      ["可追溯", "数据链路"],
      ["缩短", "月度输出周期"],
    ],
  },
  cost: {
    eyebrow: "2024.05 - 2024.10",
    title: "数字营销外包成本透明化治理项目",
    body: "清洗并结构化历史外包数据，推动供应商标准化管理，建立成本对账及风险控制机制。",
    impacts: [
      ["100%", "成本透明化"],
      ["3家", "核心供应商议价"],
      ["200万", "预计年化节约"],
      ["闭环", "风险控制"],
    ],
  },
  entity: {
    eyebrow: "2025.01 - 2025.04",
    title: "新业务实体孵化及业绩闭环构建项目",
    body: "主导财务可行性分析与模型搭建，评估不同架构方案下税务、资金及合规影响，设计内部交易、定价及结算流程。",
    impacts: [
      ["3个月", "体系建设完成"],
      ["模型", "财务可行性分析"],
      ["定价", "内部交易流程"],
      ["平稳", "核心业务迁移"],
    ],
  },
};

function updateHeader() {
  header.classList.toggle("is-solid", window.scrollY > 40);
}

function renderRole(key) {
  const data = roleData[key];
  const target = document.querySelector("#role-content");
  target.style.opacity = "0";
  target.style.transform = "translateY(12px)";
  window.setTimeout(() => {
    target.innerHTML = `
      <p class="eyebrow">${data.eyebrow}</p>
      <h3>${data.title}</h3>
      <p>${data.body}</p>
      <ul>${data.bullets.map((item) => `<li>${item}</li>`).join("")}</ul>
    `;
    target.style.opacity = "1";
    target.style.transform = "translateY(0)";
  }, 180);
}

function renderCase(key) {
  const data = caseData[key];
  const target = document.querySelector("#case-detail");
  target.style.opacity = "0";
  target.style.transform = "translateY(12px)";
  window.setTimeout(() => {
    target.innerHTML = `
      <p class="eyebrow">${data.eyebrow}</p>
      <h3>${data.title}</h3>
      <p>${data.body}</p>
      <div class="impact-board">
        ${data.impacts.map(([value, label]) => `<div><span>${value}</span><small>${label}</small></div>`).join("")}
      </div>
    `;
    target.style.opacity = "1";
    target.style.transform = "translateY(0)";
  }, 180);
}

window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

navToggle.addEventListener("click", () => {
  const open = document.body.classList.toggle("nav-open");
  navToggle.setAttribute("aria-expanded", String(open));
});

document.querySelectorAll(".main-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    document.body.classList.remove("nav-open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

document.querySelectorAll(".role-tab").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".role-tab").forEach((item) => {
      item.classList.remove("is-active");
      item.setAttribute("aria-selected", "false");
    });
    button.classList.add("is-active");
    button.setAttribute("aria-selected", "true");
    renderRole(button.dataset.role);
  });
});

document.querySelectorAll(".case-tab").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".case-tab").forEach((item) => item.classList.remove("is-active"));
    button.classList.add("is-active");
    renderCase(button.dataset.case);
  });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

document.querySelectorAll(".reveal").forEach((item) => revealObserver.observe(item));

window.addEventListener(
  "pointermove",
  (event) => {
    cursorLight.style.left = `${event.clientX}px`;
    cursorLight.style.top = `${event.clientY}px`;
  },
  { passive: true }
);
