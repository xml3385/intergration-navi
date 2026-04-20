import axios from 'axios'

export function getPointTable(container_table_name: string) {
  return axios.get(`
    http://10.200.206.111:31080/customapi/dcSysConfigV2/getRtuInfoByProtoName?protoName=${container_table_name}
    `)
}

export function getDevAttrsByContTabRtuid({
  id,
  container_table_name,
}: {
  id: string
  container_table_name: string
}) {
  return axios.get(`
    http://10.200.206.111:31080/customapi/dcSysConfigV2/getDevAttrsByContTab_Rtuid?pageNum=1&pageSize=10&container_table_name=dc_${container_table_name}_samples&id=${id}
    `)
}

export function getRedisTimeVal(redisKey: string) {
  return axios.get(`
    http://10.200.206.111:31080/customapi/dcSysConfigV2/getRedisTimeVal?redisKey=${encodeURIComponent(redisKey)}
    `)
}
