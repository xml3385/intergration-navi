import { LookAtCam } from "../Behavior/LookAtCam.js";
// import { Selectable3D } from "../Behavior/Selectable3D.js";
import { Sel3DIcon } from "../Behavior/Sel3DIcon.js";
// import { LineRenderer } from "../Behavior/LineRenderer.js";
// import { SideOrientation } from "../Behavior/LineRenderer.js";
// import { ColorFlash } from "../Behavior/ColorFlash.js";
import { setMeshSelectable } from "../InputOperation/MouseOperation.js";

export function HandleLoadedTunnel(nodes, meshes){

	// HandleLoadeIconInfoAndFlowNodes(nodes);

	// let tran_3217ZongCai = null;
	// let posStart_ZongCai_3217 = null;
	// let posEnd_ZongCai_3217 = null;
	// //
	// let tran_3306ZongCai = null;
	// let posStart_ZongCai_3306 = null;
	// let posEnd_ZongCai_3306 = null;
	// //
	// let mesh_3217_GanShi = null;
	// let mesh_3217_CoalLayer = null;
	// let mesh_3306_GanShi = null;
	// let mesh_3306_CoalLayer = null;
	//-----------------------------------------------
	// let tran_3218HuiFengShunCao = null;
	// let posStart_3218HuiFengShunCao = null;
	// let posEnd_3218HuiFengShunCao = null;
	// //
	// let tran_3218YunShuShunCao = null;
	// let posStart_3218YunShuShunCao = null;
	// let posEnd_3218YunShuShunCao = null;
	//
	// let tran_3305HuiFengShunCao = null;
	// let posStart_3305HuiFengShunCao = null;
	// let posEnd_3305HuiFengShunCao = null;
	// //
	// let tran_3305WaSiZhiLi = null;
	// let posStart_3305WaSiZhiLi = null;
	// let posEnd_3305WaSiZhiLi = null;
	//
	// let mesh_3218HuiFengShunCao = null;
	// let mesh_3218YunShuShunCao = null;
	// let mesh_3305HuiFengShunCao = null;
	// let mesh_3305WaSiZhiLi = null;

	nodes.forEach(
		function(node){
			// if(node.name.includes("Tran_3217ZongCai")){ tran_3217ZongCai = node; return; }
			// if(node.name.includes("PosStart_ZongCai_3217")){ posStart_ZongCai_3217 = node; return; }
			// if(node.name.includes("PosEnd_ZongCai_3217")){ posEnd_ZongCai_3217 = node; return; }
			// //
			// if(node.name.includes("Tran_3306ZongCai")){ tran_3306ZongCai = node; return; }
			// if(node.name.includes("PosStart_ZongCai_3306")){ posStart_ZongCai_3306 = node; return; }
			// if(node.name.includes("PosEnd_ZongCai_3306")){ posEnd_ZongCai_3306 = node; return; }
			//
			// if(node.name.includes("Tran_JueJin3218HuiFengShunCao")){ tran_3218HuiFengShunCao = node; return; }
			// if(node.name.includes("PosStart_JueJin_3218HuiFengShunCao")){ posStart_3218HuiFengShunCao = node; return; }
			// if(node.name.includes("PosEnd_JueJin_3218HuiFengShunCao")){ posEnd_3218HuiFengShunCao = node; return; }
			// //
			// if(node.name.includes("Tran_JueJin3218YunShuShunCao")){ tran_3218YunShuShunCao = node; return; }
			// if(node.name.includes("PosStart_JueJin_3218YunShuShunCao")){ posStart_3218YunShuShunCao = node; return; }
			// if(node.name.includes("PosEnd_JueJin_3218YunShuShunCao")){ posEnd_3218YunShuShunCao = node; return; }
			//
			// if(node.name.includes("Tran_JueJin3305HuiFengShunCao")){ tran_3305HuiFengShunCao = node; return; }
			// if(node.name.includes("PosStart_JueJin_3305HuiFengShunCao")){ posStart_3305HuiFengShunCao = node; return; }
			// if(node.name.includes("PosEnd_JueJin_3305HuiFengShunCao")){ posEnd_3305HuiFengShunCao = node; return; }
			// //
			// if(node.name.includes("Tran_JueJin3305WaSiZhiLi")){ tran_3305WaSiZhiLi = node; return; }
			// if(node.name.includes("PosStart_JueJin_3305WaSiZhiLi")){ posStart_3305WaSiZhiLi = node; return; }
			// if(node.name.includes("PosEnd_JueJin_3305WaSiZhiLi")){ posEnd_3305WaSiZhiLi = node; return; }
		}
	);

	//
	const matLightGlow = new BABYLON.StandardMaterial("LightGlow", gVar.scene);
	matLightGlow.diffuseColor = new BABYLON.Color3(1, 1, 1);
	matLightGlow.emissiveColor = new BABYLON.Color3(1.2, 0.9, 0.8);
	const texLightGlowOpacity = new BABYLON.Texture("Texture/GlowHalf.png", gVar.scene);
	matLightGlow.opacityTexture = texLightGlowOpacity;
	matLightGlow.disableLighting = true;

    meshes.forEach(function(mesh){
		const material = mesh.material;
		if(material && material.name){
			if(material.name == "Building"){
				const materialType = material.getClassName();
				console.log("材质类型:", materialType);

				material.albedoColor = new BABYLON.Color3(0.3, 0.4, 0.5);
				material.metallic = 0;
				material.roughness = 1;
				material.alphaMode = BABYLON.Material.ALPHAMODE_COMBINE;
				material.alpha = 0.25;
				material.backFaceCulling = false;
				material.emissiveColor = new BABYLON.Color3(0.05, 0.1, 0.2);
				material.transparencyMode = BABYLON.Material.MATERIAL_ALPHABLEND;
				material.fogEnabled = false;
			}
			else if(material.name == "Material #112"){
				material.alpha = 0.3;
				material.transparencyMode = BABYLON.Material.MATERIAL_ALPHABLEND;
			}
		}


		// if(mesh.name.includes("3217_GanShi")){ mesh_3217_GanShi = mesh; return; }
		// if(mesh.name.includes("3217_CoalLayer")){ mesh_3217_CoalLayer = mesh; return; }
		// if(mesh.name.includes("3306_GanShi")){ mesh_3306_GanShi = mesh; return; }
		// if(mesh.name.includes("3306_CoalLayer")){ mesh_3306_CoalLayer = mesh; return; }
		//
		// if(mesh.name.includes("FillForJueJin_3218_HuiFengShunCao")){ mesh_3218HuiFengShunCao = mesh; return; }
		// if(mesh.name.includes("FillForJueJin_3218_YunShuShunCao")){ mesh_3218YunShuShunCao = mesh; return; }
		// if(mesh.name.includes("FillForJueJin_3305_HuiFengShunCao")){ mesh_3305HuiFengShunCao = mesh; return; }
		// if(mesh.name.includes("FillForJueJin_3305_WaSiZhiLi")){ mesh_3305WaSiZhiLi = mesh; return; }

		if(mesh.material instanceof BABYLON.PBRMaterial){
			mesh.material.metallic = 0;
			mesh.material.roughness = 1;
		}

        if(mesh.name.includes("LightGlow")){
			mesh.material = matLightGlow;
			mesh.isPickable = false;
			const position = mesh.getAbsolutePosition();
			mesh.parent = null;
			mesh.setAbsolutePosition(position);
            const lookAtCam = new LookAtCam(gVar.camera);
            mesh.addBehavior(lookAtCam);
        }

		var strs = mesh.name.split("_");
		if(strs.length > 2){
			if(strs[0] == "Sel3D"){
				SetSel3DMesh(mesh, strs[1], strs[2]);
			}
		}
    });

	// const listProgressZongCai = gVar.productionInfo.listProgressZongCai;
	// SetZongCaiState(
	// 	listProgressZongCai.zongCai3217,
	// 	tran_3217ZongCai,
	// 	posStart_ZongCai_3217,
	// 	posEnd_ZongCai_3217,
	// 	mesh_3217_GanShi,
	// 	mesh_3217_CoalLayer);
	// 	//
	// SetZongCaiState(
	// 	listProgressZongCai.zongCai3306,
	// 	tran_3306ZongCai,
	// 	posStart_ZongCai_3306,
	// 	posEnd_ZongCai_3306,
	// 	mesh_3306_GanShi,
	// 	mesh_3306_CoalLayer);
	//
	// const listProgressJueJin = gVar.productionInfo.listProgressJueJin;
	// SetJueJinState(
	// 	listProgressJueJin.jueJin3218HuiFengShunCao,
	// 	tran_3218HuiFengShunCao,
	// 	posStart_3218HuiFengShunCao,
	// 	posEnd_3218HuiFengShunCao,
	// 	mesh_3218HuiFengShunCao);

	// SetJueJinState(
	// 	listProgressJueJin.jueJin3218YunShuShunCao,
	// 	tran_3218YunShuShunCao,
	// 	posStart_3218YunShuShunCao,
	// 	posEnd_3218YunShuShunCao,
	// 	mesh_3218YunShuShunCao);

	// SetJueJinState(
	// 	listProgressJueJin.jueJin3305HuiFengShunCao,
	// 	tran_3305HuiFengShunCao,
	// 	posStart_3305HuiFengShunCao,
	// 	posEnd_3305HuiFengShunCao,
	// 	mesh_3305HuiFengShunCao);

	// SetJueJinState(
	// 	listProgressJueJin.jueJin3305WaSiZhiLi,
	// 	tran_3305WaSiZhiLi,
	// 	posStart_3305WaSiZhiLi,
	// 	posEnd_3305WaSiZhiLi,
	// 	mesh_3305WaSiZhiLi);
}

// function SetZongCaiState(
// 	infoZongCai,
// 	tran_ZongCai,
// 	posStart_ZongCai,
// 	posEnd_ZongCai,
// 	mesh_GanShi,
// 	mesh_CoalLayer){
// 		if(!tran_ZongCai){ console.log("tran_ZongCai is null!" ); return; }
// 		if(!posStart_ZongCai){ console.log("posStart_ZongCai is null!" ); return; }
// 		if(!posEnd_ZongCai){ console.log("posEnd_ZongCai is null!" ); return; }

// 		const posStart = posStart_ZongCai.getAbsolutePosition();
// 		const posEnd = posEnd_ZongCai.getAbsolutePosition();
// 		const position = BABYLON.Vector3.Lerp(posStart, posEnd, infoZongCai.process);
// 		tran_ZongCai.setAbsolutePosition(position);
// 		//
// 		if(!mesh_GanShi){ console.log("mesh_3217_GanShi is null!" ); return; }
// 		const space = 15;
// 		const cumulativeFootage = infoZongCai.cumulativeFootage;
// 		const lengthDesign = infoZongCai.lengthDesign;
// 		const ganShiScalingX = (cumulativeFootage < space ? 0 : cumulativeFootage - space) / lengthDesign;
// 		mesh_GanShi.scaling.x *= ganShiScalingX;
// 		//
// 		if(!mesh_CoalLayer){ console.log("mesh_3217_CoalLayer is null!" ); return; }
// 		const leftFootage = lengthDesign - cumulativeFootage;
// 		const coalLayerScalingX = ( leftFootage < space ? 0 : leftFootage - space) / lengthDesign;
// 		mesh_CoalLayer.scaling.x *= coalLayerScalingX;
// }

// function SetJueJinState(
// 	infoJueJin,
// 	tran_JueJin,
// 	posStart_JueJin,
// 	posEnd_JueJin,
// 	mesh_FillForJueJin){
// 		if(!tran_JueJin){ console.log("tran_JueJin is null!" ); return; }
// 		if(!posStart_JueJin){ console.log("posStart_JueJin is null!" ); return; }
// 		if(!posEnd_JueJin){ console.log("posEnd_JueJin is null!" ); return; }

// 		const posStart = posStart_JueJin.getAbsolutePosition();
// 		const posEnd = posEnd_JueJin.getAbsolutePosition();
// 		const position = BABYLON.Vector3.Lerp(posStart, posEnd, infoJueJin.process);
// 		tran_JueJin.setAbsolutePosition(position);
// 		//
// 		if(!mesh_FillForJueJin){ console.log("mesh_FillForJueJin is null!" ); return; }
// 		const space = 20;
// 		const lengthDesign = infoJueJin.lengthDesign;
// 		const leftFootage = lengthDesign - infoJueJin.cumulativeFootage;
// 		const ganShiScalingX = (leftFootage < space ? 0 : leftFootage - space) / lengthDesign;
// 		mesh_FillForJueJin.scaling.x *= ganShiScalingX;
// }

function SetSel3DMesh(mesh, id, showName) {
	let iconUrl = "";
	let handleUrl = "";
	if(mesh.name.includes("QiCheZhuangChe")){
		iconUrl = "Icon/装车.png";
		handleUrl = "Icon/Handle_BrightBlueCircle.png";
	}else if(mesh.name.includes("XiMeiChang")){
		iconUrl = "Icon/洗选.png";
		handleUrl = "Icon/Handle_BrightBlueCircle.png";
	}
	
	const { sel3D, sel3DIcon } = setMeshSelectable(mesh, id, showName, iconUrl, handleUrl);
	gVar.listSel3D.push(sel3D);
	sel3DIcon.setTextColor('rgb(0,226,241)');
}

function SetSel3DInfoIcon(node, sourceName){
	let content = "";
	const listInfoIcon = gVar.productionInfo.listInfoIcon;
	if(!listInfoIcon){console.log("listInfoIcon is null!");return;}

	switch(sourceName.trim()){
		case "coalFlowShowMain":
			content = listInfoIcon.coalFlowShowMain;
			break;
		case "coalFlowShowZongCai3217":
			content = listInfoIcon.coalFlowShowZongCai3217;
			break;
		case "coalFlowShowZongCai3306":
			content = listInfoIcon.coalFlowShowZongCai3306;
			break;
	}
	//
	if(content.length > 0){
		const sel3DIcon = new Sel3DIcon(gVar.containerSel3DIcon, null, "template_InfoIcon", gVar.hardwareScalingLevel);
		sel3DIcon.setTextContent(content);
		sel3DIcon.setImg("Icon/LeaderLine.png");
		sel3DIcon.setTextColor("#ffa800");
		node.addBehavior(sel3DIcon);
		// sel3DIcon.attach(node);
		gVar.listSel3DInfoIcon.push(sel3DIcon);
	}
}

export function AddSet3DInfoIcon(position, content, color){
	// const node = new BABYLON.TransformNode("infoNode", gVar.scene);
	const node = new BABYLON.TransformNode(content, gVar.scene);
	node.setAbsolutePosition(position);
	SetSel3DInfoIcon(node, content, color);
}

// function HandleLoadeIconInfoAndFlowNodes(nodes){

// 	nodes.forEach( (node)=>
// 		{
// 			// 这部分内容应该在max文件中改好位置后使用，而不应该在这里设置。
// 			// 但是由于max导出主场景gltf文件始终有问题，所以临时在代码中修改。
// 			// 如果max始终导出有问题，应该找软件（类似blender）导入glft文件，修改后再导出。
// 			if(node.name==="InfoIcon_coalFlowShowMain"){
// 				node.position =new BABYLON.Vector3(-1.76,0.12,-3.21);
// 			}
// 			else if(node.name==="InfoIcon_coalFlowShowZongCai3217"){
// 				node.position =new BABYLON.Vector3(-5.18,0.12,7.2);
// 			}
// 			else if(node.name==="InfoIcon_coalFlowShowZongCai3306"){
// 				node.position =new BABYLON.Vector3(-1.68,0.12,10.815);
// 			}

// 			let strs = node.name.split("_");
// 			let strHead = strs[0];
			
// 			if(strHead == "InfoIcon"){
// 				if(strs.length > 1){
// 					SetSel3DInfoIcon(node,strs[1]);
// 				}
// 			}
// 			else if(strHead.includes("WinFlow")){
// 				let listPos = [];
// 				listPos.push(node.getAbsolutePosition());
// 				node.getChildTransformNodes().forEach(child => {
// 						listPos.push(child.getAbsolutePosition());
// 					}
// 				);
// 				const color = BABYLON.Color3.FromHexString(strs[1]);
// 				const src = "Texture/WinFlow00.png";
// 				const flash = node.name.includes("Flash");
// 				SetSel3DLineRenderer(strHead, listPos, 5.8, color, src, -0.12 , 1, flash);
// 			}
// 			else if(strHead.includes("CoalFlow")){
// 				let listPos = [];
// 				let firstStart = null;
// 				let firstEnd = null;
// 				listPos.push(node.getAbsolutePosition());
// 				node.getChildTransformNodes().forEach(child => {
// 						if(child.name.includes("firstStart")){
// 							firstStart = child;
// 						}else if(child.name.includes("firstEnd")){
// 							firstEnd = child;
// 						}else{
// 							listPos.push(child.getAbsolutePosition());
// 						}
// 					}
// 				);
// 				if(firstStart && firstEnd){
// 					const posStart = firstStart.getAbsolutePosition();
// 					const posEnd = firstEnd.getAbsolutePosition();
// 					if(node.name.includes("3217")){
// 						const process = gVar.productionInfo.listProgressZongCai.zongCai3217.process;
// 						listPos[0] = BABYLON.Vector3.Lerp(posStart, posEnd, process);
// 					}else if(node.name.includes("3306")){
// 						const process = gVar.productionInfo.listProgressZongCai.zongCai3306.process;
// 						listPos[0] = BABYLON.Vector3.Lerp(posStart, posEnd, process);
// 					}
// 					// if(node.name.includes("3218HuiFengShunCao")){
// 					// 	const process = gVar.productionInfo.listProgressJueJin.jueJin3218HuiFengShunCao.process;
// 					// 	listPos[0] = BABYLON.Vector3.Lerp(posStart, posEnd, process);
// 					// }else if(node.name.includes("3218YunShuShunCao")){
// 					// 	const process = gVar.productionInfo.listProgressJueJin.jueJin3218YunShuShunCao.process;
// 					// 	listPos[0] = BABYLON.Vector3.Lerp(posStart, posEnd, process);
// 					// }
// 					if(node.name.includes("3305HuiFengShunCao")){
// 						const process = gVar.productionInfo.listProgressJueJin.jueJin3305HuiFengShunCao.process;
// 						listPos[0] = BABYLON.Vector3.Lerp(posStart, posEnd, process);
// 					}else if(node.name.includes("3305WaSiZhiLi")){
// 						const process = gVar.productionInfo.listProgressJueJin.jueJin3305WaSiZhiLi.process;
// 						listPos[0] = BABYLON.Vector3.Lerp(posStart, posEnd, process);
// 					}
// 				}
// 				const color = BABYLON.Color3.FromHexString("#dd2200");
// 				const src = "Texture/CoalFlow00.png";
// 				const flash = node.name.includes("Flash");
// 				SetSel3DLineRenderer(strHead, listPos, 0.1, color, src, -0.5 , 2.0, flash);
// 			}
// 		}
// 	);
// }

// function SetSel3DLineRenderer(showName, listPos, width, color, imgSrc, vScale, vOffsetSpeed, flash = false){
// 	const mesh = new BABYLON.Mesh("Sel3D_" + showName, gVar.scene);
// 	const lineRenderer = new LineRenderer(listPos, width, SideOrientation.FRONTSIDE);
// 	mesh.addBehavior(lineRenderer);
// 	const sel3D = new Selectable3D(showName, showName, gVar.layerSelected, gVar.layerHovered);
// 	gVar.listSel3D.push(sel3D);
// 	mesh.addBehavior(sel3D);
// 	const material = new BABYLON.PBRMaterial("lineRenderer", gVar.scene);

// 	const texture = new BABYLON.Texture(imgSrc, gVar.scene);
// 	material.albedoColor = color.scale(1.5);
// 	material.emissiveColor = color.clone();
// 	material.opacityTexture = texture;
// 	material.opacityTexture.vScale = vScale;
// 	material.disableLighting = true;
// 	mesh.material = material;
// 	if(vOffsetSpeed != 0){
// 		mesh.onBeforeRenderObservable.add(() => {
// 			const offset = vOffsetSpeed * gVar.engine.getDeltaTime() * 0.001;
// 			texture.vOffset += offset;
// 		});
// 	}
// 	if(flash){
// 		const colorFlash = new ColorFlash(1.5, 10);
// 		mesh.addBehavior(colorFlash);
// 		console.log("Flash");
// 	}

// 	const meshSeeThrough = new BABYLON.Mesh("SeeThrough", gVar.scene);
// 	meshSeeThrough.isPickable = false;
// 	const lineRendererSeeThrough = new LineRenderer(listPos, width, SideOrientation.FRONTSIDE);
// 	meshSeeThrough.addBehavior(lineRendererSeeThrough);
// 	const matSeeThrough = new BABYLON.StandardMaterial("SeeThrough", gVar.scene);
// 	meshSeeThrough.material = matSeeThrough;
// 	matSeeThrough.diffuseColor = new BABYLON.Color3(0.1, 0.1, 0.1);
// 	matSeeThrough.opacityTexture = texture;
// 	matSeeThrough.alpha = 0.2;
// 	matSeeThrough.depthFunction = BABYLON.Engine.GREATER;
// 	matSeeThrough.disableDepthWrite = true;
// }