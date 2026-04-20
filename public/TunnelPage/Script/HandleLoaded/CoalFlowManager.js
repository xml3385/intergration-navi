import { Sel3DLineFlow } from "./Sel3DLineFLow.js";

export class CoalFlowManager{
    constructor(rootUrl, fileName, scene){
        this.scene = scene;
        this.rootUrl = rootUrl;
        this.fileName = fileName;
    }

    listCoalFlow = [];
    show = true;

 	async LoadAndHandleCoalFlow(){
        // 返回 Promise，外部可以使用 await
        return BABYLON.SceneLoader.LoadAssetContainerAsync(this.rootUrl, this.fileName, this.scene)
            .then((container) => {
                const nodes = container.transformNodes;
                container.addAllToScene();

                nodes.forEach( (node)=>
                    {
                        let strs = node.name.split("_");
                        let strHead = strs[0];
                        
                        if(strHead.startsWith("CoalFlow")){
                            let listPos = [];
                            let firstStart = null;
                            let firstEnd = null;
                            listPos.push(node.getAbsolutePosition());
                            node.getChildTransformNodes().forEach(child => {
                                    if(child.name.includes("firstStart")){
                                        firstStart = child;
                                    }else if(child.name.includes("firstEnd")){
                                        firstEnd = child;
                                    }else{
                                        listPos.push(child.getAbsolutePosition());
                                    }
                                }
                            );
                            if(firstStart && firstEnd){
                                const posStart = firstStart.getAbsolutePosition();
                                const posEnd = firstEnd.getAbsolutePosition();
                                let process = 0;
                                if(node.name.includes("ZC3217")){
                                    const zc3217 = gVar.productionInfo.listProgressZongCai.zongCai3217;
                                    process = zc3217.cumulativeFootage / zc3217.lengthDesign;
                                }else if(node.name.includes("ZC3306")){
                                    const zc3306 = gVar.productionInfo.listProgressZongCai.zongCai3306;
                                    process = zc3306.cumulativeFootage / zc3306.lengthDesign;
                                }

                                if(node.name.includes("3218BianJieHuiFengHang2Duan")){
                                    const jj3218BJHFH2Duan = gVar.productionInfo.listProgressJueJin.jueJin3218BianJieHuiFengHang2Duan;
                                    process = jj3218BJHFH2Duan.cumulativeFootage / jj3218BJHFH2Duan.lengthDesign;
                                }
                                if(node.name.includes("3305HuiFengShunCao")){
                                    const jj3305HFSC = gVar.productionInfo.listProgressJueJin.jueJin3305HuiFengShunCao;
                                    process = jj3305HFSC.cumulativeFootage / jj3305HFSC.lengthDesign;
                                }else if(node.name.includes("3305WaSiZhiLi")){
                                    const jj3305WSZL = gVar.productionInfo.listProgressJueJin.jueJin3305WaSiZhiLi;
                                    process = jj3305WSZL.cumulativeFootage / jj3305WSZL.lengthDesign;
                                }else if(node.name.includes("3216YunShuShunCao")){
                                    const jj3216YSSC = gVar.productionInfo.listProgressJueJin.jueJin3216YunShuShunCao;
                                    process = jj3216YSSC.cumulativeFootage / jj3216YSSC.lengthDesign;
                                }else if(node.name.includes("3301HuiFengShunCao")){
                                    const jj3216YSSC = gVar.productionInfo.listProgressJueJin.jueJin3301HuiFengShunCao;
                                    process = jj3216YSSC.cumulativeFootage / jj3216YSSC.lengthDesign;
                                }else if(node.name.includes("3305YunShuShunCao2Duan")){
                                    const jj3305HFSC2D = gVar.productionInfo.listProgressJueJin.jueJin3305YunShuShunCao2Duan;
                                    process = jj3305HFSC2D.cumulativeFootage / jj3305HFSC2D.lengthDesign;
                                }
                                
                                listPos[0] = BABYLON.Vector3.Lerp(posStart, posEnd, process);
                            }
                            const color = BABYLON.Color3.FromHexString("#dd2200");
                            const src = "Texture/CoalFlow00.png";
                            const flash = node.name.includes("Flash");
                            const coalFow = new Sel3DLineFlow(strHead, listPos, 0.1, color, src, -0.5 , 2.0, flash, this.scene);
                            this.listCoalFlow.push(coalFow);
                            coalFow.setShow(this.show);
						}
                    }
                );
                
                // 返回处理结果
                return {
                    success: true,
                    coalFlowCount: this.listCoalFlow.length
                };
            }
        );
    }

    showCoalFlow(show){
        this.show = show;
        this.listCoalFlow.forEach(coalFow => {
            coalFow.setShow(show);
        });
    }
}