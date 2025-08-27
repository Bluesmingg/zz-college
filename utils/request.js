import request from '@/utils/axios'

export default {
	get: async (url, data = {}) => {
		return await request(url, data = {}, 'GET')
	},
	post: async (url, data = {}) => {
		return await request(url, data = {}, 'POST')
	},
	service: async (url, data = {}, method = 'GET') => {
		return await request(url, data = {}, method = 'GET')
	},
}