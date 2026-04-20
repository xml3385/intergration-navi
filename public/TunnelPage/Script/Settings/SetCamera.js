let camera = null;

function CreateCamera(canvas, scene){
    //给场景添加一个摄像机
    camera = new BABYLON.ArcRotateCamera(
        "Camera", 
        camAlphaCenter, 
        camBetaCenter, 
        camRadiusCenter, 
        posTargetCenter.clone(), 
        scene);

        
    camera.attachControl(true, false, 1);
    camera.fov = Math.PI * 0.12;


    camera.panningAxis  = new BABYLON.Vector3(1, 0, 1); // 禁用Y轴平移 
    camera.panningSensibility = 5000 / camera.radius;

    CameraFocusCenter(camera);

    scene.onBeforeRenderObservable.add(LimitCamTargetRange);

    return camera;
}

function LimitCamTargetRange(){
    if(!camera){ console.log("CameraFocusCenter's camera is null!"); return; }

    let curTarget = camera.getTarget();
	const offset = curTarget.subtract(moveCenter);
	if(offset.length() > moveDist){
		curTarget = moveCenter.add(offset.normalize().scale(moveDist));
	}

	camera.setTarget(curTarget);
	//
	camera.panningSensibility = 22500 / camera.radius;
}

function CameraFocusCenter(){
    if(!camera){ console.log("CameraFocusCenter's camera is null!"); return; }

    camera.setTarget(posTargetCenter.clone());

    camera.lowerAlphaLimit = camLowerAlphaCenter;
    camera.upperAlphaLimit = camUpperAlphaCenter;
    camera.alpha = camAlphaCenter;

    camera.lowerBetaLimit = camLowerBetaCenter;
    camera.upperBetaLimit = camUpperBetaCenter;
    camera.beta = camBetaCenter;

    camera.lowerRadiusLimit = camLowerRadiusCenter;
    camera.upperRadiusLimit = camUpperRadiusCenter;
    camera.radius = camRadiusCenter;
}

function CameraFocusWorkArea(){
    if(!camera){ console.log("CameraFocusWorkArea's camera is null!"); return; }

    camera.setTarget(posTargetWorkArea.clone());

    camera.lowerAlphaLimit = camLowerAlphaWorkArea;
    camera.upperAlphaLimit = camUpperAlphaWorkArea;
    camera.alpha = camAlphaWorkArea;

    camera.lowerBetaLimit = camLowerBetaWorkArea;
    camera.upperBetaLimit = camUpperBetaWorkArea;
    camera.beta = camBetaWorkArea;

    camera.lowerRadiusLimit = camLowerRadiusWorkArea;
    camera.upperRadiusLimit = camUpperRadiusWorkArea;
    camera.radius = camRadiusWorkArea;
}

export { CreateCamera, LimitCamTargetRange, CameraFocusCenter, CameraFocusWorkArea };