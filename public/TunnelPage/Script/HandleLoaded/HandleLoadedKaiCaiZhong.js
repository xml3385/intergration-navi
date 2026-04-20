export function HandleLoadedKaiCaiZhong(meshes){
	meshes.forEach((mesh)=>{
		if(mesh.name.includes("KaiCaiZhong")){

			const material = mesh.material;
			material.albedoTexture = new BABYLON.Texture(
				"Model/CoalLayer.jpg",
				window.gVar.scene
			);
		}
	});
}