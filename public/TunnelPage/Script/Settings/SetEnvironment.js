function SetEnvironment(scene, camera){
    //场景环境设置
    const clearColor = new BABYLON.Color3(0.0125, 0.0125, 0.0125);
    scene.clearColor = clearColor; // 设置为深灰色
    // scene.imageProcessingConfiguration.contrast = 1.5;
    // scene.imageProcessingConfiguration.exposure = 1;
    // scene.environmentTexture = new BABYLON.CubeTexture("Refbox/Refbox", scene);
    // scene.environmentIntensity = 0;

    //添加灯光
    const sphereLight = new BABYLON.HemisphericLight("sphereLight", new BABYLON.Vector3(0, 1, 0), scene);
    sphereLight.intensity = 0.1;
    const directionalLight = new BABYLON.DirectionalLight("Sun", new BABYLON.Vector3(-0.5, -1, -5), scene);
    directionalLight.intensity = 0.05;

    // 创建物体选择高亮层
    const layerSelected = new BABYLON.HighlightLayer("selected", scene,{
        mainTextureRatio: 1, 
        blurTextureSizeRatio: 0.75,
        isStroke: true 
    });
    layerSelected.innerGlow = false;

    // 创建鼠标经过高亮层
    const layerHovered = new BABYLON.HighlightLayer("hovered", scene,{
        mainTextureRatio: 1, 
        blurTextureSizeRatio: 1.5,
        isStroke: true
    });
    layerHovered.innerGlow = false;

    //添加后处理效果
    var pipeline = new BABYLON.DefaultRenderingPipeline("defaultPipeline", true, scene, [camera]);
    pipeline.bloomEnabled = true;
    pipeline.bloomThreshold = 1.2;
    pipeline.bloomScale = 0.5;
    pipeline.bloomKernel = 25;
    pipeline.bloomWeight = 0.5;

    return {layerSelected, layerHovered};
}

export {SetEnvironment}