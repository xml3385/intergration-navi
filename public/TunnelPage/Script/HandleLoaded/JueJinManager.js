import { setMeshSelectable } from "../InputOperation/MouseOperation.js";

export class JueJinManager{
    constructor( rootUrl, modelName, infoName, scene ){
        this.scene = scene;
        this.rootUrl = rootUrl;
        this.modelName = modelName;
        this.infoName = infoName;
    }

	meshJueJin = null;
	
    async loadAndHandle(){

		// 加载掘进模型
        const containerModel = await BABYLON.SceneLoader.LoadAssetContainerAsync(
            this.rootUrl, 
            this.modelName,
            this.scene);
		
		const meshes_JJ = containerModel.meshes;

        for(let i = 0; i < meshes_JJ.length; i++){
            if(meshes_JJ[i].name === "Sel3D_JueJin"){
                this.meshJueJin = meshes_JJ[i];
                break;
            }
        };

        if(!this.meshJueJin){
            console.log("can not loaded mesh named 'JueJin'.");
            return;
        }

		// 加载掘进信息
        const containerInfo = await  BABYLON.SceneLoader.LoadAssetContainerAsync(
            this.rootUrl, 
            this.infoName,
            this.scene);
        
        const nodes_Info = containerInfo.transformNodes;
        const meshes_GC = containerInfo.meshes;

        containerInfo.addAllToScene();

		//
		let tran_3305HuiFengShunCao = null;
		let posStart_3305HuiFengShunCao = null;
		let posEnd_3305HuiFengShunCao = null;
		//
		let tran_3305WaSiZhiLi = null;
		let posStart_3305WaSiZhiLi = null;
		let posEnd_3305WaSiZhiLi = null;
		//
		let tran_3216YunShuShunCao = null;
		let posStart_3216YunShuShunCao = null;
		let posEnd_3216YunShuShunCao = null;
		//
		let tran_3218BianJieHuiFeng2Duan = null;
		let posStart_3218BianJieHuiFeng2Duan = null;
		let posEnd_3218BianJieHuiFeng2Duan = null;
		//
		let tran_3301HuiFengShunCao = null;
		let posStart_3301HuiFengShunCao = null;
		let posEnd_3301HuiFengShunCao = null;
		//
		let tran_3305YunShuShunCao2Duan = null;
		let posStart_3305YunShuShunCao2Duan = null;
		let posEnd_3305YunShuShunCao2Duan = null;

		nodes_Info.forEach((node) => {
				//
				if(node.name.includes("Tran_JueJin3305HuiFengShunCao")){ tran_3305HuiFengShunCao = node; return; }
				if(node.name.includes("PosStart_JueJin_3305HuiFengShunCao")){ posStart_3305HuiFengShunCao = node; return; }
				if(node.name.includes("PosEnd_JueJin_3305HuiFengShunCao")){ posEnd_3305HuiFengShunCao = node; return; }
				//
				if(node.name.includes("Tran_JueJin3305WaSiZhiLi")){ tran_3305WaSiZhiLi = node; return; }
				if(node.name.includes("PosStart_JueJin_3305WaSiZhiLi")){ posStart_3305WaSiZhiLi = node; return; }
				if(node.name.includes("PosEnd_JueJin_3305WaSiZhiLi")){ posEnd_3305WaSiZhiLi = node; return; }
				//
				if(node.name.includes("Tran_JueJin3216YunShuShunCao")){ tran_3216YunShuShunCao = node; return; }
				if(node.name.includes("PosStart_JueJin_3216YunShuShunCao")){ posStart_3216YunShuShunCao = node; return; }
				if(node.name.includes("PosEnd_JueJin_3216YunShuShunCao")){ posEnd_3216YunShuShunCao = node; return; }
				//
				if(node.name.includes("Tran_JueJin3218BianJieHuiFeng2Duan")){ tran_3218BianJieHuiFeng2Duan = node; return; }
				if(node.name.includes("PosStart_JueJin_3218BianJieHuiFeng2Duan")){ posStart_3218BianJieHuiFeng2Duan = node; return; }
				if(node.name.includes("PosEnd_JueJin_3218BianJieHuiFeng2Duan")){ posEnd_3218BianJieHuiFeng2Duan = node; return; }
				//
				if(node.name.includes("Tran_JueJin3301HuiFengShunCao")){ tran_3301HuiFengShunCao = node; return; }
				if(node.name.includes("PosStart_JueJin_3301HuiFengShunCao")){ posStart_3301HuiFengShunCao = node; return; }
				if(node.name.includes("PosEnd_JueJin_3301HuiFengShunCao")){ posEnd_3301HuiFengShunCao = node; return; }
				//
				if(node.name.includes("Tran_JueJin3305YunShuShunCao2Duan")){ tran_3305YunShuShunCao2Duan = node; return; }
				if(node.name.includes("PosStart_JueJin_3305YunShuShunCao2Duan")){ posStart_3305YunShuShunCao2Duan = node; return; }
				if(node.name.includes("PosEnd_JueJin_3305YunShuShunCao2Duan")){ posEnd_3305YunShuShunCao2Duan = node; return; }
			}
		);

		let mesh_3305HuiFengShunCao = null;
		let mesh_3305WaSiZhiLi = null;
		
		meshes_GC.forEach(function(mesh){
			if(mesh.name.includes("FillForJueJin_3305_HuiFengShunCao")){ mesh_3305HuiFengShunCao = mesh; return; }
			if(mesh.name.includes("FillForJueJin_3305_WaSiZhiLi")){ mesh_3305WaSiZhiLi = mesh; return; }
		});

		const listProgressJueJin = gVar.productionInfo.listProgressJueJin;

		this.setJueJinState(
			listProgressJueJin.jueJin3305HuiFengShunCao,
			tran_3305HuiFengShunCao,
			posStart_3305HuiFengShunCao,
			posEnd_3305HuiFengShunCao,
			mesh_3305HuiFengShunCao,
			this.meshJueJin.clone()
		);

		this.setJueJinState(
			listProgressJueJin.jueJin3305WaSiZhiLi,
			tran_3305WaSiZhiLi,
			posStart_3305WaSiZhiLi,
			posEnd_3305WaSiZhiLi,
			mesh_3305WaSiZhiLi,
			this.meshJueJin.clone()
		);

		this.setJueJinState(
			listProgressJueJin.jueJin3216YunShuShunCao,
			tran_3216YunShuShunCao,
			posStart_3216YunShuShunCao,
			posEnd_3216YunShuShunCao,
			null,
			this.meshJueJin.clone()
		);

		this.setJueJinState(
			listProgressJueJin.jueJin3218BianJieHuiFengHang2Duan,
			tran_3218BianJieHuiFeng2Duan,
			posStart_3218BianJieHuiFeng2Duan,
			posEnd_3218BianJieHuiFeng2Duan,
			null,
			this.meshJueJin.clone()
		);

		this.setJueJinState(
			listProgressJueJin.jueJin3301HuiFengShunCao,
			tran_3301HuiFengShunCao,
			posStart_3301HuiFengShunCao,
			posEnd_3301HuiFengShunCao,
			null,
			this.meshJueJin.clone()
		);

		this.setJueJinState(
			listProgressJueJin.jueJin3305YunShuShunCao2Duan,
			tran_3305YunShuShunCao2Duan,
			posStart_3305YunShuShunCao2Duan,
			posEnd_3305YunShuShunCao2Duan,
			null,
			this.meshJueJin.clone()
		);
	}

	setJueJinState(
		infoJueJin,
		tran_JueJin,
		posStart_JueJin,
		posEnd_JueJin,
		mesh_FillForJueJin,
		meshJueJin
	){
		if(!tran_JueJin){ console.log("tran_JueJin is null!" ); return; }
		if(!posStart_JueJin){ console.log("posStart_JueJin is null!" ); return; }
		if(!posEnd_JueJin){ console.log("posEnd_JueJin is null!" ); return; }

		console.log()
		const posStart = posStart_JueJin.getAbsolutePosition();
		const posEnd = posEnd_JueJin.getAbsolutePosition();
		const process = BABYLON.Scalar.Clamp(infoJueJin.cumulativeFootage / infoJueJin.lengthDesign, 0, 1);
		const position = BABYLON.Vector3.Lerp(posStart, posEnd, process);
		tran_JueJin.setAbsolutePosition(position);
		//
		if(mesh_FillForJueJin){
			const space = 20;
			const lengthDesign = infoJueJin.lengthDesign;
			const leftFootage = lengthDesign - infoJueJin.cumulativeFootage;
			const ganShiScalingX = (leftFootage < space ? 0 : leftFootage - space) / lengthDesign;
			mesh_FillForJueJin.scaling.x *= ganShiScalingX;
		}
		else{ 
			console.log("mesh_FillForJueJin is null!" );
		}

		const strs = tran_JueJin.name.split('_');
		console.log("strs.length = " + strs.length);
		if(strs.length > 2){
			const selId = strs[1];
			const selName = strs[2];
			this.scene.addMesh(meshJueJin);

			meshJueJin.setAbsolutePosition(tran_JueJin.getAbsolutePosition());
			meshJueJin.rotationQuaternion = tran_JueJin.rotationQuaternion.clone();
			const { sel3D, sel3DIcon } = setMeshSelectable(
				meshJueJin, 
				selId, 
				selName, 
				"Icon/综掘.png", 
				"Icon/Handle_GreenCircle.png");
			gVar.listSel3D.push(sel3D);
			sel3DIcon.setTextColor('rgb(74,222,142)');
		}
	}
}