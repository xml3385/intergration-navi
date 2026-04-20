import axios from "axios";

export const panelHttp = axios.create({
  timeout: 20000,
  headers: {
    "Content-Type": "application/json;charset=utf-8",
    Authorization: "Bearer a0b923820dcc509a62b0fdae03399e54",
  },
});

// 拦截并 mock 以 /v1.0/smc/wp/ 开头的接口（兼容个别 /v1/smc/wp/ 写法）
const SMC_PREFIXES = ["/v1.0/smc/wp", "/v1/smc/wp"]; // 第二个用于兼容项目中个别接口

function isSmcWp(url?: string) {
  if (!url) return false;
  return SMC_PREFIXES.some((p) => url.startsWith(p));
}

function buildResponse(
  config: any,
  data: any,
  status = 200,
  headers: Record<string, string> = {}
): any {
  return {
    data,
    status,
    statusText: status === 200 ? "OK" : "MOCK",
    headers,
    config,
  } as any;
}

// 根据 URL 返回对应的 mock 数据（仅覆盖项目中已使用到的端点）
function getMockData(url: string) {
  const path = url.split("?")[0];
  const now = new Date();

  switch (path) {
    // 生产指标 - 日/月/计划
    case "/v1.0/smc/wp/production/output_forward_day":
      return { data: [{ d_datetime: now.toISOString(), "日产量": 1234, "日掘进进尺": 56 }] };
    case "/v1.0/smc/wp/production/output_forward_month":
      return { data: [{ "月累计产量": 23456, "月累计掘进进尺": 789 }] };
    case "/v1.0/smc/wp/production/output_forward_plan":
      return { data: [{ "月计划产量": 50000, "月计划掘进进尺": 1200 }] };

    // 洗煤
    case "/v1.0/smc/wp/production/washing":
      return { data: [{ "日洗煤量": 800 }] };
    case "/v1.0/smc/wp/production/washing_month":
      return { data: [{ "月累计洗煤量": 16000 }] };
    case "/v1.0/smc/wp/production/washing_plan":
      return { data: [{ "月计划洗煤量": 30000 }] };

    // 销售
    case "/v1.0/smc/wp/production/selling":
      return { data: [{ "日销量": 700 }] };
    case "/v1.0/smc/wp/production/selling_month":
      return { data: [{ "月累计销量": 14000 }] };
    case "/v1.0/smc/wp/production/selling_plan":
      return { data: [{ "月计划销量": 28000 }] };

    // 抽放打钻
    case "/v1.0/smc/wp/production/drilling_day":
      return { data: [{ "日抽放打钻进尺": 100 }] };
    case "/v1.0/smc/wp/production/drilling_month":
      return { data: [{ "月累计抽放打钻进尺": 2200 }] };
    case "/v1.0/smc/wp/production/drilling_plan":
      return { data: [{ "月计划抽放打钻进尺": 4000 }] };

    // 成本/用电/人均
    case "/v1.0/smc/wp/production/ele_per_ton_last_month":
      return { data: [{ "月吨煤耗电成本": 200 }] };
    case "/v1.0/smc/wp/production/ele_cons_last_month":
      return { data: [{ "月耗电量": 88888 }] };
    case "/v1.0/smc/wp/production/daily_output_per_man":
      return { data: [{ value: 5 }] };

    // 开机率
    case "/v1.0/smc/wp/operation_rate/system_operation_rate":
      return {
        data: [
          { indicator_name: "综采开机率", "round(`value`)": "85%" },
          { indicator_name: "主运开机率", "round(`value`)": "92%" },
        ],
      };

    // 人员
    case "/v1.0/smc/wp/personlocation/last_day_total_down":
      return { data: [{ "sum(`value`)": 350 }] };
    case "/v1.0/smc/wp/production/leader":
      return {
        data: [
          {
            "值班领导": "张三",
            "行政口领导": "李四",
            "生产口领导": "王五",
            "零点班": "赵六",
            "八点班": "孙七",
            "四点班": "周八",
          },
        ],
      };
    case "/v1.0/smc/wp/personlocation/down_per_shift":
      return { data: [{ c: 120 }] };
    case "/v1.0/smc/wp/personlocation/total_person":
      return { data: [{ curinnum: 480 }] };
    case "/v1.0/smc/wp/personlocation/area_person":
      return {
        success: true,
        data: [
          { 区域: "综采一区", 人数: 52, 人数上限: 120 },
          { 区域: "综采二区", 人数: 37, 人数上限: 120 },
          { 区域: "综采三区", 人数: 33, 人数上限: 120 },
          { 区域: "掘进一区", 人数: 28, 人数上限: 100 },
          { 区域: "掘进二区", 人数: 22, 人数上限: 100 },
          { 区域: "掘进三区", 人数: 18, 人数上限: 100 },
          { 区域: "主运系统", 人数: 25, 人数上限: 80 },
          { 区域: "辅运系统", 人数: 19, 人数上限: 80 },
        ],
      };

    // 煤仓/煤棚
    case "/v1.0/smc/wp/bunker/bunker_weight":
      return {
        data: [
          { bunker_name: "1号煤仓", weight: 1200 },
          { bunker_name: "2号煤仓", weight: 980 },
          { bunker_name: "3号煤仓", weight: 760 },
          { bunker_name: "末原煤棚", weight: 1500 },
          { bunker_name: "煤泥棚", weight: 900 },
        ],
      };
    case "/v1.0/smc/wp/bunker/bunker_meter":
      return {
        data: [
          { bunker_name: "1号煤仓", meter: 9.8, total_height: "12" },
          { bunker_name: "2号煤仓", meter: 7.1, total_height: "12" },
          { bunker_name: "3号煤仓", meter: 5.6, total_height: "12" },
          { bunker_name: "末原煤棚", meter: 4.2 },
          { bunker_name: "煤泥棚", meter: 3.5 },
        ],
      };
    // 兼容：项目中有一处无 .0 版本号
    case "/v1/smc/wp/production/low_coal_store":
      return { data: [{ "末原煤棚储量": 1500, "煤泥棚储量": 900 }] };

    // 风险与煤质（给出通用结构，方便页面渲染）
    case "/v1.0/smc/wp/safety/risk_by_type":
      return {
        data: [
          { indicator_name: "人", value: 12, maxvalue: 30 },
          { indicator_name: "环", value: 8, maxvalue: 30 },
          { indicator_name: "机", value: 10, maxvalue: 30 },
          { indicator_name: "管", value: 6, maxvalue: 30 },
        ],
      };
    case "/v1.0/smc/wp/safety/system_risk":
      return {
        data: [
          { indicator_name: "风险总数", value: 36 },
          { indicator_name: "重大风险", value: 2 },
          { indicator_name: "较大风险", value: 6 },
          { indicator_name: "一般风险", value: 18 },
          { indicator_name: "低风险", value: 10 },
        ],
      };
    case "/v1.0/smc/wp/safety/risk_area_level":
      return {
        data: [
          { areaname: "综采一区", level: "低风险", value: 2, stat_time: "2025-11-17" },
          { areaname: "综采一区", level: "一般风险", value: 3, stat_time: "2025-11-17" },
          { areaname: "综采一区", level: "较大风险", value: 1, stat_time: "2025-11-17" },
          { areaname: "综采一区", level: "重大风险", value: 0, stat_time: "2025-11-17" },

          { areaname: "综采二区", level: "低风险", value: 1, stat_time: "2025-11-17" },
          { areaname: "综采二区", level: "一般风险", value: 2, stat_time: "2025-11-17" },
          { areaname: "综采二区", level: "较大风险", value: 1, stat_time: "2025-11-17" },
          { areaname: "综采二区", level: "重大风险", value: 0, stat_time: "2025-11-17" },

          { areaname: "掘进一区", level: "低风险", value: 2, stat_time: "2025-11-17" },
          { areaname: "掘进一区", level: "一般风险", value: 1, stat_time: "2025-11-17" },
          { areaname: "掘进一区", level: "较大风险", value: 0, stat_time: "2025-11-17" },
          { areaname: "掘进一区", level: "重大风险", value: 0, stat_time: "2025-11-17" },
        ],
      };
    case "/v1.0/smc/wp/safety/risk_info":
      return { data: [{ title: "隐患整改", level: "一般", status: "处理中" }] };
    case "/v1.0/smc/wp/coal_mass/coal_mass_analysis":
      return {
        data: [
          { coal: "混煤A", mt: 5.32, aad: 9.8, vad: 32.4, std: 0.75, qnet: 5520 },
          { coal: "混煤B", mt: 5.85, aad: 10.1, vad: 31.8, std: 0.70, qnet: 5480 },
          { coal: "块煤A", mt: 4.85, aad: 8.6, vad: 30.2, std: 0.62, qnet: 5800 },
          { coal: "块煤B", mt: 4.60, aad: 8.2, vad: 29.8, std: 0.58, qnet: 5850 },
          { coal: "末煤A", mt: 6.10, aad: 11.3, vad: 28.9, std: 0.80, qnet: 5200 },
          { coal: "末煤B", mt: 6.45, aad: 12.1, vad: 27.6, std: 0.85, qnet: 5100 },
          { coal: "精煤A", mt: 3.90, aad: 7.2, vad: 34.1, std: 0.50, qnet: 6000 },
          { coal: "精煤B", mt: 4.10, aad: 7.5, vad: 33.6, std: 0.52, qnet: 5950 },
        ],
      };

    default:
      // 未枚举到的 /v1.0/smc/wp/* 统一返回空结构，避免页面报错
      return { data: [] };
  }
}

panelHttp.interceptors.request.use((config) => {
  const url = config.url || "";
  if (isSmcWp(url)) {
    // 使用自定义 adapter 直接返回 mock 数据
    config.adapter = async (cfg) => {
      const body = getMockData(url);
      return buildResponse(cfg, body, 200, { "x-mock": "smc/wp" });
    };
  }
  return config;
});