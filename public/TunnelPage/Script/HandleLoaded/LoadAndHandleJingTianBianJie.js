export function LoadAndHandleJingTianBianJie(rootUrl, fileName, scene){

	BABYLON.SceneLoader.LoadAssetContainerAsync(rootUrl, fileName, scene)
		.then((container) => {
            const meshes = container.meshes;

			container.addAllToScene();

            meshes.forEach(mesh => {
                const mat = new BABYLON.PBRMaterial("JingTianBianJie", scene);
                const tex = new BABYLON.Texture('./Model/JingTianBianJie.png', scene);
                mat.albedoTexture = tex;
                mat.opacityTexture = tex;
                mat.emissiveColor = new BABYLON.Color3(0, 0.03, 0.06);
                mesh.material = mat;
                mesh.isPickable = false;
            });
        });
}