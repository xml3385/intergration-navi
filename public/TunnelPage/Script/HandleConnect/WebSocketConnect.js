export class WebSocketConnect{
    constructor(wsAddress, e_CF_Main, e_CF_3217_s, e_CF_3217_e, e_CF_3306_s, e_CF_3306_e){
        this.wsAddress = wsAddress;
        this.e_CF_Main = e_CF_Main;
        this.e_CF_3217_s = e_CF_3217_s;
        this.e_CF_3217_e = e_CF_3217_e;
        this.e_CF_3306_s = e_CF_3306_s;
        this.e_CF_3306_e = e_CF_3306_e;
        
        const msgContent = e_CF_Main + "," + e_CF_3217_s + "," + e_CF_3217_e + "," + e_CF_3306_s + "," + e_CF_3306_e;
        const requestContent = { 
            "type": "1", 
            "sleep": 2000, 
            "data": [
                {
                    "orgNo": "", 
                    "deviceid": "remote_unit_10", 
                    "fieldnames": msgContent 
                } 
            ] 
        };

        this.sendMsg = JSON.stringify(requestContent);
        console.log("准备发送的消息:", this.sendMsg);
    }

    connect(){
        const socket = new WebSocket(this.wsAddress);

        // 使用箭头函数保持 this 上下文
        socket.onopen = (event) => {
            console.log("WebSocket opened successfully");
            socket.send(this.sendMsg);
        };

        socket.onmessage = (event) => {
            try{
                let msg = JSON.parse(event.data);
                if(msg && msg.data && msg.data.remote_unit_10){
                    let remoteContent = msg.data.remote_unit_10;
                    Object.keys(remoteContent).forEach((key) => {
                        let coalFlowContent = Number(remoteContent[key]).toFixed(2);
                        let nodeName = "";
                        
                        // 使用保存的实例变量
                        if(key.trim() === this.e_CF_3217_e){
                            nodeName = "InfoIcon_coalFlowShowZongCai3217";
                        }else if(key.trim() === this.e_CF_3306_e){
                            nodeName = "InfoIcon_coalFlowShowZongCai3306";
                        }else if(key.trim() === this.e_CF_Main){
                            nodeName = "InfoIcon_coalFlowShowMain";
                        }

                        if(nodeName && window.gVar && window.gVar.listSel3DInfoIcon){
                            window.gVar.listSel3DInfoIcon.forEach((item) => {
                                if(item.getOwner().name === nodeName){
                                    item.setTextContent(coalFlowContent + " t/h");
                                }
                            });
                        }
                    });
                }
            }catch(e){
                console.error("处理消息时出错:", e);
            }
        }

        socket.onclose = (event) => {
            console.log('WebSocket关闭详情:');
            console.log('- Code:', event.code);
            console.log('- Reason:', event.reason);
            console.log('- WasClean:', event.wasClean);
            
            if (event.wasClean) {
                console.log('WebSocket正常关闭');
            } else {
                console.log('WebSocket异常关闭');
            }
        };

        socket.onerror = (error) => {
            console.error('WebSocket错误:', error);
        };
    }
}