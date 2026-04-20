<script lang="ts" setup>
  import {h, ref } from 'vue'
  import {getMonitorNameWithAlert,getModelNameWithAlert,dynamicFindModelAlert1,getModelNameByMonitorString,deleteModelAlert,updateModelAlert} from '@/api/analyze.ts'
  import { Picture as IconPicture } from '@element-plus/icons-vue'
  import logo from '@/assets/images/logos/Frame 427319257.png'
  import pictem from '@/assets/temp/monitor.png'
  import mp4 from '@/assets/temp/movie.mp4'
  import {Back,Edit,RefreshLeft,Delete,Download} from "@element-plus/icons-vue"
  import { ElMessage, ElMessageBox,ElInput,ElButton } from 'element-plus'
  import router from '@/router'
    function back() {
      router.push('/home')
    }
  const activeNames = ref(['1'])
  const expandItem = ref(true)
  const bottomStyle= ref("overflow: auto;height:68%")
  const handleChange = (val: string[]) => {
    expandItem.value = !expandItem.value;
    if(expandItem.value){
      bottomStyle.value="overflow: auto;height:68%"
    }else{
      bottomStyle.value="overflow: auto;height:88%"
    }
  }

  const value1 = ref('fournewbee')
  const options1  = ref([])
  getMonitorNameWithAlert().then((res)=>{
    res.forEach((r)=>{
      options1.value.push({
        value:r,
        label:r
      })
    })
  })

  const value2 = ref('')
  const options2  = ref([])
  getModelNameWithAlert().then((res)=>{
    res.forEach((r)=>{
      options2.value.push({
        value:r,
        label:r
      })
    })
  })

  const value3 = ref('')
  const options3  = ref([
    {
      value:'1',
      label:"未处理"
  },{
      value:'3',
      label:"已处理"
    }])

  const value4 = ref('')
  const options4  = ref([
    {
      value:'提示',
      label:"提示"
    },{
      value:'一般',
      label:"一般"
    },{
      value:'紧急',
      label:"紧急"
    }])
  const value5 = ref('')
  const value6 = ref('')

    function reset() {
      value1.value='';
      value2.value='';
      value3.value='';
      value4.value='';
      value5.value='';
      value6.value='';
    }

    function changeValue2() {
    value2.value='';

      getModelNameByMonitorString(value1.value).then((res)=>{
        options2.value=[];
        res.forEach((r)=>{
          options2.value.push({
            value:r,
            label:r
          })
          }
        )
      })
    }

  const options7 = ref([])
  function query() {
    options7.value=[];
    dynamicFindModelAlert1(value1.value,value2.value,value3.value,value4.value,value5.value,value6.value).then((res)=>{
      // debugger
      res.content.forEach((con)=>{
        options7.value.push({
          image:con.image,
          imagePath: '/analysis/raw/'+con.imagePath,
          //imagePath: './alarm/'+(Math.floor(Math.random() *4 ) + 1)+'.jpg',
          video:con.video,
          //videoPath:'http://10.5.1.200:31111/raw/'+con.videoPath,
          videoPath:'/analysis/raw/'+con.videoPath,
          id:con.id,
          createTime:con.createTime,
          description:con.description,
          modelName:con.modelName,
          //modelName:con.model.modelName,
           monitorName:con.monitorName,
          //monitorName:con.monitor.monitorName,
          status:con.status===1?"未处理":"已处理",
          user:con.user===null||con.user===undefined?'-':con.user,
          handleTime:con.handleTime===null||con.handleTime===undefined?'-':con.handleTime,
          alertLevel:con.alertLevel?con.alertLevel:'-',
        })
      })
    })
  }
  query();
  function deleteOption(jsondata) {
    ElMessageBox.confirm(
      '确定要删除此报警信息?',
      '删除',
      {
        confirmButtonText: '确认',
        cancelButtonText: '取消',
        type: 'warning',
      }
    )
      .then((res) => {
        deleteModelAlert(jsondata).then((res)=>{
          debugger
          ElMessage({
            type: 'success',
            message: '成功删除',
          })
        }).catch((e)=>{
          debugger
        })

      })
      .catch(() => {
        ElMessage({
          type: 'info',
          message: '已取消',
        })
      })
  }

  function editOption(id) {
    const userName = ref('');
    const des = ref('');
    ElMessageBox({
      title: '报警处理',
      showCancelButton: true,
      confirmButtonText: '确认',
      cancelButtonText: '取消',
      message: () =>
        h('div', null, [
          h('span', null, '处理人: '),
          h(ElInput,{
            modelValue:userName.value,
            style:'margin-top:10px;margin-bottom: 10px',
            'onUpdate:modelValue':(val: string)=>{
              userName.value = val;
            }
          }),
          h('span', null, '处理意见: '),
          h(ElInput,{
            modelValue:des.value,
            style:'margin-top:10px;margin-bottom: 10px',
            'onUpdate:modelValue':(val: string)=>{
              des.value = val;
            },
            type:"textarea"
          })
        ])
    }).then(()=>{

      try {
        updateModelAlert({
          comments: des.value,
          id: id,
          operator: localStorage.getItem('username')!,
          user: { id: +localStorage.getItem('userId')! },
        }).then(()=>{
          ElMessage({
            type: 'success',
            message: `处理完成！`,
          })
        })
      } catch (e) {
        console.log('e =', e)
      }


    }).catch(()=>{
      ElMessage({
        type: 'info',
        message: '已取消！',
      })
    })
  }

  function rePlay(msg) {
    ElMessageBox({
      title: '报警信息',
      showConfirmButton: false,
      customClass:'videoclass',
      message: () =>
        h('div', null, [
          h('video', {
            src: msg.videoPath,
            //src:'http://10.5.1.200:31111/raw/modelAlert%2FsceneId-1%2FmonitorId-1%2FmodelId-1%2Fdeploy-1-1-1.1726210045112.mp4',
            autoplay:true,
            controls:true,
            preload:'auto',
            type:'video/mp4',
            style:'width:100%;border-radius:10px'
          }),
          h('div',{
                style:'display:grid;grid-template-columns:repeat(auto-fill,minmax(50%,1fr))'
          },[
            h('div',{
              style:'display:flex;margin:10px'
            },[
              h('span', {style:'margin-right:10px'}, '报警编号: '),
              h('span', null, msg.id),
            ]),
            h('div',{
              style:'display:flex;margin:10px'
            },[
              h('span', {style:'margin-right:10px'}, '上报时间: '),
              h('span', null, msg.createTime),
            ]),
            h('div',{
              style:'display:flex;margin:10px'
            },[
              h('span', {style:'margin-right:10px;width:80px'}, '报警内容:'),
              h('span', null, msg.description),
            ]),
            h('div',{
              style:'display:flex;margin:10px'
            },[
              h('span', {style:'margin-right:10px'}, '算法名称:'),
              h('span', null,msg.modelName),
            ]),
            h('div',{
              style:'display:flex;margin:10px'
            },[
              h('span', {style:'margin-right:10px'}, '监控设备:'),
              h('span', null, msg.monitorName),
            ]),
            h('div',{
              style:'display:flex;margin:10px'
            },[
              h('span', {style:'margin-right:10px'}, '处理状态:'),
              h('span', {style:'color:'+(msg.status==='未处理'?'red':'green')}, msg.status)
            ]),
          ]),
          h(ElButton,{
             type:'primary',
             icon:Download,
             style:'right:20px;position:absolute;bottom:20px',
             'onClick':()=>{
               //window.open(msg.videoPath)
               let filename=msg.monitorName+'-'+msg.modelName+'.mp4';
               let x=new XMLHttpRequest();
               x.open('GET',msg.videoPath,true);
               x.responseType='blob';
               x.onload=(e)=>{
                 let url =window.URL.createObjectURL(x.response)
                 let a = document.createElement('a');
                 a.href = url;
                 a.download = filename;
                 a.click()
               }
               x.send();
             }
          },'下载')
        ])
    }).then(()=>{
    }).catch((action)=>{
    })
  }



  /*
  * 此处为临时测试用
  * */
  // import alarmpic1 from '@/assets/temp/alarm/1.jpg'
  // import alarmpic2 from '@/assets/temp/alarm/2.jpg'
  // import alarmpic3 from '@/assets/temp/alarm/3.jpg'
  // import alarmpic4 from '@/assets/temp/alarm/4.jpg'
  // let alarmpics=[alarmpic1,alarmpic2,alarmpic3,alarmpic4];
</script>

<template>
    <div class="alarm">
            <div class="logo">
                <img :src="logo" width="250" height="70"/>
                <!--<span class="title">视频异常报警系统</span>-->
                <el-button :icon="Back" round size="small" style="margin-left: 15px" color="#161618" @click="back">返回</el-button>
            </div>
        <div class="mainDiv">
            <div class="div1">
                <el-collapse v-model="activeNames" @change="handleChange" style="margin-left: 50px;margin-right: 50px;">
                <el-collapse-item title="警报检索" name="1">
                    <el-divider style="margin: 0px"></el-divider>
                    <div style="display: flex;justify-content: space-between;margin-right: 50px;;margin-top: 10px">
                        <div class="selects">
                            <span>监控设备</span>
                            <el-select
                                    v-model="value1"
                                    clearable
                                    placeholder="请选择"
                                    size="large"
                                    class="minselect"
                                    @change="changeValue2"
                            >
                                <el-option
                                        v-for="item in options1"
                                        :key="item.value"
                                        :label="item.label"
                                        :value="item.value"
                                />
                            </el-select>
                        </div>
                        <div class="selects">
                            <span>算法名称</span>
                            <el-select
                                    v-model="value2"
                                    clearable
                                    placeholder="请选择"
                                    size="large"
                                    class="minselect"
                            >
                                <el-option
                                        v-for="item in options2"
                                        :key="item.value"
                                        :label="item.label"
                                        :value="item.value"
                                />
                            </el-select>
                        </div>
                        <div class="selects">
                            <span>处理状态</span>
                            <el-select
                                    v-model="value3"
                                    clearable
                                    placeholder="请选择"
                                    size="large"
                                    class="minselect"
                            >
                                <el-option
                                        v-for="item in options3"
                                        :key="item.value"
                                        :label="item.label"
                                        :value="item.value"
                                />
                            </el-select>
                        </div>
                    </div>
                    <div style="display: flex;justify-content: space-between;margin-right: 50px;margin-top:20px">
                        <div class="selects">
                            <span>报警等级</span>
                            <el-select
                                    v-model="value4"
                                    clearable
                                    placeholder="请选择"
                                    size="large"
                                    class="minselect"
                            >
                                <el-option
                                        v-for="item in options4"
                                        :key="item.value"
                                        :label="item.label"
                                        :value="item.value"
                                />
                            </el-select>
                        </div>
                        <div class="selects">
                            <span>起始时间</span>
                            <el-date-picker
                                    v-model="value5"
                                    type="date"
                                    placeholder="请选择"
                                    size="large"
                                    style="width:350px;margin-left: 10px;"
                            />
                        </div>
                        <div class="selects">
                            <span>结束时间</span>
                            <el-date-picker
                                    v-model="value6"
                                    type="date"
                                    placeholder="请选择"
                                    size="large"
                                    style="width:350px;margin-left: 10px;"
                            />
                        </div>
                    </div>
                    <div style="display: flex;justify-content: end;margin-top: 30px">
                        <el-button type="info" @click="reset">重置</el-button>
                        <el-button type="primary" style="margin-right: 30px" @click="query">查询</el-button>
                    </div>
                </el-collapse-item>
                </el-collapse>
            </div>
            <div style="height:1%" ></div>
            <div class="div1" :style="bottomStyle">
                    <el-empty description="请输入检索项" v-if="options7.length===0" />
                    <div v-else style="display: grid;grid-template-columns: repeat(auto-fill, minmax(25%, 1fr))">
                        <div v-for="option in options7" style="border: 1px solid #afafaf;text-align: center;border-radius: 10px;margin: 10px;font-size:13px">

                            <!--width:calc(100% - 20px)-->
                            <el-image :src="option.imagePath" style="width:calc(100% - 20px);margin-top: 10px;border-radius: 10px" lazy >
                                <template #error>
                                    <div class="image-slot">
                                        <el-icon><icon-picture /></el-icon>
                                    </div>
                                </template>
                            </el-image>
                            <!--<img v-if="option.image" :src="option.imagePath" style="width:calc(100% - 20px);margin-top: 10px" />-->
                            <!--<el-empty v-else description="无照片"  style="width:calc(100% - 20px);margin-top: 10px"  />-->

                            <div style="display: grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr))">
                                <div class="grids">
                                    <span style="width:50%">报警编号：</span><span class="description">{{option.id}}</span>
                                </div>
                                <div class="grids">
                                    <span style="width:50%">上报时间：</span>
                                    <el-tooltip :content="option.createTime">
                                        <span class="description">{{option.createTime}}</span>
                                    </el-tooltip>
                                </div>
                                <div class="grids">
                                    <span style="width:50%">报警内容：</span>
                                    <el-tooltip :content="option.description">
                                        <span class="description">{{option.description}}</span>
                                    </el-tooltip>
                                </div>
                                <div class="grids">
                                    <span style="width:50%">算法名称：</span>
                                    <el-tooltip :content="option.modelName">
                                        <span class="description">{{option.modelName}}</span>
                                    </el-tooltip>
                                </div>
                                <div class="grids">
                                    <span style="width:50%">监控设备：</span>
                                    <el-tooltip :content="option.monitorName">
                                        <span class="description">{{option.monitorName}}</span>
                                    </el-tooltip>
                                </div>
                                <div class="grids">
                                    <span style="width:50%">处理状态：</span><span :style="{'color':option.status==='未处理'?'red':'green'}" class="description" >{{option.status}}</span>
                                </div>
                                <div class="grids">
                                    <span style="width:50%">处理人：</span><span class="description">{{option.user}}</span>
                                </div>
                                <div class="grids">
                                    <span style="width:50%">处理时间：</span><span class="description">{{option.handleTime}}</span>
                                </div>
                                <div class="grids">
                                    <span style="width:50%">报警等级：</span><span :style="{'color':option.alertLevel==='提示'?'green':(option.alertLevel==='一般'?'orange':'red')}" class="description">{{option.alertLevel}}</span>
                                </div>
                            </div>
                            <div  style="margin: 20px">
                                <el-button type="primary" :icon="Edit" @click="editOption(option.id)">处理</el-button>
                                <el-button type="primary" :icon="RefreshLeft" @click="rePlay(option)">回放</el-button>
                                <el-button type="info" :icon="Delete" @click="deleteOption(option)">删除</el-button>
                            </div>
                        </div>
                    </div>
            </div>
        </div>
    </div>
</template>

<style scoped >
    .alarm{
        width: 100%;
        height:100%;
        background-image: url("@/assets/images/logos/背景.png");
        background-size: cover;
    }
    .logo{
        position: absolute;
        top:20px;
        left:20px;
        display: flex;
        align-items: center
    }

    .title{
        font-weight: 600;
        letter-spacing: 3px;
        margin-left: 15px;
    }
    .mainDiv{
        width: calc(100% - 40px);
        height:90%;
        position: absolute;
        left:20px;
        top:100px
    }
    .div1{
        background: rgba(22, 22, 24,0.7);
        border-radius: 10px;
    }

    .minselect{
        width:350px;
        margin-left: 10px;
    }
    .grids{
        margin: 10px;
        display: flex;
    }
    .description{
        width:50%;
        text-overflow: ellipsis;
        overflow: hidden;
        white-space: nowrap;
        text-align: start;
    }
    /*.el-overlay-message-box >>> .el-message-box__container{*/
        /*display: block;*/
    /*}*/
    /*.videoclass{*/
        /*width:500px*/
    /*}*/

    .image-slot {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 100%;
        height: 100%;
        /*background: var(--el-fill-color-light);*/
        color: var(--el-text-color-secondary);
        font-size: 30px;
    }
    .image-slot .el-icon {
        /*font-size: 150px;*/
    }
</style>
<style lang="less">
    .videoclass{
        --el-messagebox-width:40% !important;

        .el-message-box__container{
            display: block;
        }
    }
</style>