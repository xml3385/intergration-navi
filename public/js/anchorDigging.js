// 添加消息监听
window.addEventListener('message', function (event) {
  if (event.data.type === 'explode') {
    console.log('explode', event.data.payload)
    Explode(JSON.parse(event.data.payload))
  }
})

// 更新选中的对象
// function UpdateSelectedObjs(json) {
//   console.log('UpdateSelectedObjs', json.slice(2, json.length - 2))
//   window.parent.postMessage(
//     {
//       type: 'AnchorDigging',
//       payload: {
//         id: json.slice(2, json.length - 2),
//       },
//     },
//     '*',
//   )
// }

// 更新选中的对象
function OnSelected(id) {
  window.parent.postMessage(
    {
      type: 'AnchorDigging',
      payload: {
        id,
      },
    },
    '*',
  )
}
