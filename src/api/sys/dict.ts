import request from '@/utils/request'

export function listDictType() {
  return request.get('/sysDictType/list')
}

export function saveDictType(data) {
  return request.post('/sysDictType/save', data)
}

export function deleteDictType(id) {
  return request.delete(`/sysDictType/${id}`)
}

export function listDictData(typeCode) {
  return request.get(`/sysDictData/list/${typeCode}`)
}

export function saveDictData(data) {
  return request.post('/sysDictData/save', data)
}

export function deleteDictData(id) {
  return request.delete(`/sysDictData/${id}`)
}
