// 添加消息监听
window.addEventListener('message', function (event) {
  if (event.data.type === 'explode') {
    console.log('explode', event.data.payload)
    Explode(JSON.parse(event.data.payload))
  }
})

// 更新选中的对象
function OnSelected(id) {
  console.log('OnSelected', id)
  window.parent.postMessage(
    {
      type: 'item-selected',
      payload: {
        id,
      },
    },
    '*',
  )
}