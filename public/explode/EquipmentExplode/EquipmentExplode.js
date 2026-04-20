//创建Babylon引擎
var canvas = document.getElementById("renderCanvas");
var engine = new BABYLON.Engine(canvas, false);
var hardwareScalingLevel = 0.5;
engine.setHardwareScalingLevel(hardwareScalingLevel);
//给引擎创建一个场景
var scene = new BABYLON.Scene(engine);
//给场景添加一个摄像机
import { ExplodeCamera ,CamExplodeParam} from "../CommonFunctions/ExplodeCamera.js";
var camParamInit = new CamExplodeParam(camAlphaInit, camBetaInit, camRadiusInit, camTargetInit);
var camParamExplode = new CamExplodeParam(camAlphaExplode, camBetaExplode, camRadiusExplode, camTargetExplode);
var camManager = new ExplodeCamera(scene, camParamInit, camParamExplode);

var camera = camManager.camera;

engine.runRenderLoop(function() {
	scene.render();
});

function AdaptiveStyles(){
	const styleSheets = document.styleSheets;
	const iconSize = Math.round(canvas.height * 0.026) * hardwareScalingLevel;
	const contentSize = Math.round(canvas.height * 0.016) * hardwareScalingLevel;
	for (let i = 0; i < styleSheets.length; i++) {
		const styleSheet = styleSheets[i];

		const rules = styleSheet.cssRules;

		for (let j = 0; j < rules.length; j++) {
			const rule = rules[j];

			if (rule.selectorText === '.Sel3DIcon img') {
				rule.style.width = `${iconSize}px`;
            	rule.style.height = `${iconSize}px`;
			}else if (rule.selectorText === '.Sel3DIcon span') {
				rule.style.fontSize = `${contentSize}px`;
			}
		}
	}
}

AdaptiveStyles();

window.addEventListener('resize', function() {
	engine.resize();
	AdaptiveStyles();
});

//场景设置
var clearColor = new BABYLON.Color3(0.1, 0.1, 0.1);
scene.clearColor = clearColor; // 设置为深灰色
scene.imageProcessingConfiguration.contrast = 3;
scene.imageProcessingConfiguration.exposure = 0.8;
scene.environmentTexture = new BABYLON.CubeTexture("/public/explode/Refbox/Refbox", scene);

//添加灯光
var sphereLight = new BABYLON.HemisphericLight("sphereLight", new BABYLON.Vector3(0, 1, 0), scene);
sphereLight.intensity = 0.2;
scene.lights.push(sphereLight);
var directionalLight = new BABYLON.DirectionalLight("DirectionalLight", new BABYLON.Vector3(1, -1, 1), scene);
directionalLight.intensity = 0.5;
scene.lights.push(directionalLight);

// 创建物体选择高亮层
const layerSelected = new BABYLON.HighlightLayer("selected", scene,{
	mainTextureRatio: 1, 
	blurTextureSizeRatio: 0.75,
	isStroke: true 
});
layerSelected.innerGlow = false;

// 创建鼠标经过高亮层
const layerHovered = new BABYLON.HighlightLayer("hovered", scene,{
	mainTextureRatio: 1, 
	blurTextureSizeRatio: 1.5,
	isStroke: true 
});
layerHovered.innerGlow = false;

//添加后处理效果
var pipeline = new BABYLON.DefaultRenderingPipeline("defaultPipeline", true, scene, [camera]);
pipeline.bloomEnabled = true;
pipeline.bloomThreshold = 1.2;
pipeline.bloomScale = 0.5;
pipeline.bloomKernel = 15;
pipeline.bloomWeight = 0.2;

//创建地面网格
var gSize = camRadiusExplode * 15;
const ground = BABYLON.MeshBuilder.CreateGround("ground", { width: gSize, height: gSize }, scene);
ground.position.y = -camRadiusInit * 0.5;
var textureGround = new BABYLON.Texture("Img/Border.png");
textureGround.uScale = 100;
textureGround.vScale = 100;
var materialGround = new BABYLON.StandardMaterial("ground",scene);
materialGround.diffuseColor = new BABYLON.Color3(0.5, 0.5, 0.5);
materialGround.opacityTexture = textureGround;
ground.material = materialGround;

import { Selectable3D } from "../CustomBehavior/Selectable3D.js";
import { ExplodeLerp } from "../CustomBehavior/ExplodeLerp.js";
import { Sel3DIcon } from "../CustomBehavior/Sel3DIcon.js";

var containerSel3DIcon = document.getElementById("containerSel3DIcon");
var listExplodeLerp = [];
var listSelectable = [];

equipmentNames.forEach(function(equipmentName) {
	BABYLON.SceneLoader.Append(
		equipmentPath,
		equipmentName,
		scene,
		OnLoadedModels
	);
});


function OnLoadedModels(scene) {
	var nodes = scene.transformNodes;
	var meshes = scene.meshes;
	
	var lerpEndNodes = [];
	var explodeNodes = [];
	nodes.forEach((node) => {
		if(node.name.includes("LerpEnd"))lerpEndNodes.push(node);
		if(node.name.includes("Explode"))explodeNodes.push(node);
	});
	
	meshes.forEach((mesh) => {
		if(mesh.name.includes("LerpEnd"))lerpEndNodes.push(mesh);
		if(mesh.name.includes("Explode"))explodeNodes.push(mesh);
	});

	var id = 0;

	explodeNodes.forEach((mesh) => {
		setMaterial(mesh);
		var meshName = mesh.name;
		var strs = meshName.split("_");
		if(strs.length >= 2){
			const equipName = strs[0].trim();
			for(var i = 0; i < lerpEndNodes.length; i++){
				var node = lerpEndNodes[i];
				if(node.name.includes(equipName)){
					var strID = id.toString().padStart(3, '0');
					var worldPosExplode = node.getAbsolutePosition().clone();
					operateMesh(mesh, strID, equipName, worldPosExplode);
					id++;
					break;
				}
			}
		}
	});

	//打印设备信息
	var equipShowSetting = {};
	equipShowSetting.showWidth = 128;
	equipShowSetting.list = [];
	listSelectable.forEach((sel3D) => {
		equipShowSetting.list.push({id:sel3D.id,name:sel3D.showName,iconUrl:"Img/ZMKG.png"});
	});
	console.log(JSON.stringify(equipShowSetting));
}

function setMaterial(mesh) {
	if(!mesh)return;
	if(mesh.material == null)return;
	if(mesh.material.name != "Metal")return;

	var material = new BABYLON.PBRMaterial("Metal", scene);
	material.albedoColor = new BABYLON.Color3(0.8, 0.8, 0.8);
	material.metallic = 0.6;
	material.roughness = 0.1;
	material.environmentIntensity = 1;
	mesh.material = material;
}

function operateMesh(mesh,id,name,posExplode) {

	const selectable3D = new Selectable3D(id, name, layerSelected, layerHovered);
	mesh.addBehavior(selectable3D);
	listSelectable.push(selectable3D);

	var posOrigin  = mesh.getAbsolutePosition().clone();
	const explodeLerp = new ExplodeLerp(posOrigin, posExplode);
	mesh.addBehavior(explodeLerp);
	listExplodeLerp.push(explodeLerp);

	var showName = selectable3D.showName;
	var isExplode = explodeLerp.isExplode;
	var onExplodeObservable = explodeLerp.onExplodeObservable;
	const sel3DIcon = new Sel3DIcon(containerSel3DIcon,showName,isExplode,onExplodeObservable,hardwareScalingLevel);
	mesh.addBehavior(sel3DIcon);
	sel3DIcon.onClick.add(onClickMesh);
	sel3DIcon.onMouseEnter.add(OnMouseEnterMesh);
	sel3DIcon.onMouseLeave.add(()=>{OnMouseEnterMesh(null);});
}

// 用于跟踪双击的时间间隔
let lastClickTime = 0;
const doubleClickThreshold = 300; // 双击时间间隔阈值（毫秒）
let isDoubleDown = false;

var curHovered = null;
var curSelected = null;

var clickEnable = false;
var posMouseDown = new BABYLON.Vector2(0, 0);

scene.onPointerDown = function (evt) {
	if (evt.button == 0) {
		clickEnable = true;
		posMouseDown.x = evt.x;
		posMouseDown.y = evt.y;

		const currentTime = new Date().getTime();

        // 检查是否为双击
        if (currentTime - lastClickTime < doubleClickThreshold) {
			isDoubleDown = true;
			//
			var doubleClickResult = scene.pick(evt.x, evt.y);
			if (doubleClickResult.hit) {
				var mesh = doubleClickResult.pickedMesh;
				onDoubleClickMesh(mesh);
			}
			else {
				onDoubleClickMesh(null);
			}
        }

        lastClickTime = currentTime;
	}
}

scene.onPointerMove = function (evt) {
	var subX = evt.x - posMouseDown.x;
	var subY = evt.y - posMouseDown.y;
	if (subX * subX + subY * subY > 10) {
		clickEnable = false;
	}

	var pickResult = scene.pick(evt.x, evt.y);
	if (pickResult.hit) {
		var mesh = pickResult.pickedMesh;
		OnMouseEnterMesh(mesh);
	}
	else {
		OnMouseEnterMesh(null);
	}
}

function OnMouseEnterMesh(mesh){
	if (mesh) {
		var hovered = GetBehaviorInParent(mesh, Selectable3D);
		if(curHovered == hovered)return;
		if(curHovered){
			curHovered.setHovered(false);
		}
		curHovered = hovered;
		if(curHovered){
			curHovered.setHovered(true);
			OnHovered(curHovered.id);
		}
	}
	else {
		if(curHovered){
			curHovered.setHovered(false);
			curHovered = null;
		}
	}
}

scene.onPointerUp = function (evt) {
	if(!isDoubleDown){
		if(clickEnable)
		{
			var clickResult = scene.pick(evt.x, evt.y);
			if (clickResult.hit) {
				var mesh = clickResult.pickedMesh;
				onClickMesh(mesh);
			}
			else {
				onClickMesh(null);
			}
		}
	}
	else{
		isDoubleDown = false;
	}
};

function onClickMesh(mesh){
	if (mesh) {
		var selected = GetBehaviorInParent(mesh, Selectable3D);
		if(curSelected){
			curSelected.setSelected(false);
		}
		curSelected = selected;
		if(curSelected){
			curSelected.setSelected(true);
			OnSelected(curHovered.id);
		}
	}
	else {
		if(curSelected){
			curSelected.setSelected(false);
			curSelected = null;
		}
	}
}

function onDoubleClickMesh(mesh){
	if(mesh){
		var dClicked = GetBehaviorInParent(mesh, Selectable3D);
		if(dClicked){
			OnDoubleClicked(dClicked.id);
		}
	}
}

function GetBehaviorInParent(mesh,behaviorType){
	if(!mesh)return null;
	if(mesh.behaviors){
		const behavior = mesh.behaviors.find(b =>b instanceof behaviorType);
		if(behavior)return behavior;
	}

	if(!mesh.parent)return null;
	return GetBehaviorInParent(mesh.parent,behaviorType);
}


//外部操作接口
function Explode(isExplode) {
	listExplodeLerp.forEach(explodeLerp => {
		explodeLerp.Explode(isExplode);
	});

	camManager.expode(isExplode);
}
window.Explode = Explode;

document.addEventListener('keydown', function(event) {
	// 检查是否按下了 Ctrl 键和 S 键
	if (event.ctrlKey){
		if(event.key === 'e') {
			// 阻止默认的保存操作（例如浏览器保存页面）
			event.preventDefault();
			// 执行自定义的保存方法
			window.Explode(true);
		}
		if(event.key === 'd') {
			// 阻止默认的保存操作（例如浏览器保存页面）
			event.preventDefault();
			// 执行自定义的保存方法
			window.Explode(false);
		}
	}
});