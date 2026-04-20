import { panelHttp } from '@/utils/axios/index.ts'

export const getBunkerWeight = () => {
  return panelHttp.get('/v1.0/smc/wp/bunker/bunker_weight')
}

export const getBunkerMeter = () => {
  return panelHttp.get('/v1.0/smc/wp/bunker/bunker_meter')
}
