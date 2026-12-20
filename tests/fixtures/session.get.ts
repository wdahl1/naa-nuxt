import { defineHandler } from 'nuxt/server'
import { admsFetch } from '../../server/utils/fetch'

export default defineHandler(event => admsFetch(event, '/applications'))
