import { Sel3DIcon } from "../Behavior/Sel3DIcon.js";

export function LoadAndHandleIconInfo(rootUrl, fileName, scene){

	BABYLON.SceneLoader.LoadAssetContainerAsync(rootUrl, fileName, scene)
		.then((container) => {
			const nodes = container.transformNodes;
			
			container.addAllToScene();

			nodes.forEach( (node)=>
				{
					let strs = node.name.split("_");
					let strHead = strs[0];
					
					if(strHead == "InfoIcon"){
						if(strs.length > 1){
							SetSel3DInfoIcon(node, strs[1]);
						}
					}
				}
			);
		});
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