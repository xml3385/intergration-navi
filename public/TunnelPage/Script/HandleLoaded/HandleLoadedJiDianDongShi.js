import { setMeshSelectable } from "../InputOperation/MouseOperation.js";

export function HandleLoadedJiDianDongShi(meshes){
	meshes.forEach(function(mesh){
		var strs = mesh.name.split("_");
		if(strs.length > 2){
			if(strs[0] == "Sel3D"){
				SetSel3DMesh(mesh, strs[1], strs[2]);
			}
		}
	});
}

function SetSel3DMesh(mesh, id, showName) {
	let iconUrl = "";
	let handleUrl = "";
	let strColor = "rgb(0,159,255)";
	if(mesh.name.includes("BianDianSuo")){
		iconUrl = "Icon/供电.png";
		handleUrl = "Icon/Handle_YellowCircle.png";
		strColor = "rgb(227,204,0)"
	}else if(mesh.name.includes("ShuiBengFang")){
		iconUrl = "Icon/排水.png";
		handleUrl = "Icon/Handle_BlueCircle.png";
	}else if(mesh.name.includes("WaSiChouFang")){
		iconUrl = "Icon/瓦斯.png";
		handleUrl = "Icon/Handle_BlueCircle.png";
	}
	
	const { sel3D, sel3DIcon } = setMeshSelectable(mesh, id, showName, iconUrl, handleUrl);
	gVar.listSel3D.push(sel3D);
	sel3DIcon.setTextColor(strColor);
}