export class ExplodeCamera {
    constructor(scene, paramInit, paramExplode) {

        this.scene = scene;
        this.engine = scene.getEngine();
        // 给场景添加一个摄像机
        this.alpha = paramInit.alpha;
        this.alpha_Explode = paramExplode.alpha;
        this.alphaStart = this.alpha;
        this.alphaEnd = this.alpha_Explode;

        this.beta =paramInit.beta;
        this.beta_Explode = paramExplode.beta;
        this.betaStart = this.beta;
        this.betaEnd = this.beta_Explode;

        this.radius = paramInit.radius;
        this.radius_Explode = paramExplode.radius;
        this.radiusStart = this.radius;
        this.radiusEnd = this.radius_Explode;
        
        this.target = paramInit.target.clone();
        this.target_Explode = paramExplode.target.clone();
        this.targetStart = new BABYLON.Vector3(0, 0, -5);
        this.targetEnd = new BABYLON.Vector3(0, 0, -5);

        this.camera = new BABYLON.ArcRotateCamera("camera", this.alpha, this.beta, this.radius, this.target.clone(), this.scene);
        // 给摄像机附加默认控制
        this.camera.attachControl(this.engine.getRenderingCanvas(), true);
        this.camera.upperBetaLimit = Math.PI / 2;
        this.camera.lowerBetaLimit = 0;
        var lowerRadius = (paramInit.radius<paramExplode.radius?paramInit.radius:paramExplode.radius)*0.75;
        this.camera.lowerRadiusLimit = lowerRadius;
        var upperRadius = (paramInit.radius<paramExplode.radius?paramExplode.radius:paramInit.radius)*1.5;
        this.camera.upperRadiusLimit = upperRadius;
        this.camera.panningSensibility = 100; // 控制相机平移速度
        //
        this.process = 0;

        // 保存Observer引用
        this.onExplodeTrueObserver = null;
        this.onExplodeFalseObserver = null;

        this.isExplode = false;
    }

    expode(isExplode) {
         if(this.isExplode == isExplode) return;

         this.isExplode = isExplode;

        if (this.isExplode) {
            if (this.onExplodeFalseObserver) {
                this.scene.onBeforeRenderObservable.remove(this.onExplodeFalseObserver);
                this.onExplodeFalseObserver = null;
            }
            this.targetStart = this.camera.target.clone();
            this.alphaStart = this.camera.alpha;
            this.betaStart = this.camera.beta;
            this.radiusStart = this.camera.radius;
            if (!this.onExplodeTrueObserver) {
                this.onExplodeTrueObserver = this.scene.onBeforeRenderObservable.add(this.onExplodeTrue.bind(this));
            }
        } else {
            if (this.onExplodeTrueObserver) {
                this.scene.onBeforeRenderObservable.remove(this.onExplodeTrueObserver);
                this.onExplodeTrueObserver = null;
            }
            this.targetEnd = this.camera.target.clone();
            this.alphaEnd = this.camera.alpha;
            this.betaEnd = this.camera.beta;
            this.radiusEnd = this.camera.radius;
            if (!this.onExplodeFalseObserver) {
                this.onExplodeFalseObserver = this.scene.onBeforeRenderObservable.add(this.onExplodeFalse.bind(this));
            }
        }
    }

    onExplodeTrue() 
    {
        this.process += this.engine.getDeltaTime() * 0.001;

        if (this.process < 1) {
            const pUse = 1 - (1 - this.process) * (1 - this.process);

            this.camera.target = BABYLON.Vector3.Lerp(this.targetStart, this.target_Explode, pUse);

            this.camera.alpha = BABYLON.Scalar.Lerp(this.alphaStart, this.alpha_Explode, pUse);
            this.camera.beta = BABYLON.Scalar.Lerp(this.betaStart, this.beta_Explode, pUse);
            this.camera.radius = BABYLON.Scalar.Lerp(this.radiusStart, this.radius_Explode, pUse);
        } else {
            this.process = 1;
            this.camera.setTarget(this.target_Explode.clone());
            this.camera.alpha = this.alpha_Explode;
            this.camera.beta = this.beta_Explode;
            this.camera.radius = this.radius_Explode;
            if (this.onExplodeTrueObserver) {
                this.scene.onBeforeRenderObservable.remove(this.onExplodeTrueObserver);
                this.onExplodeTrueObserver = null;
            }
        }
    }

    onExplodeFalse() 
    {
        this.process -= this.engine.getDeltaTime() * 0.001;

        if (this.process > 0) {
            const pUse = 1 - (1 - this.process) * (1 - this.process);

            this.camera.target = BABYLON.Vector3.Lerp(this.target, this.targetEnd, pUse);

            this.camera.alpha = BABYLON.Scalar.Lerp(this.alpha, this.alphaEnd, pUse);
            this.camera.beta = BABYLON.Scalar.Lerp(this.beta, this.betaEnd, pUse);
            this.camera.radius = BABYLON.Scalar.Lerp(this.radius, this.radiusEnd, pUse);
        }
        else {
            this.process = 0;
            this.camera.setTarget(this.target.clone());
            this.camera.alpha = this.alpha;
            this.camera.beta = this.beta;
            this.camera.radius = this.radius;
            if (this.onExplodeFalseObserver) {
                this.scene.onBeforeRenderObservable.remove(this.onExplodeFalseObserver);
                this.onExplodeFalseObserver = null;
            }
        }
    }
}

export class CamExplodeParam{
    constructor(alpha, beta, radius, target) {
        this.alpha = alpha;
        this.beta = beta;
        this.radius = radius;
        this.target = target;
    }
}