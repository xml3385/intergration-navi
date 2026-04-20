export function CreateSkyBox(urlTexture, size, scene) {
	var skyboxMaterial = new BABYLON.StandardMaterial("skyBox", scene);
	skyboxMaterial.reflectionTexture = new BABYLON.CubeTexture(urlTexture, scene);
	skyboxMaterial.reflectionTexture.coordinatesMode = BABYLON.Texture.SKYBOX_MODE;
	skyboxMaterial.backFaceCulling = false;
	skyboxMaterial.disableLighting = true;

	var skybox = BABYLON.MeshBuilder.CreateBox("skyBox", {
		size: size
	}, scene);

	skybox.material = skyboxMaterial;
	skybox.infiniteDistance = true;
	skybox.renderingGroupId = 0;

	return skybox;
}