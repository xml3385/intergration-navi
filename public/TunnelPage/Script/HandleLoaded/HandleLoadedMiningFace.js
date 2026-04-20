import { setMeshSelectable } from "../InputOperation/MouseOperation.js";

export function HandleLoadedZongCai(meshes){
	// let scale = 0.03;
	// let scale = 1;
	let index = 0;
	meshes.forEach((mesh)=>{
		if(mesh.name == "Sel3D_ZongCai"){

			const material = mesh.material;
			material.emissiveColor = new BABYLON.Color3(0.05, 0.06, 0.08);
			// material.alpha = 0.8;
			// material.transparencyMode = BABYLON.Material.MATERIAL_ALPHABLEND;


			gVar.scene.transformNodes.forEach((node)=>{
				if(node.name.includes("Tran")){
					if(node.name.includes("ZongCai")){
						let curMesh = mesh;
						if(index > 0){
							curMesh = mesh.clone();
						}
						index++;

						curMesh.setAbsolutePosition(node.getAbsolutePosition());
						curMesh.rotationQuaternion = node.rotationQuaternion.clone();
						curMesh.scaling = new BABYLON.Vector3(1, 0.6, 1);
						const strs = node.name.split('_');
						const { sel3D, sel3DIcon } = setMeshSelectable(
							curMesh, 
							strs[1], 
							strs[2], 
							"Icon/综采.png", 
							"Icon/Handle_GreenCircle.png");
						gVar.listSel3D.push(sel3D);
						sel3DIcon.setTextColor('rgb(74,222,142)');
					}
				}
			});
		}
	});
}

export function HandleLoadedJueJin(meshes){
	// let scale = 0.018;
	// let scale = 1;
	let index = 0;
	meshes.forEach((mesh)=>{
		if(mesh.name == "Sel3D_JueJin"){

			const material = mesh.material;
			material.emissiveColor = new BABYLON.Color3(0.05, 0.06, 0.08);
			// material.alpha = 0.8;
			// material.transparencyMode = BABYLON.Material.MATERIAL_ALPHABLEND;


			gVar.scene.transformNodes.forEach((node)=>{
				if(node.name.includes("Tran")){
					if(node.name.includes("JueJin")){
						let curMesh = mesh;
						if(index > 0){
							curMesh = mesh.clone();
						}
						index++;

						curMesh.setAbsolutePosition(node.getAbsolutePosition());
						curMesh.rotationQuaternion = node.rotationQuaternion.clone();
						// curMesh.scaling = new BABYLON.Vector3(scale, scale, scale);
						const strs = node.name.split('_');
						const { sel3D, sel3DIcon } = setMeshSelectable(curMesh, strs[1], strs[2], "Icon/综掘.png", "Icon/Handle_GreenCircle.png");
						gVar.listSel3D.push(sel3D);
						sel3DIcon.setTextColor('rgb(74,222,142)');
					}
				}
			});
		}
	});
}