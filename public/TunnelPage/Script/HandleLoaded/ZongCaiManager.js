import { setMeshSelectable } from "../InputOperation/MouseOperation.js";

export class ZongCaiManager{
    constructor( rootUrl, modelName, infoName, scene ){
        this.scene = scene;
        this.rootUrl = rootUrl;
        this.modelName = modelName;
        this.infoName = infoName;
    }

    meshZongCai = null;

    async loadAndHandle(){

		// 加载综采模型
        const containerModel = await BABYLON.SceneLoader.LoadAssetContainerAsync(
            this.rootUrl, 
            this.modelName,
            this.scene);
            
		const meshes_ZC = containerModel.meshes;

        for(let i = 0; i < meshes_ZC.length; i++){
            if(meshes_ZC[i].name === "Sel3D_ZongCai"){
                this.meshZongCai = meshes_ZC[i];
                break;
            }
        };

        if(!this.meshZongCai){
            console.log("can not loaded mesh named 'ZongCai'.");
            return;
        }

		// 加载综采信息
        const containerInfo = await  BABYLON.SceneLoader.LoadAssetContainerAsync(
            this.rootUrl, 
            this.infoName,
            this.scene);
        
        const nodes_Info = containerInfo.transformNodes;
        const meshes_GC = containerInfo.meshes;

        containerInfo.addAllToScene();

        let tran_3217ZongCai = null;
        let posStart_ZongCai_3217 = null;
        let posEnd_ZongCai_3217 = null;
        //
        let tran_3306ZongCai = null;
        let posStart_ZongCai_3306 = null;
        let posEnd_ZongCai_3306 = null;

        nodes_Info.forEach(node => {
            if(node.name.includes("Tran_3217ZongCai")){ tran_3217ZongCai = node; return; }
			if(node.name.includes("PosStart_ZongCai_3217")){ posStart_ZongCai_3217 = node; return; }
			if(node.name.includes("PosEnd_ZongCai_3217")){ posEnd_ZongCai_3217 = node; return; }
			//
			if(node.name.includes("Tran_3306ZongCai")){ tran_3306ZongCai = node; return; }
			if(node.name.includes("PosStart_ZongCai_3306")){ posStart_ZongCai_3306 = node; return; }
			if(node.name.includes("PosEnd_ZongCai_3306")){ posEnd_ZongCai_3306 = node; return; }
        });
        //
        let mesh_3217_GanShi = null;
        let mesh_3217_CoalLayer = null;
        let mesh_3306_GanShi = null;
        let mesh_3306_CoalLayer = null;
        //
        meshes_GC.forEach(mesh => {
			if(mesh.name.includes("3217_GanShi")){ mesh_3217_GanShi = mesh; return; }
			if(mesh.name.includes("3217_CoalLayer")){ mesh_3217_CoalLayer = mesh; return; }
			if(mesh.name.includes("3306_GanShi")){ mesh_3306_GanShi = mesh; return; }
			if(mesh.name.includes("3306_CoalLayer")){ mesh_3306_CoalLayer = mesh; return; }
        });

		//
		const listProgressZongCai = gVar.productionInfo.listProgressZongCai;
		this.setZongCaiState(
			listProgressZongCai.zongCai3217,
			tran_3217ZongCai,
			posStart_ZongCai_3217,
			posEnd_ZongCai_3217,
			mesh_3217_GanShi,
			mesh_3217_CoalLayer,
			this.meshZongCai.clone()
		);
			//
		this.setZongCaiState(
			listProgressZongCai.zongCai3306,
			tran_3306ZongCai,
			posStart_ZongCai_3306,
			posEnd_ZongCai_3306,
			mesh_3306_GanShi,
			mesh_3306_CoalLayer,
			this.meshZongCai.clone()
		);
    }

    setZongCaiState(
        infoZongCai,
        tran_ZongCai,
        posStart_ZongCai,
        posEnd_ZongCai,
        mesh_GanShi,
        mesh_CoalLayer,
		mesh_ZC 
	){
		if(!tran_ZongCai){ console.log("tran_ZongCai is null!" ); return; }
		if(!posStart_ZongCai){ console.log("posStart_ZongCai is null!" ); return; }
		if(!posEnd_ZongCai){ console.log("posEnd_ZongCai is null!" ); return; }

		const posStart = posStart_ZongCai.getAbsolutePosition();
		const posEnd = posEnd_ZongCai.getAbsolutePosition();
		const process = BABYLON.Scalar.Clamp(infoZongCai.cumulativeFootage / infoZongCai.lengthDesign, 0, 1);
		const position = BABYLON.Vector3.Lerp(posStart, posEnd, process);
		tran_ZongCai.setAbsolutePosition(position);
		//
		if(!mesh_GanShi){ console.log("mesh_3217_GanShi is null!" ); return; }
		const space = 15;
		const cumulativeFootage = infoZongCai.cumulativeFootage;
		const lengthDesign = infoZongCai.lengthDesign;
		const ganShiScalingX = (cumulativeFootage < space ? 0 : cumulativeFootage - space) / lengthDesign;
		mesh_GanShi.scaling.x *= ganShiScalingX;
		//
		if(!mesh_CoalLayer){ console.log("mesh_3217_CoalLayer is null!" ); return; }
		const leftFootage = lengthDesign - cumulativeFootage;
		const coalLayerScalingX = ( leftFootage < space ? 0 : leftFootage - space) / lengthDesign;
		mesh_CoalLayer.scaling.x *= coalLayerScalingX;

		const strs = tran_ZongCai.name.split('_');
		if(strs.length > 2){
			const selId = strs[1];
			const selName = strs[2];
			this.scene.addMesh(mesh_ZC);

			mesh_ZC.setAbsolutePosition(tran_ZongCai.getAbsolutePosition());
			mesh_ZC.rotationQuaternion = tran_ZongCai.rotationQuaternion.clone();
			mesh_ZC.scaling = new BABYLON.Vector3(1, 0.6, 1);
			const { sel3D, sel3DIcon } = setMeshSelectable(
				mesh_ZC, 
				selId, 
				selName, 
				"Icon/综采.png", 
				"Icon/Handle_GreenCircle.png");
			gVar.listSel3D.push(sel3D);
			sel3DIcon.setTextColor('rgb(74,222,142)');
		}
	}
} 