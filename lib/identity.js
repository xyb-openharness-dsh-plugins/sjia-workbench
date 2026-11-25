/**
 * 身份常量：插件 id、API 前缀、数据根目录名、UI 入口（全身型幼年特发性关节炎 sJIA · 小幼宝 SjiaPal · 罕见病 #74 / 国家目录 #436）。
 * `PLUGIN_ID` 必须与 cordis.patch.yml 的 insert id 一致（sjia-main）。
 * `API_PREFIX` 必须为包名 slug（sjia-workbench）子串，保证路由同源不碰撞。
 */
export const PLUGIN_ID = 'sjia-main'
export const PACKAGE_NAME = '@xyb-community/sjia-workbench'
export const API_PREFIX = 'sjia'
export const HOME_DIR = '.dsh-sjia'
export const DB_FILE = 'sjia-workbench.sqlite'
export const UI_ENTRY = '/sjia/index.html'
export const DEV_PORT = 7854
