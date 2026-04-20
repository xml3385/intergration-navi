export function HandleLoadedCaiKongQu(meshes){
	meshes.forEach((mesh)=>{
		if(mesh.name.includes("CaiKongQuText")){

			const material = mesh.material;
			material.albedoColor  = new BABYLON.Color3(0.125, 0.125, 0.125);
			// material.alpha = 0.8;
			// material.transparencyMode = BABYLON.Material.MATERIAL_ALPHABLEND;
		}
		if(mesh.name.includes("CaiKongQu00")){

			const material = mesh.material;
			material.albedoTexture = new BABYLON.Texture(
				"Texture/CaiKongQu.jpg",
				window.gVar.scene
			);
			// material.alpha = 0.8;
			// material.transparencyMode = BABYLON.Material.MATERIAL_ALPHABLEND;
		}
	});
}