export class JinTianBianJiManager{
    constructor(
        rootUrl,
        fileName_JingTianBianJie,
        fileName_JingTianBianJie200,
        scene
    ){
        this.scene = scene;
        this.rootUrl = rootUrl;
        this.fileName_JingTianBianJie = fileName_JingTianBianJie;
        this.fileName_JingTianBianJie200 = fileName_JingTianBianJie200;
    }

	meshBianJies = null;
	meshBianJie200s = null
    async LoadAndHandleJingTianBianJie(){

        const containerBianJie = await BABYLON.SceneLoader.LoadAssetContainerAsync(
            this.rootUrl, 
            this.fileName_JingTianBianJie,
            this.scene);
            
		this.meshBianJies = containerBianJie.meshes;

		containerBianJie.addAllToScene();

		this.meshBianJies.forEach(mesh => {
			const mat = new BABYLON.PBRMaterial("JingTianBianJie", this.scene);
			const tex = new BABYLON.Texture('./Model/JingTianBianJie.png', this.scene);
			mat.albedoTexture = tex;
			mat.opacityTexture = tex;
			mat.emissiveColor = new BABYLON.Color3(0, 0.03, 0.06);
			mesh.material = mat;
			mesh.isPickable = false;
			mesh.setEnabled(this.showBianJie);
		});

		//
        const containerBianJie200 = await BABYLON.SceneLoader.LoadAssetContainerAsync(
            this.rootUrl, 
            this.fileName_JingTianBianJie200,
            this.scene);

		this.meshBianJie200s = containerBianJie200.meshes;

		containerBianJie200.addAllToScene();
		
		this.meshBianJie200s.forEach(mesh => {
			const mat = new BABYLON.PBRMaterial("JingTianBianJie200", this.scene);
			mat.albedoColor = new BABYLON.Color3(0, 0.3, 0.6);
			mat.emissiveColor = new BABYLON.Color3(0, 0.03, 0.06);
			mesh.material = mat;
			mesh.isPickable = false;
			mesh.setEnabled(this.showBianJie200);
		});
    }

	showBianJie = true;
	setShowBianJie(show){
		this.showBianJie = show;
		if(this.meshBianJies){
			this.meshBianJies.forEach(mesh => {
				mesh.setEnabled(this.showBianJie);
			})
		}
	}

	showBianJie200 = true;
	setShowBianJie200(show){
		this.showBianJie200 = show;
		if(this.meshBianJie200s){
			this.meshBianJie200s.forEach(mesh =>{
				mesh.setEnabled(this.showBianJie200);
			})
		}
	}
}