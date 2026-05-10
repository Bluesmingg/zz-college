module.exports = {
  presets: ['@vue/cli-plugin-babel/preset'],
  plugins: [
    [
      'import',
      {
        libraryName: 'uview-plus',
        customName: (name) => {
          // 将 u-button 转为 uview-plus/components/u-button/u-button
          return `uview-plus/components/${name}/${name}`
        }
      }
    ]
  ]
}