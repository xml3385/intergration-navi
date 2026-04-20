import { setMeshSelectable } from "../InputOperation/MouseOperation.js";

export function HandleLoadedTongFeng(meshes){
	let scale = 0.2;
	let index = 0;
	meshes.forEach((mesh)=>{
		if(mesh.name == "Sel3D_TongFeng"){

			const material = mesh.material;
			material.emissiveColor = new BABYLON.Color3(0.05, 0.06, 0.08);
			material.alpha = 0.8;
			material.transparencyMode = BABYLON.Material.MATERIAL_ALPHABLEND;

			gVar.scene.transformNodes.forEach((node)=>{
				if(node.name.includes("Tran")){
					if(node.name.includes("TongFeng")){
						let curMesh = mesh;
						if(index > 0){
							curMesh = mesh.clone();
						}
						index++;

						curMesh.setAbsolutePosition(node.getAbsolutePosition());
						curMesh.rotationQuaternion = node.rotationQuaternion.clone();
						curMesh.scaling = new BABYLON.Vector3(scale, scale, scale);
						const strs = node.name.split('_');
						const { sel3D, sel3DIcon } = setMeshSelectable(
							curMesh, 
							strs[1], 
							strs[2], 
							"Icon/通风.png", 
							"Icon/Handle_BlueCircle.png");
						gVar.listSel3D.push(sel3D);
						sel3DIcon.setTextColor('rgb(94,167,223)');
					}
				}
			});
		}
	});
}