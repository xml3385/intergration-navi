// 创建全局变量===========================================================================================
window.gVar = {};

// 创建Babylon引擎========================================================================================
const canvas = document.getElementById("renderCanvas");
gVar.canvas = canvas;
//
const engine = new BABYLON.Engine(canvas, false);
gVar.engine = engine;
//
const hardwareScalingLevel = 0.5;
gVar.hardwareScalingLevel = hardwareScalingLevel;
engine.setHardwareScalingLevel(hardwareScalingLevel);
//
const backgroundColor = new BABYLON.Color3(0.337, 0.722, 1);

const scene = new BABYLON.Scene(engine);
gVar.scene = scene;

scene.clearColor = backgroundColor.clone(); 
//
scene.fogMode = BABYLON.Scene.FOGMODE_LINEAR;
scene.fogStart = 45;
scene.fogEnd = 2000;
scene.fogColor = backgroundColor.clone(); 

// 初始化摄像机===========================================================================================
import { CreateCamera, CameraFocusCenter, CameraFocusWorkArea} from "./Settings/SetCamera.js";

const camera = CreateCamera(canvas, scene);
gVar.camera = camera;

// 视角控制相关方法
// gVar.cameraFocusCenter 将摄像机的视角焦点放置在场景中心
// gVar.cameraFocusWorkArea 将摄像机的视角焦点放置在综采区域
gVar.cameraFocusCenter = CameraFocusCenter;
gVar.cameraFocusWorkArea = CameraFocusWorkArea;

// 初始化场景特效=========================================================================================
// 创建默认渲染管道
const pipeline = new BABYLON.DefaultRenderingPipeline(
    "defaultPipeline",
    true, // 启用HDR
    scene,
    [camera]
);

// 启用Bloom效果
pipeline.bloomEnabled = true;
pipeline.bloomThreshold = 0.8;   // 亮度阈值
pipeline.bloomWeight = 0.25;      // 原始图像与效果图像的混合权重
pipeline.bloomKernel = 32;       // 模糊核大小
pipeline.bloomScale = 0.3;       // 效果缩放

// 启用并配置图像处理
pipeline.imageProcessingEnabled = true;
pipeline.imageProcessing.contrast = 2.3;
pipeline.imageProcessing.exposure = 1.2;
pipeline.imageProcessing.toneMappingEnabled = true;

// 渲染循环
engine.runRenderLoop(function() {
	scene.render();
});

//侦听窗口尺寸变化
window.addEventListener('resize', function() {
	engine.resize();
	AdaptiveStyles();
});

// 适配UI=========================================================================================
import {AdaptiveStyles} from "./Settings/AdaptiveStyles.js";
AdaptiveStyles();


// 初始化鼠标控制=========================================================================================
import { initMouseOperation } from "./InputOperation/MouseOperation.js";
initMouseOperation(scene);


// 设想场景环境=========================================================================================
import { SetEnvironment } from "./Settings/SetEnvironment.js";

const {layerSelected, layerHovered} = SetEnvironment(scene, camera);
gVar.layerSelected = layerSelected;
gVar.layerHovered = layerHovered;
//
gVar.listSel3D = [];
gVar.listSel3DInfoIcon = [];

const containerSel3DIcon = document.getElementById("containerSel3DIcon");
gVar.containerSel3DIcon = containerSel3DIcon;
const containerNodeUI = document.getElementById("containerNodeUI");
gVar.containerNodeUI = containerNodeUI;

// NodeUI=========================================================================================
import NodeUIManager from "./NodeUI/NodeUIManager.js";
const nodeUIManager = new NodeUIManager(containerNodeUI, gVar.listSel3D, scene);
gVar.setDivFollowNode = nodeUIManager.setDivFollowNode.bind(nodeUIManager);
gVar.cancelDivFollowNode = nodeUIManager.cancelDivFollowNode.bind(nodeUIManager);


// 加载和设置内容=========================================================================================
import { LoadAndHandleIconInfo } from "./HandleLoaded/LoadAndHandleIconInfo.js";
import { HandleLoadedTunnel, AddSet3DInfoIcon } from "./HandleLoaded/HandleLoadedTunnel.js";
import { HandleLoadedTongFeng } from "./HandleLoaded/HandleLoadedTongFeng.js";
// import { HandleLoadedZongCai, HandleLoadedJueJin } from "./HandleLoaded/HandleLoadedMiningFace.js";
import { HandleLoadedPiDai } from "./HandleLoaded/HandleLoadedPiDai.js";
import { addSurvCam, removeSurvCam, setSurvCams, clearSurvCam, setSurvCamShowName, setSurvCamPosition, showSurvCamInfo} from "./Settings/SetSurvCamera.js"

import { HandleLoadedCaiKongQu } from "./HandleLoaded/HandleLoadCaiKongQu.js";
import { HandleLoadedKaiCaiZhong } from "./HandleLoaded/HandleLoadedKaiCaiZhong.js";
import { HandleLoadedJiDianDongShi } from "./HandleLoaded/HandleLoadedJiDianDongShi.js";
import { CoalFlowManager } from "./HandleLoaded/CoalFlowManager.js";
import { JinTianBianJiManager } from "./HandleLoaded/JingTianBianJieManager.js";
import { WebSocketConnect } from "./HandleConnect/WebSocketConnect.js";
import { ZongCaiManager } from "./HandleLoaded/ZongCaiManager.js";
import { JueJinManager } from "./HandleLoaded/JueJinManager.js";


// 监控图标操作方法
// gVar.addSurvCam 增加一个监控图标
// gVar.removeSurvCam  移除一个监控图标
// gVar.setSurvCams 重新设置所有的监控图标
// gVar.clearSurvCam 清除所有的监控图标
// gVar.setSurvCamShowName 设置特定监控图标的显示名称
// gVar.setSurvCamPosition 设置特定监控图标的位置
// gVar.showSurvCamInfo 显示当前所有监控图标的信息
gVar.addSurvCam = addSurvCam;
gVar.removeSurvCam = removeSurvCam;
gVar.setSurvCams = setSurvCams;
gVar.clearSurvCam = clearSurvCam;
gVar.setSurvCamShowName = setSurvCamShowName;
gVar.setSurvCamPosition = setSurvCamPosition;
gVar.showSurvCamInfo = showSurvCamInfo;

gVar.addSet3DInfoIcon = AddSet3DInfoIcon;

function clamp01(value) { return BABYLON.Scalar.Clamp(value,0,1); };

function GetRelativeUrl(localUrl){
	const fullPath = window.location.pathname;
	const lastSlashIndex = fullPath.lastIndexOf('/');

	if (lastSlashIndex === -1) {
		throw new Error(`productionInfo is null!`);
	}
	 
	// 截取从开头到最后一个斜杠的部分
	const url = fullPath.substring(0, lastSlashIndex) + "/" + localUrl;
	return url;
};

async function LoadJson(url) {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}, url: ${url}`);
        }
        const json = await response.text();
        return json;
    } catch (error) {
        console.error(`加载或解析文件时出错：URL=${url}, 错误信息=${error.message}`);
        return null; // 或者 throw error;
    }
}

// 井田边界管理者-------------------------------------------------------------------------
const jingTianBianJieManager = new JinTianBianJiManager(
		"Model/", 
		"JingTianBianJie.glb",
		"JingTianBianJie200Xian.glb",
		scene
	);
gVar.showJinTianBianJie = jingTianBianJieManager.setShowBianJie.bind(jingTianBianJieManager);
gVar.showJinTianBianJie200Xian = jingTianBianJieManager.setShowBianJie200.bind(jingTianBianJieManager);

// 煤流管理者-------------------------------------------------------------------------
const coalFlowManager = new CoalFlowManager("Model/", "CoalFlow.glb", scene);
gVar.showCoalFlow = coalFlowManager.showCoalFlow.bind(coalFlowManager);

// 综采管理者-------------------------------------------------------------------------
const zongCaiManager = new ZongCaiManager(
	"Model/ZongCai/", 
	"IconZongCai.glb", 
	"ZongCaiInfo.glb",
	scene
);

// 掘进管理者
const jueJinManager = new JueJinManager(
	"Model/JueJin/", 
	"IconJueJin.glb", 
	"JueJinInfo.glb",
	scene
)

//加载场景
async function LoadAndSet(scene) {
	const urlProductionInfo = GetRelativeUrl("Infos/ProductionInfo.conf");
	const json = await LoadJson(urlProductionInfo);
	const productionInfo = JSON.parse(json);
	if(productionInfo){
		gVar.productionInfo = productionInfo;
	}
	else{
		throw new Error(`productionInfo is null!`);
	}

	if(useSurvCamConfigure){
		const urlSurvCamInfos = GetRelativeUrl("Infos/SurvCamInfos.conf");
		const survCamInfo = await LoadJson(urlSurvCamInfos);
		setSurvCams(survCamInfo);
	}

	// const listProgressZongCai = productionInfo.listProgressZongCai;
	// if(listProgressZongCai){
	// 	if(listProgressZongCai.zongCai3217){
	// 		const zongCai3217 = listProgressZongCai.zongCai3217;
	// 		const process = clamp01(zongCai3217.cumulativeFootage / zongCai3217.lengthDesign);
	// 		zongCai3217.process = process;
	// 	}
	// 	if(listProgressZongCai.zongCai3306){
	// 		const zongCai3306 = listProgressZongCai.zongCai3306;
	// 		const process = clamp01(zongCai3306.cumulativeFootage / zongCai3306.lengthDesign);
	// 		zongCai3306.process = process;
	// 	}
	// };

	// const listProgressJueJin = productionInfo.listProgressJueJin;
	// if(listProgressJueJin){
	// 	if(listProgressJueJin.jueJin3218HuiFengShunCao){
	// 		const jueJin3218 = listProgressJueJin.jueJin3218HuiFengShunCao;
	// 		const process = clamp01(jueJin3218.cumulativeFootage / jueJin3218.lengthDesign);
	// 		jueJin3218.process = process;
	// 	}
	// 	if(listProgressJueJin.jueJin3218YunShuShunCao){
	// 		const jueJin3218 = listProgressJueJin.jueJin3218YunShuShunCao;
	// 		const process = clamp01(jueJin3218.cumulativeFootage / jueJin3218.lengthDesign);
	// 		jueJin3218.process = process;
	// 	}
	// 	if(listProgressJueJin.jueJin3305HuiFengShunCao){
	// 		const jueJin3305 = listProgressJueJin.jueJin3305HuiFengShunCao;
	// 		const process = clamp01(jueJin3305.cumulativeFootage / jueJin3305.lengthDesign);
	// 		jueJin3305.process = process;
	// 	}
	// 	if(listProgressJueJin.jueJin3305WaSiZhiLi){
	// 		const jueJin3305 = listProgressJueJin.jueJin3305WaSiZhiLi;
	// 		const process = clamp01(jueJin3305.cumulativeFootage / jueJin3305.lengthDesign);
	// 		jueJin3305.process = process;
	// 	}
	// }

	await BABYLON.SceneLoader.ImportMeshAsync(null, "Model/", "BackgroundPlane.gltf", scene);
	
	await jingTianBianJieManager.LoadAndHandleJingTianBianJie();
	//
	await coalFlowManager.LoadAndHandleCoalFlow();
	//
	await zongCaiManager.loadAndHandle();
	//
	await jueJinManager.loadAndHandle();
	//
	const resultCaiKongQu = await BABYLON.SceneLoader.ImportMeshAsync(null, "Model/", "CaiKongQu.gltf", scene);
	HandleLoadedCaiKongQu(resultCaiKongQu.meshes);
	//
	const resultTunnel = await BABYLON.SceneLoader.ImportMeshAsync(null, "Model/", "BaseTunnel.glb", scene);
	HandleLoadedTunnel(resultTunnel.transformNodes, resultTunnel.meshes);
	//
	const resultTongFeng  = await BABYLON.SceneLoader.ImportMeshAsync(null, "Model/", "TongFeng.gltf", scene);
	HandleLoadedTongFeng(resultTongFeng.meshes);
	//
	// const resultZongCai = await BABYLON.SceneLoader.ImportMeshAsync(null, "Model/ZongCai/", "ZongCai.gltf", scene);
	// const resultZongCai = await BABYLON.SceneLoader.ImportMeshAsync(null, "Model/IconZongCai/", "IconZongCai.glb", scene);
	// HandleLoadedZongCai(resultZongCai.meshes);
	//
	// const resultJueJin = await BABYLON.SceneLoader.ImportMeshAsync(null, "Model/JueJin/", "JueJin.gltf", scene);
	// const resultJueJin = await BABYLON.SceneLoader.ImportMeshAsync(null, "Model/IconJueJin/", "IconJueJin.glb", scene);
	// HandleLoadedJueJin(resultJueJin.meshes);
	//
	const resultPiDai = await BABYLON.SceneLoader.ImportMeshAsync(null, "Model/PiDaiUnit/", "PiDaiUnit.gltf", scene);
	HandleLoadedPiDai(resultPiDai.meshes);
	//
	await BABYLON.SceneLoader.ImportMeshAsync(null, "Model/", "BuildingLattice.gltf", scene);
	//
	const resultKaiCaiQu = await BABYLON.SceneLoader.ImportMeshAsync(null, "Model/", "CoalLayerKaiCaiZhong.gltf", scene);
	HandleLoadedKaiCaiZhong(resultKaiCaiQu.meshes);
	//
	const resultJiDianDongShi = await BABYLON.SceneLoader.ImportMeshAsync(null, "Model/", "JiDianDongShi.gltf", scene);
	HandleLoadedJiDianDongShi(resultJiDianDongShi.meshes);
	//
	LoadAndHandleIconInfo("Model/", "IconInfo.glb", scene);

	await BABYLON.SceneLoader.ImportMeshAsync(null, "Model/", "CoalLayerOther.glb", scene);
	//
	AdaptiveStyles();
	//
	onLoadingOver();

	const ws = new WebSocketConnect(
		wsAddressWangPo, 
		e_CF_Main, 
		e_CF_3217_s,
		e_CF_3217_e,
        e_CF_3306_s,
        e_CF_3306_e
	);
	ws.connect();
}

LoadAndSet(scene);